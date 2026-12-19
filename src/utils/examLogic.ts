import {
  CategoryId,
  CategoryMeta,
  CategoryStat,
  ExamPeriod,
  ExamPeriodFilter,
  ExamQuestion,
  QuestionFormat,
  QuestionSourceType,
  UserAnswerRecord
} from '../types/exam';

export interface QuestionFilterOptions {
  categoryId?: CategoryId | 'all';
  format?: QuestionFormat | 'all';
  sourceType?: QuestionSourceType | 'all';
  examPeriod?: ExamPeriodFilter;
  status?: 'all' | 'unsolved' | 'correct' | 'needs_review' | 'bookmarked';
  searchQuery?: string;
}

export function normalizeTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/î/g, 'i')
    .replace(/â/g, 'a');
}

export function getQuestionExamPeriod(question: ExamQuestion): ExamPeriod {
  if (question.examPeriod) {
    return question.examPeriod;
  }

  if (question.sourceType === 'final_sunum') {
    return 'final';
  }
  if (question.sourceType === 'vize_sunum') {
    return 'vize';
  }

  const normalizedSource = normalizeTurkish(question.examSource);
  const normalizedTitle = normalizeTurkish(question.title);

  const hasFinalMention =
    normalizedSource.includes('final') || normalizedSource.includes('butunleme');
  const hasMidtermMention = normalizedSource.includes('ara sinav');
  const isFinalCurriculumTopic =
    normalizedTitle.includes('amputasyon') ||
    normalizedTitle.includes('anevrizma') ||
    normalizedTitle.includes('mitral kapak') ||
    normalizedTitle.includes('mekanik kapak') ||
    normalizedTitle.includes('kalp kapak') ||
    normalizedTitle.includes('buerger') ||
    normalizedTitle.includes('periferik arter') ||
    normalizedTitle.includes('kalca protez') ||
    normalizedTitle.includes('diz protez') ||
    normalizedTitle.includes('skolyoz');

  if (isFinalCurriculumTopic) {
    return hasMidtermMention ? 'ortak' : 'final';
  }
  if (hasFinalMention && hasMidtermMention) {
    return 'ortak';
  }
  if (hasFinalMention) {
    return 'final';
  }
  if (hasMidtermMention) {
    return 'vize';
  }

  return 'ortak';
}

export function matchesExamPeriod(
  period: ExamPeriod,
  filter?: ExamPeriodFilter
): boolean {
  if (!filter || filter === 'all') return true;
  if (period === 'ortak') return true;
  return period === filter;
}

export function getExamPeriodLabel(period: ExamPeriod): string {
  if (period === 'final') return 'FİNAL KONUSU';
  if (period === 'vize') return 'VİZE KONUSU';
  return 'VİZE + FİNAL ORTAK';
}

export function filterQuestions(
  questions: ExamQuestion[],
  filters: QuestionFilterOptions,
  userAnswers: Record<string, UserAnswerRecord> = {},
  bookmarkedIds: string[] = []
): ExamQuestion[] {
  const query = filters.searchQuery ? normalizeTurkish(filters.searchQuery.trim()) : '';
  const bookmarkSet = new Set(bookmarkedIds);

  return questions.filter((q) => {
    if (filters.categoryId && filters.categoryId !== 'all' && q.categoryId !== filters.categoryId) {
      return false;
    }

    if (filters.format && filters.format !== 'all' && q.questionFormat !== filters.format) {
      return false;
    }

    if (filters.sourceType && filters.sourceType !== 'all') {
      const qSource: QuestionSourceType = q.sourceType ?? 'cikmis_sinav';
      if (qSource !== filters.sourceType) {
        return false;
      }
    }

    if (filters.examPeriod && filters.examPeriod !== 'all') {
      const period = getQuestionExamPeriod(q);
      if (!matchesExamPeriod(period, filters.examPeriod)) {
        return false;
      }
    }

    if (filters.status && filters.status !== 'all') {
      const record = userAnswers[q.id];
      if (filters.status === 'unsolved' && record) {
        return false;
      }
      if (filters.status === 'correct' && (!record || !record.isCorrect)) {
        return false;
      }
      if (filters.status === 'needs_review' && (!record || record.isCorrect)) {
        return false;
      }
      if (filters.status === 'bookmarked' && !bookmarkSet.has(q.id)) {
        return false;
      }
    }

    if (query.length > 0) {
      const tokens = query.split(/\s+/).filter(Boolean);
      const searchable = normalizeTurkish(
        [
          q.code,
          q.title,
          q.subCategory,
          q.questionText,
          q.caseContext ?? '',
          q.officialAnswer,
          q.explanation,
          q.options.map((o) => o.text).join(' '),
          q.rubricItems.map((r) => r.criteria).join(' '),
          q.keywords.join(' ')
        ].join(' ')
      );
      if (!tokens.every((token) => searchable.includes(token))) {
        return false;
      }
    }

    return true;
  });
}

