import { AcademicLectureWeek, AcademicSourceType } from '../types/academicLecture';
import { ExamPeriodFilter, CategoryId } from '../types/exam';
import { ACADEMIC_LECTURES_VIZE } from './academicLecturesVize';
import { ACADEMIC_LECTURES_FINAL } from './academicLecturesFinal';

export const ACADEMIC_LECTURE_WEEKS: AcademicLectureWeek[] = [
  ...ACADEMIC_LECTURES_VIZE,
  ...ACADEMIC_LECTURES_FINAL
].sort((a, b) => a.weekNumber - b.weekNumber);

export const ACADEMIC_SOURCE_TYPE_LABELS: Record<AcademicSourceType, string> = {
  ders_kitabi: 'Temel Ders Kitabı',
  kilavuz: 'Klinik Uygulama Kılavuzu',
  derleme_makale: 'Hakemli Derleme / Makale',
  etik_standart: 'Uluslararası Etik Standart'
};

export interface AcademicLectureFilterOptions {
  examPeriod?: ExamPeriodFilter;
  categoryId?: CategoryId | 'all';
  sourceType?: AcademicSourceType | 'all';
  searchQuery?: string;
}

function normalizeTr(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();
}

export function filterAcademicLectures(
  weeks: AcademicLectureWeek[],
  options: AcademicLectureFilterOptions
): AcademicLectureWeek[] {
  const {
    examPeriod = 'all',
    categoryId = 'all',
    sourceType = 'all',
    searchQuery = ''
  } = options;

  const tokens = normalizeTr(searchQuery)
    .split(/\s+/)
    .filter((t) => t.length > 0);

  return weeks.filter((item) => {
    if (examPeriod !== 'all' && item.examPeriod !== examPeriod) {
      return false;
    }

    if (categoryId !== 'all' && item.categoryId !== categoryId) {
      return false;
    }

    if (
      sourceType !== 'all' &&
      !item.references.some((ref) => ref.sourceType === sourceType)
    ) {
      return false;
    }

    if (tokens.length > 0) {
      const haystack = normalizeTr(
        [
          item.weekLabel,
          item.title,
          item.shortTitle,
          item.categoryLabel,
          item.abstract,
          ...item.keywords,
          ...item.sections.flatMap((s) => [
            s.heading,
            ...s.paragraphs,
            ...s.structuredPoints.map((p) => `${p.term} ${p.detail}`)
          ]),
          ...item.evidenceRecommendations.map(
            (e) => `${e.recommendation} ${e.evidenceLevel} ${e.sourceShort}`
          ),
          ...item.nursingProcess.map(
            (n) =>
              `${n.nandaDiagnosis} ${n.nocOutcome} ${n.nicInterventions.join(' ')} ${n.rationale}`
          ),
          ...item.references.map((r) => r.citation)
        ].join(' ')
      );

      if (!tokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }

    return true;
  });
}

export function computeAcademicLectureProgress(
  weeks: AcademicLectureWeek[],
  completedIds: string[]
) {
  const validIdSet = new Set(weeks.map((w) => w.id));
  const uniqueCompleted = Array.from(new Set(completedIds)).filter((id) =>
    validIdSet.has(id)
  );
  const totalCount = weeks.length;
  const completedCount = uniqueCompleted.length;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    completedCount,
    totalCount,
    percentage
  };
}

export function getAdjacentAcademicLectures(
  weeks: AcademicLectureWeek[],
  currentId: string
): { prev: AcademicLectureWeek | null; next: AcademicLectureWeek | null } {
  const idx = weeks.findIndex((w) => w.id === currentId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? weeks[idx - 1] : null,
    next: idx < weeks.length - 1 ? weeks[idx + 1] : null
  };
}

export function getAcademicLectureByWeek(
  weekNumber: number
): AcademicLectureWeek | undefined {
  return ACADEMIC_LECTURE_WEEKS.find((w) => w.weekNumber === weekNumber);
}

export function formatAcademicBibliographyText(
  week: AcademicLectureWeek
): string {
  const header = `${week.weekLabel} — ${week.title} (Akademik Kaynakça)`;
  const lines = week.references.map((ref) => `[${ref.id}] ${ref.citation}`);
  return [header, ...lines].join('\n');
}

export function getAcademicLibraryStats(weeks: AcademicLectureWeek[]) {
  const totalReferences = weeks.reduce((sum, w) => sum + w.references.length, 0);
  const totalGuidelines = weeks.reduce(
    (sum, w) =>
      sum + w.references.filter((r) => r.sourceType === 'kilavuz').length,
    0
  );
  const totalEvidenceItems = weeks.reduce(
    (sum, w) => sum + w.evidenceRecommendations.length,
    0
  );
  const vizeWeeksCount = weeks.filter((w) => w.examPeriod === 'vize').length;
  const finalWeeksCount = weeks.filter((w) => w.examPeriod === 'final').length;

  return {
    totalWeeks: weeks.length,
    vizeWeeksCount,
    finalWeeksCount,
    totalReferences,
    totalGuidelines,
    totalEvidenceItems
  };
}
