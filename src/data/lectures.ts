import { LectureChapter } from '../types/lecture';
import { VIZE_LECTURE_CHAPTERS } from './lecturesVize';
import {
  CROSS_EXAM_LECTURE_CHAPTERS,
  FINAL_COMPLETED_LECTURE_CHAPTERS
} from './lecturesFinal';
import { UPCOMING_PRESENTATION_CHAPTERS } from './lecturesUpcoming';

export type {
  LectureChapter,
  LectureSection,
  LectureTable,
  LectureNandaItem,
  LectureEmergencyItem,
  LectureCriticalNumber,
  LectureQuickCheck,
  LectureExamPeriod,
  LectureSeminarPrep,
  LectureInstructorQA
} from '../types/lecture';

export { UPCOMING_PRESENTATION_CHAPTERS };

export const LECTURE_CHAPTERS: LectureChapter[] = [
  ...VIZE_LECTURE_CHAPTERS,
  ...FINAL_COMPLETED_LECTURE_CHAPTERS,
  ...UPCOMING_PRESENTATION_CHAPTERS,
  ...CROSS_EXAM_LECTURE_CHAPTERS
];
