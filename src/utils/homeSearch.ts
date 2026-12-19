import { PRESENTATION_MODULES } from '../data/presentations';
import { LECTURE_CHAPTERS } from '../data/lectures';
import { SURGICAL_DRUGS_ENCYCLOPEDIA } from '../data/drugsGuide';
import { EXAM_QUESTIONS } from '../data/questions';
import { SURGICAL_FLASHCARDS, getFlashcardExamPeriod } from '../data/flashcards';
import { WEEKLY_SYLLABUS_SUBE1 } from '../data/syllabus';
import { ExamPeriodFilter } from '../types/exam';
import {
  getQuestionExamPeriod,
  matchesExamPeriod,
  normalizeTurkish
} from './examLogic';
import { matchesLecturePeriod } from './lectureLogic';

export type HomeSearchResultType =
  | 'lecture'
  | 'presentation'
  | 'drug'
  | 'question'
  | 'flashcard'
  | 'syllabus';

export interface HomeSearchResult {
  id: string;
  type: HomeSearchResultType;
  typeLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  score: number;
  target: {
    lectureId?: string;
    moduleId?: string;
    drugQuery?: string;
    drugScope?: 'all' | 'vize_vakasi' | 'ortopedi_defteri_ek';
    questionId?: string;
    examPeriod?: ExamPeriodFilter;
    weekNumber?: number;
  };
}

function computeMatchScore(
  tokens: string[],
  primaryField: string,
  secondaryField: string
): number {
  const normPrimary = normalizeTurkish(primaryField);
  const normCombined = normalizeTurkish(`${primaryField} ${secondaryField}`);

  if (!tokens.every((token) => normCombined.includes(token))) {
    return 0;
  }

  let score = 10;
  if (tokens.every((token) => normPrimary.includes(token))) {
    score += 15;
  }
  if (normPrimary.startsWith(tokens[0])) {
    score += 10;
  }
  return score;
}

