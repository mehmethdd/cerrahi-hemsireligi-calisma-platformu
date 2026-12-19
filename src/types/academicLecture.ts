import { CategoryId } from './exam';

export type AcademicSourceType =
  | 'ders_kitabi'
  | 'kilavuz'
  | 'derleme_makale'
  | 'etik_standart';

export interface AcademicReference {
  id: number;
  citation: string;
  sourceType: AcademicSourceType;
  year: number;
}

export interface AcademicStructuredPoint {
  term: string;
  detail: string;
  citationIds: number[];
}

export interface AcademicComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface AcademicSection {
  id: string;
  heading: string;
  paragraphs: string[];
  structuredPoints: AcademicStructuredPoint[];
  comparisonTable?: AcademicComparisonTable;
}

export interface EvidenceRecommendation {
  recommendation: string;
  evidenceLevel: string;
  sourceShort: string;
  citationId: number;
}

export interface AcademicNursingProcess {
  domain: string;
  nandaDiagnosis: string;
  nocOutcome: string;
  nicInterventions: string[];
  rationale: string;
  citationId: number;
}

export interface AcademicClinicalParameter {
  parameter: string;
  referenceRange: string;
  pathologicalThreshold: string;
  physiologicalRationale: string;
}

export interface AcademicLectureWeek {
  id: string;
  weekNumber: number;
  weekLabel: string;
  dateLabel: string;
  examPeriod: 'vize' | 'final';
  categoryId: CategoryId;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  abstract: string;
  estimatedReadMinutes: number;
  keywords: string[];
  sections: AcademicSection[];
  evidenceRecommendations: EvidenceRecommendation[];
  nursingProcess: AcademicNursingProcess[];
  clinicalParameters: AcademicClinicalParameter[];
  references: AcademicReference[];
}
