import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, EXAM_QUESTIONS } from '../data/questions';
import {
  ANESTHESIA_ANTIDOTES_TABLE,
  ANESTHESIA_COMPLICATIONS,
  CATEGORY_TOPIC_GUIDES,
  CRITICAL_NUMBERS_TABLE,
  POSTOP_FEVER_TIMELINE_5W,
  VIZE_POSTOP_COMPLICATIONS
} from '../data/studyGuide';
import {
  buildClassicAnswerCoach,
  computeCategoryStats,
  computeOverallSummary,
  evaluateMultipleChoice,
  evaluateRubricSelection,
  filterQuestions,
  getQuestionExamPeriod,
  matchesExamPeriod
} from './examLogic';
import {
  buildStudyGuidePdfDefinition,
  DEFAULT_PDF_EXPORT_OPTIONS
} from './pdfExportBuilder';
import { UserAnswerRecord } from '../types/exam';

test('all 6 requested surgical categories exist and have questions assigned', () => {
  const expectedCategories = [
    'kardiyoloji',
    'noroloji',
    'ortopedi',
    'genel_cerrahi',
    'kadin_dogum',
    'cocuk_cerrahisi'
  ];
  assert.deepEqual(
    CATEGORIES.map((c) => c.id),
    expectedCategories
  );

  for (const catId of expectedCategories) {
    const filtered = filterQuestions(EXAM_QUESTIONS, { categoryId: catId as any });
    assert.ok(filtered.length > 0, `Category ${catId} should have at least 1 question`);
  }
});

test('filterQuestions filters by Turkish search query and sourceType accurately', () => {
  const kompartmanResults = filterQuestions(EXAM_QUESTIONS, {
    searchQuery: 'kompartman sendromu'
  });
  assert.ok(kompartmanResults.length >= 2);
  assert.ok(kompartmanResults.some((q) => q.categoryId === 'ortopedi'));

  const vizeResults = filterQuestions(EXAM_QUESTIONS, {
    sourceType: 'vize_sunum'
  });
  assert.equal(vizeResults.length, 19);

  const finalResults = filterQuestions(EXAM_QUESTIONS, {
    sourceType: 'final_sunum'
  });
  assert.equal(finalResults.length, 16);
  assert.equal(
    finalResults.filter((q) => q.id.startsWith('fnl-amp-')).length,
    4
  );
  assert.equal(
    finalResults.filter((q) => q.id.startsWith('fnl-anv-')).length,
    3
  );
  assert.equal(
    finalResults.filter((q) => q.id.startsWith('fnl-tkp-')).length,
    3
  );
  assert.equal(
    finalResults.filter((q) => q.id.startsWith('fnl-tdp-')).length,
    3
  );
  assert.equal(
    finalResults.filter((q) => q.id.startsWith('fnl-skol-')).length,
    3
  );

  const malignResults = filterQuestions(EXAM_QUESTIONS, {
    searchQuery: 'malign hipertermi dantrolen'
  });
  assert.ok(malignResults.length >= 1);
});

test('evaluateMultipleChoice awards full points on correct option and 0 on wrong option', () => {
  const q = EXAM_QUESTIONS.find((item) => item.id === 'gen-01')!;
  const right = evaluateMultipleChoice(q, 'd');
  assert.equal(right.isCorrect, true);
  assert.equal(right.earnedPoints, q.points);

  const wrong = evaluateMultipleChoice(q, 'a');
  assert.equal(wrong.isCorrect, false);
  assert.equal(wrong.earnedPoints, 0);
});

test('evaluateRubricSelection sums rubric criteria points and flags >=70% as correct', () => {
  const q = EXAM_QUESTIONS.find((item) => item.id === 'kard-01')!;
  // kard-01 has 5 rubric items of 1 point each = 5 points
  const partial = evaluateRubricSelection(q, ['kard-01-r1', 'kard-01-r2']);
  assert.equal(partial.earnedPoints, 2);
  assert.equal(partial.isCorrect, false);

  const passing = evaluateRubricSelection(q, [
    'kard-01-r1',
    'kard-01-r2',
    'kard-01-r3',
    'kard-01-r4'
  ]);
  assert.equal(passing.earnedPoints, 4);
  assert.equal(passing.isCorrect, true);
});

test('computeCategoryStats and computeOverallSummary calculate accurate percentages', () => {
  const sampleAnswers: Record<string, UserAnswerRecord> = {
    'kard-01': {
      questionId: 'kard-01',
      mode: 'test',
      selectedOptionId: 'b',
      isCorrect: true,
      earnedPoints: 5,
      maxPoints: 5,
      answeredAt: '2026-11-01T00:00:00Z'
    },
    'orto-01': {
      questionId: 'orto-01',
      mode: 'rubrik',
      isCorrect: false,
      earnedPoints: 5,
      maxPoints: 15,
      checkedRubricIds: ['orto-01-r1'],
      answeredAt: '2026-11-01T00:01:00Z'
    }
  };

  const stats = computeCategoryStats(EXAM_QUESTIONS, CATEGORIES, sampleAnswers);
  const kardStat = stats.find((s) => s.categoryId === 'kardiyoloji')!;
  const ortoStat = stats.find((s) => s.categoryId === 'ortopedi')!;

  assert.equal(kardStat.solvedCount, 1);
  assert.equal(kardStat.accuracyRate, 100);
  assert.equal(ortoStat.solvedCount, 1);
  assert.equal(ortoStat.partialCount, 1);
  assert.equal(ortoStat.accuracyRate, 33);

  const overall = computeOverallSummary(stats);
  assert.equal(overall.solvedCount, 2);
  assert.equal(overall.earnedPoints, 10);
  assert.equal(overall.solvedMaxPoints, 20);
  assert.equal(overall.overallAccuracyRate, 50);
  assert.equal(overall.strongestCategory?.categoryId, 'kardiyoloji');
  assert.equal(overall.weakestCategory?.categoryId, 'ortopedi');
});

test('buildClassicAnswerCoach, PDF builder, and post-op / anesthesia complication guides are complete', () => {
  const q = EXAM_QUESTIONS.find((item) => item.id === 'kard-10')!;
  const coach = buildClassicAnswerCoach(q);
  assert.equal(coach.questionId, 'kard-10');
  assert.equal(coach.totalPoints, q.points);
  assert.equal(coach.criteriaCount, q.rubricItems.length);
  assert.ok(coach.extractedNumbers.length > 0);
  assert.ok(coach.modelEssayBulletLines.length === q.rubricItems.length);
  assert.ok(coach.modelEssayFullText.includes('1)'));

  const docDef = buildStudyGuidePdfDefinition(DEFAULT_PDF_EXPORT_OPTIONS);
  assert.deepEqual(docDef.pageSize, { width: 360, height: 640 });
  assert.ok(Array.isArray(docDef.content));
  assert.ok((docDef.content as any[]).length > 20);

  const a4DocDef = buildStudyGuidePdfDefinition({
    ...DEFAULT_PDF_EXPORT_OPTIONS,
    pageFormat: 'a4_standard'
  });
  assert.equal(a4DocDef.pageSize, 'A4');

  assert.equal(CATEGORY_TOPIC_GUIDES.length, 6);
  assert.ok(CRITICAL_NUMBERS_TABLE.length >= 23);
  assert.equal(POSTOP_FEVER_TIMELINE_5W.length, 6);
  assert.equal(VIZE_POSTOP_COMPLICATIONS.length, 9);
  assert.equal(
    VIZE_POSTOP_COMPLICATIONS.filter((g) => g.examPeriod === 'final').length,
    4
  );
  assert.equal(ANESTHESIA_COMPLICATIONS.length, 4);
  assert.ok(ANESTHESIA_ANTIDOTES_TABLE.length >= 8);
});

import {
  computeFlashcardProgress,
  filterFlashcards,
  getFlashcardExamPeriod,
  SURGICAL_FLASHCARDS
} from '../data/flashcards';

test('SURGICAL_FLASHCARDS covers all 3 deck types and 6 categories with accurate filtering and progress', () => {
  assert.ok(SURGICAL_FLASHCARDS.length >= 25);

  const bakimCards = filterFlashcards(SURGICAL_FLASHCARDS, {
    deckType: 'cerrahi_bakim'
  });
  const kompCards = filterFlashcards(SURGICAL_FLASHCARDS, {
    deckType: 'komplikasyon_belirtileri'
  });
  const acilCards = filterFlashcards(SURGICAL_FLASHCARDS, {
    deckType: 'acil_mudahale'
  });

  assert.ok(bakimCards.length >= 8);
  assert.ok(kompCards.length >= 6);
  assert.ok(acilCards.length >= 6);

  const searchDantrolen = filterFlashcards(SURGICAL_FLASHCARDS, {
    searchQuery: 'dantrolen sodyum'
  });
  assert.equal(searchDantrolen.length, 1);
  assert.equal(searchDantrolen[0].id, 'fc-gen-07');

  const progress = computeFlashcardProgress(SURGICAL_FLASHCARDS, {
    'fc-kard-01': 'known',
    'fc-orto-01': 'review'
  });
  assert.equal(progress.knownCount, 1);
  assert.equal(progress.reviewCount, 1);
  assert.equal(progress.unseenCount, SURGICAL_FLASHCARDS.length - 2);
});

