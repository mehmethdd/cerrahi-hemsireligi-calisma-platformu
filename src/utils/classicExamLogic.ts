import {
  ClassicCaseScoreSummary,
  ClassicExamCase,
  ClassicExamFilterOptions,
  ClassicExamQuestion,
  OverallClassicRehearsalStats
} from '../types/classicExam';
import { normalizeTurkish } from './examLogic';

export function getClassicCaseMaxPoints(examCase: ClassicExamCase): number {
  return examCase.questions.reduce((sum, q) => sum + q.points, 0);
}

export function computeClassicQuestionScore(
  question: ClassicExamQuestion,
  checkedRubricIds: string[] = []
): { earnedPoints: number; maxPoints: number; percentage: number } {
  const checkedSet = new Set(checkedRubricIds);
  const earnedPoints = question.rubricCriteria.reduce(
    (sum, item) => (checkedSet.has(item.id) ? sum + item.points : sum),
    0
  );
  const maxPoints = question.points;
  const clamped = Math.min(earnedPoints, maxPoints);
  const percentage = maxPoints > 0 ? Math.round((clamped / maxPoints) * 100) : 0;
  return { earnedPoints: clamped, maxPoints, percentage };
}

export function computeClassicCaseScore(
  examCase: ClassicExamCase,
  checkedRubricsByQuestion: Record<string, string[]>
): ClassicCaseScoreSummary {
  let earnedPoints = 0;
  let maxPoints = 0;
  let answeredQuestionsCount = 0;

  for (const q of examCase.questions) {
    const checked = checkedRubricsByQuestion[q.id] ?? [];
    const score = computeClassicQuestionScore(q, checked);
    earnedPoints += score.earnedPoints;
    maxPoints += score.maxPoints;
    if (checked.length > 0) {
      answeredQuestionsCount += 1;
    }
  }

  const percentage = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  return {
    caseId: examCase.id,
    earnedPoints,
    maxPoints,
    answeredQuestionsCount,
    totalQuestionsCount: examCase.questions.length,
    percentage
  };
}

export function computeOverallClassicRehearsalStats(
  cases: ClassicExamCase[],
  checkedRubricsByQuestion: Record<string, string[]>,
  writtenDraftsByQuestion: Record<string, string>
): OverallClassicRehearsalStats {
  let totalQuestions = 0;
  let answeredQuestions = 0;
  let writtenDraftsCount = 0;
  let earnedPoints = 0;
  let maxPoints = 0;

  for (const c of cases) {
    const summary = computeClassicCaseScore(c, checkedRubricsByQuestion);
    totalQuestions += summary.totalQuestionsCount;
    answeredQuestions += summary.answeredQuestionsCount;
    earnedPoints += summary.earnedPoints;
    maxPoints += summary.maxPoints;

    for (const q of c.questions) {
      if ((writtenDraftsByQuestion[q.id] ?? '').trim().length >= 10) {
        writtenDraftsCount += 1;
      }
    }
  }

  return {
    totalCases: cases.length,
    totalQuestions,
    answeredQuestions,
    writtenDraftsCount,
    earnedPoints,
    maxPoints,
    percentage: maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0
  };
}

export function filterClassicExamCases(
  cases: ClassicExamCase[],
  options: ClassicExamFilterOptions = {}
): ClassicExamCase[] {
  const period = options.examPeriod ?? 'all';
  const query = normalizeTurkish(options.searchQuery ?? '').trim();

  return cases.filter((c) => {
    if (period !== 'all' && c.examPeriod !== period) {
      return false;
    }
    if (!query) return true;

    const haystack = normalizeTurkish(
      [
        `${c.weekNumber}. hafta`,
        c.title,
        c.shortTitle,
        c.patientTag,
        c.categoryLabel,
        c.caseVignette,
        ...c.keyExamFocus,
        ...c.questions.flatMap((q) => [
          q.code,
          q.title,
          q.questionPrompt,
          ...q.modelAnswer
        ])
      ].join(' ')
    );

    return query
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => haystack.includes(term));
  });
}

export function formatExamTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
