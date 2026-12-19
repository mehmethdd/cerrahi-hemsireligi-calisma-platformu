import { LectureChapter } from '../types/lecture';
import { ExamQuestion } from '../types/exam';
import { FlashcardItem } from '../data/flashcards';
import { normalizeTurkish } from './examLogic';

export type StudyStageId = 'warmup' | 'lecture' | 'recall' | 'classic';

export type RecallRating = 'mastered' | 'partial' | 'again';

export interface StudyStageMeta {
  id: StudyStageId;
  stepNumber: number;
  shortLabel: string;
  title: string;
  subtitle: string;
}

export const STUDY_STAGES: StudyStageMeta[] = [
  {
    id: 'warmup',
    stepNumber: 1,
    shortLabel: 'Ön Hazırlık',
    title: '1. Aşama: Konuya Ön Hazırlık',
    subtitle: 'Hedefleri netleştir, ön bilgini yokla ve kritik eşiklere ısın.'
  },
  {
    id: 'lecture',
    stepNumber: 2,
    shortLabel: 'Konu Anlatımı',
    title: '2. Aşama: Adım Adım Konu Anlatımı',
    subtitle: 'Bölümleri sırayla sindir, kritik değerleri ve bakım planlarını işaretle.'
  },
  {
    id: 'recall',
    stepNumber: 3,
    shortLabel: 'Aktif Geri Çağırma',
    title: '3. Aşama: Aktif Geri Çağırma',
    subtitle: 'Cevabı görmeden önce zihninden çağır, eksik kalan kartları yakala.'
  },
  {
    id: 'classic',
    stepNumber: 4,
    shortLabel: 'Klasik Sınav',
    title: '4. Aşama: Klasik Sorulara Hazırlık',
    subtitle: 'Maddeli yazılı cevap taslağı oluştur ve resmi rubrikle puanla.'
  }
];

export interface WarmupPreviewItem {
  id: string;
  prompt: string;
  answer: string;
  clinicalMeaning: string;
}

export interface ActiveRecallCard {
  id: string;
  sourceLabel: string;
  prompt: string;
  hint: string;
  answer: string;
  keyTakeaway: string;
}

export interface StudyClassicRubricItem {
  id: string;
  criteria: string;
  points: number;
}

export interface StudyClassicQuestion {
  id: string;
  code: string;
  sourceLabel: string;
  title: string;
  caseContext?: string;
  prompt: string;
  modelAnswer: string;
  examTip: string;
  totalPoints: number;
  rubricItems: StudyClassicRubricItem[];
  linkedBankQuestionId?: string;
}

export interface TopicStudyPlan {
  chapter: LectureChapter;
  warmupPreviews: WarmupPreviewItem[];
  recallCards: ActiveRecallCard[];
  classicQuestions: StudyClassicQuestion[];
}

export interface ChapterStudyProgress {
  chapterId: string;
  activeStage: StudyStageId;
  initialConfidence: number | null; // 1..5
  checkedObjectiveIndices: number[];
  revealedWarmupIds: string[];
  completedSectionIds: string[];
  includeNumbersReviewed: boolean;
  includeNandaReviewed: boolean;
  includeEmergenciesReviewed: boolean;
  recallRatings: Record<string, RecallRating>;
  quickCheckAnswerIndex: number | null;
  classicDrafts: Record<string, string>;
  classicCheckedRubrics: Record<string, string[]>;
  classicRevealedIds: string[];
  completedAt: string | null;
  updatedAt: string;
}

export interface StudyProgressMetrics {
  warmupPercent: number;
  lecturePercent: number;
  recallPercent: number;
  classicPercent: number;
  overallPercent: number;
  completedStagesCount: number;
  isWarmupDone: boolean;
  isLectureDone: boolean;
  isRecallDone: boolean;
  isClassicDone: boolean;
  isFullyCompleted: boolean;
  masteredRecallCount: number;
  partialRecallCount: number;
  againRecallCount: number;
  totalRecallCount: number;
  recallAccuracyPercent: number;
  classicEarnedPoints: number;
  classicMaxPoints: number;
  classicScorePercent: number;
}

