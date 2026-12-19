import React, { useState, useEffect } from 'react';
import {
  ORTHOPEDIC_NVT_PARAMETERS_TABLE,
  PREOP_DRUG_STOPPING_TABLE,
  PRESENTATION_MODULES
} from '../data/presentations';
import { CATEGORIES, EXAM_QUESTIONS } from '../data/questions';
import {
  ANESTHESIA_ANTIDOTES_TABLE,
  ANESTHESIA_COMPLICATIONS,
  CATEGORY_TOPIC_GUIDES,
  CLASSIC_EXAM_5_AXIS_FORMULA,
  CLASSIC_NANDA_TEMPLATES,
  CRITICAL_NUMBERS_TABLE,
  POSTOP_FEVER_TIMELINE_5W,
  VIZE_POSTOP_COMPLICATIONS
} from '../data/studyGuide';
import { CategoryId, ExamPeriodFilter } from '../types/exam';
import { buildClassicAnswerCoach, normalizeTurkish } from '../utils/examLogic';
import {
  DEFAULT_PDF_EXPORT_OPTIONS,
  downloadAcademicLectureWeekPdf,
  downloadDrugsGuidePdf,
  downloadLectureChapterPdf,
  downloadPresentationsMasterPdf,
  downloadStudyGuidePdf,
  PDF_THEME_PALETTES,
  PdfColorTheme,
  PdfExportOptions,
  PdfPageFormat
} from '../utils/pdfExportBuilder';
import { SURGICAL_FLASHCARDS } from '../data/flashcards';
import { FlashcardsDeckView } from './FlashcardsDeckView';
import { DrugsGuideView } from './DrugsGuideView';
import { WeeklySyllabusPanel } from './WeeklySyllabusPanel';
import { SURGICAL_DRUGS_ENCYCLOPEDIA } from '../data/drugsGuide';
import { WEEKLY_SYLLABUS_SUBE1 } from '../data/syllabus';
import { LECTURE_CHAPTERS } from '../data/lectures';
import { SpeakButton } from './SpeakButton';
import {
  buildPresentationModuleSpeechTrack,
  buildQuestionSpeechTrack,
  buildTopicGuideSpeechTrack
} from '../utils/speechUtils';
import {
  Search,
  Play,
  BookOpen,
  FileCheck2,
  Hash,
  Presentation,
  AlertTriangle,
  CheckCircle2,
  Activity,
  FileDown,
  Printer,
  ClipboardList,
  Layers,
  Eye,
  Moon,
  Sun,
  Pill,
  Smartphone,
  FileText,
  Calendar,
  BookMarked
} from 'lucide-react';

export type StudySubTab =
  | 'flashcards'
  | 'vize_klasik_sorular'
  | 'pdf_cikti'
  | 'komplikasyonlar'
  | 'konu_tekrari'
  | 'klasik_rehber'
  | 'sayisal_tablo'
  | 'vize_sunum'
  | 'ilac_rehberi'
  | 'haftalik_program';

interface PresentationsGuideViewProps {
  initialSubTab?: StudySubTab;
  initialModuleId?: string;
  examPeriodFilter?: ExamPeriodFilter;
  onChangeExamPeriod?: (period: ExamPeriodFilter) => void;
  onStartModuleQuiz: (
    categoryId: CategoryId,
    sourceType?: 'all' | 'vize_sunum' | 'final_sunum'
  ) => void;
  onOpenQuestionInSolver?: (questionId: string, mode?: 'test' | 'rubrik') => void;
  onOpenLecture?: (lectureId: string, period?: ExamPeriodFilter) => void;
  onOpenOrthoBookPdf?: (page?: number) => void;
  onOpenAmputationFinalPdf?: (page?: number) => void;
  onOpenAneurysmFinalPdf?: (page?: number) => void;
  onOpenTkpFinalPdf?: (page?: number) => void;
  onOpenTdpFinalPdf?: (page?: number) => void;
  onOpenSkolyozFinalPdf?: (page?: number) => void;
}