export function evaluateMultipleChoice(
  question: ExamQuestion,
  selectedOptionId: 'a' | 'b' | 'c' | 'd' | 'e'
): { isCorrect: boolean; earnedPoints: number; maxPoints: number } {
  const isCorrect = question.correctOptionId === selectedOptionId;
  return {
    isCorrect,
    earnedPoints: isCorrect ? question.points : 0,
    maxPoints: question.points
  };
}

export function evaluateRubricSelection(
  question: ExamQuestion,
  checkedRubricIds: string[]
): { isCorrect: boolean; earnedPoints: number; maxPoints: number } {
  const checkedSet = new Set(checkedRubricIds);
  const rawPoints = question.rubricItems.reduce((sum, item) => {
    return checkedSet.has(item.id) ? sum + item.points : sum;
  }, 0);

  const earnedPoints = Math.min(question.points, Math.round(rawPoints * 10) / 10);
  const isCorrect = earnedPoints >= question.points * 0.7;

  return {
    isCorrect,
    earnedPoints,
    maxPoints: question.points
  };
}

export function computeCategoryStats(
  questions: ExamQuestion[],
  categories: CategoryMeta[],
  userAnswers: Record<string, UserAnswerRecord>
): CategoryStat[] {
  return categories.map((cat) => {
    const catQuestions = questions.filter((q) => q.categoryId === cat.id);
    const totalQuestions = catQuestions.length;
    const maxPossiblePoints = catQuestions.reduce((acc, q) => acc + q.points, 0);

    let solvedCount = 0;
    let correctCount = 0;
    let partialCount = 0;
    let incorrectCount = 0;
    let earnedPoints = 0;
    let solvedMaxPoints = 0;

    for (const q of catQuestions) {
      const ans = userAnswers[q.id];
      if (!ans) continue;
      solvedCount += 1;
      earnedPoints += ans.earnedPoints;
      solvedMaxPoints += q.points;

      if (ans.isCorrect) {
        correctCount += 1;
      } else if (ans.earnedPoints > 0) {
        partialCount += 1;
      } else {
        incorrectCount += 1;
      }
    }

    const accuracyRate =
      solvedMaxPoints > 0 ? Math.round((earnedPoints / solvedMaxPoints) * 100) : 0;
    const completionRate =
      totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;

    return {
      categoryId: cat.id,
      categoryName: cat.name,
      totalQuestions,
      solvedCount,
      correctCount,
      partialCount,
      incorrectCount,
      earnedPoints: Math.round(earnedPoints * 10) / 10,
      maxPossiblePoints: Math.round(maxPossiblePoints * 10) / 10,
      solvedMaxPoints: Math.round(solvedMaxPoints * 10) / 10,
      accuracyRate,
      completionRate
    };
  });
}