import {
  ORTHOPEDIC_NVT_PARAMETERS_TABLE,
  PREOP_DRUG_STOPPING_TABLE,
  PRESENTATION_MODULES
} from '../data/presentations';
import {
  buildDrugsGuidePdfDefinition,
  buildPresentationsMasterPdfDefinition,
  PDF_THEME_PALETTES
} from './pdfExportBuilder';

test('PRESENTATION_MODULES has all 11 presentations (6 Vize + 5 Final: Amputation, Draft Aneurysm, Draft TKP, Draft TDP & Draft Skolyoz) with ultra-detailed sections and standalone PDF builder with eye-comfort themes', () => {
  assert.equal(PRESENTATION_MODULES.length, 11);
  const ampMod = PRESENTATION_MODULES.find((m) => m.id === 'sunum-amputasyon-final')!;
  assert.ok(ampMod, 'Final Amputation module should exist');
  assert.equal(ampMod.examPeriod, 'final');
  assert.equal(ampMod.drugs.length, 16);
  assert.equal(ampMod.carePlanDetails.length, 8);
  assert.equal(ampMod.dischargeEducation.length, 5);

  const anvMod = PRESENTATION_MODULES.find((m) => m.id === 'sunum-anevrizma-final')!;
  assert.ok(anvMod, 'Final Aneurysm draft module should exist');
  assert.equal(anvMod.examPeriod, 'final');
  assert.equal(anvMod.isDraft, true);
  assert.ok(anvMod.draftNotice && anvMod.draftNotice.length > 20);
  assert.equal(anvMod.drugs.length, 11);

  const tkpMod = PRESENTATION_MODULES.find((m) => m.id === 'sunum-tkp-final')!;
  assert.ok(tkpMod, 'Final TKP module should exist');
  assert.equal(tkpMod.examPeriod, 'final');
  assert.ok(!tkpMod.isDraft, 'TKP module should be promoted to final official version');
  assert.equal(tkpMod.draftNotice, undefined);
  assert.ok(
    tkpMod.pdfUrl?.includes('Total_kal_a_protezi_vaka_sunumu_135393d3.pdf'),
    'TKP module should reference the 113-page official final PDF'
  );
  assert.ok(tkpMod.drugs.length >= 12);
  assert.equal(tkpMod.carePlanDetails.length, 10);
  assert.ok(
    tkpMod.carePlanDetails.some((c) => c.diagnosis.includes('Yağ Embolisi')),
    'TKP final care plans must include Yağ Embolisi Gelişme Riski (s. 49)'
  );

  const tdpMod = PRESENTATION_MODULES.find((m) => m.id === 'sunum-tdp-final')!;
  assert.ok(tdpMod, 'Final TDP draft module should exist');
  assert.equal(tdpMod.examPeriod, 'final');
  assert.equal(tdpMod.isDraft, true);
  assert.ok(tdpMod.draftNotice && tdpMod.draftNotice.length > 20);
  assert.ok(
    tdpMod.pdfUrl?.includes('tdp_24a0fbbe.pdf'),
    'TDP module should reference the 124-page draft PDF'
  );
  assert.equal(tdpMod.drugs.length, 13);
  assert.equal(tdpMod.carePlanDetails.length, 7);
  assert.equal(tdpMod.dischargeEducation.length, 5);

  const skolMod = PRESENTATION_MODULES.find((m) => m.id === 'sunum-skolyoz-final')!;
  assert.ok(skolMod, 'Final Skolyoz draft module should exist');
  assert.equal(skolMod.examPeriod, 'final');
  assert.equal(skolMod.isDraft, true);
  assert.ok(skolMod.draftNotice && skolMod.draftNotice.length > 20);
  assert.ok(
    skolMod.pdfUrl?.includes('skolyozpdf_261217_061826_d5e9f5f9.pdf'),
    'Skolyoz module should reference the 113-page unrevised draft PDF'
  );
  assert.equal(skolMod.drugs.length, 7);
  assert.equal(skolMod.carePlanDetails.length, 5);
  assert.equal(skolMod.dischargeEducation.length, 5);

  for (const mod of PRESENTATION_MODULES) {
    assert.ok(
      mod.detailedSections.length >= 2,
      `Presentation ${mod.id} should have slide-by-slide detailed sections`
    );
    assert.ok(
      mod.carePlanDetails.length >= 1,
      `Presentation ${mod.id} should have detailed NANDA care plans`
    );
    assert.ok(
      mod.dischargeEducation.length >= 2,
      `Presentation ${mod.id} should have discharge education items`
    );
  }

  assert.equal(PREOP_DRUG_STOPPING_TABLE.length, 14);
  assert.equal(ORTHOPEDIC_NVT_PARAMETERS_TABLE.length, 8);

  const allPresPdf = buildPresentationsMasterPdfDefinition('all', true, 'warm_sepia');
  assert.equal(allPresPdf.pageSize, 'A4');
  assert.equal(allPresPdf.defaultStyle.color, PDF_THEME_PALETTES.warm_sepia.bodyText);
  const sepiaBg = allPresPdf.background(1, { width: 595, height: 842 });
  assert.equal(sepiaBg.canvas[0].color, PDF_THEME_PALETTES.warm_sepia.pageBg);
  assert.ok(Array.isArray(allPresPdf.content));
  assert.ok((allPresPdf.content as any[]).length > 60);

  const ampMobilePdf = buildPresentationsMasterPdfDefinition(
    'sunum-amputasyon-final',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(ampMobilePdf.pageSize, { width: 360, height: 640 });
  assert.ok((ampMobilePdf.content as any[]).length > 30);

  const anvMobilePdf = buildPresentationsMasterPdfDefinition(
    'sunum-anevrizma-final',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(anvMobilePdf.pageSize, { width: 360, height: 640 });
  assert.ok((anvMobilePdf.content as any[]).length > 25);
  const anvPdfText = JSON.stringify(anvMobilePdf.content);
  assert.ok(anvPdfText.includes('FİNAL ANEVRİZMA VAKASI'));
  assert.ok(!anvPdfText.includes('EK BÖLÜM: FİNAL AMPUTASYON VAKASI'));

  const tkpMobilePdf = buildPresentationsMasterPdfDefinition(
    'sunum-tkp-final',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(tkpMobilePdf.pageSize, { width: 360, height: 640 });
  assert.ok((tkpMobilePdf.content as any[]).length > 25);
  const tkpPdfText = JSON.stringify(tkpMobilePdf.content);
  assert.ok(tkpPdfText.includes('FİNAL TKP VAKASI'));
  assert.ok(tkpPdfText.includes('11,2 hafta'));
  assert.ok(tkpPdfText.includes('Pasqualini'));
  assert.ok(!tkpPdfText.includes('EK BÖLÜM: FİNAL AMPUTASYON VAKASI'));

  const tdpMobilePdf = buildPresentationsMasterPdfDefinition(
    'sunum-tdp-final',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(tdpMobilePdf.pageSize, { width: 360, height: 640 });
  assert.ok((tdpMobilePdf.content as any[]).length > 25);
  const tdpPdfText = JSON.stringify(tdpMobilePdf.content);
  assert.ok(tdpPdfText.includes('FİNAL TDP VAKASI'));
  assert.ok(tdpPdfText.includes('M.Y.'));
  assert.ok(tdpPdfText.includes('Kellgren'));
  assert.ok(tdpPdfText.toLowerCase().includes('popliteal'));
  assert.ok(!tdpPdfText.includes('EK BÖLÜM: FİNAL AMPUTASYON VAKASI'));

  const skolMobilePdf = buildPresentationsMasterPdfDefinition(
    'sunum-skolyoz-final',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(skolMobilePdf.pageSize, { width: 360, height: 640 });
  assert.ok((skolMobilePdf.content as any[]).length > 25);
  const skolPdfText = JSON.stringify(skolMobilePdf.content);
  assert.ok(skolPdfText.includes('FİNAL SKOLYOZ VAKASI'));
  assert.ok(skolPdfText.includes('S.N.Ö.'));
  assert.ok(skolPdfText.includes('Ponte'));
  assert.ok(skolPdfText.includes('Harizmi II'));
  assert.ok(skolPdfText.includes('3. FİNAL SINAVINDA ÇIKABİLECEK SORULAR'));
  assert.ok(!skolPdfText.includes('EK BÖLÜM: FİNAL AMPUTASYON VAKASI'));

  const nightPresPdf = buildPresentationsMasterPdfDefinition('sunum-tiroid', false, 'night_dark');
  assert.equal(nightPresPdf.pageSize, 'A4');
  assert.equal(nightPresPdf.defaultStyle.color, PDF_THEME_PALETTES.night_dark.bodyText);
  const nightBg = nightPresPdf.background(1, { width: 595, height: 842 });
  assert.equal(nightBg.canvas[0].color, PDF_THEME_PALETTES.night_dark.pageBg);

  const generalNightPdf = buildStudyGuidePdfDefinition({
    ...DEFAULT_PDF_EXPORT_OPTIONS,
    colorTheme: 'night_dark'
  });
  assert.equal(generalNightPdf.defaultStyle.color, PDF_THEME_PALETTES.night_dark.bodyText);
});

import {
  buildDrugSpeechTrack,
  buildFlashcardSpeechTrack,
  buildPresentationModuleSpeechTrack,
  buildQuestionSpeechTrack,
  buildTopicGuideSpeechTrack,
  formatMedicalTextForSpeech,
  splitSpeechIntoChunks
} from './speechUtils';
import {
  DRUG_CATEGORY_TABS,
  DRUG_USAGE_SCOPE_TABS,
  filterSurgicalDrugs,
  SURGICAL_DRUGS_ENCYCLOPEDIA
} from '../data/drugsGuide';

test('speechUtils formats Turkish medical units for TTS and splits long texts into natural sentence chunks', () => {
  const formatted = formatMedicalTextForSpeech(
    'CVP ≥ 12 cmH₂O, SpO₂ ≥ %92, İdrar < 30 ml/saat, Ateş > 38.5°C, Kalsiyum (Ca++) 2.5 mg/kg'
  );
  assert.ok(formatted.includes('santimetre su'));
  assert.ok(formatted.includes('oksijen satürasyonu'));
  assert.ok(formatted.includes('büyük eşittir'));
  assert.ok(formatted.includes('küçüktür'));
  assert.ok(formatted.includes('mililitre bölü saat'));
  assert.ok(formatted.includes('derece santigrat'));
  assert.ok(formatted.includes('kalsiyum'));
  assert.ok(formatted.includes('miligram bölü kilogram'));

  const chunks = splitSpeechIntoChunks(
    'Birinci klinik cümle burada tamamlanıyor. İkinci cümle CVP 8-12 cmH₂O ve saatlik idrar 30 ml/saat üzeri olmalıdır. Üçüncü cümle Chvostek ve Trousseau bulgularını açıklar.',
    90
  );
  assert.ok(chunks.length >= 3);
  assert.ok(chunks.every((c) => c.length <= 120));

  const qTrack = buildQuestionSpeechTrack(EXAM_QUESTIONS[0], 'full_with_rubric');
  assert.ok(qTrack.chunks.length >= 3);
  assert.ok(qTrack.title.includes(EXAM_QUESTIONS[0].code));

  const fcTrack = buildFlashcardSpeechTrack(SURGICAL_FLASHCARDS[0], 'both');
  assert.ok(fcTrack.chunks.length >= 2);

  const presTrack = buildPresentationModuleSpeechTrack(PRESENTATION_MODULES[0]);
  assert.ok(presTrack.chunks.length >= 5);

  const topicTrack = buildTopicGuideSpeechTrack(CATEGORY_TOPIC_GUIDES[0]);
  assert.ok(topicTrack.chunks.length >= 5);
});

test('SURGICAL_DRUGS_ENCYCLOPEDIA covers all 70 drugs (42 Vize & Final Case + 28 Orthopedics Extra) with usageScope filtering and mobile-friendly PDF output', () => {
  assert.equal(SURGICAL_DRUGS_ENCYCLOPEDIA.length, 70);
  assert.equal(DRUG_CATEGORY_TABS.length, 11);
  assert.equal(DRUG_USAGE_SCOPE_TABS.length, 4);

  const vizeCaseDrugs = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    usageScope: 'vize_vakasi'
  });
  assert.equal(vizeCaseDrugs.length, 42);

  const orthoExtraDrugs = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    usageScope: 'ortopedi_defteri_ek'
  });
  assert.equal(orthoExtraDrugs.length, 28);

  const orthoAllHandbookDrugs = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    usageScope: 'ortopedi_defteri_tumu'
  });
  assert.equal(orthoAllHandbookDrugs.length, 54);

  for (const drug of SURGICAL_DRUGS_ENCYCLOPEDIA) {
    assert.ok(drug.tradeName.length > 0);
    assert.ok(drug.activeIngredient.length > 0);
    assert.ok(drug.mechanismOfAction.length > 10);
    assert.ok(drug.nursingInterventions.length >= 2);
    const track = buildDrugSpeechTrack(drug);
    assert.ok(track.chunks.length >= 3);
    assert.ok(track.chunks.every((c) => c.length <= 190));
  }

  const potassiumDrugs = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    potassiumOnly: true
  });
  assert.ok(potassiumDrugs.length >= 7);

  const antidotes = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    preOpActionTag: 'antidot'
  });
  assert.ok(antidotes.length >= 4);

  const searchPetisel = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'petisel meperidin'
  });
  assert.equal(searchPetisel.length, 1);
  assert.equal(searchPetisel[0].id, 'drug-petisel');

  const searchVancotek = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    usageScope: 'ortopedi_defteri_ek',
    searchQuery: 'vancotek vankomisin kırmızı adam'
  });
  assert.equal(searchVancotek.length, 1);
  assert.equal(searchVancotek[0].id, 'drug-orto-vancotek');

  const searchFludex = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'fludex indapamid'
  });
  assert.equal(searchFludex.length, 1);
  assert.equal(searchFludex[0].id, 'drug-anv-fludex');

  const searchKardozin = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'kardozin doksazosin'
  });
  assert.equal(searchKardozin.length, 1);
  assert.equal(searchKardozin[0].id, 'drug-anv-kardozin');

  const searchZyzapin = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'zyzapin olanzapin'
  });
  assert.equal(searchZyzapin.length, 1);
  assert.equal(searchZyzapin[0].id, 'drug-tkp-zyzapin');

  const searchAvodart = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'avodart dutasterid'
  });
  assert.equal(searchAvodart.length, 1);
  assert.equal(searchAvodart[0].id, 'drug-tkp-avodart');

  const searchTransamin = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'transamin traneksamik'
  });
  assert.equal(searchTransamin.length, 1);
  assert.equal(searchTransamin[0].id, 'drug-tdp-transamin');

  const searchTriplixam = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
    searchQuery: 'triplixam perindopril'
  });
  assert.equal(searchTriplixam.length, 1);
  assert.equal(searchTriplixam[0].id, 'drug-tdp-triplixam');

  // Standard A4 PDF check
  const drugsPdfSepia = buildDrugsGuidePdfDefinition('all', 'warm_sepia', 'all', 'a4_standard');
  assert.equal(drugsPdfSepia.pageSize, 'A4');
  assert.equal(
    drugsPdfSepia.defaultStyle.color,
    PDF_THEME_PALETTES.warm_sepia.bodyText
  );
  assert.ok(Array.isArray(drugsPdfSepia.content));
  assert.ok((drugsPdfSepia.content as any[]).length > 100);

  // Mobile Phone Friendly PDF check (360x640, larger font, single-column stacked cards)
  const drugsPdfMobile = buildDrugsGuidePdfDefinition(
    'all',
    'warm_sepia',
    'ortopedi_defteri_ek',
    'mobile_phone'
  );
  assert.deepEqual(drugsPdfMobile.pageSize, { width: 360, height: 640 });
  assert.equal(drugsPdfMobile.defaultStyle.fontSize, 10.8);

  const presPdfMobile = buildPresentationsMasterPdfDefinition(
    'all',
    true,
    'night_dark',
    'mobile_phone'
  );
  assert.deepEqual(presPdfMobile.pageSize, { width: 360, height: 640 });
  assert.equal(
    presPdfMobile.defaultStyle.color,
    PDF_THEME_PALETTES.night_dark.bodyText
  );
});

