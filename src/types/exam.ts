export type CategoryId =
  | 'kardiyoloji'
  | 'noroloji'
  | 'ortopedi'
  | 'genel_cerrahi'
  | 'kadin_dogum'
  | 'cocuk_cerrahisi';

export type QuestionFormat =
  | 'coktan_secmeli'
  | 'klasik_rubrik'
  | 'tablo_sorusu'
  | 'vaka_analizi';

export type QuestionSourceType = 'cikmis_sinav' | 'vize_sunum' | 'final_sunum';

export type ExamPeriod = 'vize' | 'final' | 'ortak';

export type ExamPeriodFilter = 'all' | 'vize' | 'final';

export interface QuestionOption {
  id: 'a' | 'b' | 'c' | 'd' | 'e';
  text: string;
}

export interface RubricItem {
  id: string;
  criteria: string;
  points: number;
}

export interface ExamQuestion {
  id: string;
  code: string;
  categoryId: CategoryId;
  subCategory: string;
  questionFormat: QuestionFormat;
  sourceType?: QuestionSourceType;
  examPeriod?: ExamPeriod;
  examSource: string;
  pdfPages: number[];
  points: number;
  caseContext?: string;
  title: string;
  questionText: string;
  options: QuestionOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd' | 'e';
  explanation: string;
  officialAnswer: string;
  rubricItems: RubricItem[];
  keywords: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  clinicalScope: string;
}

export interface UserAnswerRecord {
  questionId: string;
  mode: 'test' | 'rubrik';
  selectedOptionId?: 'a' | 'b' | 'c' | 'd' | 'e';
  isCorrect: boolean;
  earnedPoints: number;
  maxPoints: number;
  checkedRubricIds?: string[];
  userNotes?: string;
  answeredAt: string;
}

export interface CategoryStat {
  categoryId: CategoryId;
  categoryName: string;
  totalQuestions: number;
  solvedCount: number;
  correctCount: number;
  partialCount: number;
  incorrectCount: number;
  earnedPoints: number;
  maxPossiblePoints: number;
  solvedMaxPoints: number;
  accuracyRate: number;
  completionRate: number;
}

export interface PresentationDrug {
  name: string;
  activeIngredient: string;
  group: string;
  indication: string;
  mechanism: string;
  sideEffects: string;
  perioperativeRule: string;
}

export interface PresentationDetailedSection {
  heading: string;
  bullets: string[];
}

export interface PresentationCarePlanItem {
  diagnosis: string;
  causeAndSigns: string;
  targetOutcome: string;
  interventions: string[];
}

export interface PresentationModule {
  id: string;
  title: string;
  courseCode: string;
  instructor: string;
  categoryId: CategoryId;
  examPeriod?: 'vize' | 'final';
  isDraft?: boolean;
  draftNotice?: string;
  pdfUrl?: string;
  patientCase: string;
  keyHighlights: string[];
  criticalExamPearls: string[];
  nursingDiagnoses: string[];
  drugs: PresentationDrug[];
  detailedSections: PresentationDetailedSection[];
  carePlanDetails: PresentationCarePlanItem[];
  dischargeEducation: string[];
}