export interface OverallSummary {
  totalQuestions: number;
  solvedCount: number;
  correctCount: number;
  partialCount: number;
  incorrectCount: number;
  earnedPoints: number;
  maxPossiblePoints: number;
  solvedMaxPoints: number;
  overallAccuracyRate: number;
  overallCompletionRate: number;
  strongestCategory: CategoryStat | null;
  weakestCategory: CategoryStat | null;
}

export function computeOverallSummary(stats: CategoryStat[]): OverallSummary {
  const totalQuestions = stats.reduce((s, c) => s + c.totalQuestions, 0);
  const solvedCount = stats.reduce((s, c) => s + c.solvedCount, 0);
  const correctCount = stats.reduce((s, c) => s + c.correctCount, 0);
  const partialCount = stats.reduce((s, c) => s + c.partialCount, 0);
  const incorrectCount = stats.reduce((s, c) => s + c.incorrectCount, 0);
  const earnedPoints = Math.round(stats.reduce((s, c) => s + c.earnedPoints, 0) * 10) / 10;
  const maxPossiblePoints = Math.round(stats.reduce((s, c) => s + c.maxPossiblePoints, 0) * 10) / 10;
  const solvedMaxPoints = Math.round(stats.reduce((s, c) => s + c.solvedMaxPoints, 0) * 10) / 10;

  const overallAccuracyRate =
    solvedMaxPoints > 0 ? Math.round((earnedPoints / solvedMaxPoints) * 100) : 0;
  const overallCompletionRate =
    totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;

  const solvedCategories = stats.filter((c) => c.solvedCount > 0);
  let strongestCategory: CategoryStat | null = null;
  let weakestCategory: CategoryStat | null = null;

  if (solvedCategories.length > 0) {
    const sorted = [...solvedCategories].sort((a, b) => b.accuracyRate - a.accuracyRate);
    strongestCategory = sorted[0];
    weakestCategory = sorted[sorted.length - 1];
  }

  return {
    totalQuestions,
    solvedCount,
    correctCount,
    partialCount,
    incorrectCount,
    earnedPoints,
    maxPossiblePoints,
    solvedMaxPoints,
    overallAccuracyRate,
    overallCompletionRate,
    strongestCategory,
    weakestCategory
  };
}

export interface ClassicAnswerCoach {
  questionId: string;
  totalPoints: number;
  passingPointsThreshold: number;
  criteriaCount: number;
  mustIncludeKeywords: string[];
  extractedNumbers: string[];
  modelEssayBulletLines: string[];
  modelEssayFullText: string;
}

export function buildClassicAnswerCoach(question: ExamQuestion): ClassicAnswerCoach {
  const totalPoints = question.points;
  const passingPointsThreshold = Math.ceil(totalPoints * 0.7 * 10) / 10;
  const criteriaCount = question.rubricItems.length;

  const combinedText = [
    question.officialAnswer,
    ...question.rubricItems.map((r) => r.criteria)
  ].join(' ');

  const numberMatches =
    combinedText.match(
      /(?:[<>≥≤]?\s*\d+(?:[.,–-]\d+)?\s*(?:saat|gün|hafta|dk|dakika|sn|saniye|cmH₂O|cmH2O|mmHg|ml\/saat|cc\/saat|ml\/kg|cm|mm|kg|°C|°|derece|Puan|puan|mEq\/L|mg\/dL|%|\bINR\b))/gi
    ) ?? [];

  const extractedNumbers = Array.from(
    new Set(numberMatches.map((m) => m.trim()))
  ).slice(0, 8);

  const modelEssayBulletLines = question.rubricItems.map(
    (item, index) => `${index + 1}. ${item.criteria} (${item.points} Puan)`
  );

  const modelEssayFullText = question.rubricItems
    .map((item, index) => `${index + 1}) ${item.criteria}`)
    .join('\n');

  return {
    questionId: question.id,
    totalPoints,
    passingPointsThreshold,
    criteriaCount,
    mustIncludeKeywords: question.keywords,
    extractedNumbers,
    modelEssayBulletLines,
    modelEssayFullText
  };
}

