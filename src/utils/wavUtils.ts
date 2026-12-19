export interface ParsedWavInfo {
  audioFormat: number;
  numChannels: number;
  sampleRate: number;
  byteRate: number;
  blockAlign: number;
  bitsPerSample: number;
  dataOffset: number;
  dataSize: number;
}

function readAscii(view: DataView, offset: number, length: number): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += String.fromCharCode(view.getUint8(offset + i));
  }
  return result;
}

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

/**
 * Parses a standard RIFF/WAVE buffer (e.g. 24kHz 16-bit mono WAV returned by Gemini 3.8 TTS)
 * and locates its format fields and PCM data slice safely.
 */
export function parseWavHeader(bytes: Uint8Array): ParsedWavInfo | null {
  if (!bytes || bytes.byteLength < 44) return null;

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (readAscii(view, 0, 4) !== 'RIFF' || readAscii(view, 8, 4) !== 'WAVE') {
    return null;
  }

  let offset = 12;
  let fmtFound = false;
  let audioFormat = 1;
  let numChannels = 1;
  let sampleRate = 24000;
  let byteRate = 48000;
  let blockAlign = 2;
  let bitsPerSample = 16;

  let dataOffset = -1;
  let dataSize = 0;

  while (offset + 8 <= bytes.byteLength) {
    const chunkId = readAscii(view, offset, 4);
    const chunkSize = view.getUint32(offset + 4, true);
    const payloadStart = offset + 8;

    if (chunkId === 'fmt ' && payloadStart + 16 <= bytes.byteLength) {
      fmtFound = true;
      audioFormat = view.getUint16(payloadStart, true);
      numChannels = view.getUint16(payloadStart + 2, true);
      sampleRate = view.getUint32(payloadStart + 4, true);
      byteRate = view.getUint32(payloadStart + 8, true);
      blockAlign = view.getUint16(payloadStart + 12, true);
      bitsPerSample = view.getUint16(payloadStart + 14, true);
    } else if (chunkId === 'data') {
      dataOffset = payloadStart;
      dataSize = Math.min(chunkSize, Math.max(0, bytes.byteLength - payloadStart));
      break;
    }

    // Chunks are word-aligned (padded to even byte boundary)
    const step = 8 + chunkSize + (chunkSize % 2);
    if (step <= 8) break;
    offset += step;
  }

  if (!fmtFound || dataOffset < 0) return null;

  return {
    audioFormat,
    numChannels,
    sampleRate,
    byteRate,
    blockAlign,
    bitsPerSample,
    dataOffset,
    dataSize
  };
}

/**
 * Stitches multiple compatible WAV audio buffers into a single valid WAV file
 * so cached segments of a lecture/presentation can be exported as one offline audio file.
 */
export function concatWavBuffers(wavBuffers: Uint8Array[]): Uint8Array {
  const validParts: { bytes: Uint8Array; info: ParsedWavInfo }[] = [];

  for (const buf of wavBuffers) {
    const info = parseWavHeader(buf);
    if (info && info.dataSize > 0) {
      validParts.push({ bytes: buf, info });
    }
  }

  if (validParts.length === 0) {
    return new Uint8Array(0);
  }

  if (validParts.length === 1) {
    return validParts[0].bytes;
  }

  const base = validParts[0].info;
  const compatible = validParts.filter(
    (p) =>
      p.info.audioFormat === base.audioFormat &&
      p.info.numChannels === base.numChannels &&
      p.info.sampleRate === base.sampleRate &&
      p.info.bitsPerSample === base.bitsPerSample
  );

  // Add a subtle 180ms silence gap between stitched speech segments for natural pacing
  const silenceSamples = Math.round(base.sampleRate * 0.18);
  const silenceByteLength = silenceSamples * base.blockAlign;

  let totalDataBytes = 0;
  for (let i = 0; i < compatible.length; i++) {
    totalDataBytes += compatible[i].info.dataSize;
    if (i < compatible.length - 1) {
      totalDataBytes += silenceByteLength;
    }
  }

  const output = new Uint8Array(44 + totalDataBytes);
  const view = new DataView(output.buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + totalDataBytes, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, base.audioFormat, true);
  view.setUint16(22, base.numChannels, true);
  view.setUint32(24, base.sampleRate, true);
  view.setUint32(28, base.byteRate, true);
  view.setUint16(32, base.blockAlign, true);
  view.setUint16(34, base.bitsPerSample, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, totalDataBytes, true);

  let writeOffset = 44;
  for (let i = 0; i < compatible.length; i++) {
    const { bytes, info } = compatible[i];
    const pcmSlice = bytes.subarray(info.dataOffset, info.dataOffset + info.dataSize);
    output.set(pcmSlice, writeOffset);
    writeOffset += pcmSlice.byteLength;
    if (i < compatible.length - 1) {
      // Zero-filled bytes in Uint8Array represent 16-bit PCM silence
      writeOffset += silenceByteLength;
    }
  }

  return output;
}

export function buildDownloadWavFilename(title: string, voice: string): string {
  const safeBase = title
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);

  const safeVoice = voice.toLowerCase().replace(/[^a-z0-9]/g, '') || 'ses';
  return `${safeBase || 'cerrahi-sesli-anlatim'}-${safeVoice}.wav`;
}