test('Vize vs Final examPeriod separation partitions presentations, questions, flashcards, and PDF scopes accurately', () => {
  // 1. Presentations: 6 Vize + 5 Final = 11
  const vizeMods = PRESENTATION_MODULES.filter((m) => m.examPeriod === 'vize');
  const finalMods = PRESENTATION_MODULES.filter((m) => m.examPeriod === 'final');
  assert.equal(vizeMods.length, 6);
  assert.equal(finalMods.length, 5);
  assert.ok(finalMods.some((m) => m.id === 'sunum-amputasyon-final'));
  assert.ok(finalMods.some((m) => m.id === 'sunum-anevrizma-final'));
  assert.ok(finalMods.some((m) => m.id === 'sunum-tkp-final'));
  assert.ok(finalMods.some((m) => m.id === 'sunum-tdp-final'));
  assert.ok(finalMods.some((m) => m.id === 'sunum-skolyoz-final'));

  // 2. Questions classification & filtering
  for (const q of EXAM_QUESTIONS) {
    const period = getQuestionExamPeriod(q);
    if (q.sourceType === 'vize_sunum') {
      assert.equal(period, 'vize', `vize_sunum question ${q.id} must be 'vize'`);
    } else if (q.sourceType === 'final_sunum') {
      assert.equal(period, 'final', `final_sunum question ${q.id} must be 'final'`);
    } else {
      assert.ok(['vize', 'final', 'ortak'].includes(period));
    }
  }

  assert.equal(matchesExamPeriod('ortak', 'vize'), true);
  assert.equal(matchesExamPeriod('ortak', 'final'), true);
  assert.equal(matchesExamPeriod('vize', 'final'), false);
  assert.equal(matchesExamPeriod('final', 'vize'), false);

  const vizePool = filterQuestions(EXAM_QUESTIONS, { examPeriod: 'vize' });
  const finalPool = filterQuestions(EXAM_QUESTIONS, { examPeriod: 'final' });
  assert.ok(vizePool.every((q) => q.sourceType !== 'final_sunum'));
  assert.ok(finalPool.every((q) => q.sourceType !== 'vize_sunum'));
  assert.ok(vizePool.filter((q) => q.sourceType === 'vize_sunum').length === 19);
  assert.ok(finalPool.filter((q) => q.sourceType === 'final_sunum').length === 16);

  // Older classic exam questions covering Final weeks (Weeks 9-15) must surface under Final filter too
  const finalPoolIds = new Set(finalPool.map((q) => q.id));
  for (const expectedId of [
    'orto-03', // 9. Hafta Ampütasyon
    'kard-06', // 10. Hafta Aort Anevrizması
    'orto-01', // 11. Hafta Total Kalça Protezi
    'kard-08', // 12. Hafta Buerger / PAH
    'orto-02', // 13. Hafta Total Diz Protezi
    'cocuk-01', // 14. Hafta Skolyoz T2-L3
    'cocuk-02', // 14. Hafta Skolyoz
    'noro-03', // 14. Hafta Posterior Spinal Enstrümantasyon
    'kard-01', // 15. Hafta Mitral Kapak
    'kard-02', // 15. Hafta Mekanik Kapak Warfarin
    'kard-03'  // 15. Hafta Sternum dehissens
  ]) {
    assert.ok(
      finalPoolIds.has(expectedId),
      `Older classic question ${expectedId} must match Final examPeriod filter`
    );
  }

  // 3. Flashcards partition (vize / final / ortak)
  const vizeOnlyCards = SURGICAL_FLASHCARDS.filter((c) => getFlashcardExamPeriod(c) === 'vize');
  const finalOnlyCards = SURGICAL_FLASHCARDS.filter((c) => getFlashcardExamPeriod(c) === 'final');
  const ortakCards = SURGICAL_FLASHCARDS.filter((c) => getFlashcardExamPeriod(c) === 'ortak');
  assert.equal(
    vizeOnlyCards.length + finalOnlyCards.length + ortakCards.length,
    SURGICAL_FLASHCARDS.length
  );
  assert.ok(ortakCards.length >= 3);

  const vizeCards = filterFlashcards(SURGICAL_FLASHCARDS, { examPeriod: 'vize' });
  const finalCards = filterFlashcards(SURGICAL_FLASHCARDS, { examPeriod: 'final' });
  assert.ok(vizeCards.length > 0);
  assert.ok(finalCards.length >= 17);
  assert.ok(finalCards.some((c) => c.id === 'fc-orto-05'));
  assert.ok(finalCards.some((c) => c.id === 'fc-kard-05'));
  assert.ok(finalCards.some((c) => c.id === 'fc-kard-06'));
  assert.ok(finalCards.some((c) => c.id === 'fc-tdp-01'));
  assert.ok(finalCards.some((c) => c.id === 'fc-skol-01'));
  assert.ok(finalCards.every((c) => matchesExamPeriod(getFlashcardExamPeriod(c), 'final')));
  assert.ok(vizeCards.every((c) => matchesExamPeriod(getFlashcardExamPeriod(c), 'vize')));

  // 4. Period-scoped PDF exports (vize_all & final_all)
  const vizeOnlyPdf = buildPresentationsMasterPdfDefinition(
    'vize_all',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(vizeOnlyPdf.pageSize, { width: 360, height: 640 });
  assert.ok((vizeOnlyPdf.content as any[]).length > 40);

  const finalOnlyPdf = buildPresentationsMasterPdfDefinition(
    'final_all',
    true,
    'warm_sepia',
    'mobile_phone'
  );
  assert.deepEqual(finalOnlyPdf.pageSize, { width: 360, height: 640 });
  assert.ok((finalOnlyPdf.content as any[]).length > 20);
});

import {
  filterSyllabusByPeriod,
  getSyllabusSummary,
  WEEKLY_SYLLABUS_SUBE1
} from '../data/syllabus';

test('WEEKLY_SYLLABUS_SUBE1 covers all 16 weeks split cleanly into Vize (1-8) and Final (9-16) with Week 6 <-> Week 12 swap and draft Anevrizma link', () => {
  assert.equal(WEEKLY_SYLLABUS_SUBE1.length, 16);
  const vizeWeeks = filterSyllabusByPeriod(WEEKLY_SYLLABUS_SUBE1, 'vize');
  const finalWeeks = filterSyllabusByPeriod(WEEKLY_SYLLABUS_SUBE1, 'final');
  assert.equal(vizeWeeks.length, 8);
  assert.equal(finalWeeks.length, 8);
  assert.equal(vizeWeeks[5].linkedModuleId, 'sunum-kardiyoloji');
  assert.equal(vizeWeeks[5].presenters, 'Sude SAPMAZ');
  assert.equal(vizeWeeks[5].instructor, 'Doç. Dr. Eda A. Kankaya');
  assert.equal(vizeWeeks[5].status, 'yuklendi');
  assert.equal(vizeWeeks[7].entryType, 'ara_sinav');
  assert.equal(finalWeeks[0].linkedModuleId, 'sunum-amputasyon-final');
  assert.equal(finalWeeks[1].linkedModuleId, 'sunum-anevrizma-final');
  assert.equal(finalWeeks[1].status, 'taslak');
  assert.equal(finalWeeks[2].linkedModuleId, 'sunum-tkp-final');
  assert.equal(finalWeeks[2].status, 'yuklendi');
  assert.ok(finalWeeks[3].topicTitle.includes('Damar Cerrahisi'));
  assert.equal(finalWeeks[3].presenters, 'Rabia KOÇ');
  assert.equal(finalWeeks[3].instructor, 'Prof. Dr. Aylin Durmaz Edeer');
  assert.equal(finalWeeks[3].status, 'bekleniyor');
  assert.equal(finalWeeks[4].linkedModuleId, 'sunum-tdp-final');
  assert.equal(finalWeeks[4].status, 'taslak');
  assert.equal(finalWeeks[5].linkedModuleId, 'sunum-skolyoz-final');
  assert.equal(finalWeeks[5].status, 'taslak');

  const moduleIds = new Set(PRESENTATION_MODULES.map((m) => m.id));
  for (const w of WEEKLY_SYLLABUS_SUBE1) {
    if (w.linkedModuleId) {
      assert.ok(
        moduleIds.has(w.linkedModuleId),
        `Week ${w.weekNumber} linkedModuleId ${w.linkedModuleId} must exist in PRESENTATION_MODULES`
      );
    }
  }

  const summary = getSyllabusSummary(WEEKLY_SYLLABUS_SUBE1);
  assert.equal(summary.totalWeeks, 16);
  assert.equal(summary.academicWeeksCount, 13);
  assert.equal(summary.uploadedCount, 11);
  assert.equal(summary.upcomingCount, 2);
});

import { searchHomeResources } from './homeSearch';

test('searchHomeResources finds drugs, presentations, questions, flashcards, and syllabus weeks with Turkish normalization and period filtering', () => {
  assert.deepEqual(searchHomeResources(''), []);
  assert.deepEqual(searchHomeResources('a'), []);

  const fludexHits = searchHomeResources('indapamid', 'all');
  assert.ok(fludexHits.some((r) => r.type === 'drug' && r.title.includes('Fludex')));

  const anevrizmaFinalHits = searchHomeResources('anevrizma', 'final');
  assert.ok(
    anevrizmaFinalHits.some(
      (r) => r.type === 'presentation' && r.target.moduleId === 'sunum-anevrizma-final'
    )
  );
  assert.ok(
    anevrizmaFinalHits.every(
      (r) => r.type !== 'presentation' || r.target.examPeriod === 'final'
    )
  );

  const kabgVizeHits = searchHomeResources('Sude Sapmaz', 'vize');
  assert.ok(
    kabgVizeHits.some((r) => r.type === 'syllabus' && r.target.weekNumber === 6)
  );

  const chvostekHits = searchHomeResources('chvostek', 'all');
  assert.ok(chvostekHits.length >= 2);
  assert.ok(
    chvostekHits.some(
      (r) => r.type === 'lecture' && r.target.lectureId === 'konu-tiroid-cerrahisi'
    )
  );
});

import { LECTURE_CHAPTERS } from '../data/lectures';
import {
  computeLectureProgress,
  filterLectureChapters,
  getAdjacentLectures
} from './lectureLogic';
import { buildLectureChapterSpeechTrack } from './speechUtils';

test('LECTURE_CHAPTERS has 14 comprehensive Vize & Final chapters including dedicated Weeks 11-15 seminar prep modules', () => {
  assert.equal(LECTURE_CHAPTERS.length, 14);

  for (const ch of LECTURE_CHAPTERS) {
    assert.ok(ch.learningObjectives.length >= 3, `${ch.id} needs >=3 learning objectives`);
    assert.ok(ch.sections.length >= 2, `${ch.id} needs >=2 detailed sections`);
    assert.ok(ch.criticalNumbers.length >= 4, `${ch.id} needs >=4 critical numbers`);
    assert.ok(ch.nandaCarePlans.length >= 1, `${ch.id} needs >=1 NANDA care plan`);
    assert.ok(ch.emergencies.length >= 2, `${ch.id} needs >=2 emergency protocols`);
    assert.ok(ch.examTips.length >= 3, `${ch.id} needs >=3 exam tips`);
    assert.equal(ch.quickCheck.options.length, 4, `${ch.id} quickCheck needs 4 options`);

    const fullTrack = buildLectureChapterSpeechTrack(ch);
    assert.ok(fullTrack.chunks.length >= 6, `${ch.id} TTS track should have multiple chunks`);
    const secTrack = buildLectureChapterSpeechTrack(ch, 0);
    assert.ok(secTrack.chunks.length >= 2);
  }

  // Upcoming seminar-prep modules for Weeks 11, 12, 13, 14, 15
  const upcomingLectures = filterLectureChapters(LECTURE_CHAPTERS, {
    upcomingOnly: true
  });
  assert.equal(upcomingLectures.length, 5);
  assert.deepEqual(
    upcomingLectures.map((c) => c.seminarPrep?.weekNumber),
    [11, 12, 13, 14, 15]
  );

  for (const ch of upcomingLectures) {
    assert.ok(ch.seminarPrep, `${ch.id} must have seminarPrep`);
    assert.ok(ch.sections.length >= 4, `${ch.id} should have >=4 detailed sections`);
    assert.ok(ch.seminarPrep.mustWatchInPresentation.length >= 5);
    assert.ok(ch.seminarPrep.expectedCaseDrugs.length >= 5);
    assert.ok(ch.seminarPrep.assessmentScales.length >= 5);
    assert.ok(ch.seminarPrep.likelyInstructorQuestions.length >= 4);
  }

  // Every syllabus academic week's linkedLectureId must exist in LECTURE_CHAPTERS
  const lectureIds = new Set(LECTURE_CHAPTERS.map((c) => c.id));
  const upcomingSyllabusWeeks = WEEKLY_SYLLABUS_SUBE1.filter(
    (w) => w.status === 'bekleniyor'
  );
  assert.equal(upcomingSyllabusWeeks.length, 2);
  for (const w of WEEKLY_SYLLABUS_SUBE1) {
    if (w.linkedLectureId) {
      assert.ok(
        lectureIds.has(w.linkedLectureId),
        `Week ${w.weekNumber} linkedLectureId ${w.linkedLectureId} must exist`
      );
    }
    if (w.status === 'bekleniyor') {
      assert.ok(
        w.linkedLectureId,
        `Upcoming week ${w.weekNumber} must link to a dedicated pre-presentation lecture`
      );
    }
  }

  const vizeLectures = filterLectureChapters(LECTURE_CHAPTERS, { examPeriod: 'vize' });
  const finalLectures = filterLectureChapters(LECTURE_CHAPTERS, { examPeriod: 'final' });
  assert.equal(vizeLectures.length, 7); // 6 Vize + 1 Ortak
  assert.equal(finalLectures.length, 8); // 7 Final + 1 Ortak

  const endoleakSearch = filterLectureChapters(LECTURE_CHAPTERS, {
    searchQuery: 'endoleak anevrizma'
  });
  assert.equal(endoleakSearch.length, 1);
  assert.equal(endoleakSearch[0].id, 'konu-anevrizma-damar-cerrahisi');

  const smaSearch = filterLectureChapters(LECTURE_CHAPTERS, {
    searchQuery: 'superior mezenterik arter skolyoz'
  });
  assert.equal(smaSearch.length, 1);
  assert.equal(smaSearch[0].id, 'konu-skolyoz-omurga-cerrahisi');

  const presenterSearch = filterLectureChapters(LECTURE_CHAPTERS, {
    searchQuery: 'Rabia Koç silostazol'
  });
  assert.equal(presenterSearch.length, 1);
  assert.equal(presenterSearch[0].id, 'konu-damar-cerrahisi-pah-aso');

  const prog = computeLectureProgress(LECTURE_CHAPTERS, [
    LECTURE_CHAPTERS[0].id,
    LECTURE_CHAPTERS[1].id,
    LECTURE_CHAPTERS[2].id,
    'non-existent-id'
  ]);
  assert.equal(prog.completedCount, 3);
  assert.equal(prog.totalCount, 14);
  assert.equal(prog.percentage, 21);

  const adjFirst = getAdjacentLectures(LECTURE_CHAPTERS, LECTURE_CHAPTERS[0].id);
  assert.equal(adjFirst.prev, null);
  assert.equal(adjFirst.next?.id, LECTURE_CHAPTERS[1].id);

  const adjLast = getAdjacentLectures(
    LECTURE_CHAPTERS,
    LECTURE_CHAPTERS[LECTURE_CHAPTERS.length - 1].id
  );
  assert.equal(adjLast.next, null);
  assert.equal(adjLast.prev?.id, LECTURE_CHAPTERS[LECTURE_CHAPTERS.length - 2].id);
});

import {
  buildTtsCacheKey,
  DEFAULT_GEMINI_TTS_VOICE,
  GEMINI_TTS_MAX_CHARS,
  GEMINI_TTS_MODEL,
  GEMINI_TTS_VOICE_OPTIONS,
  getGeminiTtsVoiceLabel,
  normalizeGeminiTtsVoice,
  sanitizeTtsInputText
} from './geminiTtsConfig';

test('geminiTtsConfig validates gemini-3.8-flash-lite-tts voices, sanitizes long text, and builds deterministic cache keys', () => {
  assert.equal(GEMINI_TTS_MODEL, 'gemini-3.8-flash-lite-tts');
  assert.equal(DEFAULT_GEMINI_TTS_VOICE, 'Kore');
  assert.equal(GEMINI_TTS_VOICE_OPTIONS.length, 5);

  assert.equal(normalizeGeminiTtsVoice('Charon'), 'Charon');
  assert.equal(normalizeGeminiTtsVoice('Puck'), 'Puck');
  assert.equal(normalizeGeminiTtsVoice('UnknownVoice'), 'Kore');
  assert.equal(normalizeGeminiTtsVoice(undefined), 'Kore');

  assert.equal(sanitizeTtsInputText('   Merhaba   dünya \n  test  '), 'Merhaba dünya test');
  assert.equal(sanitizeTtsInputText('   '), '');
  assert.equal(sanitizeTtsInputText(null), '');

  const veryLong = 'A'.repeat(GEMINI_TTS_MAX_CHARS + 120);
  assert.equal(sanitizeTtsInputText(veryLong).length, GEMINI_TTS_MAX_CHARS);

  const key1 = buildTtsCacheKey('CVP normal değeri', 'Kore');
  const key2 = buildTtsCacheKey('CVP normal değeri', 'Charon');
  assert.notEqual(key1, key2);
  assert.ok(key1.includes('gemini-3.8-flash-lite-tts'));
  assert.ok(getGeminiTtsVoiceLabel('Kore').includes('Kore'));
});

import {
  buildTopicStudyPlan,
  computeStudyModeProgress,
  createEmptyChapterStudyProgress,
  getMotivationFeedback,
  STUDY_STAGES
} from './studyModeEngine';

test('studyModeEngine builds complete 4-stage study plans (warm-up, lecture, active recall, classic rubrics) for all 14 chapters and tracks progress & motivation accurately', () => {
  assert.equal(STUDY_STAGES.length, 4);

  for (const ch of LECTURE_CHAPTERS) {
    const plan = buildTopicStudyPlan(ch, EXAM_QUESTIONS, SURGICAL_FLASHCARDS);
    assert.ok(plan.warmupPreviews.length >= 2, `${ch.id} needs >=2 warm-up previews`);
    assert.ok(plan.recallCards.length >= 5, `${ch.id} needs >=5 active recall cards`);
    assert.ok(plan.classicQuestions.length >= 2, `${ch.id} needs >=2 classic exam questions`);
    for (const cq of plan.classicQuestions) {
      assert.ok(cq.totalPoints > 0, `${cq.id} must have positive points`);
      assert.ok(cq.rubricItems.length >= 1, `${cq.id} must have rubric criteria`);
    }
  }

  // Test full progression lifecycle on Week 11 (Total Kalça Protezi)
  const hipChapter = LECTURE_CHAPTERS.find((c) => c.id === 'konu-total-kalca-protezi')!;
  const hipPlan = buildTopicStudyPlan(hipChapter, EXAM_QUESTIONS, SURGICAL_FLASHCARDS);
  const emptyProgress = createEmptyChapterStudyProgress(hipChapter.id);

  const m0 = computeStudyModeProgress(hipPlan, emptyProgress);
  assert.equal(m0.overallPercent, 0);
  assert.equal(m0.completedStagesCount, 0);
  assert.equal(m0.isFullyCompleted, false);

  const partialProgress = {
    ...emptyProgress,
    activeStage: 'recall' as const,
    initialConfidence: 2,
    checkedObjectiveIndices: hipChapter.learningObjectives.map((_, i) => i),
    revealedWarmupIds: hipPlan.warmupPreviews.map((w) => w.id),
    completedSectionIds: hipChapter.sections.map((s) => s.id),
    includeNumbersReviewed: true,
    includeNandaReviewed: true,
    includeEmergenciesReviewed: true,
    recallRatings: Object.fromEntries(
      hipPlan.recallCards.map((c) => [c.id, 'mastered' as const])
    ),
    quickCheckAnswerIndex: hipChapter.quickCheck.correctIndex
  };
  const m3 = computeStudyModeProgress(hipPlan, partialProgress);
  assert.equal(m3.isWarmupDone, true);
  assert.equal(m3.isLectureDone, true);
  assert.equal(m3.isRecallDone, true);
  assert.equal(m3.recallAccuracyPercent, 100);
  assert.equal(m3.completedStagesCount, 3);

  const streakMsg = getMotivationFeedback('recall', m3, 4, 2, LECTURE_CHAPTERS.length);
  assert.equal(streakMsg.tone, 'streak');
  assert.ok(streakMsg.headline.includes('4'));

  const completedProgress = {
    ...partialProgress,
    activeStage: 'classic' as const,
    classicRevealedIds: hipPlan.classicQuestions.map((cq) => cq.id),
    classicCheckedRubrics: Object.fromEntries(
      hipPlan.classicQuestions.map((cq) => [cq.id, cq.rubricItems.map((r) => r.id)])
    )
  };
  const m4 = computeStudyModeProgress(hipPlan, completedProgress);
  assert.equal(m4.completedStagesCount, 4);
  assert.equal(m4.isFullyCompleted, true);
  assert.equal(m4.classicScorePercent, 100);
  assert.equal(m4.overallPercent, 100);

  const doneMsg = getMotivationFeedback('classic', m4, 4, 3, LECTURE_CHAPTERS.length);
  assert.equal(doneMsg.tone, 'complete');

  // Verify older classic questions are properly surfaced in Final Study Mode chapters (including cross-category Skolyoz)
  const skolyozChapter = LECTURE_CHAPTERS.find((c) => c.id === 'konu-skolyoz-omurga-cerrahisi')!;
  const skolyozPlan = buildTopicStudyPlan(skolyozChapter, EXAM_QUESTIONS, SURGICAL_FLASHCARDS);
  assert.ok(
    skolyozPlan.classicQuestions.some((cq) => cq.code === 'ÇOCUK-01'),
    'Skolyoz study plan should include older Final question ÇOCUK-01'
  );

  const valveChapter = LECTURE_CHAPTERS.find((c) => c.id === 'konu-kalp-kapak-cerrahisi')!;
  const valvePlan = buildTopicStudyPlan(valveChapter, EXAM_QUESTIONS, SURGICAL_FLASHCARDS);
  assert.ok(
    valvePlan.classicQuestions.some((cq) => cq.code === 'KARD-01') &&
      valvePlan.classicQuestions.some((cq) => cq.code === 'KARD-02'),
    'Kalp Kapak study plan should include older questions KARD-01 and KARD-02'
  );

  const drugsPdfStr = JSON.stringify(
    buildDrugsGuidePdfDefinition('all', 'warm_sepia', 'all', 'a4_standard').content
  );
  assert.ok(drugsPdfStr.includes('42 İlaç'));
  assert.ok(drugsPdfStr.includes('6 VİZE + 4 FİNAL VAKASI'));
});

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  buildTtsCanonicalHashInput,
  packChunksForGeminiTts
} from './geminiTtsConfig';
import {
  buildDownloadWavFilename,
  concatWavBuffers,
  parseWavHeader
} from './wavUtils';
import {
  computeTtsAudioFileName,
  createTtsFileCache
} from './ttsFileCache';

