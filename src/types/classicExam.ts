import { CategoryId, ExamPeriodFilter } from './exam';

export type ClassicQuestionFocus =
  | 'vaka_analizi'
  | 'nanda_bakim_plani'
  | 'ilac_guvenlik'
  | 'acil_mudahale'
  | 'taburculuk_egitimi'
  | 'kanita_dayali';

export interface ClassicRubricPoint {
  id: string;
  label: string;
  points: number;
}

export interface ClassicExamQuestion {
  id: string;
  code: string;
  focus: ClassicQuestionFocus;
  focusLabel: string;
  points: number;
  title: string;
  questionPrompt: string;
  modelAnswer: string[];
  rubricCriteria: ClassicRubricPoint[];
  examPitfall: string;
}

export interface ClassicExamCase {
  id: string;
  weekNumber: number;
  weekLabel: string;
  dateLabel: string;
  examPeriod: 'vize' | 'final';
  categoryId: CategoryId;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  patientTag: string;
  isDraft?: boolean;
  linkedModuleId?: string;
  linkedLectureId?: string;
  caseVignette: string;
  keyExamFocus: string[];
  questions: ClassicExamQuestion[];
}

export type ClassicExamPdfScope =
  | 'single_case'
  | 'vize_all'
  | 'final_all'
  | 'all';

export type ClassicExamPdfAnswerMode =
  | 'with_solutions'
  | 'blank_exam_sheet'
  | 'solutions_at_end';

export interface ClassicExamFilterOptions {
  examPeriod?: ExamPeriodFilter;
  searchQuery?: string;
}

export interface ClassicCaseScoreSummary {
  caseId: string;
  earnedPoints: number;
  maxPoints: number;
  answeredQuestionsCount: number;
  totalQuestionsCount: number;
  percentage: number;
}

export interface OverallClassicRehearsalStats {
  totalCases: number;
  totalQuestions: number;
  answeredQuestions: number;
  writtenDraftsCount: number;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
}