export interface MotivationFeedback {
  headline: string;
  message: string;
  tone: 'neutral' | 'progress' | 'streak' | 'support' | 'complete';
}

export function createEmptyChapterStudyProgress(chapterId: string): ChapterStudyProgress {
  return {
    chapterId,
    activeStage: 'warmup',
    initialConfidence: null,
    checkedObjectiveIndices: [],
    revealedWarmupIds: [],
    completedSectionIds: [],
    includeNumbersReviewed: false,
    includeNandaReviewed: false,
    includeEmergenciesReviewed: false,
    recallRatings: {},
    quickCheckAnswerIndex: null,
    classicDrafts: {},
    classicCheckedRubrics: {},
    classicRevealedIds: [],
    completedAt: null,
    updatedAt: new Date().toISOString()
  };
}

function extractChapterKeywords(chapter: LectureChapter): string[] {
  const rawTokens = [
    chapter.shortTitle,
    chapter.title,
    chapter.subtitle,
    ...chapter.sections.map((s) => s.title)
  ]
    .join(' ')
    .split(/[^a-zA-ZçğıöşüÇĞİÖŞÜ0-9]+/)
    .map((t) => normalizeTurkish(t))
    .filter((t) => t.length >= 4);

  const stopWords = new Set([
    'cerrahi',
    'cerrahisi',
    'hemsirelik',
    'hemsireligi',
    'bakim',
    'bakimi',
    'hasta',
    'hastanin',
    'yapilan',
    'sonrasi',
    'oncesi',
    'veya',
    'icin',
    'olan',
    'hafta',
    'unite',
    'vaka',
    'sunumu',
    'genel'
  ]);

  const unique: string[] = [];
  for (const token of rawTokens) {
    if (!stopWords.has(token) && !unique.includes(token)) {
      unique.push(token);
    }
  }
  return unique;
}

function scoreKeywordOverlap(haystack: string, keywords: string[]): number {
  const normalized = normalizeTurkish(haystack);
  let score = 0;
  for (const kw of keywords) {
    if (normalized.includes(kw)) {
      score += 2;
    }
  }
  return score;
}

function splitIntoRubricClauses(text: string, maxItems = 4): string[] {
  const rawParts = text
    .split(/(?<=[.;])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 18);

  if (rawParts.length >= 2) {
    return rawParts.slice(0, maxItems);
  }
  const commaParts = text
    .split(/,\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 14);
  if (commaParts.length >= 2) {
    return commaParts.slice(0, maxItems);
  }
  return [text.trim()];
}