function createSyntheticWav(pcmByteLength: number, sampleRate = 24000): Uint8Array {
  const buf = new Uint8Array(44 + pcmByteLength);
  const view = new DataView(buf.buffer);
  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmByteLength, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byteRate
  view.setUint16(32, 2, true); // blockAlign
  view.setUint16(34, 16, true); // bitsPerSample
  writeStr(36, 'data');
  view.setUint32(40, pcmByteLength, true);
  for (let i = 0; i < pcmByteLength; i++) {
    buf[44 + i] = (i % 127) + 1;
  }
  return buf;
}

test('packChunksForGeminiTts combines short display chunks to cut API calls 3x-4x while staying within limit', () => {
  const shortChunks = [
    'Tiroidektomi sonrası ilk 24 saatte boyun hematomu ve stridor açısından yakın izlem gerekir.',
    'Yatak başında mutlaka trakeostomi seti ve sütür alma makası hazır bulundurulmalıdır.',
    'Paratiroid bezlerinin zedelenmesine bağlı hipokalsemi belirtileri 24-72 saat içinde çıkabilir.',
    'Ağız çevresinde uyuşma, Chvostek ve Trousseau bulguları pozitif olabilir.',
    'IV kalsiyum glukonat yavaş infüzyonla ve EKG monitörizasyonu altında verilmelidir.',
    'Hastaya ses kısıklığı yönünden konuşma değerlendirmesi yapılmalıdır.'
  ];

  const packed = packChunksForGeminiTts(shortChunks, 580);
  assert.ok(packed.length <= 2, `Expected <=2 packed chunks, got ${packed.length}`);
  assert.ok(packed.every((c) => c.length <= 580 && c.length <= GEMINI_TTS_MAX_CHARS));
  const joined = packed.join(' ');
  assert.ok(joined.includes('Tiroidektomi'));
  assert.ok(joined.includes('Chvostek'));
  assert.ok(joined.includes('ses kısıklığı'));

  const h1 = buildTtsCanonicalHashInput('Test metni', 'Kore');
  const h2 = buildTtsCanonicalHashInput('Test metni', 'Puck');
  assert.notEqual(h1, h2);
});

