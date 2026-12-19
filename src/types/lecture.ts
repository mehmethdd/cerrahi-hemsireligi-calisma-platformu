import { CategoryId } from './exam';

export interface LectureTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface LectureSection {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  clinicalNote?: string;
  comparisonTable?: LectureTable;
}

export interface LectureNandaItem {
  diagnosis: string;
  etiology: string;
  expectedOutcome: string;
  interventions: string[];
}

export interface LectureEmergencyItem {
  name: string;
  earlySigns: string;
  lateSigns?: string;
  immediateIntervention: string;
}

export interface LectureCriticalNumber {
  label: string;
  value: string;
  note: string;
}

export interface LectureQuickCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export interface LectureInstructorQA {
  question: string;
  modelAnswer: string;
}

export interface LectureSeminarPrep {
  weekNumber: number;
  dateLabel: string;
  instructor: string;
  presenters: string;
  seminarFocus: string;
  mustWatchInPresentation: string[];
  expectedCaseDrugs: string[];
  assessmentScales: string[];
  likelyInstructorQuestions: LectureInstructorQA[];
}

export type LectureExamPeriod = 'vize' | 'final' | 'ortak';

export interface LectureChapter {
  id: string;
  chapterNumber: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  examPeriod: LectureExamPeriod;
  weekLabel: string;
  categoryId: CategoryId;
  categoryLabel: string;
  readTimeMinutes: number;
  linkedPresentationId?: string;
  seminarPrep?: LectureSeminarPrep;
  learningObjectives: string[];
  sections: LectureSection[];
  criticalNumbers: LectureCriticalNumber[];
  nandaCarePlans: LectureNandaItem[];
  emergencies: LectureEmergencyItem[];
  examTips: string[];
  quickCheck: LectureQuickCheck;
}