export function buildTopicStudyPlan(
  chapter: LectureChapter,
  allQuestions: ExamQuestion[],
  allFlashcards: FlashcardItem[]
): TopicStudyPlan {
  const keywords = extractChapterKeywords(chapter);

  // 1. Warmup previews from critical numbers (top 3 high-yield thresholds)
  const warmupPreviews: WarmupPreviewItem[] = chapter.criticalNumbers
    .slice(0, 3)
    .map((num, idx) => ({
      id: `${chapter.id}-warmup-${idx}`,
      prompt: `${num.label} için klinik kritik eşik / hedef değer nedir?`,
      answer: num.value,
      clinicalMeaning: num.note
    }));

  // 2. Active Recall deck (6-10 focused cards synthesized from chapter + matching flashcards)
  const recallCards: ActiveRecallCard[] = [];

  // 2a. Critical numeric thresholds (up to 3)
  chapter.criticalNumbers.slice(0, 3).forEach((num, idx) => {
    recallCards.push({
      id: `${chapter.id}-rc-num-${idx}`,
      sourceLabel: 'Kritik Eşik',
      prompt: `${num.label} için hedef / eşik değer nedir ve klinik önemi neyi gösterir?`,
      hint: `Ünite ${chapter.chapterNumber} · Kritik eşikler tablosundan sayısal kural.`,
      answer: `${num.value} — ${num.note}`,
      keyTakeaway: `${num.label}: ${num.value}`
    });
  });

  // 2b. Red-flag emergencies (up to 2)
  chapter.emergencies.slice(0, 2).forEach((em, idx) => {
    recallCards.push({
      id: `${chapter.id}-rc-em-${idx}`,
      sourceLabel: 'Acil Komplikasyon',
      prompt: `Hastada şu erken bulgular gelişti: "${em.earlySigns}". Hangi acil komplikasyondan şüphelenirsin ve ilk hemşirelik müdahalen nedir?`,
      hint: 'Önce komplikasyonu adlandır, ardından ilk yapılacak güvenli hemşirelik girişimini söyle.',
      answer: `${em.name} — İlk Müdahale: ${em.immediateIntervention}`,
      keyTakeaway: `${em.name}: ${em.immediateIntervention}`
    });
  });

  // 2c. NANDA care plan recall (up to 2)
  chapter.nandaCarePlans.slice(0, 2).forEach((plan, idx) => {
    recallCards.push({
      id: `${chapter.id}-rc-nanda-${idx}`,
      sourceLabel: 'NANDA Bakım Planı',
      prompt: `"${plan.diagnosis}" tanısı için öncelikli hemşirelik girişimlerin ve beklenen sonucun (NOC) nelerdir?`,
      hint: `İlişkili faktör: ${plan.etiology}`,
      answer: `Girişimler: ${plan.interventions.join(' • ')} | Beklenen Sonuç: ${plan.expectedOutcome}`,
      keyTakeaway: plan.expectedOutcome
    });
  });

  // 2d. Seminar prep likely instructor questions (if upcoming week, up to 2)
  if (chapter.seminarPrep) {
    chapter.seminarPrep.likelyInstructorQuestions.slice(0, 2).forEach((qa, idx) => {
      recallCards.push({
        id: `${chapter.id}-rc-sem-${idx}`,
        sourceLabel: `${chapter.seminarPrep!.weekNumber}. Hafta Hoca Sorusu`,
        prompt: qa.question,
        hint: `${chapter.seminarPrep!.instructor} · Sunum değerlendirme odağı.`,
        answer: qa.modelAnswer,
        keyTakeaway: qa.modelAnswer
      });
    });
  }

  // 2e. Top matching flashcards from SURGICAL_FLASHCARDS (up to 2)
  const rankedCards = allFlashcards
    .map((card) => {
      let score = card.categoryId === chapter.categoryId ? 3 : 0;
      score += scoreKeywordOverlap(
        `${card.frontTermOrQuestion} ${card.backConciseAnswer} ${card.backKeyRuleOrNumber}`,
        keywords
      );
      return { card, score };
    })
    .filter((entry) => entry.score >= 5)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  rankedCards.forEach(({ card }) => {
    recallCards.push({
      id: `${chapter.id}-rc-fc-${card.id}`,
      sourceLabel: `Bilgi Kartı · ${card.code}`,
      prompt: card.frontTermOrQuestion,
      hint: card.frontHint,
      answer: card.backConciseAnswer,
      keyTakeaway: card.backKeyRuleOrNumber
    });
  });

  // 3. Classic Exam Questions (Stage 4)
  const classicQuestions: StudyClassicQuestion[] = [];

  const CHAPTER_PINNED_QUESTION_IDS: Record<string, string[]> = {
    'konu-amputasyon-cerrahisi': ['fnl-amp-01', 'fnl-amp-02', 'orto-03'],
    'konu-anevrizma-damar-cerrahisi': ['fnl-anv-01', 'fnl-anv-02', 'kard-06'],
    'konu-total-kalca-protezi': ['fnl-tkp-01', 'fnl-tkp-02', 'fnl-tkp-03', 'orto-01'],
    'konu-damar-cerrahisi-pah-aso': ['kard-08'],
    'konu-total-diz-protezi': ['orto-02'],
    'konu-skolyoz-omurga-cerrahisi': ['cocuk-01', 'cocuk-02', 'noro-03'],
    'konu-kalp-kapak-cerrahisi': ['kard-01', 'kard-02', 'kard-03']
  };
  const pinnedIds = new Set(CHAPTER_PINNED_QUESTION_IDS[chapter.id] ?? []);

  // 3a. Match real rubric-bearing questions from EXAM_QUESTIONS
  const rankedQuestions = allQuestions
    .filter((q) => q.rubricItems.length > 0)
    .map((q) => {
      let score = q.categoryId === chapter.categoryId ? 4 : 0;
      if (pinnedIds.has(q.id)) {
        score += 30;
      }
      if (chapter.examPeriod !== 'ortak' && q.sourceType === 'vize_sunum' && chapter.examPeriod === 'vize') {
        score += 1;
      }
      if (chapter.examPeriod !== 'ortak' && q.sourceType === 'final_sunum' && chapter.examPeriod === 'final') {
        score += 2;
      }
      score += scoreKeywordOverlap(
        `${q.title} ${q.subCategory} ${q.caseContext ?? ''} ${q.questionText} ${q.officialAnswer}`,
        keywords
      );
      return { q, score };
    })
    .filter((entry) => entry.score >= 6)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  rankedQuestions.forEach(({ q }) => {
    const totalPoints = q.rubricItems.reduce((sum, item) => sum + item.points, 0) || q.points;
    classicQuestions.push({
      id: `${chapter.id}-classic-bank-${q.id}`,
      code: q.code,
      sourceLabel:
        q.sourceType === 'vize_sunum'
          ? 'Vize Sunumu Klasik Soru'
          : q.sourceType === 'final_sunum'
            ? 'Final Sunumu Klasik Soru'
            : 'Çıkma İhtimali Yüksek Klasik',
      title: q.title,
      caseContext: q.caseContext,
      prompt: q.questionText,
      modelAnswer: q.officialAnswer,
      examTip: q.explanation,
      totalPoints,
      rubricItems: q.rubricItems.map((r) => ({
        id: r.id,
        criteria: r.criteria,
        points: r.points
      })),
      linkedBankQuestionId: q.id
    });
  });

  // 3b. Add seminarPrep instructor questions as structured classic exam prompts (especially for Weeks 11-15)
  if (chapter.seminarPrep && classicQuestions.length < 3) {
    const needed = 3 - classicQuestions.length;
    chapter.seminarPrep.likelyInstructorQuestions.slice(0, needed).forEach((qa, idx) => {
      const clauses = splitIntoRubricClauses(qa.modelAnswer, 3);
      const ptsPerClause = clauses.length === 1 ? 10 : clauses.length === 2 ? 5 : 3;
      const rubricItems = clauses.map((c, cIdx) => ({
        id: `${chapter.id}-sem-cl-${idx}-r${cIdx}`,
        criteria: c,
        points: cIdx === clauses.length - 1 && clauses.length === 3 ? 4 : ptsPerClause
      }));
      const totalPoints = rubricItems.reduce((acc, r) => acc + r.points, 0);

      classicQuestions.push({
        id: `${chapter.id}-classic-sem-${idx}`,
        code: `H${chapter.seminarPrep!.weekNumber}-K${idx + 1}`,
        sourceLabel: `${chapter.seminarPrep!.weekNumber}. Hafta Olası Klasik / Sözlü Soru`,
        title: `${chapter.shortTitle} · Klinik Muhakeme Sorusu ${idx + 1}`,
        prompt: qa.question,
        modelAnswer: qa.modelAnswer,
        examTip: `${chapter.seminarPrep!.instructor} değerlendirme odağı: Sayısal eşikleri, öncelik sırasını ve gerekçeyi maddeler halinde yaz.`,
        totalPoints,
        rubricItems
      });
    });
  }

  // 3c. Guarantee at least 2 structured classic questions for EVERY chapter via NANDA + Emergency synthesis
  if (classicQuestions.length < 2 && chapter.emergencies.length > 0) {
    const em = chapter.emergencies[0];
    const nanda = chapter.nandaCarePlans[0];
    const rubricItems: StudyClassicRubricItem[] = [
      {
        id: `${chapter.id}-synth-em-r1`,
        criteria: `Komplikasyonu doğru adlandırma (${em.name}) ve en az 2 erken belirtiyi yazma (${em.earlySigns})`,
        points: 4
      },
      {
        id: `${chapter.id}-synth-em-r2`,
        criteria: `İlk öncelikli hemşirelik müdahalesini eksiksiz açıklama (${em.immediateIntervention})`,
        points: 4
      },
      {
        id: `${chapter.id}-synth-em-r3`,
        criteria: nanda
          ? `Uygun NANDA tanısı (${nanda.diagnosis}) ve izlem / değerlendirme ölçütünü (${nanda.expectedOutcome}) ekleme`
          : `Vital bulgu izlemi ve hekime bildirim basamağını ekleme`,
        points: 2
      }
    ];
    classicQuestions.push({
      id: `${chapter.id}-classic-synth-em`,
      code: `U${chapter.chapterNumber}-K1`,
      sourceLabel: 'Ünite Klasik Vaka Senaryosu',
      title: `${chapter.shortTitle} · Komplikasyon ve Öncelikli Bakım`,
      prompt: `${chapter.shortTitle} sonrası izlenen bir hastada "${em.earlySigns}" bulguları geliştiğinde hangi komplikasyonu düşünürsünüz? İlk acil hemşirelik girişimlerinizi ve bakım önceliklerinizi maddeler halinde yazınız.`,
      modelAnswer: `Olası Komplikasyon: ${em.name}. Acil Müdahale: ${em.immediateIntervention}${
        nanda ? ` İlgili NANDA Tanısı: ${nanda.diagnosis} (${nanda.etiology}). Hedef: ${nanda.expectedOutcome}` : ''
      }`,
      examTip: chapter.examTips[0] ?? 'Klasik sınavda önce acil bulguyu, sonra ilk hemşirelik müdahalesini maddeli yaz.',
      totalPoints: 10,
      rubricItems
    });
  }

  if (classicQuestions.length < 2 && chapter.nandaCarePlans.length > 0) {
    const plan = chapter.nandaCarePlans[0];
    const rubricItems: StudyClassicRubricItem[] = [
      {
        id: `${chapter.id}-synth-nanda-r1`,
        criteria: `Doğru NANDA hemşirelik tanısı ve etiyolojik faktör (${plan.diagnosis} — ${plan.etiology})`,
        points: 3
      },
      {
        id: `${chapter.id}-synth-nanda-r2`,
        criteria: `Öncelikli hemşirelik girişimlerinden en az 2 tanesini gerekçesiyle yazma (${plan.interventions.slice(0, 2).join('; ')})`,
        points: 5
      },
      {
        id: `${chapter.id}-synth-nanda-r3`,
        criteria: `Ölçülebilir beklenen hasta sonucunu (NOC) belirtme (${plan.expectedOutcome})`,
        points: 2
      }
    ];
    classicQuestions.push({
      id: `${chapter.id}-classic-synth-nanda`,
      code: `U${chapter.chapterNumber}-K2`,
      sourceLabel: 'NANDA Bakım Planı Klasik Sorusu',
      title: `${chapter.shortTitle} · Hemşirelik Bakım Planı`,
      prompt: `${chapter.shortTitle} geçiren bir hasta için "${plan.diagnosis}" tanısına yönelik bakım planını (ilişkili faktör, öncelikli hemşirelik girişimleri ve beklenen sonuç) yazınız.`,
      modelAnswer: `Tanı: ${plan.diagnosis} (${plan.etiology}). Girişimler: ${plan.interventions.join(' • ')}. Beklenen Sonuç: ${plan.expectedOutcome}`,
      examTip: 'Bakım planı sorularında Tanı + Etiyoloji + En az 3 somut girişim + Ölçülebilir sonuç (NOC) sırasını koru.',
      totalPoints: 10,
      rubricItems
    });
  }

  return {
    chapter,
    warmupPreviews,
    recallCards,
    classicQuestions
  };
}