test('wavUtils parses RIFF/WAVE headers, stitches multiple WAV clips with 180ms silence gap, and builds Turkish-safe filenames', () => {
  assert.equal(parseWavHeader(new Uint8Array(10)), null);
  assert.equal(parseWavHeader(new Uint8Array(64)), null);

  const wav1 = createSyntheticWav(400, 24000);
  const wav2 = createSyntheticWav(600, 24000);

  const parsed1 = parseWavHeader(wav1);
  assert.ok(parsed1);
  assert.equal(parsed1.sampleRate, 24000);
  assert.equal(parsed1.numChannels, 1);
  assert.equal(parsed1.bitsPerSample, 16);
  assert.equal(parsed1.dataSize, 400);

  const combined = concatWavBuffers([wav1, wav2]);
  const parsedCombined = parseWavHeader(combined);
  assert.ok(parsedCombined);
  const expectedSilenceBytes = Math.round(24000 * 0.18) * 2;
  assert.equal(parsedCombined.dataSize, 400 + 600 + expectedSilenceBytes);
  assert.equal(combined.byteLength, 44 + 400 + 600 + expectedSilenceBytes);

  const fileName = buildDownloadWavFilename('Tiroid Cerrahisi & Kalsiyum İzlemi (Şube 1)', 'Kore');
  assert.equal(fileName, 'tiroid-cerrahisi-kalsiyum-izlemi-sube-1-kore.wav');
});

