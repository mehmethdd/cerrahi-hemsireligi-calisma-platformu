export const GEMINI_TTS_MODEL = 'gemini-3.8-flash-lite-tts' as const;

export const GEMINI_TTS_MAX_CHARS = 700;

export const GEMINI_TTS_STYLE_PROMPT =
  'Açık, akıcı, sakin ve anlaşılır bir Türkçe cerrahi hemşireliği eğitmeni tonunda oku; tıbbi terimleri doğru telaffuz et, soru ve cevap geçişlerinde doğal kısa duraklamalar yap.';

export type GeminiTtsVoiceName = 'Kore' | 'Zephyr' | 'Charon' | 'Puck' | 'Fenrir';

export interface GeminiTtsVoiceOption {
  id: GeminiTtsVoiceName;
  label: string;
  description: string;
}

export const DEFAULT_GEMINI_TTS_VOICE: GeminiTtsVoiceName = 'Kore';

export const GEMINI_TTS_VOICE_OPTIONS: GeminiTtsVoiceOption[] = [
  {
    id: 'Kore',
    label: 'Kore · Net Kadın',
    description: 'Dengeli ve anlaşılır eğitmen tonu'
  },
  {
    id: 'Zephyr',
    label: 'Zephyr · Sıcak Kadın',
    description: 'Akıcı ve yumuşak anlatım'
  },
  {
    id: 'Charon',
    label: 'Charon · Sakin Erkek',
    description: 'Ağırbaşlı ve net klinik ses'
  },
  {
    id: 'Puck',
    label: 'Puck · Dinamik Erkek',
    description: 'Canlı ve enerjik anlatım'
  },
  {
    id: 'Fenrir',
    label: 'Fenrir · Tok Erkek',
    description: 'Derin ve vurgulu ses tonu'
  }
];

const VALID_VOICE_SET = new Set<string>(GEMINI_TTS_VOICE_OPTIONS.map((v) => v.id));

export function normalizeGeminiTtsVoice(rawVoice?: unknown): GeminiTtsVoiceName {
  if (typeof rawVoice === 'string' && VALID_VOICE_SET.has(rawVoice)) {
    return rawVoice as GeminiTtsVoiceName;
  }
  return DEFAULT_GEMINI_TTS_VOICE;
}

export function sanitizeTtsInputText(rawText: unknown): string {
  if (typeof rawText !== 'string') return '';
  const collapsed = rawText.replace(/\s+/g, ' ').trim();
  if (!collapsed) return '';
  return collapsed.slice(0, GEMINI_TTS_MAX_CHARS);
}

export function buildTtsCacheKey(text: string, voice: GeminiTtsVoiceName): string {
  return `${GEMINI_TTS_MODEL}::${voice}::${text}`;
}

export function buildTtsCanonicalHashInput(text: string, voice: GeminiTtsVoiceName): string {
  const cleanText = sanitizeTtsInputText(text);
  const normalizedVoice = normalizeGeminiTtsVoice(voice);
  return `${GEMINI_TTS_MODEL}::${GEMINI_TTS_STYLE_PROMPT}::${normalizedVoice}::${cleanText}`;
}

/**
 * Packs short display/browser-TTS chunks (~150-180 chars) into larger natural speech
 * paragraphs (up to maxChars, default 580 <= GEMINI_TTS_MAX_CHARS) so Gemini TTS makes
 * 3x-4x fewer API calls per lecture/presentation and produces smoother continuous intonation.
 */
export function packChunksForGeminiTts(chunks: string[], maxChars = 580): string[] {
  const limit = Math.min(Math.max(180, maxChars), GEMINI_TTS_MAX_CHARS);
  const packed: string[] = [];
  let current = '';

  for (const raw of chunks) {
    const clean = sanitizeTtsInputText(raw);
    if (!clean) continue;

    if (!current) {
      current = clean;
      continue;
    }

    const separator = /[.!?;:]$/.test(current) ? ' ' : '. ';
    if (current.length + separator.length + clean.length <= limit) {
      current = `${current}${separator}${clean}`;
    } else {
      packed.push(current);
      current = clean;
    }
  }

  if (current) {
    packed.push(current);
  }

  return packed;
}

export function getGeminiTtsVoiceLabel(voice: GeminiTtsVoiceName): string {
  return (
    GEMINI_TTS_VOICE_OPTIONS.find((opt) => opt.id === voice)?.label ??
    GEMINI_TTS_VOICE_OPTIONS[0].label
  );
}