export function computeStudyModeProgress(
  plan: TopicStudyPlan,
  progress: ChapterStudyProgress
): StudyProgressMetrics {
  // Stage 1: Warmup (confidence + checked objectives + warmup previews)
  const totalWarmupUnits =
    1 + plan.chapter.learningObjectives.length + plan.warmupPreviews.length;
  const doneWarmupUnits =
    (progress.initialConfidence !== null ? 1 : 0) +
    Math.min(progress.checkedObjectiveIndices.length, plan.chapter.learningObjectives.length) +
    Math.min(progress.revealedWarmupIds.length, plan.warmupPreviews.length);
  const warmupPercent =
    totalWarmupUnits > 0 ? Math.round((doneWarmupUnits / totalWarmupUnits) * 100) : 100;
  const isWarmupDone =
    progress.initialConfidence !== null &&
    (progress.checkedObjectiveIndices.length >= Math.min(2, plan.chapter.learningObjectives.length) ||
      progress.revealedWarmupIds.length >= Math.min(2, plan.warmupPreviews.length));

  // Stage 2: Lecture (sections + numbers + nanda + emergencies)
  const totalLectureUnits = plan.chapter.sections.length + 3;
  const validSectionIds = new Set(plan.chapter.sections.map((s) => s.id));
  const doneSections = progress.completedSectionIds.filter((id) => validSectionIds.has(id)).length;
  const doneLectureUnits =
    doneSections +
    (progress.includeNumbersReviewed ? 1 : 0) +
    (progress.includeNandaReviewed ? 1 : 0) +
    (progress.includeEmergenciesReviewed ? 1 : 0);
  const lecturePercent =
    totalLectureUnits > 0 ? Math.round((doneLectureUnits / totalLectureUnits) * 100) : 100;
  const isLectureDone =
    doneSections >= plan.chapter.sections.length && lecturePercent >= 75;

  // Stage 3: Active Recall (cards + quickCheck)
  const totalRecallCount = plan.recallCards.length;
  let masteredRecallCount = 0;
  let partialRecallCount = 0;
  let againRecallCount = 0;

  for (const card of plan.recallCards) {
    const rating = progress.recallRatings[card.id];
    if (rating === 'mastered') masteredRecallCount += 1;
    else if (rating === 'partial') partialRecallCount += 1;
    else if (rating === 'again') againRecallCount += 1;
  }

  const ratedCount = masteredRecallCount + partialRecallCount + againRecallCount;
  const recallTotalSteps = totalRecallCount + 1; // +1 for quickCheck
  const recallDoneSteps = ratedCount + (progress.quickCheckAnswerIndex !== null ? 1 : 0);
  const recallPercent =
    recallTotalSteps > 0 ? Math.round((recallDoneSteps / recallTotalSteps) * 100) : 100;
  const recallAccuracyPercent =
    ratedCount > 0
      ? Math.round(((masteredRecallCount + partialRecallCount * 0.5) / ratedCount) * 100)
      : 0;
  const isRecallDone = ratedCount >= totalRecallCount && totalRecallCount > 0;

  // Stage 4: Classic Exam Prep
  let classicEarnedPoints = 0;
  let classicMaxPoints = 0;
  let evaluatedClassicCount = 0;

  for (const cq of plan.classicQuestions) {
    classicMaxPoints += cq.totalPoints;
    const checkedIds = progress.classicCheckedRubrics[cq.id] ?? [];
    const validMap = new Map(cq.rubricItems.map((r) => [r.id, r.points]));
    let qEarned = 0;
    for (const rId of checkedIds) {
      qEarned += validMap.get(rId) ?? 0;
    }
    classicEarnedPoints += Math.min(qEarned, cq.totalPoints);
    if (progress.classicRevealedIds.includes(cq.id) || checkedIds.length > 0) {
      evaluatedClassicCount += 1;
    }
  }

  const classicPercent =
    plan.classicQuestions.length > 0
      ? Math.round((evaluatedClassicCount / plan.classicQuestions.length) * 100)
      : 100;
  const classicScorePercent =
    classicMaxPoints > 0 ? Math.round((classicEarnedPoints / classicMaxPoints) * 100) : 0;
  const isClassicDone =
    plan.classicQuestions.length > 0 && evaluatedClassicCount >= plan.classicQuestions.length;

  const completedStagesCount = [
    isWarmupDone,
    isLectureDone,
    isRecallDone,
    isClassicDone
  ].filter(Boolean).length;

  const overallPercent = Math.round(
    warmupPercent * 0.15 +
      lecturePercent * 0.35 +
      recallPercent * 0.25 +
      classicPercent * 0.25
  );

  const isFullyCompleted = completedStagesCount === 4 || overallPercent >= 95;

  return {
    warmupPercent,
    lecturePercent,
    recallPercent,
    classicPercent,
    overallPercent,
    completedStagesCount,
    isWarmupDone,
    isLectureDone,
    isRecallDone,
    isClassicDone,
    isFullyCompleted,
    masteredRecallCount,
    partialRecallCount,
    againRecallCount,
    totalRecallCount,
    recallAccuracyPercent,
    classicEarnedPoints,
    classicMaxPoints,
    classicScorePercent
  };
}