test('createTtsFileCache persists WAV files safely on disk and reloads them across restarts', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cerrahi-tts-cache-test-'));
  try {
    const safeName = computeTtsAudioFileName('../../etc/passwd?drop=1', 'Kore');
    assert.match(safeName, /^kore_[a-f0-9]{32}\.wav$/);

    const cache1 = createTtsFileCache({
      cacheDir: tempDir,
      maxMemoryEntries: 10,
      maxDiskEntries: 50,
      maxDiskBytes: 10 * 1024 * 1024
    });

    const sampleText = 'Kompartman sendromunda 6P bulguları acil fasyotomi göstergesidir.';
    const sampleWav = Buffer.from(createSyntheticWav(1200, 24000));

    assert.equal(await cache1.has(sampleText, 'Kore'), false);
    assert.equal(await cache1.get(sampleText, 'Kore'), null);

    const savedFileName = await cache1.set(sampleText, 'Kore', sampleWav, 'audio/wav');
    assert.match(savedFileName, /^kore_[a-f0-9]{32}\.wav$/);
    assert.ok(fs.existsSync(path.join(tempDir, savedFileName)));

    // Same instance hits RAM cache
    const memHit = await cache1.get(sampleText, 'Kore');
    assert.ok(memHit);
    assert.equal(memHit.source, 'memory');
    assert.equal(memHit.buffer.byteLength, sampleWav.byteLength);

    // Fresh instance simulates server restart -> must hit persistent disk WAV file
    const cache2 = createTtsFileCache({ cacheDir: tempDir });
    assert.equal(await cache2.has(sampleText, 'Kore'), true);
    const diskHit = await cache2.get(sampleText, 'Kore');
    assert.ok(diskHit);
    assert.equal(diskHit.source, 'disk');
    assert.deepEqual(diskHit.buffer, sampleWav);

    const stats = await cache2.getStats();
    assert.equal(stats.diskFiles, 1);
    assert.equal(stats.totalBytes, sampleWav.byteLength);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

import {
  ACADEMIC_LECTURE_WEEKS,
  computeAcademicLectureProgress,
  filterAcademicLectures,
  formatAcademicBibliographyText,
  getAcademicLectureByWeek,
  getAcademicLibraryStats,
  getAdjacentAcademicLectures
} from '../data/academicLectures';
import { buildAcademicLectureSpeechTrack } from './speechUtils';

test('ACADEMIC_LECTURE_WEEKS covers all 14 instructional syllabus weeks with valid APA citations, evidence grades, and purely academic content', () => {
  const expectedInstructionalWeeks = WEEKLY_SYLLABUS_SUBE1.filter(
    (w) => w.entryType === 'ders_vaka' || w.entryType === 'degerlendirme'
  ).map((w) => w.weekNumber);

  assert.deepEqual(
    ACADEMIC_LECTURE_WEEKS.map((w) => w.weekNumber),
    expectedInstructionalWeeks
  );
  assert.equal(ACADEMIC_LECTURE_WEEKS.length, 14);

  const studentCaseInitials = ['Hasta Ç.E.', 'Hasta O.K.', 'Hasta G.Ö.', 'Hasta M.A.', 'Hasta M.Y.', 'Hasta Z.K.', 'Hasta A.G.S.', 'Hasta S.S.'];

  for (const week of ACADEMIC_LECTURE_WEEKS) {
    assert.ok(week.sections.length >= 3, `Week ${week.weekNumber} needs >=3 academic sections`);
    assert.ok(week.evidenceRecommendations.length >= 2, `Week ${week.weekNumber} needs >=2 evidence recommendations`);
    assert.ok(week.nursingProcess.length >= 1, `Week ${week.weekNumber} needs >=1 NANDA/NOC/NIC entry`);
    assert.ok(week.clinicalParameters.length >= 3, `Week ${week.weekNumber} needs >=3 clinical parameters`);
    assert.ok(week.references.length >= 4, `Week ${week.weekNumber} needs >=4 APA references`);

    const validRefIds = new Set(week.references.map((r) => r.id));
    for (const rec of week.evidenceRecommendations) {
      assert.ok(
        validRefIds.has(rec.citationId),
        `Week ${week.weekNumber} evidence citationId ${rec.citationId} must exist in references`
      );
    }
    for (const np of week.nursingProcess) {
      assert.ok(
        validRefIds.has(np.citationId),
        `Week ${week.weekNumber} nursingProcess citationId ${np.citationId} must exist in references`
      );
    }
    for (const sec of week.sections) {
      for (const pt of sec.structuredPoints) {
        for (const cid of pt.citationIds) {
          assert.ok(
            validRefIds.has(cid),
            `Week ${week.weekNumber} point citationId ${cid} must exist in references`
          );
        }
      }
      // Verify inline [1] / [1, 3] markers in prose match existing references
      const prose = [...sec.paragraphs, ...sec.structuredPoints.map((p) => p.detail)].join(' ');
      const matches = prose.matchAll(/\[(\d+(?:,\s*\d+)*)\]/g);
      for (const m of matches) {
        const ids = m[1].split(',').map((s) => Number(s.trim()));
        for (const id of ids) {
          assert.ok(
            validRefIds.has(id),
            `Week ${week.weekNumber} inline citation [${id}] must exist in references`
          );
        }
      }
    }

    // Confirm purely academic sources (no student patient case initials)
    const serialized = JSON.stringify(week);
    for (const token of studentCaseInitials) {
      assert.ok(
        !serialized.includes(token),
        `Academic Week ${week.weekNumber} should not contain student case token ${token}`
      );
    }

    const speechTrack = buildAcademicLectureSpeechTrack(week);
    assert.ok(speechTrack.chunks.length >= 4);
    assert.ok(!speechTrack.rawText.includes('[1]'));
  }

  const vizeAcademic = filterAcademicLectures(ACADEMIC_LECTURE_WEEKS, { examPeriod: 'vize' });
  const finalAcademic = filterAcademicLectures(ACADEMIC_LECTURE_WEEKS, { examPeriod: 'final' });
  assert.equal(vizeAcademic.length, 6);
  assert.equal(finalAcademic.length, 8);

  const endoleakHits = filterAcademicLectures(ACADEMIC_LECTURE_WEEKS, {
    searchQuery: 'endoleak ESVS'
  });
  assert.equal(endoleakHits.length, 1);
  assert.equal(endoleakHits[0].weekNumber, 10);

  const gibbsHits = filterAcademicLectures(ACADEMIC_LECTURE_WEEKS, {
    searchQuery: 'Gibbs Pendleton'
  });
  assert.equal(gibbsHits.length, 1);
  assert.equal(gibbsHits[0].weekNumber, 16);

  assert.equal(getAcademicLectureByWeek(14)?.id, 'akad-hafta-14');
  assert.equal(getAcademicLectureByWeek(7), undefined);

  const prog = computeAcademicLectureProgress(ACADEMIC_LECTURE_WEEKS, [
    'akad-hafta-01',
    'akad-hafta-02',
    'invalid-id'
  ]);
  assert.equal(prog.completedCount, 2);
  assert.equal(prog.totalCount, 14);
  assert.equal(prog.percentage, 14);

  const adj = getAdjacentAcademicLectures(ACADEMIC_LECTURE_WEEKS, 'akad-hafta-06');
  assert.equal(adj.prev?.weekNumber, 5);
  assert.equal(adj.next?.weekNumber, 9);

  const bib = formatAcademicBibliographyText(ACADEMIC_LECTURE_WEEKS[0]);
  assert.ok(bib.includes('[1]'));
  assert.ok(bib.includes('1. Hafta'));

  const stats = getAcademicLibraryStats(ACADEMIC_LECTURE_WEEKS);
  assert.equal(stats.totalWeeks, 14);
  assert.ok(stats.totalReferences >= 56);
});

import {
  buildAcademicLectureWeekPdfDefinition,
  buildLectureChapterPdfDefinition,
  slugifyPdfFilename
} from './pdfExportBuilder';

test('Presentation PDF uses Final headings for Final modules and Vize headings for Vize modules, and single-week lecture PDFs work for every week', () => {
  // 1. Final vs Vize exam heading check in Presentation Master PDF
  const finalTdpPdfStr = JSON.stringify(
    buildPresentationsMasterPdfDefinition('sunum-tdp-final', true, 'warm_sepia', 'mobile_phone')
      .content
  );
  assert.ok(
    finalTdpPdfStr.includes('3. FİNAL SINAVINDA ÇIKABİLECEK SORULAR'),
    'Final presentation PDF must use Final heading'
  );
  assert.ok(
    !finalTdpPdfStr.includes('3. VİZE SINAVINDA'),
    'Final presentation PDF must NOT use Vize heading'
  );

  const vizeTiroidPdfStr = JSON.stringify(
    buildPresentationsMasterPdfDefinition('sunum-tiroid', false, 'classic_white', 'a4_standard')
      .content
  );
  assert.ok(
    vizeTiroidPdfStr.includes('3. VİZE SINAVINDA ÇIKABİLECEK SORULAR'),
    'Vize presentation PDF must use Vize heading'
  );

  // 2. Single-chapter LectureChapter PDF for all 14 chapters (mobile + A4)
  for (const ch of LECTURE_CHAPTERS) {
    const mobileDoc = buildLectureChapterPdfDefinition(ch, 'warm_sepia', 'mobile_phone');
    assert.deepEqual(mobileDoc.pageSize, { width: 360, height: 640 });
    const mobileStr = JSON.stringify(mobileDoc.content);
    assert.ok(mobileStr.includes(ch.title), `Mobile PDF for ${ch.id} should include title`);
    assert.ok(mobileStr.includes('ÖĞRENME HEDEFLERİ'));
    assert.ok(mobileStr.includes('NANDA HEMŞİRELİK TANILARI'));
    assert.ok(mobileStr.includes('HIZLI KENDİNİ DEĞERLENDİRME'));
    if (ch.examPeriod === 'final') {
      assert.ok(mobileStr.includes('FİNAL SINAVINDA ÇIKABİLECEK SORULAR'));
    }
  }

  const weekOverrideDoc = buildLectureChapterPdfDefinition(
    'konu-total-diz-protezi',
    'classic_white',
    'a4_standard',
    '13. Hafta · 10.12.2026'
  );
  assert.equal(weekOverrideDoc.pageSize, 'A4');
  assert.ok(JSON.stringify(weekOverrideDoc.content).includes('13. Hafta · 10.12.2026'));

  // 3. Single-week AcademicLectureWeek PDF for all 14 instructional weeks (including Week 16)
  for (const week of ACADEMIC_LECTURE_WEEKS) {
    const acadDoc = buildAcademicLectureWeekPdfDefinition(
      week.weekNumber,
      'night_dark',
      'mobile_phone'
    );
    assert.deepEqual(acadDoc.pageSize, { width: 360, height: 640 });
    const acadStr = JSON.stringify(acadDoc.content);
    assert.ok(acadStr.includes(week.title), `Academic PDF for Week ${week.weekNumber} needs title`);
    assert.ok(acadStr.includes('APA AKADEMİK KAYNAKÇA'));
    assert.ok(acadStr.includes('KANITA DAYALI KILAVUZ ÖNERİLERİ'));
  }

  // 4. Turkish-safe PDF filename slug
  assert.equal(
    slugifyPdfFilename('13. Hafta · Total Diz Protezi (Şube 1)'),
    '13-Hafta-Total-Diz-Protezi-Sube-1'
  );
});

import { CLASSIC_EXAM_CASES } from '../data/classicExamCases';
import {
  computeClassicCaseScore,
  computeClassicQuestionScore,
  computeOverallClassicRehearsalStats,
  filterClassicExamCases,
  formatExamTimer,
  getClassicCaseMaxPoints
} from './classicExamLogic';
import { buildClassicExamRehearsalPdfDefinition } from './pdfExportBuilder';

test('CLASSIC_EXAM_CASES covers all 13 clinical cases (6 Vize + 7 Final, 39 questions) with exact rubric sums, valid scoring, and 3 PDF modes', () => {
  assert.equal(CLASSIC_EXAM_CASES.length, 13);
  const vizeCases = CLASSIC_EXAM_CASES.filter((c) => c.examPeriod === 'vize');
  const finalCases = CLASSIC_EXAM_CASES.filter((c) => c.examPeriod === 'final');
  assert.equal(vizeCases.length, 6);
  assert.equal(finalCases.length, 7);

  let totalQuestions = 0;
  const seenCaseIds = new Set<string>();
  const seenQuestionIds = new Set<string>();

  for (const c of CLASSIC_EXAM_CASES) {
    assert.ok(!seenCaseIds.has(c.id), `Duplicate classic case id: ${c.id}`);
    seenCaseIds.add(c.id);
    assert.equal(c.questions.length, 3, `Case ${c.id} should have 3 classical questions`);
    assert.equal(getClassicCaseMaxPoints(c), 100, `Case ${c.id} should total 100 points`);
    assert.ok(c.caseVignette.length >= 60);
    assert.ok(c.keyExamFocus.length >= 3);

    for (const q of c.questions) {
      totalQuestions += 1;
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate classic question id: ${q.id}`);
      seenQuestionIds.add(q.id);
      assert.ok(q.modelAnswer.length >= 3, `Question ${q.id} needs >=3 structured solution paragraphs`);
      assert.ok(q.rubricCriteria.length >= 3, `Question ${q.id} needs >=3 rubric items`);
      assert.ok(q.examPitfall.length >= 20);
      const rubricSum = q.rubricCriteria.reduce((acc, r) => acc + r.points, 0);
      assert.equal(
        rubricSum,
        q.points,
        `Question ${q.id} rubric sum (${rubricSum}) must equal question.points (${q.points})`
      );
    }
  }
  assert.equal(totalQuestions, 39);

  // Filter & Turkish-normalized search checks
  assert.equal(filterClassicExamCases(CLASSIC_EXAM_CASES, { examPeriod: 'vize' }).length, 6);
  assert.equal(filterClassicExamCases(CLASSIC_EXAM_CASES, { examPeriod: 'final' }).length, 7);
  const tdpSearch = filterClassicExamCases(CLASSIC_EXAM_CASES, {
    examPeriod: 'final',
    searchQuery: 'popliteal transamin'
  });
  assert.equal(tdpSearch.length, 1);
  assert.equal(tdpSearch[0].id, 'klasik-h13-tdp');

  // Scoring & overall stats checks
  const tdpCase = CLASSIC_EXAM_CASES.find((c) => c.id === 'klasik-h13-tdp')!;
  const q1 = tdpCase.questions[0];
  const checkedFirstTwo = [q1.rubricCriteria[0].id, q1.rubricCriteria[1].id];
  const expectedFirstTwoPts =
    q1.rubricCriteria[0].points + q1.rubricCriteria[1].points;
  const q1Score = computeClassicQuestionScore(q1, checkedFirstTwo);
  assert.equal(q1Score.earnedPoints, expectedFirstTwoPts);
  assert.equal(q1Score.maxPoints, q1.points);

  const caseScore = computeClassicCaseScore(tdpCase, {
    [q1.id]: checkedFirstTwo
  });
  assert.equal(caseScore.earnedPoints, expectedFirstTwoPts);
  assert.equal(caseScore.maxPoints, 100);
  assert.equal(caseScore.answeredQuestionsCount, 1);
  assert.equal(caseScore.percentage, expectedFirstTwoPts);

  const overall = computeOverallClassicRehearsalStats(
    CLASSIC_EXAM_CASES,
    { [q1.id]: checkedFirstTwo },
    { [q1.id]: 'Diz çukuruna yastık konulmaz.' }
  );
  assert.equal(overall.totalCases, 13);
  assert.equal(overall.totalQuestions, 39);
  assert.equal(overall.answeredQuestions, 1);
  assert.equal(overall.writtenDraftsCount, 1);
  assert.equal(overall.earnedPoints, expectedFirstTwoPts);
  assert.equal(overall.maxPoints, 1300);

  // Timer formatting
  assert.equal(formatExamTimer(0), '00:00');
  assert.equal(formatExamTimer(45 * 60), '45:00');
  assert.equal(formatExamTimer(3665), '61:05');

  // Dedicated Classical Exam Rehearsal PDF checks across all 3 modes
  const singleWithSolutions = buildClassicExamRehearsalPdfDefinition({
    scope: 'single_case',
    caseId: 'klasik-h13-tdp',
    answerMode: 'with_solutions',
    colorTheme: 'classic_white',
    pageFormat: 'a4_standard'
  });
  assert.equal(singleWithSolutions.pageSize, 'A4');
  const solStr = JSON.stringify(singleWithSolutions.content);
  assert.ok(solStr.includes('Tam Puan Yazılı Çözüm'));
  assert.ok(solStr.includes('Puanlama Rubriği'));
  assert.ok(solStr.includes('M.Y.'));

  const blankSheet = buildClassicExamRehearsalPdfDefinition({
    scope: 'single_case',
    caseId: 'klasik-h13-tdp',
    answerMode: 'blank_exam_sheet',
    colorTheme: 'classic_white',
    pageFormat: 'a4_standard'
  });
  const blankStr = JSON.stringify(blankSheet.content);
  assert.ok(blankStr.includes('Adı Soyadı:'));
  assert.ok(!blankStr.includes('Tam Puan Yazılı Çözüm'));
  assert.ok(!blankStr.includes('Sınavda Puan Kırdıran Tuzak'));

  const solutionsAtEndFinal = buildClassicExamRehearsalPdfDefinition({
    scope: 'final_all',
    answerMode: 'solutions_at_end',
    colorTheme: 'warm_sepia',
    pageFormat: 'mobile_phone'
  });
  assert.deepEqual(solutionsAtEndFinal.pageSize, { width: 360, height: 640 });
  const endStr = JSON.stringify(solutionsAtEndFinal.content);
  assert.ok(endStr.includes('CEVAP ANAHTARI VE PUANLAMA RUBRİĞİ'));
  assert.ok(endStr.includes('7 VAKA · 21 SORU'));

  const allCasesPdf = buildClassicExamRehearsalPdfDefinition({
    scope: 'all',
    answerMode: 'with_solutions',
    colorTheme: 'night_dark',
    pageFormat: 'a4_standard'
  });
  const allStr = JSON.stringify(allCasesPdf.content);
  assert.ok(allStr.includes('13 KLİNİK VAKA · 39 KLASİK SORU'));
});