export const PresentationsGuideView: React.FC<PresentationsGuideViewProps> = ({
  initialSubTab = 'flashcards',
  initialModuleId,
  examPeriodFilter,
  onChangeExamPeriod,
  onStartModuleQuiz,
  onOpenQuestionInSolver,
  onOpenLecture,
  onOpenOrthoBookPdf,
  onOpenAmputationFinalPdf,
  onOpenAneurysmFinalPdf,
  onOpenTkpFinalPdf,
  onOpenTdpFinalPdf,
  onOpenSkolyozFinalPdf
}) => {
  const [subTab, setSubTab] = useState<StudySubTab>(initialSubTab);
  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const [localExamPeriod, setLocalExamPeriod] = useState<ExamPeriodFilter>(
    examPeriodFilter ?? 'all'
  );
  useEffect(() => {
    if (examPeriodFilter !== undefined) {
      setLocalExamPeriod(examPeriodFilter);
    }
  }, [examPeriodFilter]);

  const activeExamPeriod: ExamPeriodFilter = examPeriodFilter ?? localExamPeriod;
  const handleSelectExamPeriod = (period: ExamPeriodFilter) => {
    setLocalExamPeriod(period);
    onChangeExamPeriod?.(period);
    if (
      period === 'vize' &&
      (vizeTopicFilter === 'final_amputasyon' ||
        vizeTopicFilter === 'final_anevrizma' ||
        vizeTopicFilter === 'final_tkp' ||
        vizeTopicFilter === 'final_tdp' ||
        vizeTopicFilter === 'final_skolyoz')
    ) {
      setVizeTopicFilter('all');
    } else if (
      period === 'final' &&
      vizeTopicFilter !== 'all' &&
      vizeTopicFilter !== 'final_amputasyon' &&
      vizeTopicFilter !== 'final_anevrizma' &&
      vizeTopicFilter !== 'final_tkp' &&
      vizeTopicFilter !== 'final_tdp' &&
      vizeTopicFilter !== 'final_skolyoz'
    ) {
      setVizeTopicFilter('all');
    }
  };

  const [vizeTopicFilter, setVizeTopicFilter] = useState<
    | 'all'
    | 'final_amputasyon'
    | 'final_anevrizma'
    | 'final_tkp'
    | 'final_tdp'
    | 'final_skolyoz'
    | 'cabg'
    | 'kirik'
    | 'tiroid'
    | 'gogus'
    | 'ameliyathane_kdh'
  >('all');
  const [vizeQuestionSearch, setVizeQuestionSearch] = useState('');

  const [pdfOptions, setPdfOptions] = useState<PdfExportOptions>({
    ...DEFAULT_PDF_EXPORT_OPTIONS,
    pageFormat: 'mobile_phone'
  });
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isGeneratingPresentationsPdf, setIsGeneratingPresentationsPdf] =
    useState(false);
  const [isGeneratingDrugsPdf, setIsGeneratingDrugsPdf] = useState(false);
  const [isGeneratingWeeklyLecturePdf, setIsGeneratingWeeklyLecturePdf] =
    useState(false);
  const [selectedWeeklyLectureKey, setSelectedWeeklyLectureKey] =
    useState<string>('week-1');
  const [presentationsPdfFilter, setPresentationsPdfFilter] = useState<string>('all');
  const [presentationsPdfWithQuestions, setPresentationsPdfWithQuestions] =
    useState<boolean>(true);
  const [pdfSuccessNotice, setPdfSuccessNotice] = useState<string | null>(null);

  const [complicationSection, setComplicationSection] = useState<
    'all' | 'vize_postop' | 'anestezi'
  >('all');
  const [selectedVizeCompId, setSelectedVizeCompId] = useState<string>('all');
  const [selectedTopicCatId, setSelectedTopicCatId] = useState<CategoryId>('kardiyoloji');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    initialModuleId ?? PRESENTATION_MODULES[0].id
  );
  useEffect(() => {
    if (initialModuleId) {
      setSelectedModuleId(initialModuleId);
    }
  }, [initialModuleId]);

  const vizePresentationModules = PRESENTATION_MODULES.filter(
    (m) => m.examPeriod !== 'final'
  );
  const finalPresentationModules = PRESENTATION_MODULES.filter(
    (m) => m.examPeriod === 'final'
  );
  const visiblePresentationModules =
    activeExamPeriod === 'vize'
      ? vizePresentationModules
      : activeExamPeriod === 'final'
        ? finalPresentationModules
        : PRESENTATION_MODULES;

  useEffect(() => {
    if (
      visiblePresentationModules.length > 0 &&
      !visiblePresentationModules.some((m) => m.id === selectedModuleId)
    ) {
      setSelectedModuleId(visiblePresentationModules[0].id);
    }
  }, [activeExamPeriod, selectedModuleId, visiblePresentationModules]);

  const [drugSearch, setDrugSearch] = useState('');
  const [numberSearch, setNumberSearch] = useState('');
  const [numberCatFilter, setNumberCatFilter] = useState<
    CategoryId | 'genel_ilke' | 'all'
  >('all');

  const vizeQuestions = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'vize_sunum' || q.sourceType === 'final_sunum'
  );
  const onlyVizeQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'vize_sunum'
  ).length;
  const finalTotalQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'final_sunum'
  ).length;
  const finalAmputationQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-amp-')
  ).length;
  const finalAneurysmQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-anv-')
  ).length;
  const finalTkpQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-tkp-')
  ).length;
  const finalTdpQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-tdp-')
  ).length;
  const finalSkolyozQuestionsCount = EXAM_QUESTIONS.filter(
    (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-skol-')
  ).length;

  const filteredVizeQuestions = vizeQuestions.filter((q) => {
    if (activeExamPeriod === 'vize' && q.sourceType !== 'vize_sunum') {
      return false;
    }
    if (activeExamPeriod === 'final' && q.sourceType !== 'final_sunum') {
      return false;
    }
    if (
      vizeTopicFilter === 'final_amputasyon' &&
      (q.sourceType !== 'final_sunum' || !q.id.startsWith('fnl-amp-'))
    ) {
      return false;
    }
    if (
      vizeTopicFilter === 'final_anevrizma' &&
      (q.sourceType !== 'final_sunum' || !q.id.startsWith('fnl-anv-'))
    ) {
      return false;
    }
    if (
      vizeTopicFilter === 'final_tkp' &&
      (q.sourceType !== 'final_sunum' || !q.id.startsWith('fnl-tkp-'))
    ) {
      return false;
    }
    if (
      vizeTopicFilter === 'final_tdp' &&
      (q.sourceType !== 'final_sunum' || !q.id.startsWith('fnl-tdp-'))
    ) {
      return false;
    }
    if (
      vizeTopicFilter === 'final_skolyoz' &&
      (q.sourceType !== 'final_sunum' || !q.id.startsWith('fnl-skol-'))
    ) {
      return false;
    }
    if (
      vizeTopicFilter === 'cabg' &&
      (q.categoryId !== 'kardiyoloji' || q.sourceType === 'final_sunum')
    ) {
      return false;
    }
    if (
      vizeTopicFilter === 'kirik' &&
      (q.categoryId !== 'ortopedi' || q.sourceType === 'final_sunum')
    ) {
      return false;
    }
    if (vizeTopicFilter === 'tiroid') {
      const sub = normalizeTurkish(q.subCategory + ' ' + q.title);
      if (!sub.includes('tiroid') && !sub.includes('hipokalsemi')) return false;
    }
    if (vizeTopicFilter === 'gogus') {
      const sub = normalizeTurkish(q.subCategory + ' ' + q.title);
      if (!sub.includes('gogus') && !sub.includes('vats')) return false;
    }
    if (vizeTopicFilter === 'ameliyathane_kdh') {
      const sub = normalizeTurkish(q.subCategory + ' ' + q.title);
      if (
        !sub.includes('ameliyathane') &&
        !sub.includes('kanita dayali') &&
        !sub.includes('anestezi')
      ) {
        return false;
      }
    }

    if (!vizeQuestionSearch.trim()) return true;
    const query = normalizeTurkish(vizeQuestionSearch.trim());
    const hay = normalizeTurkish(
      [
        q.code,
        q.title,
        q.subCategory,
        q.caseContext ?? '',
        q.questionText,
        q.officialAnswer
      ].join(' ')
    );
    return hay.includes(query);
  });

  const activeTopicGuide =
    CATEGORY_TOPIC_GUIDES.find((g) => g.categoryId === selectedTopicCatId) ??
    CATEGORY_TOPIC_GUIDES[0];

  const activeModule =
    visiblePresentationModules.find((m) => m.id === selectedModuleId) ??
    visiblePresentationModules[0] ??
    PRESENTATION_MODULES[0];

  const visibleVizeComplications =
    selectedVizeCompId === 'all'
      ? VIZE_POSTOP_COMPLICATIONS
      : VIZE_POSTOP_COMPLICATIONS.filter((g) => g.id === selectedVizeCompId);

  const allDrugs = PRESENTATION_MODULES.flatMap((m) =>
    m.drugs.map((d) => ({ ...d, moduleTitle: m.title }))
  );

  const filteredDrugs = allDrugs.filter((d) => {
    if (!drugSearch.trim()) return true;
    const q = normalizeTurkish(drugSearch.trim());
    const searchable = normalizeTurkish(
      [d.name, d.activeIngredient, d.group, d.indication, d.perioperativeRule].join(' ')
    );
    return searchable.includes(q);
  });

  const filteredNumbers = CRITICAL_NUMBERS_TABLE.filter((item) => {
    if (numberCatFilter !== 'all' && item.categoryId !== numberCatFilter) {
      return false;
    }
    if (!numberSearch.trim()) return true;
    const q = normalizeTurkish(numberSearch.trim());
    const searchable = normalizeTurkish(
      [
        item.categoryLabel,
        item.parameter,
        item.normalOrTargetValue,
        item.criticalOrDangerLimit,
        item.examNote
      ].join(' ')
    );
    return searchable.includes(q);
  });

  const activePdfTheme: PdfColorTheme = pdfOptions.colorTheme ?? 'warm_sepia';
  const activePdfPageFormat: PdfPageFormat = pdfOptions.pageFormat ?? 'mobile_phone';
  const activeThemePalette = PDF_THEME_PALETTES[activePdfTheme];

  const setPdfTheme = (colorTheme: PdfColorTheme) => {
    setPdfSuccessNotice(null);
    setPdfOptions((prev) => ({
      ...prev,
      colorTheme
    }));
  };

  const setPdfPageFormat = (pageFormat: PdfPageFormat) => {
    setPdfSuccessNotice(null);
    setPdfOptions((prev) => ({
      ...prev,
      pageFormat
    }));
  };

  const handleDownloadPdf = async (
    customOpts?: PdfExportOptions,
    customFilename?: string
  ) => {
    const optsToUse: PdfExportOptions = {
      ...(customOpts ?? pdfOptions),
      colorTheme: customOpts?.colorTheme ?? activePdfTheme,
      pageFormat: customOpts?.pageFormat ?? activePdfPageFormat
    };
    const themeKey = optsToUse.colorTheme ?? 'warm_sepia';
    const formatKey = optsToUse.pageFormat ?? 'mobile_phone';
    const formatSuffix =
      formatKey === 'mobile_phone' ? '-Mobil-Telefon-Boyutu' : '-A4-Boyutu';
    const themeSuffix =
      themeKey === 'night_dark'
        ? '-Gece-Koyu-Modu'
        : themeKey === 'warm_sepia'
          ? '-Goz-Yormayan-Sepya'
          : '-Klasik-Beyaz';
    setIsGeneratingPdf(true);
    setPdfSuccessNotice(null);
    try {
      await downloadStudyGuidePdf(
        optsToUse,
        customFilename ??
          `DEU-Cerrahi-Hemsireligi-Genel-Tekrar-Rehberi${formatSuffix}${themeSuffix}.pdf`
      );
      setPdfSuccessNotice(
        `PDF kitapçığı (${
          formatKey === 'mobile_phone' ? 'Mobil Telefon Okuma Dostu' : 'Standart A4'
        } · ${PDF_THEME_PALETTES[themeKey].shortLabel}) başarıyla oluşturuldu ve cihazınıza indirildi.`
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadPresentationsMasterPdf = async (
    targetModuleId: string | 'all' | 'vize_all' | 'final_all' = presentationsPdfFilter,
    includeQuestions: boolean = presentationsPdfWithQuestions,
    overrideTheme?: PdfColorTheme
  ) => {
    const themeToUse = overrideTheme ?? activePdfTheme;
    const formatSuffix =
      activePdfPageFormat === 'mobile_phone' ? '-Mobil-Telefon-Boyutu' : '-A4-Boyutu';
    const themeSuffix =
      themeToUse === 'night_dark'
        ? '-Gece-Koyu-Modu'
        : themeToUse === 'warm_sepia'
          ? '-Goz-Yormayan-Sepya'
          : '-Klasik-Beyaz';
    setIsGeneratingPresentationsPdf(true);
    setPdfSuccessNotice(null);
    try {
      const selectedMod = PRESENTATION_MODULES.find((m) => m.id === targetModuleId);
      const fname =
        targetModuleId === 'all'
          ? `DEU-Cerrahi-10-Sunum-Vize-ve-Final-Ultra-Detayli-Kitapcik${formatSuffix}${themeSuffix}.pdf`
          : targetModuleId === 'vize_all'
            ? `DEU-Cerrahi-Sadece-Vize-6-Sunum-ve-19-Klasik-Soru${formatSuffix}${themeSuffix}.pdf`
            : targetModuleId === 'final_all'
              ? `DEU-Cerrahi-Sadece-Final-4-Sunum-ve-${finalTotalQuestionsCount}-Soru${formatSuffix}${themeSuffix}.pdf`
              : `DEU-Cerrahi-${selectedMod ? selectedMod.id : 'Sunum'}-Ultra-Detayli-Konu-Tekrari${formatSuffix}${themeSuffix}.pdf`;
      await downloadPresentationsMasterPdf(
        targetModuleId,
        includeQuestions,
        fname,
        themeToUse,
        activePdfPageFormat
      );
      const formatLabel =
        activePdfPageFormat === 'mobile_phone'
          ? 'Mobil Telefon Okuma Dostu'
          : 'Standart A4';
      setPdfSuccessNotice(
        targetModuleId === 'all'
          ? `11 Sunum (6 Vize + 5 Final: Amputasyon, Anevrizma, TKP, TDP & Skolyoz Taslak) Ultra-Detaylı Konu Tekrar PDF Kitapçığı (${formatLabel} · ${PDF_THEME_PALETTES[themeToUse].shortLabel}) başarıyla oluşturuldu ve cihazınıza indirildi.`
          : targetModuleId === 'vize_all'
            ? `Vize Konuları: 6 Vize Sunumu + 19 Klasik Soru PDF Kitapçığı (${formatLabel} · ${PDF_THEME_PALETTES[themeToUse].shortLabel}) başarıyla indirildi.`
            : targetModuleId === 'final_all'
              ? `Final Konuları: Amputasyon (O.K.) + Anevrizma (G.Ö.) + TKP (M.A.) + TDP (M.Y.) + Skolyoz (S.N.Ö. Taslak) + ${finalTotalQuestionsCount} Final Sorusu PDF Kitapçığı (${formatLabel} · ${PDF_THEME_PALETTES[themeToUse].shortLabel}) başarıyla indirildi.`
              : `"${selectedMod?.title ?? 'Seçili Sunum'}" Ultra-Detaylı Konu Tekrar PDF dosyası (${PDF_THEME_PALETTES[themeToUse].shortLabel}) başarıyla indirildi.`
      );
    } finally {
      setIsGeneratingPresentationsPdf(false);
    }
  };

  const handleDownloadDrugsGuidePdf = async (overrideTheme?: PdfColorTheme) => {
    const themeToUse = overrideTheme ?? activePdfTheme;
    const formatSuffix =
      activePdfPageFormat === 'mobile_phone' ? '-Mobil-Telefon-Boyutu' : '-A4-Boyutu';
    const themeSuffix =
      themeToUse === 'night_dark'
        ? '-Gece-Koyu-Modu'
        : themeToUse === 'warm_sepia'
          ? '-Goz-Yormayan-Sepya'
          : '-Klasik-Beyaz';
    setIsGeneratingDrugsPdf(true);
    setPdfSuccessNotice(null);
    try {
      await downloadDrugsGuidePdf(
        'all',
        `DEU-Cerrahi-ve-Ortopedi-${SURGICAL_DRUGS_ENCYCLOPEDIA.length}-Ilac-Rehberi-Kitapcigi${formatSuffix}${themeSuffix}.pdf`,
        themeToUse,
        'all',
        activePdfPageFormat
      );
      setPdfSuccessNotice(
        `${SURGICAL_DRUGS_ENCYCLOPEDIA.length} Cerrahi & Ortopedi İlacı (42 Vaka İçi + 28 Ortopedi Defteri Ek İlaç) PDF kitapçığı (${
          activePdfPageFormat === 'mobile_phone'
            ? 'Mobil Telefon Okuma Dostu'
            : 'Standart A4'
        } · ${PDF_THEME_PALETTES[themeToUse].shortLabel}) olarak cihazınıza indirildi.`
      );
    } finally {
      setIsGeneratingDrugsPdf(false);
    }
  };

  const instructionalSyllabusWeeks = WEEKLY_SYLLABUS_SUBE1.filter(
    (w) => w.entryType === 'ders_vaka' || w.entryType === 'degerlendirme'
  );
  const extraCommonLectureChapters = LECTURE_CHAPTERS.filter(
    (c) => !WEEKLY_SYLLABUS_SUBE1.some((w) => w.linkedLectureId === c.id)
  );

  const handleDownloadSingleWeekLecturePdf = async (
    mode: 'lecture' | 'academic'
  ) => {
    setIsGeneratingWeeklyLecturePdf(true);
    setPdfSuccessNotice(null);
    const formatLabel =
      activePdfPageFormat === 'mobile_phone'
        ? 'Mobil Telefon Okuma Dostu'
        : 'Standart A4';
    try {
      if (selectedWeeklyLectureKey.startsWith('chapter:')) {
        const chapterId = selectedWeeklyLectureKey.replace('chapter:', '');
        const ch = LECTURE_CHAPTERS.find((c) => c.id === chapterId);
        await downloadLectureChapterPdf(
          chapterId,
          activePdfTheme,
          activePdfPageFormat
        );
        setPdfSuccessNotice(
          `"${ch?.shortTitle ?? 'Seçili Ünite'}" Tekil Konu Anlatımı PDF dosyası (${formatLabel} · ${PDF_THEME_PALETTES[activePdfTheme].shortLabel}) cihazınıza indirildi.`
        );
      } else {
        const weekNum = Number(selectedWeeklyLectureKey.replace('week-', ''));
        const syllabusWeek = instructionalSyllabusWeeks.find(
          (w) => w.weekNumber === weekNum
        );
        if (mode === 'academic' || !syllabusWeek?.linkedLectureId) {
          await downloadAcademicLectureWeekPdf(
            weekNum,
            activePdfTheme,
            activePdfPageFormat
          );
          setPdfSuccessNotice(
            `${weekNum}. Hafta Akademik Kaynak Konu Anlatımı PDF dosyası (${formatLabel} · ${PDF_THEME_PALETTES[activePdfTheme].shortLabel}) cihazınıza indirildi.`
          );
        } else {
          await downloadLectureChapterPdf(
            syllabusWeek.linkedLectureId,
            activePdfTheme,
            activePdfPageFormat,
            `${syllabusWeek.weekNumber}. Hafta · ${syllabusWeek.dateLabel}`
          );
          setPdfSuccessNotice(
            `${weekNum}. Hafta Tekil Konu Anlatımı PDF dosyası (${formatLabel} · ${PDF_THEME_PALETTES[activePdfTheme].shortLabel}) cihazınıza indirildi.`
          );
        }
      }
    } finally {
      setIsGeneratingWeeklyLecturePdf(false);
    }
  };

  const applyPdfPreset = (
    preset: 'full' | 'vize_classical_only' | 'complications_and_numbers'
  ) => {
    setPdfSuccessNotice(null);
    if (preset === 'full') {
      setPdfOptions((prev) => ({
        ...prev,
        include5AxisAndNanda: true,
        includePostOpAndAnesthesia: true,
        includeCategoryTopics: true,
        includeCriticalNumbers: true,
        includeVizeAndDrugs: true,
        includeQuestionsAndRubrics: true,
        questionSourceFilter: 'all',
        categoryFilter: 'all'
      }));
    } else if (preset === 'vize_classical_only') {
      setPdfOptions((prev) => ({
        ...prev,
        include5AxisAndNanda: true,
        includePostOpAndAnesthesia: false,
        includeCategoryTopics: false,
        includeCriticalNumbers: false,
        includeVizeAndDrugs: true,
        includeQuestionsAndRubrics: true,
        questionSourceFilter: 'vize_sunum',
        categoryFilter: 'all'
      }));
    } else {
      setPdfOptions((prev) => ({
        ...prev,
        include5AxisAndNanda: false,
        includePostOpAndAnesthesia: true,
        includeCategoryTopics: false,
        includeCriticalNumbers: true,
        includeVizeAndDrugs: false,
        includeQuestionsAndRubrics: false,
        questionSourceFilter: 'all',
        categoryFilter: 'all'
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Study Hub Mode Selector */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Cerrahi Bilgi Kartları (Flashcard), Vize &amp; Final Klasik Soruları, PDF Çıktı &amp; Konu Rehberi
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Cerrahi bakım adımları, komplikasyon belirtileri ve acil müdahale bilgi kartları ({SURGICAL_FLASHCARDS.length} Flashcard), {vizeQuestions.length} vize &amp; final klasik soru ve Mobil/A4 PDF konu tekrar kitapçıkları.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={isGeneratingPresentationsPdf}
              onClick={() => handleDownloadPresentationsMasterPdf('all', true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 rounded-lg transition-colors shadow-xs"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {isGeneratingPresentationsPdf
                  ? 'Sunum PDF Hazırlanıyor...'
                  : `${PRESENTATION_MODULES.length} Sunum Ultra-Detaylı PDF İndir (.pdf)`}
              </span>
            </button>
            <button
              type="button"
              disabled={isGeneratingDrugsPdf}
              onClick={() => handleDownloadDrugsGuidePdf()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg transition-colors shadow-xs"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {isGeneratingDrugsPdf
                  ? 'İlaç Rehberi PDF Hazırlanıyor...'
                  : `${SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlaç Rehberi PDF İndir (.pdf)`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('flashcards')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors shadow-xs"
            >
              <Layers className="w-4 h-4" />
              <span>Bilgi Kartları (Flashcard)</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('pdf_cikti')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors shadow-xs"
            >
              <FileDown className="w-4 h-4" />
              <span>PDF Çıktı Merkezi</span>
            </button>
          </div>
        </div>

        {/* Sub-Tab Navigation (5x2 Balanced Grid) */}
        <div
          role="tablist"
          aria-label="Çalışma Modülü Seçimi"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'flashcards'}
            onClick={() => setSubTab('flashcards')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'flashcards'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <Layers className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                1. Bilgi Kartları / Flashcard ({SURGICAL_FLASHCARDS.length})
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Cerrahi Bakım Adımları, Komplikasyonlar & Acil Müdahale
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'vize_klasik_sorular'}
            onClick={() => setSubTab('vize_klasik_sorular')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'vize_klasik_sorular'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <ClipboardList className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                2. Vize &amp; Final Klasik Sorular ({vizeQuestions.length})
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                6 Vize + 5 Final Sunumuna Özel Klasik Sorular &amp; Rubrikler
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'pdf_cikti'}
            onClick={() => setSubTab('pdf_cikti')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'pdf_cikti'
                ? 'bg-emerald-50/90 border-emerald-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <FileDown className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                3. Genel Tekrar PDF Çıktı Al
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                A4 PDF Kitapçığı İndir (.pdf) & Yazıcıdan Çıktı Al
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'komplikasyonlar'}
            onClick={() => setSubTab('komplikasyonlar')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'komplikasyonlar'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <Activity className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                4. Post-Op & Anestezi Komplikasyonları
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                5W Ateş, 9 Vize &amp; Final Konusu, Malign Hipertermi &amp; Antidotlar
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'konu_tekrari'}
            onClick={() => setSubTab('konu_tekrari')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'konu_tekrari'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                5. Detaylı Konu Tekrarı (6 Kategori)
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Patofizyoloji, Pre-op/Post-op bakım & Mnemonikler
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'klasik_rehber'}
            onClick={() => setSubTab('klasik_rehber')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'klasik_rehber'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <FileCheck2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                6. Klasik Sınav Cevap Şablonları
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                5 Eksenli Rubrik Formülü & 6 NANDA Hazır Cümleleri
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sayisal_tablo'}
            onClick={() => setSubTab('sayisal_tablo')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'sayisal_tablo'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <Hash className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                7. Kritik Sayısal Değerler Tablosu
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                CVP, INR, Saatlik İdrar, Açlık & Aldrete Skoru
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'vize_sunum'}
            onClick={() => setSubTab('vize_sunum')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'vize_sunum'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <Presentation className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                8. Vize & Final Sunumları ({PRESENTATION_MODULES.length} Sunum)
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                6 Vize + 5 Final (Amputasyon, Anevrizma, TKP, TDP &amp; Skolyoz Taslak)
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'ilac_rehberi'}
            onClick={() => setSubTab('ilac_rehberi')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'ilac_rehberi'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <Pill className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                9. Tüm İlaçlar Rehberi ({SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlaç)
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Vize &amp; Final Vakaları, Pre-Op Kesilen İlaçlar, Antidotlar &amp; K+ Etkileri
              </div>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'haftalik_program'}
            onClick={() => setSubTab('haftalik_program')}
            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
              subTab === 'haftalik_program'
                ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
            }`}
          >
            <Calendar className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                10. Haftalık Konu Listesi (16 Hafta)
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Şube 1 Vize (1–8) &amp; Final (9–16) Vaka Takvimi
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* SECTION 0: SURGICAL FLASHCARDS STUDIO */}
      {subTab === 'flashcards' && (
        <FlashcardsDeckView
          examPeriodFilter={activeExamPeriod}
          onChangeExamPeriod={handleSelectExamPeriod}
        />
      )}

      {/* SECTION 0A: WEEKLY SYLLABUS (16 WEEKS VIZE & FINAL SCHEDULE) */}
      {subTab === 'haftalik_program' && (
        <WeeklySyllabusPanel
          selectedExamPeriod={activeExamPeriod}
          onSelectExamPeriod={handleSelectExamPeriod}
          onOpenPresentationModule={(moduleId, period) => {
            if (period) {
              handleSelectExamPeriod(period);
            }
            setSelectedModuleId(moduleId);
            setSubTab('vize_sunum');
          }}
          onOpenLecture={onOpenLecture}
          onStartCategoryPractice={(categoryId) => onStartModuleQuiz(categoryId, 'all')}
        />
      )}

      {/* SECTION 0B: COMPREHENSIVE SURGICAL DRUGS ENCYCLOPEDIA */}
      {subTab === 'ilac_rehberi' && (
        <DrugsGuideView embedded onOpenOrthoBookPdf={onOpenOrthoBookPdf} />
      )}

      {/* SECTION 1: VIZE CLASSICAL EXAM PREDICTIONS & FULL RUBRIC SOLUTIONS */}
      {subTab === 'vize_klasik_sorular' && (
        <div className="space-y-6">
          {/* Header & Filter Bar */}
          <div className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-sky-800 uppercase tracking-wider mb-1">
                  6 Vize + 5 Final (Amputasyon, Anevrizma, TKP, TDP &amp; Skolyoz Taslak) Sunumuna Özel Klasik Sınav Hazırlığı
                </div>
                <h2 className="text-lg md:text-xl font-bold text-slate-900">
                  Eklediğiniz Sunumlara Göre Sınavda Çıkabilecek Klasik Sorular ve Tam Puan Çözümleri ({filteredVizeQuestions.length} Soru)
                </h2>
                <p className="text-xs md:text-sm text-slate-600 mt-1">
                  Tiroidektomi (Ç.E.), Göğüs Cerrahisi VATS (A.G.S.), Kırık &amp; Çoklu Travma (S.S.), CABG Kalp Cerrahisi (Z.K.), Ameliyathane Hemşireliği, Kanıta Dayalı Hemşirelik, Final Amputasyon (O.K.), Final Anevrizma (G.Ö. · Taslak), Final TKP (M.A.), Final TDP (M.Y. · Taslak) ve Final Skolyoz (S.N.Ö. · Revizesiz Taslak) sunumlarından kurgulanan klasik vaka soruları ve rubrik puan dağılımları.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={() =>
                    handleDownloadPdf(
                      {
                        include5AxisAndNanda: true,
                        includePostOpAndAnesthesia: false,
                        includeCategoryTopics: false,
                        includeCriticalNumbers: false,
                        includeVizeAndDrugs: true,
                        includeQuestionsAndRubrics: true,
                        questionSourceFilter: 'vize_sunum',
                        categoryFilter: 'all'
                      },
                      'DEU-Cerrahi-Vize-Sunum-Klasik-Sorular-ve-Cozumleri.pdf'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" />
                  <span>
                    {isGeneratingPdf
                      ? 'PDF Hazırlanıyor...'
                      : 'Vize & Final Klasik Sorularını & Çözümlerini PDF İndir (.pdf)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  <span>Yazdır / PDF Kaydet</span>
                </button>
              </div>
            </div>

            {pdfSuccessNotice && (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{pdfSuccessNotice}</span>
              </div>
            )}

            {/* Period Filter (Vize vs Final Separation) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
              <div
                role="group"
                aria-label="Klasik Sorular Sınav Dönemi Ayrımı"
                className="inline-flex flex-wrap items-center gap-1.5"
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 mr-1">
                  Sınav Dönemi:
                </span>
                <button
                  type="button"
                  aria-pressed={activeExamPeriod === 'all'}
                  onClick={() => handleSelectExamPeriod('all')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeExamPeriod === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Tümü ({vizeQuestions.length})
                </button>
                <button
                  type="button"
                  aria-pressed={activeExamPeriod === 'vize'}
                  onClick={() => handleSelectExamPeriod('vize')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeExamPeriod === 'vize'
                      ? 'bg-sky-700 text-white'
                      : 'bg-sky-50 text-sky-900 border border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  Sadece Vize Konuları ({onlyVizeQuestionsCount})
                </button>
                <button
                  type="button"
                  aria-pressed={activeExamPeriod === 'final'}
                  onClick={() => handleSelectExamPeriod('final')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                    activeExamPeriod === 'final'
                      ? 'bg-rose-700 text-white'
                      : 'bg-rose-50 text-rose-900 border border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  Sadece Final Konuları ({finalTotalQuestionsCount})
                </button>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                Gösterilen: {filteredVizeQuestions.length} klasik soru
              </span>
            </div>

            {/* Presentation Topic Filter + Search */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2 border-t border-slate-100">
              <div
                role="group"
                aria-label="Vize Sunum Konusu Filtresi"
                className="flex flex-wrap items-center gap-1.5"
              >
                {[
                  { id: 'all', label: 'Tüm Konular', period: 'both' },
                  {
                    id: 'final_amputasyon',
                    label: `FİNAL: Amputasyon (O.K. · ${finalAmputationQuestionsCount})`,
                    period: 'final'
                  },
                  {
                    id: 'final_anevrizma',
                    label: `FİNAL: Anevrizma Taslak (G.Ö. · ${finalAneurysmQuestionsCount})`,
                    period: 'final'
                  },
                  {
                    id: 'final_tkp',
                    label: `FİNAL: TKP Taslak (M.A. · ${finalTkpQuestionsCount})`,
                    period: 'final'
                  },
                  {
                    id: 'final_tdp',
                    label: `FİNAL: TDP Taslak (M.Y. · ${finalTdpQuestionsCount})`,
                    period: 'final'
                  },
                  {
                    id: 'final_skolyoz',
                    label: `FİNAL: Skolyoz Taslak (S.N.Ö. · ${finalSkolyozQuestionsCount})`,
                    period: 'final'
                  },
                  { id: 'cabg', label: 'Vize: CABG (Z.K.)', period: 'vize' },
                  { id: 'kirik', label: 'Vize: Kırık & Travma (S.S.)', period: 'vize' },
                  { id: 'tiroid', label: 'Vize: Tiroidektomi (Ç.E.)', period: 'vize' },
                  { id: 'gogus', label: 'Vize: Göğüs VATS (A.G.S.)', period: 'vize' },
                  { id: 'ameliyathane_kdh', label: 'Vize: Ameliyathane & KDH', period: 'vize' }
                ]
                  .filter(
                    (tab) =>
                      tab.period === 'both' ||
                      activeExamPeriod === 'all' ||
                      tab.period === activeExamPeriod
                  )
                  .map((tab) => {
                    const isDraftFinal =
                      tab.id === 'final_anevrizma' ||
                      tab.id === 'final_tkp' ||
                      tab.id === 'final_tdp' ||
                      tab.id === 'final_skolyoz';
                    const isFinalPill = tab.id === 'final_amputasyon' || isDraftFinal;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setVizeTopicFilter(tab.id as any)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                          vizeTopicFilter === tab.id
                            ? isDraftFinal
                              ? 'bg-amber-600 text-white'
                              : tab.id === 'final_amputasyon'
                                ? 'bg-rose-700 text-white'
                                : 'bg-slate-900 text-white'
                            : isDraftFinal
                              ? 'bg-amber-50 text-amber-950 border border-amber-300 hover:bg-amber-100'
                              : isFinalPill
                                ? 'bg-rose-50 text-rose-900 border border-rose-200 hover:bg-rose-100'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <label htmlFor="vize-question-search" className="sr-only">
                  Vize &amp; Final Klasik Sorularında Ara
                </label>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="vize-question-search"
                  type="search"
                  value={vizeQuestionSearch}
                  onChange={(e) => setVizeQuestionSearch(e.target.value)}
                  placeholder="Vaka veya kavram ara (örn. Chvostek, PICO, Clexane)..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-2 focus:outline-sky-600"
                />
              </div>
            </div>
          </div>

          {/* Classical Questions & Full Solutions List */}
          <div className="space-y-5">
            {filteredVizeQuestions.map((q, idx) => {
              const catName =
                CATEGORIES.find((c) => c.id === q.categoryId)?.name ?? 'Cerrahi';
              const coach = buildClassicAnswerCoach(q);
              const isFinalQ = q.sourceType === 'final_sunum';

              return (
                <article
                  key={q.id}
                  className="print-break-inside-avoid bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
                >
                  {/* Top Bar */}
                  <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`font-mono font-bold text-[10px] uppercase px-2 py-0.5 rounded whitespace-nowrap ${
                          isFinalQ
                            ? 'bg-rose-600 text-white'
                            : 'bg-sky-700 text-white'
                        }`}
                      >
                        {isFinalQ ? 'FİNAL KONUSU' : 'VİZE KONUSU'}
                      </span>
                      <span className="font-mono font-bold text-sky-300">
                        SORU {String(idx + 1).padStart(2, '0')} · {q.code}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="font-semibold text-white">{catName}</span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-300">{q.subCategory}</span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="font-mono font-bold text-amber-300">
                        {q.points} Puan ({q.rubricItems.length} Rubrik Kriteri)
                      </span>
                    </div>

                    <div className="no-print flex flex-wrap items-center gap-2">
                      <SpeakButton
                        track={buildQuestionSpeechTrack(q, 'full_with_rubric')}
                        label="Soruyu & Çözümü Sesli Dinle"
                        variant="dark"
                      />

                      {onOpenQuestionInSolver && (
                        <button
                          type="button"
                          onClick={() => onOpenQuestionInSolver(q.id, 'rubrik')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-lg transition-colors"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Klasik Çözücüde Kendini Dene</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Title & Case Scenario */}
                    <div className="space-y-3">
                      <h3 className="text-base md:text-lg font-bold text-slate-900">
                        {q.title}
                      </h3>

                      {q.caseContext && (
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                          <div className="text-xs font-bold text-slate-600 mb-1">
                            Klinik Vaka Senaryosu ({q.examSource}):
                          </div>
                          <p className="text-xs md:text-sm text-slate-800 leading-relaxed">
                            {q.caseContext}
                          </p>
                        </div>
                      )}

                      <div className="bg-amber-50/60 border border-amber-200/90 rounded-lg p-4">
                        <div className="text-xs font-bold text-amber-950 mb-1">
                          Klasik Sınav Sorusu:
                        </div>
                        <p className="text-xs md:text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                          {q.questionText}
                        </p>
                      </div>
                    </div>

                    {/* Full Classical Solution & Step-by-Step Rubric Breakdown */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 border-t border-slate-200">
                      {/* Left: Official Full Classical Answer & Clinical Explanation */}
                      <div className="lg:col-span-6 space-y-3">
                        <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                              ✓ Klasik Sınav Tam Puan Cevap Anahtarı ({q.points} Puan)
                            </span>
                          </div>
                          <p className="text-xs md:text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                            {q.officialAnswer}
                          </p>
                        </div>

                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                          <div className="text-xs font-bold text-slate-900">
                            Klinik Gerekçe ve Patofizyolojik Açıklama:
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>

                        {coach.extractedNumbers.length > 0 && (
                          <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3 text-xs">
                            <strong className="font-bold text-sky-950">
                              Sınav Kağıdında Puan Getiren Kritik Sayılar:{' '}
                            </strong>
                            <span className="font-mono text-sky-900">
                              {coach.extractedNumbers.join(' · ')}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Right: Official Rubric Scoring Table */}
                      <div className="lg:col-span-6 space-y-2.5">
                        <div className="text-xs font-bold text-slate-900 flex items-center justify-between">
                          <span>
                            Resmi Rubrik Puanlama Kriterleri (Kağıda Madde Madde Yazılacaklar):
                          </span>
                          <span className="font-mono text-sky-800">
                            Toplam {q.points} Puan
                          </span>
                        </div>

                        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
                          {q.rubricItems.map((rItem, rIdx) => (
                            <div
                              key={rItem.id}
                              className="p-3.5 flex items-start justify-between gap-3 hover:bg-slate-50/80"
                            >
                              <div className="text-xs md:text-sm text-slate-800 leading-relaxed">
                                <span className="font-mono font-bold text-sky-800 mr-1.5">
                                  {rIdx + 1}.
                                </span>
                                {rItem.criteria}
                              </div>
                              <span className="font-mono tabular-nums text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded shrink-0">
                                +{rItem.points} pn
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: GENEL TEKRAR PDF ÇIKTI MERKEZİ (EXPORT & PRINT HUB) */}
      {subTab === 'pdf_cikti' && (
        <div className="space-y-6">
          {/* Configuration Card */}
          <div className="no-print bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">
                  Mobil (Telefon) Okuma Dostu & A4 Çalışma Kitapçığı Çıktısı
                </div>
                <h2 className="text-lg md:text-xl font-bold text-slate-900">
                  Genel Tekrar PDF Çıktı Merkezi (Mobil Telefon & A4 Uyumlu)
                </h2>
                <p className="text-xs md:text-sm text-slate-600 mt-1">
                  İstediğiniz bölümleri seçerek <strong>Mobil / Telefon Okuma Dostu (Büyük Punto · Tek Sütun)</strong> veya <strong>Standart A4</strong> boyutunda PDF kitapçığı olarak indirebilirsiniz.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={isGeneratingPdf}
                  onClick={() => handleDownloadPdf()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs md:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 rounded-xl transition-colors shadow-xs"
                >
                  <FileDown className="w-4 h-4" />
                  <span>
                    {isGeneratingPdf
                      ? 'PDF Dosyası Oluşturuluyor...'
                      : `${
                          activePdfPageFormat === 'mobile_phone' ? 'Mobil PDF' : 'A4 PDF'
                        } İndir (${activeThemePalette.shortLabel})`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isGeneratingDrugsPdf}
                  onClick={() => handleDownloadDrugsGuidePdf()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-xl transition-colors shadow-xs"
                >
                  <FileDown className="w-4 h-4" />
                  <span>
                    {isGeneratingDrugsPdf
                      ? 'İlaç Rehberi PDF Hazırlanıyor...'
                      : `Sadece ${SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlaç Rehberi PDF İndir (.pdf)`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Yazıcıdan Çıktı Al (Ctrl+P)</span>
                </button>
              </div>
            </div>

            {pdfSuccessNotice && (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{pdfSuccessNotice}</span>
              </div>
            )}

            {/* MOBILE PHONE vs A4 PAGE FORMAT SELECTOR */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-800 shrink-0" />
                  <h3 className="text-sm font-bold text-slate-900">
                    1. PDF Sayfa Boyutu Seçimi (Telefonda Okuma Dostu vs. A4 Kağıt Boyutu)
                  </h3>
                </div>
                <span className="text-[11px] font-mono font-semibold text-emerald-950 bg-emerald-100 px-2.5 py-1 rounded-md">
                  Aktif Boyut:{' '}
                  {activePdfPageFormat === 'mobile_phone'
                    ? 'Mobil / Telefon Okuma Dostu (Büyük Punto · Tek Sütun)'
                    : 'Standart A4 (Masaüstü & Yazıcı)'}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                A4 boyutuna göre hazırlanan PDF&apos;ler telefonda okunurken yazılar küçük kaldığı ve sağa-sola kaydırma gerektirdiği için <strong>Mobil / Telefon Okuma Dostu</strong> modunda tüm çok sütunlu tablolar otomatik olarak büyük puntolu tek sütunlu kartlara dönüştürülür.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPdfPageFormat('mobile_phone')}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all flex items-start justify-between gap-3 ${
                    activePdfPageFormat === 'mobile_phone'
                      ? 'bg-white border-emerald-600 shadow-xs'
                      : 'bg-white/70 border-emerald-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Smartphone className="w-4 h-4 text-emerald-700" />
                      <span>Mobil / Telefon Okuma Dostu Boyut (Önerilen)</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Dar dikey telefon ekranı oranı (360×640pt), büyütülmüş 11–14.5pt yazı boyutu ve yakınlaştırma gerektirmeyen tek sütunlu kart düzeni.
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-700 text-white shrink-0">
                    TELEFON DOSTU
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPdfPageFormat('a4_standard')}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all flex items-start justify-between gap-3 ${
                    activePdfPageFormat === 'a4_standard'
                      ? 'bg-white border-slate-900 shadow-xs'
                      : 'bg-white/70 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <FileText className="w-4 h-4 text-slate-700" />
                      <span>Standart A4 Sayfa Boyutu (Bilgisayar & Yazıcı)</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Klasik A4 (595×842pt) genişliğinde çok sütunlu tablolar ve yazıcıdan kağıt çıktısı almaya uygun kompakt mizanpaj.
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800 shrink-0">
                    A4 BASKI
                  </span>
                </button>
              </div>
            </div>

            {/* EYE-COMFORT / NIGHT READING MODE SELECTOR FOR PDF OUTPUT */}
            <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5 space-y-3.5">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-amber-800 shrink-0" />
                  <h3 className="text-sm font-bold text-slate-900">
                    2. PDF Göz Yormama ve Gece Okuma Modu (İndirilen PDF & Canlı Önizleme Renk Teması)
                  </h3>
                </div>
                <span className="text-[11px] font-mono font-semibold text-amber-900 bg-amber-100/80 px-2.5 py-1 rounded-md">
                  Aktif Tema: {activeThemePalette.label}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gece çalışırken beyaz zemin üstüne siyah yazı okumak gözleri yorduğu için, indireceğiniz PDF dosyasının tüm sayfalarını <strong>Sıcak Sepya (Kitap Kağıdı)</strong> veya <strong>Gece Koyu Modu</strong> arka planıyla oluşturabilirsiniz.
              </p>

              <div
                role="radiogroup"
                aria-label="PDF Göz Yormama ve Okuma Modu Seçimi"
                className="grid grid-cols-1 md:grid-cols-3 gap-3"
              >
                {/* 1. Warm Sepia (Eye Comfort Cream) */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={activePdfTheme === 'warm_sepia'}
                  onClick={() => setPdfTheme('warm_sepia')}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between gap-2 ${
                    activePdfTheme === 'warm_sepia'
                      ? 'bg-[#fbf5e6] border-amber-700 shadow-xs'
                      : 'bg-[#fbf5e6]/70 border-amber-200 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c221e]">
                      <Eye className="w-3.5 h-3.5 text-amber-800" />
                      <span>1. Sıcak Sepya / Kitap Kağıdı</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-800 text-amber-50">
                      ÖNERİLEN · GÖZ DOSTU
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5c4d42] leading-relaxed">
                    Krem-sepya kağıt zemini (#FBF5E6) ve yumuşak kahve-antrasit yazı. Beyaz parlamayı keser, tablet ve ekranda gözü yormaz.
                  </p>
                </button>

                {/* 2. Night Dark Mode */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={activePdfTheme === 'night_dark'}
                  onClick={() => setPdfTheme('night_dark')}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between gap-2 ${
                    activePdfTheme === 'night_dark'
                      ? 'bg-slate-900 border-sky-400 text-slate-100 shadow-xs'
                      : 'bg-slate-900/90 border-slate-700 text-slate-200 hover:border-sky-500/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-100">
                      <Moon className="w-3.5 h-3.5 text-sky-400" />
                      <span>2. Gece Koyu Modu (Karanlık)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30">
                      GECE ÇALIŞMA
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Koyu lacivert-arduvaz (#0F172A) PDF sayfa zemini üzerine fildişi-gri metin. Karanlık odada sıfır parlama sağlar.
                  </p>
                </button>

                {/* 3. Classic White (Printer Mode) */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={activePdfTheme === 'classic_white'}
                  onClick={() => setPdfTheme('classic_white')}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between gap-2 ${
                    activePdfTheme === 'classic_white'
                      ? 'bg-white border-slate-900 text-slate-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Sun className="w-3.5 h-3.5 text-slate-700" />
                      <span>3. Klasik Beyaz (Yazıcı Modu)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      KAĞIT BASKI
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Standart beyaz A4 kağıt üzerine siyah-lacivert metin. Yazıcıdan fiziksel kağıt çıktısı almak için uygundur.
                  </p>
                </button>
              </div>
            </div>

            {/* DEDICATED ULTRA-DETAILED 6 PRESENTATIONS PDF CARD */}
            <div className="bg-indigo-50/80 border-2 border-indigo-600 rounded-xl p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-900 bg-indigo-100 px-2.5 py-0.5 rounded-md">
                    ÖZEL KİTAPÇIK · 6 VİZE + 5 FİNAL SUNUMU KONU TEKRAR PDF&apos;İ
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-slate-900">
                    Sadece Sunumlar (6 Vize + 5 Final: Amputasyon, Anevrizma, TKP, TDP &amp; Skolyoz Taslak) Ultra-Detaylı Konu Tekrar Kitapçığı (.pdf)
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed max-w-3xl">
                    Yüklediğiniz {PRESENTATION_MODULES.length} sunumun (<strong>1. Tiroidektomi Vaka, 2. Göğüs Cerrahisi/VATS, 3. Kırık-Alçı-Traksiyon ve 8 Parametreli NVT, 4. CABG Kalp Cerrahisi, 5. Ameliyathane Hemşireliği &amp; Çalışan Güvenliği, 6. Kanıta Dayalı Hemşirelik &amp; Modifiye Aldrete/ERAS, 7. Final: Sol Diz Altı Amputasyon Vakası — O.K., 8. Final [Taslak]: Renal Arter Anevrizması &amp; FMD — G.Ö., 9. Final: Total Kalça Protezi — M.A. (113 Syf), 10. Final [Taslak]: Total Diz Protezi — M.Y., 11. Final [Revizesiz Taslak]: Konjenital Skolyoz — S.N.Ö. (113 Syf)</strong>) slayt slayt tüm detaylarını, vaka NANDA bakım planlarını, taburculuk eğitimlerini, 14&apos;lü pre-op ilaç kesilme tablosunu ve {vizeQuestions.length} sunum klasik soru çözümünü tek bir Mobil/A4 PDF kitapçığında toplar.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isGeneratingPresentationsPdf}
                    onClick={() => handleDownloadPresentationsMasterPdf()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs md:text-sm font-bold text-white bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 rounded-xl transition-colors shadow-xs"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>
                      {isGeneratingPresentationsPdf
                        ? 'Ultra-Detaylı Sunum PDF Oluşturuluyor...'
                        : 'Sadece Sunumlar Ultra-Detaylı PDF İndir (.pdf)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubTab('vize_sunum')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-indigo-900 bg-white border border-indigo-300 hover:bg-indigo-100/60 rounded-lg transition-colors"
                  >
                    <Presentation className="w-3.5 h-3.5" />
                    <span>{PRESENTATION_MODULES.length} Sunumun Detaylı Notlarını Ekranda İncele</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-indigo-200/80">
                <div>
                  <label
                    htmlFor="presentations-pdf-scope"
                    className="block text-xs font-bold text-slate-800 mb-1"
                  >
                    Sunum Kapsamı Seçin (Tüm {PRESENTATION_MODULES.length} Sunum veya Tek Sunum):
                  </label>
                  <select
                    id="presentations-pdf-scope"
                    value={presentationsPdfFilter}
                    onChange={(e) => setPresentationsPdfFilter(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-indigo-200 rounded-lg text-slate-900 font-semibold"
                  >
                    <option value="all">
                      Tüm {PRESENTATION_MODULES.length} Sunum (6 Vize + 5 Final: Amputasyon, Anevrizma, TKP, TDP &amp; Skolyoz Taslak) + Pre-Op İlaç Kesilme + 8 Parametreli NVT Tablosu
                    </option>
                    <option value="vize_all">
                      Sadece Vize Konuları (6 Vize Sunumu + {onlyVizeQuestionsCount} Vize Klasik Sorusu)
                    </option>
                    <option value="final_all">
                      Sadece Final Konuları (Amputasyon O.K. + Anevrizma G.Ö. + TKP M.A. + TDP M.Y. + Skolyoz S.N.Ö. + {finalTotalQuestionsCount} Final Sorusu)
                    </option>
                    {PRESENTATION_MODULES.map((mod, idx) => (
                      <option key={mod.id} value={mod.id}>
                        {mod.examPeriod === 'final'
                          ? mod.isDraft
                            ? 'Sadece FİNAL Sunumu [TASLAK]'
                            : 'Sadece FİNAL Sunumu'
                          : `Sadece Vize Sunumu 0${idx + 1}`}
                        : {mod.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <label className="flex items-center gap-2.5 p-2.5 w-full bg-white border border-indigo-200 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={presentationsPdfWithQuestions}
                      onChange={(e) =>
                        setPresentationsPdfWithQuestions(e.target.checked)
                      }
                      className="h-4 w-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600"
                    />
                    <span className="text-xs font-semibold text-slate-800">
                      Sunumların sonuna ilgili dönem Klasik Sorularını ve Tam Puan Rubrik Çözümlerini de ekle
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* DEDICATED SINGLE-WEEK LECTURE PDF CARD (1-16. HAFTA) */}
            <div className="bg-teal-50/70 border-2 border-teal-600 rounded-xl p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-teal-900 bg-teal-100 px-2.5 py-0.5 rounded-md">
                    TEKİL HAFTALIK KONU ANLATIMI PDF · 1–16. HAFTA
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-slate-900">
                    Her Hafta İçin Tekil Konu Anlatımı veya Akademik Kaynak PDF İndir (.pdf)
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed max-w-3xl">
                    İstediğiniz haftayı tek başına seçerek o haftanın tüm konu anlatımı bölümlerini, karşılaştırma tablolarını, kritik sayısal değerlerini, NANDA bakım planlarını, acil müdahalelerini ve kendini değerlendirme sorusunu yukarıda seçtiğiniz <strong>Mobil/A4</strong> ve <strong>Sepya/Gece/Beyaz</strong> temasıyla ayrı PDF olarak indirebilirsiniz.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2 border-t border-teal-200/80 items-end">
                <div className="lg:col-span-6">
                  <label
                    htmlFor="weekly-lecture-pdf-select"
                    className="block text-xs font-bold text-slate-800 mb-1"
                  >
                    PDF İndirilecek Haftayı / Üniteyi Seçin:
                  </label>
                  <select
                    id="weekly-lecture-pdf-select"
                    value={selectedWeeklyLectureKey}
                    onChange={(e) => setSelectedWeeklyLectureKey(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-teal-300 rounded-lg text-slate-900 font-semibold"
                  >
                    <optgroup label="Vize Dönemi Haftaları (1–6. Hafta)">
                      {instructionalSyllabusWeeks
                        .filter((w) => w.period === 'vize')
                        .map((w) => (
                          <option key={`week-${w.weekNumber}`} value={`week-${w.weekNumber}`}>
                            {w.weekNumber}. Hafta ({w.dateLabel}) — {w.topicTitle}
                          </option>
                        ))}
                    </optgroup>
                    <optgroup label="Final Dönemi Haftaları (9–16. Hafta)">
                      {instructionalSyllabusWeeks
                        .filter((w) => w.period === 'final')
                        .map((w) => (
                          <option key={`week-${w.weekNumber}`} value={`week-${w.weekNumber}`}>
                            {w.weekNumber}. Hafta ({w.dateLabel}) — {w.topicTitle}
                          </option>
                        ))}
                    </optgroup>
                    {extraCommonLectureChapters.length > 0 && (
                      <optgroup label="Ortak Sınav Üniteleri">
                        {extraCommonLectureChapters.map((ch) => (
                          <option key={`chapter:${ch.id}`} value={`chapter:${ch.id}`}>
                            Ünite {ch.chapterNumber} — {ch.title}
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                </div>

                <div className="lg:col-span-6 flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isGeneratingWeeklyLecturePdf}
                    onClick={() => handleDownloadSingleWeekLecturePdf('lecture')}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <FileDown className="w-4 h-4 shrink-0" />
                    <span>
                      {isGeneratingWeeklyLecturePdf
                        ? 'Hazırlanıyor...'
                        : 'Konu Anlatımı PDF İndir'}
                    </span>
                  </button>

                  {!selectedWeeklyLectureKey.startsWith('chapter:') && (
                    <button
                      type="button"
                      disabled={isGeneratingWeeklyLecturePdf}
                      onClick={() => handleDownloadSingleWeekLecturePdf('academic')}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-indigo-900 bg-white hover:bg-indigo-50 border border-indigo-300 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <BookMarked className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                      <span>Akademik Kaynak PDF</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700">
                Hızlı PDF Kitapçık Şablonları:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyPdfPreset('full')}
                  className="px-3.5 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  1. Tam Genel Tekrar Kitapçığı (Tüm Konular + Komplikasyonlar + 52 Soru & Çözüm)
                </button>
                <button
                  type="button"
                  onClick={() => applyPdfPreset('vize_classical_only')}
                  className="px-3.5 py-2 text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 rounded-lg transition-colors"
                >
                  2. Sadece Vize Sunum Klasik Soruları (19 Soru) + 5 Vize Sunum Özeti
                </button>
                <button
                  type="button"
                  onClick={() => applyPdfPreset('complications_and_numbers')}
                  className="px-3.5 py-2 text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  3. Hızlı Ezber Paketi (Post-Op & Anestezi Komplikasyonları + Kritik Sayılar Tablosu)
                </button>
              </div>
            </div>

            {/* Section Checkboxes & Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="text-xs font-bold text-slate-800">
                  PDF Çıktısına Dahil Edilecek Bölümleri Seçin:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    {
                      key: 'include5AxisAndNanda',
                      title: '1. Klasik Sınav 5 Eksen Formülü & 6 NANDA Şablonu',
                      desc: 'Resmi rubrik iskeleti ve hazır tam puan bakım cümleleri'
                    },
                    {
                      key: 'includePostOpAndAnesthesia',
                      title: '2. Post-Op (5W & 9 Vize/Final Konusu) + Anestezi Komplikasyonları',
                      desc: 'Malign Hipertermi, Spinal anestezi, Antidotlar ve 5W ateş tablosu'
                    },
                    {
                      key: 'includeCategoryTopics',
                      title: '3. 6 Kategorinin Detaylı Konu Tekrarı',
                      desc: 'Patofizyoloji, Pre-op/Post-op bakım, kırmızı bayraklar & mnemonikler'
                    },
                    {
                      key: 'includeCriticalNumbers',
                      title: '4. Kritik Sayısal Değerler & Sınırlar Tablosu',
                      desc: 'CVP, INR, İdrar çıkışı, Pozisyon açıları, Aldrete skoru (17 parametre)'
                    },
                    {
                      key: 'includeVizeAndDrugs',
                      title: '5. Vize Sunumları Vaka Özetleri & İlaç Rehberi',
                      desc: 'Tiroid, Göğüs, Kırık, CABG, Ameliyathane özetleri ve ilaç kesilme kuralları'
                    },
                    {
                      key: 'includeQuestionsAndRubrics',
                      title: '6. Klasik Sorular ve Tam Puan Rubrik Çözümleri',
                      desc: 'Vaka senaryoları, klasik cevap anahtarları ve puan kriterleri'
                    }
                  ].map((item) => {
                    const checked = Boolean(
                      pdfOptions[item.key as keyof PdfExportOptions]
                    );
                    return (
                      <label
                        key={item.key}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-emerald-50/60 border-emerald-400 text-slate-900'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setPdfOptions((prev) => ({
                              ...prev,
                              [item.key]: e.target.checked
                            }))
                          }
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="pdf-cat-filter"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Kategori Filtresi (Konu Tekrarı ve Sorular İçin):
                  </label>
                  <select
                    id="pdf-cat-filter"
                    value={pdfOptions.categoryFilter}
                    onChange={(e) =>
                      setPdfOptions((prev) => ({
                        ...prev,
                        categoryFilter: e.target.value as CategoryId | 'all'
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 font-medium"
                  >
                    <option value="all">Tüm Kategoriler (6 Cerrahi Branş)</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        Sadece {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="pdf-source-filter"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Soru Kaynağı Filtresi (Bölüm 6 Seçiliyse):
                  </label>
                  <select
                    id="pdf-source-filter"
                    value={pdfOptions.questionSourceFilter}
                    onChange={(e) =>
                      setPdfOptions((prev) => ({
                        ...prev,
                        questionSourceFilter: e.target.value as any
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 font-medium"
                  >
                    <option value="all">
                      Tüm Sorular (Çıkma İhtimali Yüksek + Vize &amp; Final Sunum Soruları · {EXAM_QUESTIONS.length} Soru)
                    </option>
                    <option value="final_sunum">
                      Sadece Final Konuları: Amputasyon, Anevrizma &amp; TKP Klasik Soruları ({finalTotalQuestionsCount} Soru)
                    </option>
                    <option value="vize_sunum">
                      Sadece Vize Sunumlarına Göre Çıkabilecek Klasik Sorular (19 Soru)
                    </option>
                    <option value="cikmis_sinav">
                      Sadece Çıkma İhtimali Yüksek Sorular (33 Soru)
                    </option>
                  </select>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-1.5 text-xs text-slate-700">
                  <div className="font-bold text-slate-900">
                    Seçili PDF Kitapçık Özeti:
                  </div>
                  <p>
                    • <strong>Format:</strong> A4 Dikey, Numaralı Sayfalar, Tablolu Klinik Düzen
                  </p>
                  <p>
                    • <strong>Dahil Edilen Klasik Soru & Çözüm Sayısı:</strong>{' '}
                    <span className="font-mono font-bold text-emerald-800">
                      {pdfOptions.includeQuestionsAndRubrics
                        ? EXAM_QUESTIONS.filter((q) => {
                            if (
                              pdfOptions.categoryFilter !== 'all' &&
                              q.categoryId !== pdfOptions.categoryFilter
                            )
                              return false;
                            if (
                              pdfOptions.questionSourceFilter !== 'all' &&
                              q.sourceType !== pdfOptions.questionSourceFilter
                            )
                              return false;
                            return true;
                          }).length
                        : 0}{' '}
                      Soru
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Printable Live A4 Study Guide Sheet Preview (Theme-Aware for Eye Comfort) */}
          <div
            className={`border rounded-xl p-8 space-y-8 shadow-xs transition-colors ${
              activePdfTheme === 'night_dark'
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : activePdfTheme === 'warm_sepia'
                  ? 'bg-[#fbf5e6] border-[#d6c7a7] text-[#2c221e]'
                  : 'bg-white border-slate-300 text-slate-900'
            }`}
          >
            <div
              className={`border-b-2 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 ${
                activePdfTheme === 'night_dark'
                  ? 'border-sky-400/60'
                  : activePdfTheme === 'warm_sepia'
                    ? 'border-[#854d0e]'
                    : 'border-slate-900'
              }`}
            >
              <div>
                <div
                  className={`text-xs font-mono font-bold ${
                    activePdfTheme === 'night_dark'
                      ? 'text-sky-400'
                      : activePdfTheme === 'warm_sepia'
                        ? 'text-[#854d0e]'
                        : 'text-sky-800'
                  }`}
                >
                  DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · CERRAHİ HASTALIKLARI HEMŞİRELİĞİ
                </div>
                <h2 className="text-xl font-bold mt-0.5">
                  Vize & Final Genel Tekrar ve Klasik Sınav Tam Puan Çalışma Kitapçığı (Canlı Önizleme)
                </h2>
              </div>
              <span
                className={`no-print text-xs font-mono px-3 py-1 rounded-md ${
                  activePdfTheme === 'night_dark'
                    ? 'bg-slate-800 text-sky-300 border border-slate-700'
                    : activePdfTheme === 'warm_sepia'
                      ? 'bg-[#efe4c8] text-[#452c1e]'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                Önizleme Modu: {activeThemePalette.shortLabel}
              </span>
            </div>

            {/* Preview Block 1: 5-Axis Formula & NANDA */}
            {pdfOptions.include5AxisAndNanda && (
              <section className="space-y-4">
                <h3
                  className={`text-base font-bold px-3.5 py-2 rounded-lg ${
                    activePdfTheme === 'night_dark'
                      ? 'bg-slate-800 text-sky-300'
                      : activePdfTheme === 'warm_sepia'
                        ? 'bg-[#efe4c8] text-[#2c221e]'
                        : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  BÖLÜM 1: Klasik Sınavda Tam Puan Alma Formülü (5 Eksenli Rubrik) ve 6 NANDA Tanısı
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
                  {CLASSIC_EXAM_5_AXIS_FORMULA.map((ax) => (
                    <div
                      key={ax.step}
                      className={`print-break-inside-avoid border rounded-lg p-3 text-xs space-y-1 ${
                        activePdfTheme === 'night_dark'
                          ? 'bg-slate-800/70 border-slate-700 text-slate-200'
                          : activePdfTheme === 'warm_sepia'
                            ? 'bg-[#f6eed8] border-[#d6c7a7] text-[#2c221e]'
                            : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      <div
                        className={`font-mono font-bold ${
                          activePdfTheme === 'night_dark'
                            ? 'text-sky-400'
                            : activePdfTheme === 'warm_sepia'
                              ? 'text-[#9a3412]'
                              : 'text-sky-800'
                        }`}
                      >
                        EKSEN {ax.step}: {ax.title}
                      </div>
                      <p className="opacity-90">{ax.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Preview Block 2: Post-op & Anesthesia Complications */}
            {pdfOptions.includePostOpAndAnesthesia && (
              <section className="space-y-4">
                <h3
                  className={`text-base font-bold px-3.5 py-2 rounded-lg ${
                    activePdfTheme === 'night_dark'
                      ? 'bg-slate-800 text-sky-300'
                      : activePdfTheme === 'warm_sepia'
                        ? 'bg-[#efe4c8] text-[#2c221e]'
                        : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  BÖLÜM 2: Post-Op Ateş (5W), Vize Konularının Post-Op Komplikasyonları ve Anestezi Antidotları
                </h3>
                <div className="overflow-x-auto">
                  <table
                    className={`w-full text-left border-collapse border text-xs ${
                      activePdfTheme === 'night_dark'
                        ? 'border-slate-700'
                        : activePdfTheme === 'warm_sepia'
                          ? 'border-[#d6c7a7]'
                          : 'border-slate-200'
                    }`}
                  >
                    <thead>
                      <tr
                        className={`border-b font-bold ${
                          activePdfTheme === 'night_dark'
                            ? 'bg-slate-800 border-slate-700 text-sky-300'
                            : activePdfTheme === 'warm_sepia'
                              ? 'bg-[#efe4c8] border-[#d6c7a7] text-[#2c221e]'
                              : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <th className="p-2.5 border-r border-current/15">Post-Op Dönem</th>
                        <th className="p-2.5 border-r border-current/15">5W Kodu</th>
                        <th className="p-2.5 border-r border-current/15">En Sık Neden</th>
                        <th className="p-2.5">Öncelikli Hemşirelik Girişimi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-current/15">
                      {POSTOP_FEVER_TIMELINE_5W.map((r, i) => (
                        <tr key={i}>
                          <td className="p-2.5 border-r border-current/15 font-mono font-bold">
                            {r.period}
                          </td>
                          <td className="p-2.5 border-r border-current/15 font-mono font-semibold">
                            {r.wCode}
                          </td>
                          <td
                            className={`p-2.5 border-r border-current/15 font-semibold ${
                              activePdfTheme === 'night_dark'
                                ? 'text-rose-300'
                                : 'text-red-900'
                            }`}
                          >
                            {r.primaryCause}
                          </td>
                          <td className="p-2.5">{r.nursingInterventions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Preview Block 3: Critical Numbers */}
            {pdfOptions.includeCriticalNumbers && (
              <section className="space-y-4">
                <h3
                  className={`text-base font-bold px-3.5 py-2 rounded-lg ${
                    activePdfTheme === 'night_dark'
                      ? 'bg-slate-800 text-sky-300'
                      : activePdfTheme === 'warm_sepia'
                        ? 'bg-[#efe4c8] text-[#2c221e]'
                        : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  BÖLÜM 4: Cerrahi Hemşireliği Kritik Sayısal Değerler ve Sınırlar Tablosu
                </h3>
                <div className="overflow-x-auto">
                  <table
                    className={`w-full text-left border-collapse border text-xs ${
                      activePdfTheme === 'night_dark'
                        ? 'border-slate-700'
                        : activePdfTheme === 'warm_sepia'
                          ? 'border-[#d6c7a7]'
                          : 'border-slate-200'
                    }`}
                  >
                    <thead>
                      <tr
                        className={`border-b font-bold ${
                          activePdfTheme === 'night_dark'
                            ? 'bg-slate-800 border-slate-700 text-sky-300'
                            : activePdfTheme === 'warm_sepia'
                              ? 'bg-[#efe4c8] border-[#d6c7a7] text-[#2c221e]'
                              : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <th className="p-2.5 border-r border-current/15">Kategori</th>
                        <th className="p-2.5 border-r border-current/15">Parametre</th>
                        <th className="p-2.5 border-r border-current/15">Normal / Hedef</th>
                        <th className="p-2.5 border-r border-current/15">Tehlike Sınırı</th>
                        <th className="p-2.5">Sınav Notu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-current/15">
                      {CRITICAL_NUMBERS_TABLE.filter(
                        (n) =>
                          pdfOptions.categoryFilter === 'all' ||
                          n.categoryId === 'genel_ilke' ||
                          n.categoryId === pdfOptions.categoryFilter
                      ).map((row) => (
                        <tr key={row.id}>
                          <td className="p-2 border-r border-current/15 font-semibold">
                            {row.categoryLabel}
                          </td>
                          <td className="p-2 border-r border-current/15 font-bold">
                            {row.parameter}
                          </td>
                          <td
                            className={`p-2 border-r border-current/15 font-mono ${
                              activePdfTheme === 'night_dark'
                                ? 'text-emerald-300'
                                : 'text-emerald-900'
                            }`}
                          >
                            {row.normalOrTargetValue}
                          </td>
                          <td
                            className={`p-2 border-r border-current/15 font-mono ${
                              activePdfTheme === 'night_dark'
                                ? 'text-rose-300'
                                : 'text-red-900'
                            }`}
                          >
                            {row.criticalOrDangerLimit}
                          </td>
                          <td className="p-2">{row.examNote}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Preview Block 4: Questions & Classical Rubric Solutions */}
            {pdfOptions.includeQuestionsAndRubrics && (
              <section className="space-y-4">
                <h3
                  className={`text-base font-bold px-3.5 py-2 rounded-lg ${
                    activePdfTheme === 'night_dark'
                      ? 'bg-slate-800 text-sky-300'
                      : activePdfTheme === 'warm_sepia'
                        ? 'bg-[#efe4c8] text-[#2c221e]'
                        : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  BÖLÜM 6: Seçili Sınav, Vize &amp; Final Klasik Soruları ve Tam Puan Rubrik Çözümleri
                </h3>
                <div className="space-y-4">
                  {EXAM_QUESTIONS.filter((q) => {
                    if (
                      pdfOptions.categoryFilter !== 'all' &&
                      q.categoryId !== pdfOptions.categoryFilter
                    )
                      return false;
                    if (
                      pdfOptions.questionSourceFilter !== 'all' &&
                      q.sourceType !== pdfOptions.questionSourceFilter
                    )
                      return false;
                    return true;
                  }).map((q, idx) => (
                    <div
                      key={q.id}
                      className={`print-break-inside-avoid border rounded-lg p-4 space-y-2 text-xs ${
                        activePdfTheme === 'night_dark'
                          ? 'bg-slate-800/60 border-slate-700'
                          : activePdfTheme === 'warm_sepia'
                            ? 'bg-[#f6eed8] border-[#d6c7a7]'
                            : 'border-slate-200'
                      }`}
                    >
                      <div className="font-bold text-sm">
                        {idx + 1}. [{q.code}] {q.title} ({q.points} Puan)
                      </div>
                      {q.caseContext && (
                        <p
                          className={`p-2.5 rounded border ${
                            activePdfTheme === 'night_dark'
                              ? 'bg-slate-900/70 border-slate-700 text-slate-300'
                              : activePdfTheme === 'warm_sepia'
                                ? 'bg-[#fbf5e6] border-[#d6c7a7] text-[#452c1e]'
                                : 'text-slate-700 bg-slate-50 border-slate-200'
                          }`}
                        >
                          <strong>Vaka:</strong> {q.caseContext}
                        </p>
                      )}
                      <p className="font-semibold">
                        Soru: {q.questionText}
                      </p>
                      <p
                        className={`p-2.5 rounded border ${
                          activePdfTheme === 'night_dark'
                            ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                            : activePdfTheme === 'warm_sepia'
                              ? 'bg-[#efe4c8] border-[#b49b6b] text-[#2c221e]'
                              : 'text-emerald-950 bg-emerald-50/50 border-emerald-200'
                        }`}
                      >
                        <strong>Tam Puan Klasik Cevap Anahtarı:</strong> {q.officialAnswer}
                      </p>
                      <ul className="space-y-1 pl-4 list-disc opacity-90">
                        {q.rubricItems.map((r) => (
                          <li key={r.id}>
                            {r.criteria} <strong>(+{r.points} Puan)</strong>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}

      {/* SECTION 3: POST-OP & ANESTHESIA COMPLICATIONS */}
      {subTab === 'komplikasyonlar' && (
        <div className="space-y-6">
          {/* Sub-filter Toolbar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Komplikasyon Bölümü Seçimi"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setComplicationSection('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  complicationSection === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tüm Komplikasyonlar (Post-Op + Anestezi)
              </button>
              <button
                type="button"
                onClick={() => setComplicationSection('vize_postop')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  complicationSection === 'vize_postop'
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Vize Konularının Post-Op Komplikasyonları (5W & 5 Vaka)
              </button>
              <button
                type="button"
                onClick={() => setComplicationSection('anestezi')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  complicationSection === 'anestezi'
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Anesteziye Özgü Komplikasyonlar & Antidotlar
              </button>
            </div>

            <button
              type="button"
              onClick={() => onStartModuleQuiz('genel_cerrahi', 'vize_sunum')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Komplikasyon & Vize Sorularını Çöz</span>
            </button>
          </div>

          {/* PART A: 5W POST-OP TIMELINE & VIZE TOPIC COMPLICATIONS */}
          {(complicationSection === 'all' || complicationSection === 'vize_postop') && (
            <div className="space-y-6">
              {/* 5W Fever & Complication Timeline Table */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-5 border-b border-slate-200 bg-slate-50">
                  <h2 className="text-base md:text-lg font-bold text-slate-900">
                    A. Postoperatif Ateş ve Komplikasyonların Gelişim Gününe Göre Ayırıcı Tanısı (5W Kuralı)
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Sınavlarda "Ameliyat sonrası X. günde gelişen ateşin/tablonun en olası nedeni nedir?" sorusunun altın anahtarı:
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">Post-Op Zaman Dilimi</th>
                        <th className="py-3 px-4">5W Kodu</th>
                        <th className="py-3 px-4">En Sık Komplikasyon Nedeni</th>
                        <th className="py-3 px-4">Klinik Bulgular</th>
                        <th className="py-3 px-4">Öncelikli Hemşirelik Girişimi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                      {POSTOP_FEVER_TIMELINE_5W.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 align-top font-mono tabular-nums font-bold text-slate-900 whitespace-nowrap">
                            {row.period}
                          </td>
                          <td className="py-3.5 px-4 align-top font-mono font-bold text-sky-800 whitespace-nowrap">
                            {row.wCode}
                          </td>
                          <td className="py-3.5 px-4 align-top font-semibold text-red-900 leading-relaxed">
                            {row.primaryCause}
                          </td>
                          <td className="py-3.5 px-4 align-top leading-relaxed">
                            {row.clinicalSigns}
                          </td>
                          <td className="py-3.5 px-4 align-top leading-relaxed font-medium text-emerald-950 bg-emerald-50/20">
                            {row.nursingInterventions}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Vize & Final Topics Specific Post-Op Complications */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <h2 className="text-base md:text-lg font-bold text-slate-900">
                      B. Vize ve Final Cerrahi Konularının Spesifik Post-Op Komplikasyonları ({VIZE_POSTOP_COMPLICATIONS.length} Konu)
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Vize (Tiroid, Göğüs, Kırık/Alçı, CABG, Ameliyathane) ve Final (Ampütasyon O.K., Anevrizma G.Ö./PAH, TKP/TDP/Skolyoz, Kalp Kapak) komplikasyonları.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedVizeCompId('all')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        selectedVizeCompId === 'all'
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      Tüm Konular ({VIZE_POSTOP_COMPLICATIONS.length})
                    </button>
                    {VIZE_POSTOP_COMPLICATIONS.map((grp, idx) => (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() => setSelectedVizeCompId(grp.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          selectedVizeCompId === grp.id
                            ? grp.examPeriod === 'final'
                              ? 'bg-rose-700 text-white'
                              : 'bg-sky-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        0{idx + 1}. {grp.topicTitle.split('(')[0].replace(/^\d+\.\s*/, '').trim()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  {visibleVizeComplications.map((group) => (
                    <div
                      key={group.id}
                      className="border border-slate-200 rounded-xl overflow-hidden"
                    >
                      <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                group.examPeriod === 'final'
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-sky-600 text-white'
                              }`}
                            >
                              {group.examPeriod === 'final' ? 'FİNAL KONUSU' : 'VİZE KONUSU'}
                            </span>
                            <h3 className="text-sm md:text-base font-bold">{group.topicTitle}</h3>
                          </div>
                          <p className="text-xs text-slate-300">{group.caseReference}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onStartModuleQuiz(group.categoryId, 'all')}
                          className="px-3 py-1.5 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-lg transition-colors cursor-pointer"
                        >
                          Bu Konunun Sorularını Çöz
                        </button>
                      </div>

                      <div className="divide-y divide-slate-200">
                        {group.complications.map((comp, cIdx) => (
                          <div
                            key={cIdx}
                            className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 hover:bg-slate-50/60 transition-colors"
                          >
                            <div className="lg:col-span-3 space-y-1">
                              <div className="text-xs md:text-sm font-bold text-red-950">
                                ▲ {comp.name}
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                <strong className="font-semibold text-slate-800">
                                  Zaman & Neden:{' '}
                                </strong>
                                {comp.timingAndCause}
                              </p>
                            </div>

                            <div className="lg:col-span-4 text-xs text-slate-800 leading-relaxed bg-amber-50/50 border border-amber-200/80 rounded-lg p-3.5">
                              <strong className="font-bold text-amber-950 block mb-1">
                                Klinik Belirtiler ve Tanı Kriterleri:
                              </strong>
                              {comp.clinicalFindings}
                            </div>

                            <div className="lg:col-span-5 text-xs text-slate-800 leading-relaxed bg-emerald-50/50 border border-emerald-200/80 rounded-lg p-3.5">
                              <strong className="font-bold text-emerald-950 block mb-1">
                                Klasik Sınavda Yazılacak Hemşirelik Girişimi:
                              </strong>
                              {comp.nursingManagement}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PART B: ANESTHESIA-SPECIFIC COMPLICATIONS & ANTIDOTES */}
          {(complicationSection === 'all' || complicationSection === 'anestezi') && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <div className="text-xs font-bold text-red-800 uppercase tracking-wider mb-1">
                    Anestezi ve Ayılma Ünitesi (PACU) Rehberi
                  </div>
                  <h2 className="text-lg md:text-xl font-bold text-slate-900">
                    C. Anesteziye Özgü Komplikasyonlar (Genel, Malign Hipertermi, Spinal/Epidural, Lokal ve PACU)
                  </h2>
                  <p className="text-xs md:text-sm text-slate-600 mt-1">
                    Genel anestezi solunum acilleri, Malign Hipertermi krizi, Spinal/Epidural anestezi komplikasyonları, Lokal Anestezik Toksisitesi (LAST) ve Modifiye Aldrete Skoru.
                  </p>
                </div>

                <div className="space-y-6">
                  {ANESTHESIA_COMPLICATIONS.map((section) => (
                    <div
                      key={section.id}
                      className="border border-slate-200 rounded-xl overflow-hidden"
                    >
                      <div className="bg-slate-100 border-b border-slate-200 px-5 py-3.5">
                        <h3 className="text-sm md:text-base font-bold text-slate-900">
                          {section.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">{section.subtitle}</p>
                      </div>

                      <div className="divide-y divide-slate-200">
                        {section.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4"
                          >
                            <div className="lg:col-span-3 space-y-1.5">
                              <div className="text-xs md:text-sm font-bold text-slate-900">
                                {item.complication}
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                <strong className="font-semibold text-slate-800">
                                  Mekanizma / Tetikleyici:{' '}
                                </strong>
                                {item.triggerOrMechanism}
                              </p>
                            </div>

                            <div className="lg:col-span-4 text-xs text-slate-800 leading-relaxed bg-red-50/40 border border-red-200/80 rounded-lg p-3.5 whitespace-pre-line">
                              <strong className="font-bold text-red-950 block mb-1">
                                Erken ve Klasik Bulgular:
                              </strong>
                              {item.earlyAndClassicSigns}
                            </div>

                            <div className="lg:col-span-5 text-xs text-slate-800 leading-relaxed bg-sky-50/50 border border-sky-200/80 rounded-lg p-3.5 whitespace-pre-line">
                              <strong className="font-bold text-sky-950 block mb-1">
                                Acil Müdahale ve Hemşirelik Bakımı:
                              </strong>
                              {item.emergencyAndNursingAction}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Anesthesia & Perioperative Antidotes Table */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-5 border-b border-slate-200 bg-slate-900 text-white">
                  <h2 className="text-base md:text-lg font-bold">
                    D. Anestezi ve Cerrahi Acillerde Kullanılan Spesifik Antidotlar (Panzehirler) Tablosu
                  </h2>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Sınavlarda hem çoktan seçmeli hem de klasik vaka sorularında doğrudan sorulan ilaç-antidot eşleştirmeleri:
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">Klinik Durum / İlaç Grubu</th>
                        <th className="py-3 px-4">Tetikleyici İlaç / Ajanlar</th>
                        <th className="py-3 px-4">Spesifik Antidot (Panzehir)</th>
                        <th className="py-3 px-4">Kritik Hemşirelik ve Sınav Notu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                      {ANESTHESIA_ANTIDOTES_TABLE.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 align-top font-bold text-slate-900">
                            {row.drugGroupOrCondition}
                          </td>
                          <td className="py-3.5 px-4 align-top text-slate-700">
                            {row.agents}
                          </td>
                          <td className="py-3.5 px-4 align-top font-mono font-bold text-emerald-900 bg-emerald-50/40">
                            {row.specificAntidote}
                          </td>
                          <td className="py-3.5 px-4 align-top leading-relaxed text-slate-800">
                            {row.nursingNote}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: 6 CATEGORIES DETAILED TOPIC REVIEW */}
      {subTab === 'konu_tekrari' && (
        <div className="space-y-6">
          {/* Category Selector Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Konu Tekrarı Kategorisi"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORY_TOPIC_GUIDES.map((guide) => {
                const isSelected = guide.categoryId === selectedTopicCatId;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setSelectedTopicCatId(guide.categoryId)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {guide.categoryName}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onStartModuleQuiz(activeTopicGuide.categoryId, 'all')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{activeTopicGuide.categoryName} Sorularını Çöz</span>
            </button>
          </div>

          {/* Active Category Topic Review Sheet */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-sky-800 mb-1">
                  {activeTopicGuide.categoryName} · Kapsamlı Ders ve Sınav Tekrar Notu
                </div>
                <h2 className="text-lg md:text-xl font-bold text-slate-900">
                  {activeTopicGuide.title}
                </h2>
                <p className="text-xs md:text-sm text-slate-600 mt-1">
                  {activeTopicGuide.subtitle}
                </p>
              </div>

              <div className="shrink-0">
                <SpeakButton
                  track={buildTopicGuideSpeechTrack(activeTopicGuide)}
                  label={`${activeTopicGuide.categoryName} Konu Tekrarını Sesli Dinle`}
                  variant="primary"
                  size="sm"
                  showStopWhenActive
                />
              </div>
            </div>

            {/* Pathophysiology & Core Concepts */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                A. Patofizyoloji ve Temel Klinik Kavramlar
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeTopicGuide.pathophysiologyAndConcept.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs md:text-sm text-slate-800 leading-relaxed"
                  >
                    <span className="font-mono font-bold text-sky-800 mr-1.5">
                      0{idx + 1}.
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Pre-op & Post-op Two-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  B. Ameliyat Öncesi (Pre-Op) Altın Kurallar
                </h3>
                <ul className="space-y-2.5">
                  {activeTopicGuide.preOpGoldenRules.map((rule, idx) => (
                    <li
                      key={idx}
                      className="bg-amber-50/60 border border-amber-200/90 rounded-lg p-3.5 text-xs md:text-sm text-slate-800 leading-relaxed"
                    >
                      <span className="font-mono font-bold text-amber-900 mr-1.5">
                        Pre-0{idx + 1}:
                      </span>
                      {rule}
                    </li>
                  ))}
                </ul>

                {/* Mnemonics / Memory Codes */}
                <div className="pt-2 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    C. Sınav Hafıza Kodları (Mnemonikler)
                  </h3>
                  {activeTopicGuide.mnemonics.map((m, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900 text-white rounded-xl p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-slate-700 pb-2">
                        <span className="font-mono text-xs font-bold text-sky-300">
                          {m.code}
                        </span>
                        <span className="text-[11px] text-slate-300">
                          {m.meaning}
                        </span>
                      </div>
                      <ul className="space-y-1 text-xs text-slate-200 leading-relaxed">
                        {m.details.map((d, dIdx) => (
                          <li key={dIdx}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  D. Ameliyat Sonrası (Post-Op) Hemşirelik Bakımı ve Özel İzlem İlkeleri
                </h3>
                <ul className="space-y-2.5">
                  {activeTopicGuide.postOpNursingCare.map((care, idx) => (
                    <li
                      key={idx}
                      className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs md:text-sm text-slate-800 leading-relaxed"
                    >
                      <span className="font-mono font-bold text-sky-800 mr-1.5">
                        Post-0{idx + 1}:
                      </span>
                      {care}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Red Flags & Emergencies Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-red-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-700" />
                <span>
                  E. Kritik Komplikasyonlar (Kırmızı Bayraklar) ve Acil Hemşirelik Müdahalesi
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeTopicGuide.redFlagsAndEmergencies.map((rf, idx) => (
                  <div
                    key={idx}
                    className="bg-red-50/50 border border-red-200 rounded-xl p-4 space-y-2"
                  >
                    <div className="text-xs md:text-sm font-bold text-red-950">
                      ▲ {rf.complication}
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      <strong className="font-semibold text-slate-900">
                        Klinik Belirtiler:{' '}
                      </strong>
                      {rf.signs}
                    </p>
                    <p className="text-xs text-emerald-950 bg-white border border-red-200/70 rounded-lg p-2.5 leading-relaxed">
                      <strong className="font-semibold text-emerald-900">
                        Acil Hemşirelik Girişimi:{' '}
                      </strong>
                      {rf.immediateAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Classical Exam Blueprint for This Category */}
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-900">
                F. Klasik Sınavda Bu Kategoriden Soru Geldiğinde Nasıl Cevap Yazılır?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeTopicGuide.classicExamBlueprint.map((bp, idx) => (
                  <div
                    key={idx}
                    className="bg-sky-50/60 border border-sky-200 rounded-xl p-4 space-y-2.5"
                  >
                    <div className="text-xs md:text-sm font-bold text-sky-950">
                      {bp.questionPattern}
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-800 leading-relaxed">
                      {bp.howToAnswerStepByStep.map((line, lIdx) => (
                        <li
                          key={lIdx}
                          className="bg-white border border-sky-200/80 rounded-lg p-2.5"
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5: CLASSICAL EXAM ANSWERING GUIDE & NANDA TEMPLATES */}
      {subTab === 'klasik_rehber' && (
        <div className="space-y-6">
          {/* 5-Axis Rubric Scoring Formula */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                DEÜ Cerrahi Hemşireliği Klasik Sınavlarında Tam Puan Alma Formülü (5 Eksenli Rubrik İskeleti)
              </h2>
              <p className="text-xs md:text-sm text-slate-600 mt-1">
                Çıkma ihtimali yüksek sınav sorularının resmi cevap anahtarları (RUBRİK) incelendiğinde, hangi vaka sorulursa sorulsun puanların aşağıdaki 5 eksene dağıtıldığı görülmektedir. Sınavda cevabınızı bu 5 sırayla yazarsanız hiçbir rubrik puanını kaçırmazsınız:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {CLASSIC_EXAM_5_AXIS_FORMULA.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="font-mono text-xs font-bold text-sky-700">
                      EKSEN {item.step}
                    </div>
                    <h3 className="text-xs md:text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-200 text-[11px] text-slate-700 leading-relaxed">
                    {item.examples.map((ex, idx) => (
                      <li key={idx} className="bg-white border border-slate-200/80 rounded p-2">
                        • {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 6 NANDA Diagnosis Ready-to-Write Templates */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-base md:text-lg font-bold text-slate-900">
                En Sık Sorulan 6 Hemşirelik Tanısı (NANDA) İçin Kurtarıcı Tam Puan Cümleleri
              </h2>
              <p className="text-xs md:text-sm text-slate-600 mt-1">
                Sınavda vaka senaryosu değişse bile hemşirelik tanıları ortaktır. Aşağıdaki şablon cümleleri kağıda maddeler halinde yazdığınızda doğrudan resmi rubrik kriterlerini karşılarsınız.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {CLASSIC_NANDA_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <div className="border-b border-slate-200 pb-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {tpl.diagnosisTitle}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">{tpl.whenAsked}</p>
                    </div>
                    <span className="text-xs font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5 shrink-0">
                      Hedef: {tpl.targetOutcome}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-8 space-y-2">
                      <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>Sınav Kağıdına Madde Madde Yazılacak Tam Puan Girişimleri:</span>
                      </div>
                      <ul className="space-y-2">
                        {tpl.mustWriteSentences.map((sentence, sIdx) => (
                          <li
                            key={sIdx}
                            className="text-xs md:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed"
                          >
                            <span className="font-mono font-bold text-sky-800 mr-2">
                              Madde {sIdx + 1}:
                            </span>
                            {sentence}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-4 space-y-3">
                      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
                        <div className="text-xs font-bold text-amber-950">
                          Mutlaka Yazılması Gereken Rakamlar:
                        </div>
                        <ul className="space-y-1.5 text-xs font-mono text-amber-950">
                          {tpl.criticalNumbers.map((num, nIdx) => (
                            <li
                              key={nIdx}
                              className="bg-white border border-amber-200/80 rounded px-2.5 py-1.5"
                            >
                              • {num}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-red-50/60 border border-red-200 rounded-xl p-4 space-y-1.5">
                        <div className="text-xs font-bold text-red-950">
                          ▲ Sınavda Puan Kaybettiren Hata (Yazmayın!):
                        </div>
                        <p className="text-xs text-red-900 leading-relaxed">
                          {tpl.commonMistakeToAvoid}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 6: CRITICAL NUMERICAL VALUES & LIMITS TABLE */}
      {subTab === 'sayisal_tablo' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-200 space-y-4 bg-slate-50">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-base md:text-lg font-bold text-slate-900">
                  Cerrahi Hemşireliği Kritik Sayısal Değerler, Dereceler, Süreler ve Sınırlar Tablosu
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Hem çoktan seçmeli testlerde hem de klasik sınav rubriklerinde doğrudan puan getiren tüm sayısal değerler.
                </p>
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <label htmlFor="number-search-input" className="sr-only">
                  Sayısal Değer Ara
                </label>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="number-search-input"
                  type="search"
                  value={numberSearch}
                  onChange={(e) => setNumberSearch(e.target.value)}
                  placeholder="Değer ara (örn. CVP, INR, Aldrete, Dantrolen)..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-2 focus:outline-sky-600"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'Tümü' },
                { id: 'genel_ilke', label: 'Genel Pre-op / Anestezi & PACU' },
                { id: 'kardiyoloji', label: 'Kardiyoloji' },
                { id: 'noroloji', label: 'Nöroloji' },
                { id: 'ortopedi', label: 'Ortopedi' },
                { id: 'genel_cerrahi', label: 'Genel & Göğüs Cerrahisi' },
                { id: 'kadin_dogum', label: 'Kadın Doğum' },
                { id: 'cocuk_cerrahisi', label: 'Çocuk Cerrahisi' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setNumberCatFilter(cat.id as any)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                    numberCatFilter === cat.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Klinik Parametre / Kural</th>
                  <th className="py-3 px-4">Normal / Hedef Değer</th>
                  <th className="py-3 px-4">Kritik / Tehlike Sınırı</th>
                  <th className="py-3 px-4">Sınav ve Rubrik Notu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                {filteredNumbers.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 align-top font-semibold text-sky-900 whitespace-nowrap">
                      {row.categoryLabel}
                    </td>
                    <td className="py-3.5 px-4 align-top font-bold text-slate-900">
                      {row.parameter}
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums font-semibold text-emerald-900 bg-emerald-50/30">
                      {row.normalOrTargetValue}
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums text-red-900 bg-red-50/30">
                      {row.criticalOrDangerLimit}
                    </td>
                    <td className="py-3.5 px-4 align-top leading-relaxed text-slate-700">
                      {row.examNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 7: 6 MIDTERM PRESENTATIONS ULTRA-DETAILED TOPIC GUIDE & PERIOPERATIVE DRUG GUIDE */}
      {subTab === 'vize_sunum' && (
        <div className="space-y-8">
          {/* Top Master PDF Export Banner for the 6 Presentations */}
          <div className="bg-indigo-950 text-white rounded-xl p-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-indigo-300">
                  SADECE SUNUMLAR İÇİN EKSİKSİZ KONU TEKRAR KİTAPÇIĞI (6 VİZE + 5 FİNAL)
                </div>
                <h2 className="text-lg md:text-xl font-bold">
                  Vize &amp; Finalde Sorumlu Olduğunuz {PRESENTATION_MODULES.length} Sunumun Ultra-Detaylı Konu Tekrarı ve Vaka Bakım Planları
                </h2>
                <p className="text-xs md:text-sm text-indigo-200 leading-relaxed max-w-3xl">
                  1) Tiroidektomi (Ç.E.), 2) Göğüs Cerrahisi VATS (A.G.S.), 3) Kırık &amp; 8 Parametreli NVT (S.S.), 4) CABG Kalp Cerrahisi (Z.K. · 6. Hafta Vize), 5) Ameliyathane Hemşireliği, 6) Kanıta Dayalı Hemşirelik &amp; Modifiye Aldrete/ERAS, 7) <strong>FİNAL: Sol Diz Altı Amputasyon — O.K. (107 Syf)</strong>, 8) <strong>FİNAL [TASLAK]: Renal Arter Anevrizması &amp; FMD — G.Ö. (99 Syf)</strong>, 9) <strong>FİNAL: Total Kalça Protezi — M.A. (113 Syf)</strong>, 10) <strong>FİNAL [TASLAK]: Total Diz Protezi (TDP) — M.Y. (124 Syf)</strong>, 11) <strong>FİNAL [REVİZESİZ TASLAK]: Konjenital Skolyoz — S.N.Ö. (113 Syf)</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={isGeneratingPresentationsPdf}
                  onClick={() => handleDownloadPresentationsMasterPdf('all', true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 rounded-xl transition-colors shadow-xs"
                >
                  <FileDown className="w-4 h-4" />
                  <span>
                    {isGeneratingPresentationsPdf
                      ? 'Sunum PDF Oluşturuluyor...'
                      : `Tüm ${PRESENTATION_MODULES.length} Sunumu PDF İndir (${activeThemePalette.shortLabel})`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isGeneratingPresentationsPdf}
                  onClick={() =>
                    handleDownloadPresentationsMasterPdf(
                      activeModule.id,
                      activeModule.examPeriod === 'final'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-indigo-800 hover:bg-indigo-700 border border-indigo-600 rounded-xl transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Sadece Seçili Sunumu PDF İndir</span>
                </button>
              </div>
            </div>

            {/* Compact Eye-Comfort Theme Switcher inside Vize Presentations Banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-indigo-800/80 text-xs">
              <span className="text-indigo-200 font-medium flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-amber-300" />
                <span>PDF Göz Yormama / Gece Okuma Teması:</span>
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'warm_sepia', label: 'Sıcak Sepya (Göz Dostu)' },
                    { id: 'night_dark', label: 'Gece Koyu Modu' },
                    { id: 'classic_white', label: 'Klasik Beyaz' }
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPdfTheme(t.id)}
                    className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                      activePdfTheme === t.id
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-indigo-900/90 text-indigo-200 hover:bg-indigo-800'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {pdfSuccessNotice && (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-950 bg-emerald-100 border border-emerald-300 rounded-lg px-4 py-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>{pdfSuccessNotice}</span>
              </div>
            )}
          </div>

          {/* Presentation Selector Cards (Grouped: Vize 6 Modules vs Final 1 Module) */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h3 className="text-base md:text-lg font-bold text-slate-900">
                  Vize ve Final Sunumları Ayrımı ({visiblePresentationModules.length} Sunum Gösteriliyor)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Vize dönemindeki 6 sunum ile Final dönemindeki Amputasyon (O.K.), TKP (M.A.), Anevrizma (G.Ö. · Taslak), TDP (M.Y. · Taslak) ve Skolyoz (S.N.Ö. · Revizesiz Taslak) vaka sunumlarını ayrı ayrı veya birlikte inceleyebilirsiniz.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  role="group"
                  aria-label="Sunum Sınav Dönemi Ayrımı"
                  className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl p-1"
                >
                  <button
                    type="button"
                    aria-pressed={activeExamPeriod === 'all'}
                    onClick={() => handleSelectExamPeriod('all')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                      activeExamPeriod === 'all'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    Tümü ({PRESENTATION_MODULES.length})
                  </button>
                  <button
                    type="button"
                    aria-pressed={activeExamPeriod === 'vize'}
                    onClick={() => handleSelectExamPeriod('vize')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                      activeExamPeriod === 'vize'
                        ? 'bg-sky-700 text-white'
                        : 'text-sky-900 hover:bg-white'
                    }`}
                  >
                    Vize Konuları ({vizePresentationModules.length})
                  </button>
                  <button
                    type="button"
                    aria-pressed={activeExamPeriod === 'final'}
                    onClick={() => handleSelectExamPeriod('final')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                      activeExamPeriod === 'final'
                        ? 'bg-rose-700 text-white'
                        : 'text-rose-900 hover:bg-white'
                    }`}
                  >
                    Final Konuları ({finalPresentationModules.length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onStartModuleQuiz(
                      activeModule.categoryId,
                      activeModule.examPeriod === 'final' ? 'final_sunum' : 'vize_sunum'
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors whitespace-nowrap ${
                    activeModule.examPeriod === 'final'
                      ? 'bg-rose-700 hover:bg-rose-800'
                      : 'bg-sky-700 hover:bg-sky-800'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {activeModule.id === 'sunum-amputasyon-final'
                      ? `Final Amputasyon Sorularını Çöz (${finalAmputationQuestionsCount})`
                      : activeModule.id === 'sunum-anevrizma-final'
                        ? `Final Anevrizma Sorularını Çöz (${finalAneurysmQuestionsCount})`
                        : activeModule.id === 'sunum-tkp-final'
                          ? `Final TKP Sorularını Çöz (${finalTkpQuestionsCount})`
                          : activeModule.id === 'sunum-tdp-final'
                            ? `Final TDP Sorularını Çöz (${finalTdpQuestionsCount})`
                            : activeModule.id === 'sunum-skolyoz-final'
                              ? `Final Skolyoz Sorularını Çöz (${finalSkolyozQuestionsCount})`
                              : 'Bu Sunumun Sorularını Çöz'}
                  </span>
                </button>
              </div>
            </div>

            {/* Vize Presentations Group */}
            {activeExamPeriod !== 'final' && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-sky-200/80">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-700 text-white">
                      VİZE DÖNEMİ SUNUMLARI ({vizePresentationModules.length} SUNUM)
                    </span>
                    <span className="text-xs text-slate-600">
                      Ara sınav kapsamındaki cerrahi vaka &amp; teorik sunumlar
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={isGeneratingPresentationsPdf}
                    onClick={() => handleDownloadPresentationsMasterPdf('vize_all', true)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-800 hover:text-sky-950 whitespace-nowrap"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Sadece 6 Vize Sunumu PDF İndir</span>
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Vize Dönemi Sunumları"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
                >
                  {vizePresentationModules.map((mod, idx) => {
                    const isActive = mod.id === activeModule.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModuleId(mod.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all ${
                          isActive
                            ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                            : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-mono text-slate-500">
                            Vize Sunum 0{idx + 1}
                          </span>
                          <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-sky-100 text-sky-900 whitespace-nowrap">
                            VİZE
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-900 line-clamp-2">
                          {mod.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Final Presentations Group */}
            {activeExamPeriod !== 'vize' && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-rose-200/80">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-700 text-white">
                      FİNAL DÖNEMİ SUNUMLARI ({finalPresentationModules.length} VAKA SUNUMU)
                    </span>
                    <span className="text-xs text-slate-600">
                      9. Hf Amputasyon (O.K.) + 10. Hf Anevrizma (G.Ö.) + 11. Hf TKP (M.A.) + 13. Hf TDP (M.Y.) + 14. Hf Skolyoz (S.N.Ö. · Taslak)
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={isGeneratingPresentationsPdf}
                    onClick={() => handleDownloadPresentationsMasterPdf('final_all', true)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-800 hover:text-rose-950 whitespace-nowrap"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Sadece Final Sunumları PDF İndir</span>
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Final Dönemi Sunumları"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
                >
                  {finalPresentationModules.map((mod, idx) => {
                    const isActive = mod.id === activeModule.id;
                    const isDraft = Boolean(mod.isDraft);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModuleId(mod.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all ${
                          isActive
                            ? isDraft
                              ? 'bg-amber-50 border-amber-500 text-slate-900 shadow-xs'
                              : 'bg-rose-50 border-rose-600 text-slate-900 shadow-xs'
                            : isDraft
                              ? 'bg-amber-50/40 border-amber-300 hover:bg-amber-50 text-slate-800'
                              : 'bg-rose-50/40 border-rose-300 hover:bg-rose-50 text-slate-800'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-xs font-mono font-semibold ${
                              isDraft ? 'text-amber-800' : 'text-rose-700'
                            }`}
                          >
                            Final Sunum 0{idx + 1}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {isDraft && (
                              <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-600 text-white whitespace-nowrap">
                                TASLAK · REVİZE BEKLENİYOR
                              </span>
                            )}
                            <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-rose-700 text-white whitespace-nowrap">
                              FİNAL KONUSU
                            </span>
                          </div>
                        </div>
                        <div className="text-xs font-bold text-slate-900 line-clamp-2">
                          {mod.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Active Presentation Detail View */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-8">
            <div className="border-b border-slate-200 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {activeModule.examPeriod === 'final' ? (
                    <span className="font-mono font-bold text-white bg-rose-700 px-2 py-0.5 rounded text-[11px]">
                      FİNAL VAKA SUNUMU
                    </span>
                  ) : (
                    <span className="font-mono font-bold text-white bg-sky-700 px-2 py-0.5 rounded text-[11px]">
                      VİZE SUNUMU
                    </span>
                  )}
                  {activeModule.isDraft && (
                    <span className="font-mono font-bold text-white bg-amber-600 px-2 py-0.5 rounded text-[11px]">
                      TASLAK · REVİZE BEKLENİYOR
                    </span>
                  )}
                  <span>{activeModule.courseCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeModule.instructor}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeModule.id === 'sunum-amputasyon-final' &&
                    onOpenAmputationFinalPdf && (
                      <button
                        type="button"
                        onClick={() => onOpenAmputationFinalPdf(1)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-900 bg-rose-50 hover:bg-rose-100 border border-rose-300 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-rose-700" />
                        <span>Orijinal 107 Syf PDF&apos;i Aç</span>
                      </button>
                    )}

                  {activeModule.id === 'sunum-anevrizma-final' &&
                    onOpenAneurysmFinalPdf && (
                      <button
                        type="button"
                        onClick={() => onOpenAneurysmFinalPdf(1)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-700" />
                        <span>Orijinal 99 Syf Taslak PDF&apos;i Aç</span>
                      </button>
                    )}

                  {activeModule.id === 'sunum-tkp-final' &&
                    onOpenTkpFinalPdf && (
                      <button
                        type="button"
                        onClick={() => onOpenTkpFinalPdf(1)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-900 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-rose-700" />
                        <span>Orijinal 113 Syf PDF&apos;i Aç</span>
                      </button>
                    )}

                  {activeModule.id === 'sunum-tdp-final' &&
                    onOpenTdpFinalPdf && (
                      <button
                        type="button"
                        onClick={() => onOpenTdpFinalPdf(1)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-700" />
                        <span>Orijinal 124 Syf Taslak PDF&apos;i Aç</span>
                      </button>
                    )}

                  {activeModule.id === 'sunum-skolyoz-final' &&
                    onOpenSkolyozFinalPdf && (
                      <button
                        type="button"
                        onClick={() => onOpenSkolyozFinalPdf(1)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-700" />
                        <span>Orijinal 113 Syf Taslak PDF&apos;i Aç</span>
                      </button>
                    )}

                  <SpeakButton
                    track={buildPresentationModuleSpeechTrack(activeModule)}
                    label="Bu Sunumu Baştan Sona Sesli Dinle"
                    variant="primary"
                    size="sm"
                    showStopWhenActive
                  />
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900">
                {activeModule.title}
              </h3>

              {activeModule.isDraft && activeModule.draftNotice && (
                <div
                  role="status"
                  className="mt-3 flex items-start gap-2.5 bg-amber-50 border-2 border-amber-400 rounded-xl p-3.5 text-xs md:text-sm text-amber-950 leading-relaxed"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Taslak Sunum Bildirimi: </strong>
                    {activeModule.draftNotice}
                  </div>
                </div>
              )}

              <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5 mt-3 leading-relaxed">
                <strong className="font-semibold text-slate-900">Vaka ve Sunum Kapsamı: </strong>
                {activeModule.patientCase}
              </p>
            </div>

            {/* Key Highlights & Critical Exam Pearls */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  Sunumdaki Temel Klinik Bilgiler ve Kanıta Dayalı İlkeler
                </h4>
                <ul className="space-y-2.5">
                  {activeModule.keyHighlights.map((item, i) => (
                    <li
                      key={i}
                      className="text-xs md:text-sm text-slate-800 bg-slate-50/80 border border-slate-200/80 rounded-lg p-3.5 leading-relaxed"
                    >
                      <span className="font-mono font-bold text-sky-800 mr-2">
                        0{i + 1}.
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2.5">
                  <h4 className="text-sm font-bold text-amber-950">
                    {activeModule.examPeriod === 'final'
                      ? 'Final Sınavında Çıkabilecek Sorular ve Kritik Noktalar (Tam Puan İpuçları)'
                      : 'Vize Sınavında Çıkabilecek Sorular ve Kritik Noktalar (Tam Puan İpuçları)'}
                  </h4>
                  <ul className="space-y-2 text-xs md:text-sm text-amber-950 leading-relaxed">
                    {activeModule.criticalExamPearls.map((pearl, i) => (
                      <li
                        key={i}
                        className="bg-white/90 border border-amber-200/80 rounded-lg p-3"
                      >
                        • {pearl}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-900">
                    Sunumda Alınan Öncelikli Hemşirelik Tanıları (NANDA)
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {activeModule.nursingDiagnoses.map((diag, i) => (
                      <li
                        key={i}
                        className="bg-white border border-slate-200/80 rounded-md px-3 py-2 font-medium text-slate-800"
                      >
                        {i + 1}. {diag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* SLIDE-BY-SLIDE ULTRA-DETAILED SECTIONS */}
            {activeModule.detailedSections && activeModule.detailedSections.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900">
                    Slayt Slayt Ultra-Detaylı Konu Anlatımı ve Klinik Rehber ({activeModule.detailedSections.length} Alt Bölüm)
                  </h4>
                  <span className="text-xs font-mono text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-md">
                    Sınavda Eksiksiz Klasik Cevap Kaynağı
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {activeModule.detailedSections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                        <div className="text-sm font-bold text-indigo-950">
                          {sec.heading}
                        </div>
                        <SpeakButton
                          track={buildPresentationModuleSpeechTrack(activeModule, idx)}
                          label="Bölümü Sesli Dinle"
                          variant="default"
                        />
                      </div>
                      <ul className="space-y-2">
                        {sec.bullets.map((bp, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-xs md:text-sm text-slate-800 bg-white border border-slate-200/90 rounded-lg p-3 leading-relaxed"
                          >
                            <span className="font-mono font-bold text-indigo-700 mr-1.5">
                              •
                            </span>
                            {bp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FULL NANDA CARE PLANS FROM THE PRESENTATION */}
            {activeModule.carePlanDetails && activeModule.carePlanDetails.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <h4 className="text-base font-bold text-slate-900">
                  Sunumdaki Vakanın Detaylı NANDA Hemşirelik Bakım Planları ({activeModule.carePlanDetails.length} Tam Plan)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeModule.carePlanDetails.map((cp, idx) => (
                    <div
                      key={idx}
                      className="bg-emerald-50/40 border border-emerald-200 rounded-xl p-4 space-y-2.5"
                    >
                      <div className="text-xs font-mono font-bold text-emerald-900 uppercase">
                        NANDA BAKIM PLANI 0{idx + 1}
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {cp.diagnosis}
                      </div>
                      <div className="text-xs text-slate-700 bg-white border border-emerald-100 rounded-lg p-2.5">
                        <strong>Etiyoloji / İlişkili Faktör ve Kanıtlar: </strong>
                        {cp.causeAndSigns}
                      </div>
                      <div className="text-xs text-emerald-950 bg-emerald-100/70 rounded-lg p-2.5">
                        <strong>Beklenen Sonuç (NOC / Hedef): </strong>
                        {cp.targetOutcome}
                      </div>
                      <div className="space-y-1.5 pt-1">
                        <div className="text-xs font-bold text-slate-800">
                          Hemşirelik Girişimleri (NIC):
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {cp.interventions.map((intv, iIdx) => (
                            <li
                              key={iIdx}
                              className="bg-white border border-slate-200/80 rounded-md px-2.5 py-1.5 leading-relaxed"
                            >
                              {iIdx + 1}. {intv}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DISCHARGE EDUCATION */}
            {activeModule.dischargeEducation &&
              activeModule.dischargeEducation.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <h4 className="text-base font-bold text-slate-900">
                    Taburculuk Eğitimi ve Evde Bakım İlkeleri (Sınavda Klasik Soru Maddeleri)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {activeModule.dischargeEducation.map((edu, idx) => (
                      <div
                        key={idx}
                        className="bg-sky-50/60 border border-sky-200 rounded-lg p-3 text-xs md:text-sm text-slate-800 leading-relaxed"
                      >
                        <span className="font-mono font-bold text-sky-800 mr-1.5">
                          0{idx + 1}.
                        </span>
                        {edu}
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>

          {/* SPECIAL TABLE 1: 8-Parameter Orthopedic Neurovascular Assessment Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-base font-bold text-slate-900">
                Ortopedi Sunumu Özel Tablosu: 8 Parametreli Nörovasküler Tanılama (NVT) ve İzlem Sıklığı
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Prof. Dr. Özlem Bilik sunumundaki (6P + Ödem + Kapiller Dolum) 8 parametrenin değerlendirme yöntemi, normal bulgusu ve patolojik yorumu.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-800">
                    <th className="py-3 px-4">NVT Parametresi</th>
                    <th className="py-3 px-4">Değerlendirme Yöntemi</th>
                    <th className="py-3 px-4">Normal Bulgu</th>
                    <th className="py-3 px-4">Patolojik / Anormal Bulgu ve Yorumu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {ORTHOPEDIC_NVT_PARAMETERS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {row.parameter}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        {row.assessmentMethod}
                      </td>
                      <td className="py-3 px-4 text-emerald-900 font-medium bg-emerald-50/30">
                        {row.normalFinding}
                      </td>
                      <td className="py-3 px-4 text-red-900 font-medium bg-red-50/30 leading-relaxed">
                        {row.abnormalInterpretation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SPECIAL TABLE 2: Pre-Op Drug & Herbal Stopping Table (From Thyroid Presentation) */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-base font-bold text-slate-900">
                Tiroidektomi Sunumu Özel Tablosu: Ameliyat Öncesi İlaçların ve Bitkisel Ürünlerin Kesilme Süreleri
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Cerrahi öncesi hangi ilaç veya bitkisel destek kaç gün önce kesilmeli, hangisine ameliyat sabahı devam edilmeli? (Tam Liste)
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-800">
                    <th className="py-3 px-4">İlaç Grubu / Kategori</th>
                    <th className="py-3 px-4">Örnek İlaçlar / Ürünler</th>
                    <th className="py-3 px-4">Kesilme / Uygulama Kuralı</th>
                    <th className="py-3 px-4">Klinik Gerekçe / Sınav Notu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {PREOP_DRUG_STOPPING_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {row.categoryOrAgent}
                      </td>
                      <td className="py-3 px-4 font-medium text-sky-900">
                        {row.examples}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-red-900 bg-red-50/30">
                        {row.stopTimingOrRule}
                      </td>
                      <td className="py-3 px-4 leading-relaxed">
                        {row.clinicalReason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complete Perioperative Drug Reference Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-50">
              <div>
                <h3 className="text-base md:text-lg font-bold text-slate-900">
                  Vize &amp; Final Sunumlarındaki Vakaların Kullandığı Tüm İlaçların Farmakolojik Rehberi ({allDrugs.length} İlaç)
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Sınavlarda sıkça sorulan ilaçların etken maddesi, grubu, etki mekanizması, yan etkileri ve ameliyat öncesi kesilme/devam kuralları.
                </p>
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <label htmlFor="drug-search-input" className="sr-only">
                  İlaç Ara
                </label>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="drug-search-input"
                  type="search"
                  value={drugSearch}
                  onChange={(e) => setDrugSearch(e.target.value)}
                  placeholder="İlaç veya etken madde ara (örn. Plavix, Clexane, Lasix)..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-2 focus:outline-sky-600"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">İlaç Adı & Etken Madde</th>
                    <th className="py-3 px-4">İlaç Grubu & Kullanım Nedeni</th>
                    <th className="py-3 px-4">Etki Mekanizması</th>
                    <th className="py-3 px-4">Önemli Yan Etkiler</th>
                    <th className="py-3 px-4">Perioperatif Kural / Kesilme Süresi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                  {filteredDrugs.map((drug, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 align-top font-semibold text-slate-900">
                        <div>{drug.name}</div>
                        <div className="text-slate-500 font-normal mt-0.5">
                          {drug.activeIngredient}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-semibold text-sky-900">{drug.group}</div>
                        <div className="text-slate-600 mt-0.5">{drug.indication}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top leading-relaxed">
                        {drug.mechanism}
                      </td>
                      <td className="py-3.5 px-4 align-top leading-relaxed text-red-900">
                        {drug.sideEffects}
                      </td>
                      <td className="py-3.5 px-4 align-top leading-relaxed font-medium text-slate-900">
                        {drug.perioperativeRule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
