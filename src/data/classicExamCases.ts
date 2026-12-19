import { ClassicExamCase } from '../types/classicExam';
import { VIZE_CLASSIC_EXAM_CASES } from './classicExamCasesVize';
import { FINAL_CLASSIC_EXAM_CASES } from './classicExamCasesFinal';

export const CLASSIC_EXAM_CASES: ClassicExamCase[] = [
  ...VIZE_CLASSIC_EXAM_CASES,
  ...FINAL_CLASSIC_EXAM_CASES
];
