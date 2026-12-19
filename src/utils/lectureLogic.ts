import { CategoryId, ExamPeriodFilter } from '../types/exam';
import { LectureChapter } from '../types/lecture';
import { normalizeTurkish } from './examLogic';

export interface LectureFilterCriteria {
  examPeriod?: ExamPeriodFilter;
  categoryId?: CategoryId | 'all';
  searchQuery?: string;
  upcomingOnly?: boolean;
}

export function matchesLecturePeriod(
  lecturePeriod: LectureChapter['examPeriod'],
  filter: ExamPeriodFilter
): boolean {
  if (filter === 'all') return true;
  if (lecturePeriod === 'ortak') return true;
  return lecturePeriod === filter;
}

export function filterLectureChapters(
  chapters: LectureChapter[],
  criteria: LectureFilterCriteria
): LectureChapter[] {
  const period = criteria.examPeriod ?? 'all';
  const categoryId = criteria.categoryId ?? 'all';
  const upcomingOnly = Boolean(criteria.upcomingOnly);
  const query = normalizeTurkish(criteria.searchQuery ?? '').trim();
  const tokens = query ? query.split(/\s+/).filter(Boolean) : [];

  return chapters.filter((ch) => {
    if (upcomingOnly && !ch.seminarPrep) {
      return false;
    }

    if (!matchesLecturePeriod(ch.examPeriod, period)) {
      return false;
    }

    if (categoryId !== 'all' && ch.categoryId !== categoryId) {
      return false;
    }

    if (tokens.length > 0) {
      const searchable = normalizeTurkish(
        [
          ch.chapterNumber,
          ch.title,
          ch.shortTitle,
          ch.subtitle,
          ch.weekLabel,
          ch.categoryLabel,
          ...ch.learningObjectives,
          ...ch.sections.map((s) =>
            [
              s.title,
              s.summary,
              ...s.keyPoints,
              s.clinicalNote ?? '',
              s.comparisonTable
                ? [
                    s.comparisonTable.title,
                    ...s.comparisonTable.headers,
                    ...s.comparisonTable.rows.flat()
                  ].join(' ')
                : ''
            ].join(' ')
          ),
          ...ch.criticalNumbers.map((c) => `${c.label} ${c.value} ${c.note}`),
          ...ch.nandaCarePlans.map(
            (n) => `${n.diagnosis} ${n.etiology} ${n.interventions.join(' ')}`
          ),
          ...ch.emergencies.map(
            (e) =>
              `${e.name} ${e.earlySigns} ${e.lateSigns ?? ''} ${e.immediateIntervention}`
          ),
          ...ch.examTips,
          ...(ch.seminarPrep
            ? [
                `${ch.seminarPrep.weekNumber}. hafta`,
                ch.seminarPrep.dateLabel,
                ch.seminarPrep.instructor,
                ch.seminarPrep.presenters,
                ch.seminarPrep.seminarFocus,
                ...ch.seminarPrep.mustWatchInPresentation,
                ...ch.seminarPrep.expectedCaseDrugs,
                ...ch.seminarPrep.assessmentScales,
                ...ch.seminarPrep.likelyInstructorQuestions.map(
                  (qa) => `${qa.question} ${qa.modelAnswer}`
                )
              ]
            : [])
        ].join(' ')
      );

      if (!tokens.every((token) => searchable.includes(token))) {
        return false;
      }
    }

    return true;
  });
}

export function computeLectureProgress(
  chapters: LectureChapter[],
  completedIds: string[]
) {
  const validSet = new Set(chapters.map((c) => c.id));
  const completedCount = completedIds.filter((id) => validSet.has(id)).length;
  const totalCount = chapters.length;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    completedCount,
    totalCount,
    percentage
  };
}

export function getAdjacentLectures(
  chapters: LectureChapter[],
  currentId: string
): { prev: LectureChapter | null; next: LectureChapter | null } {
  const idx = chapters.findIndex((c) => c.id === currentId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? chapters[idx - 1] : null,
    next: idx < chapters.length - 1 ? chapters[idx + 1] : null
  };
}
