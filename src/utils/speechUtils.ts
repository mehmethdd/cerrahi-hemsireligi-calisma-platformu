import { ExamQuestion, PresentationModule } from '../types/exam';
import { LectureChapter } from '../types/lecture';
import { AcademicLectureWeek } from '../types/academicLecture';
import { FlashcardItem } from '../data/flashcards';
import { CategoryTopicStudyGuide } from '../data/studyGuide';
import { SurgicalDrugItem } from '../data/drugsGuide';

export type SpeechQuestionMode = 'question_only' | 'answer_only' | 'full_with_rubric';
export type SpeechFlashcardSide = 'front' | 'back' | 'both';

export interface SpeechTrack {
  id: string;
  title: string;
  subtitle: string;
  rawText: string;
  chunks: string[];
}

export interface SpeechRateOption {
  value: number;
  label: string;
}

export const SPEECH_RATE_OPTIONS: SpeechRateOption[] = [
  { value: 0.85, label: '0.85x (Yavaş)' },
  { value: 1.0, label: '1.0x (Normal)' },
  { value: 1.25, label: '1.25x (Hızlı)' },
  { value: 1.5, label: '1.5x (Çok Hızlı)' }
];

/**
 * Converts medical symbols, units, and abbreviations into natural spoken Turkish
 * so Web Speech API (`tr-TR`) pronounces clinical values accurately.
 */