export function searchHomeResources(
  rawQuery: string,
  examPeriod: ExamPeriodFilter = 'all',
  limit: number = 12
): HomeSearchResult[] {
  const trimmed = rawQuery.trim();
  if (trimmed.length < 2) return [];

  const tokens = normalizeTurkish(trimmed).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const results: HomeSearchResult[] = [];

  // 0. Detailed Lecture Chapters (14 units incl. Weeks 11-15 Seminar Prep)
  for (const ch of LECTURE_CHAPTERS) {
    if (!matchesLecturePeriod(ch.examPeriod, examPeriod)) continue;
    const primary = `${ch.chapterNumber} ${ch.title} ${ch.shortTitle} ${ch.categoryLabel}`;
    const secondary = [
      ch.subtitle,
      ch.weekLabel,
      ...ch.learningObjectives,
      ...ch.sections.map((s) => `${s.title} ${s.summary} ${s.keyPoints.join(' ')} ${s.clinicalNote ?? ''}`),
      ...ch.criticalNumbers.map((c) => `${c.label} ${c.value} ${c.note}`),
      ...ch.nandaCarePlans.map((n) => `${n.diagnosis} ${n.etiology} ${n.interventions.join(' ')}`),
      ...ch.emergencies.map((e) => `${e.name} ${e.earlySigns} ${e.immediateIntervention}`),
      ...ch.examTips,
      ...(ch.seminarPrep
        ? [
            ch.seminarPrep.instructor,
            ch.seminarPrep.presenters,
            ch.seminarPrep.seminarFocus,
            ...ch.seminarPrep.expectedCaseDrugs,
            ...ch.seminarPrep.assessmentScales,
            ...ch.seminarPrep.likelyInstructorQuestions.map(
              (qa) => `${qa.question} ${qa.modelAnswer}`
            )
          ]
        : [])
    ].join(' ');
    const score = computeMatchScore(tokens, primary, secondary);
    if (score > 0) {
      const periodLabel = ch.seminarPrep
        ? `${ch.seminarPrep.weekNumber}. Hafta Ön Hazırlık`
        : ch.examPeriod === 'final'
          ? 'Final'
          : ch.examPeriod === 'vize'
            ? 'Vize'
            : 'Vize & Final';
      results.push({
        id: `lec-${ch.id}`,
        type: 'lecture',
        typeLabel: ch.seminarPrep ? 'Sunum Ön Hazırlık' : 'Konu Anlatımı',
        title: `Ünite ${ch.chapterNumber} · ${ch.shortTitle}`,
        subtitle: ch.subtitle,
        meta: `${periodLabel} · ${ch.sections.length} bölüm · ~${ch.readTimeMinutes} dk`,
        score: score + 7,
        target: {
          lectureId: ch.id,
          examPeriod: ch.examPeriod === 'ortak' ? 'all' : ch.examPeriod
        }
      });
    }
  }

  // 1. Presentations (Vize & Final)
  for (const mod of PRESENTATION_MODULES) {
    const modPeriod = mod.examPeriod ?? 'vize';
    if (!matchesExamPeriod(modPeriod, examPeriod)) continue;
    const secondary = [
      mod.courseCode,
      mod.instructor,
      mod.patientCase,
      ...mod.keyHighlights,
      ...mod.criticalExamPearls,
      ...mod.drugs.map((d) => `${d.name} ${d.activeIngredient} ${d.indication}`),
      ...mod.detailedSections.map((s) => `${s.heading} ${s.bullets.join(' ')}`)
    ].join(' ');
    const score = computeMatchScore(tokens, `${mod.title} ${mod.instructor}`, secondary);
    if (score > 0) {
      const periodLabel = modPeriod === 'final' ? 'Final' : 'Vize';
      results.push({
        id: `pres-${mod.id}`,
        type: 'presentation',
        typeLabel: 'Sunum',
        title: mod.title,
        subtitle: mod.patientCase,
        meta: mod.isDraft
          ? `${periodLabel} · Taslak`
          : `${periodLabel} · ${mod.drugs.length} ilaç`,
        score: score + 6,
        target: {
          moduleId: mod.id,
          examPeriod: modPeriod
        }
      });
    }
  }

  // 2. Drugs (63 items: Case + Orthopedics Handbook Extra)
  for (const drug of SURGICAL_DRUGS_ENCYCLOPEDIA) {
    const primary = `${drug.tradeName} ${drug.activeIngredient}`;
    const secondary = [
      drug.pharmacologicalGroup,
      drug.indication,
      drug.mechanismOfAction,
      drug.sideEffects.join(' '),
      drug.vizeCaseOrSource,
      drug.perioperativeRule,
      drug.nursingInterventions.join(' ')
    ].join(' ');
    const score = computeMatchScore(tokens, primary, secondary);
    if (score > 0) {
      const scopeLabel =
        drug.usageScope === 'vize_vakasi' ? 'Vaka İçi' : 'Ortopedi Defteri Ek';
      results.push({
        id: `drug-${drug.id}`,
        type: 'drug',
        typeLabel: 'İlaç',
        title: `${drug.tradeName} (${drug.activeIngredient})`,
        subtitle: drug.pharmacologicalGroup,
        meta: scopeLabel,
        score: score + 5,
        target: {
          drugQuery: drug.tradeName,
          drugScope: 'all'
        }
      });
    }
  }

  // 3. Questions (59 items)
  for (const q of EXAM_QUESTIONS) {
    const qPeriod = getQuestionExamPeriod(q);
    if (!matchesExamPeriod(qPeriod, examPeriod)) continue;
    const primary = `${q.code} ${q.title} ${q.subCategory}`;
    const secondary = [
      q.questionText,
      q.officialAnswer,
      q.keywords.join(' '),
      q.rubricItems.map((r) => r.criteria).join(' ')
    ].join(' ');
    const score = computeMatchScore(tokens, primary, secondary);
    if (score > 0) {
      const sourceLabel =
        q.sourceType === 'final_sunum'
          ? 'Final Klasik'
          : q.sourceType === 'vize_sunum'
            ? 'Vize Klasik'
            : 'Çıkma İhtimali Yüksek';
      results.push({
        id: `q-${q.id}`,
        type: 'question',
        typeLabel: 'Soru',
        title: `${q.code} · ${q.title}`,
        subtitle: q.subCategory,
        meta: `${sourceLabel} · ${q.points} puan`,
        score: score + 3,
        target: {
          questionId: q.id
        }
      });
    }
  }

  // 4. Flashcards
  for (const card of SURGICAL_FLASHCARDS) {
    const cPeriod = getFlashcardExamPeriod(card);
    if (!matchesExamPeriod(cPeriod, examPeriod)) continue;
    const score = computeMatchScore(
      tokens,
      `${card.frontTermOrQuestion} ${card.sourceTag}`,
      `${card.frontHint} ${card.backConciseAnswer} ${card.backKeyRuleOrNumber} ${card.categoryLabel}`
    );
    if (score > 0) {
      results.push({
        id: `fc-${card.id}`,
        type: 'flashcard',
        typeLabel: 'Bilgi Kartı',
        title: card.frontTermOrQuestion,
        subtitle: card.backConciseAnswer,
        meta:
          cPeriod === 'final'
            ? 'Final · Flashcard'
            : cPeriod === 'ortak'
              ? 'Vize & Final Ortak · Flashcard'
              : 'Vize · Flashcard',
        score: score + 1,
        target: {
          examPeriod: cPeriod === 'ortak' ? examPeriod : cPeriod
        }
      });
    }
  }

  // 5. Weekly Syllabus (16 weeks)
  for (const week of WEEKLY_SYLLABUS_SUBE1) {
    if (!matchesExamPeriod(week.period, examPeriod)) continue;
    const primary = `${week.weekNumber}. Hafta ${week.topicTitle}`;
    const secondary = [
      week.dateLabel,
      week.instructor,
      week.presenters ?? '',
      week.statusNote
    ].join(' ');
    const score = computeMatchScore(tokens, primary, secondary);
    if (score > 0) {
      results.push({
        id: `week-${week.weekNumber}`,
        type: 'syllabus',
        typeLabel: 'Haftalık Program',
        title: `${week.weekNumber}. Hafta · ${week.topicTitle}`,
        subtitle: `${week.dateLabel} · ${week.instructor}`,
        meta: week.period === 'final' ? 'Final Dönemi' : 'Vize Dönemi',
        score: score + 2,
        target: {
          moduleId: week.linkedModuleId,
          lectureId: week.linkedLectureId,
          examPeriod: week.period,
          weekNumber: week.weekNumber
        }
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