export function getMotivationFeedback(
  stage: StudyStageId,
  metrics: StudyProgressMetrics,
  recallStreak: number,
  completedTopicsCount: number,
  totalTopicsCount: number
): MotivationFeedback {
  if (metrics.isFullyCompleted) {
    return {
      headline: 'Üniteyi 4 Aşamada Eksiksiz Tamamladın',
      message: `Aktif geri çağırma ve klasik rubrik pratiği bitti. Toplam ${completedTopicsCount} / ${totalTopicsCount} konuda tam çalışma döngüsünü tamamladın.`,
      tone: 'complete'
    };
  }

  if (stage === 'recall' && recallStreak >= 3) {
    return {
      headline: `Üst Üste ${recallStreak} Doğru Hatırlama`,
      message:
        'Çok iyi gidiyorsun! Bilgileri bakmadan geri çağırmak sınav anında hatırlama hızını kalıcı olarak artırır.',
      tone: 'streak'
    };
  }

  if (stage === 'recall' && metrics.againRecallCount >= 2) {
    return {
      headline: 'Eksikleri Şimdi Yakalamak Büyük Kazanç',
      message:
        'Zorlandığın kartları tekrar listesine aldık. Sınavdan önce bu noktaları fark etmek doğrudan puan kurtarır.',
      tone: 'support'
    };
  }

  if (stage === 'warmup') {
    if (metrics.warmupPercent >= 60) {
      return {
        headline: 'Zihnin Konuya Hazır',
        message:
          'Ön hazırlık hedeflerini ve kritik eşikleri gördün; şimdi adım adım konu anlatımına geçip detayları yerleştirebilirsin.',
        tone: 'progress'
      };
    }
    return {
      headline: 'Odaklı Başlangıç Adımı',
      message:
        'Önce mevcut hakimiyetini işaretle ve kritik eşiklere göz at; beynin okuma sırasında en önemli bilgileri otomatik ayıracaktır.',
      tone: 'neutral'
    };
  }

  if (stage === 'lecture') {
    if (metrics.lecturePercent >= 70) {
      return {
        headline: 'Konu Anlatımında Son Düzlük',
        message: `Bölümlerin %${metrics.lecturePercent} kadarını tamamladın. Bitirdiğinde aktif geri çağırma ile kalıcı belleğe kilitleyeceğiz.`,
        tone: 'progress'
      };
    }
    return {
      headline: 'Adım Adım İlerle, Gerekirse Sesli Dinle',
      message:
        'Her bölümü bitirdikçe "Anladım" olarak işaretle; uzun bölümleri Gemini 3.8 TTS ile dinleyerek yorulmadan tekrar edebilirsin.',
      tone: 'neutral'
    };
  }

  if (stage === 'recall') {
    return {
      headline: 'Aktif Geri Çağırma Aşaması',
      message:
        'Cevabı açmadan önce en az 3 saniye zihninden yanıt üretmeye çalış — en güçlü öğrenme tam o anda gerçekleşir.',
      tone: 'progress'
    };
  }

  // stage === 'classic'
  if (metrics.classicScorePercent >= 80 && metrics.classicPercent > 0) {
    return {
      headline: `Klasik Sınav Performansı Güçlü (%${metrics.classicScorePercent})`,
      message:
        'Rubrik kriterlerinin büyük çoğunluğunu yakaladın. Sayısal eşikleri ve bakım gerekçelerini maddeli yazma alışkanlığını koru.',
      tone: 'streak'
    };
  }

  return {
    headline: 'Son Aşama: Klasik Sınav Provası',
    message:
      'Soruyu okuduktan sonra anahtar kelimeleri ve sayısal eşikleri maddeli yaz, ardından resmi rubrikle kendi puanını ölç.',
    tone: 'progress'
  };
}