export function formatMedicalTextForSpeech(rawText: string): string {
  if (!rawText) return '';

  return rawText
    .replace(/[•✓▲●▪▫]/g, ' ')
    .replace(/→|->/g, ', ')
    .replace(/\bcmH₂O|\bcmH2O\b/gi, ' santimetre su ')
    .replace(/\bmmHg\b/gi, ' milimetre cıva ')
    .replace(/\bSpO₂|\bSpO2\b/gi, ' oksijen satürasyonu ')
    .replace(/\bETCO₂|\bETCO2\b/gi, ' end tidal karbondioksit ')
    .replace(/\bPaCO₂|\bPaCO2\b/gi, ' parsiyel karbondioksit ')
    .replace(/\bPaO₂|\bPaO2\b/gi, ' parsiyel oksijen ')
    .replace(/\bFiO₂|\bFiO2\b/gi, ' solunan oksijen yüzdesi ')
    .replace(/\bCa\+\+|\bCa²⁺/gi, ' kalsiyum ')
    .replace(/\bMgSO₄|\bMgSO4\b/gi, ' magnezyum sülfat ')
    .replace(/\bNaHCO₃|\bNaHCO3\b/gi, ' sodyum bikarbonat ')
    .replace(/\bml\/kg\/saat\b/gi, ' mililitre bölü kilogram bölü saat ')
    .replace(/\bml\/saat\b/gi, ' mililitre bölü saat ')
    .replace(/\bcc\/saat\b/gi, ' si si bölü saat ')
    .replace(/\bmg\/kg\b/gi, ' miligram bölü kilogram ')
    .replace(/\bmEq\/L\b/gi, ' miliekivalan bölü litre ')
    .replace(/\bmg\/dL\b/gi, ' miligram bölü desilitre ')
    .replace(/\bg\/dL\b/gi, ' gram bölü desilitre ')
    .replace(/\bL\/dk\b|\blt\/dk\b/gi, ' litre bölü dakika ')
    .replace(/≥/g, ' büyük eşittir ')
    .replace(/≤/g, ' küçük eşittir ')
    .replace(/>/g, ' büyüktür ')
    .replace(/</g, ' küçüktür ')
    .replace(/±/g, ' artı eksi ')
    .replace(/°C/g, ' derece santigrat ')
    .replace(/°/g, ' derece ')
    .replace(/%(\d+)/g, ' yüzde $1 ')
    .replace(/\bsn\b/g, ' saniye ')
    .replace(/\bdk\b/g, ' dakika ')
    .replace(/\bpn\b/g, ' puan ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits a formatted text into natural sentence chunks (max ~180 chars per chunk)
 * so both /api/tts MP3 streaming and browser SpeechSynthesis work cleanly without truncation.
 */
export function splitSpeechIntoChunks(text: string, maxChunkLength = 180): string[] {
  const cleaned = formatMedicalTextForSpeech(text);
  if (!cleaned) return [];

  // Protect Turkish ordinals (e.g. "11. Hafta", "1. Bölüm") and common abbreviations from splitting
  const protectedText = cleaned
    .replace(/\b(\d+)\.\s+/g, '$1\u0000 ')
    .replace(/\b(Prof|Doç|Dr|Uzm|Hem|vb|vs|ör|st|dk|sn|Syf|syf)\.\s+/g, '$1\u0000 ');

  // Split by sentence terminators while keeping colons attached to their explanation
  const rawSentences = protectedText
    .split(/(?<=[.!?;])\s+|\n+/)
    .map((s) => s.replace(/\u0000/g, '.').trim())
    .filter(Boolean);

  const chunks: string[] = [];

  const pushClamped = (clause: string) => {
    const trimmed = clause.trim();
    if (!trimmed) return;
    if (trimmed.length <= maxChunkLength) {
      chunks.push(trimmed);
      return;
    }
    const words = trimmed.split(' ');
    let wordChunk = '';
    for (const w of words) {
      if (!wordChunk) {
        wordChunk = w;
      } else if (wordChunk.length + 1 + w.length <= maxChunkLength) {
        wordChunk = `${wordChunk} ${w}`;
      } else {
        chunks.push(wordChunk);
        wordChunk = w;
      }
    }
    if (wordChunk) chunks.push(wordChunk);
  };

  for (const sentence of rawSentences) {
    if (sentence.length <= maxChunkLength) {
      chunks.push(sentence);
      continue;
    }

    // Further split long sentences on commas or conjunctions
    const subParts = sentence
      .split(/(?<=,)\s+/)
      .map((p) => p.trim())
      .filter(Boolean);

    let current = '';
    for (const part of subParts) {
      if (!current) {
        current = part;
      } else if (current.length + 1 + part.length <= maxChunkLength) {
        current = `${current} ${part}`;
      } else {
        pushClamped(current);
        current = part;
      }
    }
    if (current) {
      pushClamped(current);
    }
  }

  // Merge tiny heading fragments (e.g. "< 28 chars") into the next chunk when they fit
  const merged: string[] = [];
  for (let i = 0; i < chunks.length; i++) {
    const cur = chunks[i];
    if (
      cur.length < 28 &&
      i + 1 < chunks.length &&
      cur.length + 1 + chunks[i + 1].length <= maxChunkLength
    ) {
      chunks[i + 1] = `${cur} ${chunks[i + 1]}`;
    } else {
      merged.push(cur);
    }
  }

  return merged.length > 0 ? merged : [cleaned];
}

export function buildQuestionSpeechTrack(
  question: ExamQuestion,
  mode: SpeechQuestionMode = 'full_with_rubric'
): SpeechTrack {
  const segments: string[] = [];

  if (mode === 'question_only' || mode === 'full_with_rubric') {
    segments.push(`${question.code}. ${question.title}.`);
    if (question.caseContext) {
      segments.push(`Klinik Olgu: ${question.caseContext}`);
    }
    segments.push(`Soru: ${question.questionText}`);
    if (mode === 'question_only' && question.options.length > 0) {
      const optionsText = question.options
        .map((opt) => `${opt.id.toUpperCase()} şıkkı: ${opt.text}`)
        .join('. ');
      segments.push(optionsText);
    }
  }

  if (mode === 'answer_only' || mode === 'full_with_rubric') {
    if (mode === 'answer_only') {
      segments.push(`${question.code} Resmi Cevap Anahtarı ve Rubrik Kriterleri.`);
    } else {
      segments.push(`Resmi Tam Puan Cevap Anahtarı:`);
    }
    segments.push(question.officialAnswer);
    segments.push(`Klinik Gerekçe: ${question.explanation}`);

    if (question.rubricItems.length > 0) {
      const rubricLines = question.rubricItems
        .map(
          (item, idx) =>
            `Kriter ${idx + 1} (${item.points} puan): ${item.criteria}`
        )
        .join('. ');
      segments.push(`Rubrik Puanlama Maddeleri: ${rubricLines}`);
    }
  }

  const rawText = segments.join(' ');
  const modeLabel =
    mode === 'question_only'
      ? 'Soru ve Şıklar'
      : mode === 'answer_only'
        ? 'Resmi Cevap ve Rubrik'
        : 'Tam Anlatım (Soru + Cevap + Rubrik)';

  return {
    id: `question-${question.id}-${mode}`,
    title: `${question.code} · ${question.title}`,
    subtitle: `${question.subCategory} · ${modeLabel}`,
    rawText,
    chunks: splitSpeechIntoChunks(rawText)
  };
}

export function buildFlashcardSpeechTrack(
  card: FlashcardItem,
  side: SpeechFlashcardSide = 'both'
): SpeechTrack {
  const segments: string[] = [];

  if (side === 'front' || side === 'both') {
    segments.push(
      `Bilgi Kartı ${card.code}, ${card.categoryLabel}. Soru veya Terim: ${card.frontTermOrQuestion}. Klinik İpucu: ${card.frontHint}.`
    );
  }

  if (side === 'back' || side === 'both') {
    segments.push(
      `Kısa Klinik Açıklama ve Müdahale: ${card.backConciseAnswer}. Sınav Altın Kuralı: ${card.backKeyRuleOrNumber}.`
    );
  }

  const rawText = segments.join(' ');
  const sideLabel =
    side === 'front'
      ? 'Ön Yüz (Soru)'
      : side === 'back'
        ? 'Arka Yüz (Açıklama)'
        : 'Tam Kart (Ön + Arka Yüz)';

  return {
    id: `flashcard-${card.id}-${side}`,
    title: `${card.code} · ${card.frontTermOrQuestion}`,
    subtitle: `${card.categoryLabel} · ${sideLabel}`,
    rawText,
    chunks: splitSpeechIntoChunks(rawText)
  };
}

export function buildPresentationModuleSpeechTrack(
  mod: PresentationModule,
  sectionIndex?: number
): SpeechTrack {
  if (
    typeof sectionIndex === 'number' &&
    mod.detailedSections &&
    mod.detailedSections[sectionIndex]
  ) {
    const sec = mod.detailedSections[sectionIndex];
    const rawText = `${mod.title}. ${sec.heading}. ${sec.bullets.join('. ')}`;
    return {
      id: `pres-${mod.id}-sec-${sectionIndex}`,
      title: sec.heading,
      subtitle: `${mod.title} · Slayt Bölümü ${sectionIndex + 1}`,
      rawText,
      chunks: splitSpeechIntoChunks(rawText)
    };
  }

  const isFinalMod = mod.examPeriod === 'final';
  const segments: string[] = [
    `${mod.title}. Vaka ve Sunum Kapsamı: ${mod.patientCase}.`,
    `Temel Klinik İlkeler: ${mod.keyHighlights.join('. ')}.`,
    `${isFinalMod ? 'Final Sınavında' : 'Vize Sınavında'} Çıkabilecek Kritik Noktalar: ${mod.criticalExamPearls.join('. ')}.`
  ];

  if (mod.detailedSections && mod.detailedSections.length > 0) {
    for (const sec of mod.detailedSections) {
      segments.push(`${sec.heading}: ${sec.bullets.join('. ')}.`);
    }
  }

  if (mod.dischargeEducation && mod.dischargeEducation.length > 0) {
    segments.push(`Taburculuk Eğitimi: ${mod.dischargeEducation.join('. ')}.`);
  }

  const rawText = segments.join(' ');

  return {
    id: `pres-${mod.id}-full`,
    title: mod.title,
    subtitle: `${isFinalMod ? 'Final Vaka Sunumu' : 'Vize Sunumu'} Tam Sesli Anlatım (${mod.instructor})`,
    rawText,
    chunks: splitSpeechIntoChunks(rawText)
  };
}

export function buildTopicGuideSpeechTrack(guide: CategoryTopicStudyGuide): SpeechTrack {
  const segments: string[] = [
    `${guide.categoryName} Konu Tekrarı. ${guide.title}.`,
    `Patofizyoloji ve Temel Kavramlar: ${guide.pathophysiologyAndConcept.join('. ')}.`,
    `Ameliyat Öncesi Altın Kurallar: ${guide.preOpGoldenRules.join('. ')}.`,
    `Ameliyat Sonrası Hemşirelik Bakımı: ${guide.postOpNursingCare.join('. ')}.`,
    `Kritik Komplikasyonlar ve Acil Müdahale: ${guide.redFlagsAndEmergencies
      .map(
        (rf) =>
          `${rf.complication}: Belirtileri: ${rf.signs}. Acil Müdahale: ${rf.immediateAction}`
      )
      .join('. ')}.`
  ];

  const rawText = segments.join(' ');

  return {
    id: `topic-${guide.categoryId}`,
    title: `${guide.categoryName} · ${guide.title}`,
    subtitle: 'Kategori Detaylı Konu Tekrarı Sesli Anlatım',
    rawText,
    chunks: splitSpeechIntoChunks(rawText)
  };
}

export function buildDrugSpeechTrack(drug: SurgicalDrugItem): SpeechTrack {
  const segments: string[] = [
    `İlaç Rehberi: ${drug.tradeName}. Etken Maddesi: ${drug.activeIngredient}.`,
    `Farmakolojik Grup: ${drug.pharmacologicalGroup}. Uygulama Yolu ve Dozu: ${drug.routeAndDose}.`,
    `Endikasyon ve Kullanım Amacı: ${drug.indication}`,
    `Etki Mekanizması: ${drug.mechanismOfAction}`,
    `Perioperatif Kural: ${drug.perioperativeRule}`,
    `Hemşirelik Girişimleri ve İzlem: ${drug.nursingInterventions.join('. ')}.`,
    `Yan Etkileri: ${drug.sideEffects.join(', ')}.`,
    `Antidot ve Kritik Etkileşim: ${drug.antidoteOrCriticalInteraction}`,
    `Sınav İpucu: ${drug.examQuestionTip}`
  ];

  const rawText = segments.join(' ');

  return {
    id: `drug-${drug.id}`,
    title: `${drug.tradeName} (${drug.activeIngredient})`,
    subtitle: `${drug.categoryGroupLabel} · Cerrahi İlaç Rehberi`,
    rawText,
    chunks: splitSpeechIntoChunks(rawText, 150)
  };
}

export function buildLectureChapterSpeechTrack(
  chapter: LectureChapter,
  sectionIndex?: number
): SpeechTrack {
  if (
    typeof sectionIndex === 'number' &&
    chapter.sections[sectionIndex]
  ) {
    const sec = chapter.sections[sectionIndex];
    const segments: string[] = [
      `Ünite ${chapter.chapterNumber}: ${chapter.shortTitle}. ${sec.title}.`,
      sec.summary,
      ...sec.keyPoints
    ];
    if (sec.clinicalNote) {
      segments.push(`Klinik Altın Kural: ${sec.clinicalNote}`);
    }
    const rawText = segments.join(' ');
    return {
      id: `lecture-${chapter.id}-sec-${sectionIndex}`,
      title: sec.title,
      subtitle: `Ünite ${chapter.chapterNumber} · ${chapter.shortTitle}`,
      rawText,
      chunks: splitSpeechIntoChunks(rawText, 160)
    };
  }

  const segments: string[] = [
    `Cerrahi Hemşireliği Konu Anlatımı, Ünite ${chapter.chapterNumber}: ${chapter.title}.`,
    chapter.subtitle,
    `Öğrenme Hedefleri: ${chapter.learningObjectives.join('. ')}.`
  ];

  for (const sec of chapter.sections) {
    segments.push(`${sec.title}. ${sec.summary} ${sec.keyPoints.join('. ')}.`);
    if (sec.clinicalNote) {
      segments.push(`Klinik Altın Kural: ${sec.clinicalNote}`);
    }
  }

  if (chapter.emergencies.length > 0) {
    segments.push(
      `Acil Komplikasyonlar: ${chapter.emergencies
        .map(
          (e) =>
            `${e.name}. Erken belirtiler: ${e.earlySigns}. Acil müdahale: ${e.immediateIntervention}`
        )
        .join('. ')}.`
    );
  }

  if (chapter.examTips.length > 0) {
    segments.push(`Sınav İpuçları: ${chapter.examTips.join('. ')}.`);
  }

  if (chapter.seminarPrep) {
    segments.push(
      `${chapter.seminarPrep.weekNumber}. Hafta Vaka Sunumu Ön Hazırlık (${chapter.seminarPrep.instructor}): ${chapter.seminarPrep.seminarFocus}.`,
      `Derste Dikkat Edilecekler: ${chapter.seminarPrep.mustWatchInPresentation.join('. ')}.`,
      `Derste Sorulabilecek Sorular ve Cevaplar: ${chapter.seminarPrep.likelyInstructorQuestions
        .map((qa) => `Soru: ${qa.question} Cevap: ${qa.modelAnswer}`)
        .join('. ')}.`
    );
  }

  const rawText = segments.join(' ');
  return {
    id: `lecture-${chapter.id}-full`,
    title: `Ünite ${chapter.chapterNumber} · ${chapter.shortTitle}`,
    subtitle: `${chapter.weekLabel} · Tam Konu Anlatımı`,
    rawText,
    chunks: splitSpeechIntoChunks(rawText, 160)
  };
}

export function buildAcademicLectureSpeechTrack(
  week: AcademicLectureWeek
): SpeechTrack {
  const stripCitationBrackets = (text: string) =>
    text.replace(/\s*\[\d+(?:,\s*\d+)*\]/g, '');

  const segments: string[] = [
    `Akademik Kaynaklı Konu Anlatımı, ${week.weekLabel}: ${week.title}.`,
    stripCitationBrackets(week.abstract)
  ];

  for (const sec of week.sections) {
    segments.push(
      `${sec.heading}. ${sec.paragraphs.map(stripCitationBrackets).join(' ')}`
    );
    if (sec.structuredPoints.length > 0) {
      segments.push(
        sec.structuredPoints
          .map((pt) => `${pt.term}: ${stripCitationBrackets(pt.detail)}`)
          .join(' ')
      );
    }
  }

  if (week.evidenceRecommendations.length > 0) {
    segments.push(
      `Klinik Kılavuz Önerileri: ${week.evidenceRecommendations
        .map(
          (rec) =>
            `${rec.sourceShort} (${rec.evidenceLevel}): ${rec.recommendation}`
        )
        .join(' ')}`
    );
  }

  if (week.nursingProcess.length > 0) {
    segments.push(
      `Hemşirelik Süreci: ${week.nursingProcess
        .map(
          (np) =>
            `NANDA tanısı ${np.nandaDiagnosis}. Beklenen sonuç ${np.nocOutcome}. Girişimler: ${np.nicInterventions.join('. ')}.`
        )
        .join(' ')}`
    );
  }

  const rawText = segments.join(' ');
  return {
    id: `academic-lecture-${week.id}`,
    title: `${week.weekLabel} · ${week.shortTitle}`,
    subtitle: 'Akademik Kaynaklı Konu Anlatımı',
    rawText,
    chunks: splitSpeechIntoChunks(rawText, 160)
  };
}


