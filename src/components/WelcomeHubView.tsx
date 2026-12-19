import React, { useMemo, useRef, useState } from 'react';
import {
  CategoryMeta,
  CategoryId,
  CategoryStat,
  ExamPeriodFilter
} from '../types/exam';
import { computeOverallSummary } from '../utils/examLogic';
import {
  HomeSearchResult,
  searchHomeResources
} from '../utils/homeSearch';
import { StudySubTab } from './PresentationsGuideView';
import { WeeklySyllabusPanel } from './WeeklySyllabusPanel';
import {
  downloadDrugsGuidePdf,
  downloadPresentationsMasterPdf,
  downloadStudyGuidePdf,
  PdfColorTheme,
  PdfPageFormat
} from '../utils/pdfExportBuilder';
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileDown,
  FileText,
  Layers,
  Pill,
  Play,
  Presentation,
  Search,
  Smartphone,
  Stethoscope,
  X
} from 'lucide-react';

interface WelcomeHubViewProps {
  categories: CategoryMeta[];
  categoryStats: CategoryStat[];
  overallSummary: ReturnType<typeof computeOverallSummary>;
  selectedExamPeriod: ExamPeriodFilter;
  onSelectExamPeriod: (period: ExamPeriodFilter) => void;
  totalQuestionsCount: number;
  vizeQuestionsCount: number;
  finalQuestionsCount: number;
  flashcardsCount: number;
  totalDrugsCount: number;
  caseDrugsCount: number;
  orthoExtraDrugsCount: number;
  lecturesCount: number;
  onOpenStudyMode: (chapterId?: string) => void;
  onOpenLectures: (lectureId?: string, examPeriodOverride?: ExamPeriodFilter) => void;
  onOpenAcademicLectures: (
    weekNumber?: number,
    examPeriodOverride?: ExamPeriodFilter
  ) => void;
  onOpenSolver: (
    mode?: 'test' | 'rubrik',
    sourceType?: 'all' | 'vize_sunum' | 'final_sunum',
    examPeriodOverride?: ExamPeriodFilter
  ) => void;
  onOpenClassicExam?: (examPeriodOverride?: ExamPeriodFilter) => void;
  onOpenQuestionBank: (examPeriodOverride?: ExamPeriodFilter) => void;
  onOpenQuestionInSolver: (questionId: string, mode?: 'test' | 'rubrik') => void;
  onOpenPresentationsTab: (
    subTab: StudySubTab,
    moduleId?: string,
    examPeriodOverride?: ExamPeriodFilter
  ) => void;
  onOpenDrugsGuide: (
    initialScope?:
      | 'all'
      | 'vize_vakasi'
      | 'ortopedi_defteri_ek'
      | 'ortopedi_defteri_tumu',
    searchTerm?: string
  ) => void;
  onOpenStats: () => void;
  onStartCategoryPractice: (categoryId: CategoryId) => void;
  onOpenOrthoDrugHandbookPdf: () => void;
  onOpenAmputationFinalPdf: () => void;
  onOpenAneurysmFinalPdf: () => void;
  onOpenTkpFinalPdf: () => void;
  onOpenTdpFinalPdf: () => void;
  onOpenSkolyozFinalPdf: () => void;
}

type BottomHubTab = 'syllabus' | 'branches' | 'pdfs';

const QUICK_SEARCH_SUGGESTIONS = [
  'Amputasyon',
  'Anevrizma',
  'Fludex SR',
  'KABG',
  'Kompartman',
  'Chvostek'
];

export const WelcomeHubView: React.FC<WelcomeHubViewProps> = ({
  categories,
  categoryStats,
  overallSummary,
  selectedExamPeriod,
  onSelectExamPeriod,
  totalQuestionsCount,
  vizeQuestionsCount,
  finalQuestionsCount,
  flashcardsCount,
  totalDrugsCount,
  caseDrugsCount,
  orthoExtraDrugsCount,
  lecturesCount,
  onOpenStudyMode,
  onOpenLectures,
  onOpenAcademicLectures,
  onOpenSolver,
  onOpenClassicExam,
  onOpenQuestionBank,
  onOpenQuestionInSolver,
  onOpenPresentationsTab,
  onOpenDrugsGuide,
  onOpenStats,
  onStartCategoryPractice,
  onOpenOrthoDrugHandbookPdf,
  onOpenAmputationFinalPdf,
  onOpenAneurysmFinalPdf,
  onOpenTkpFinalPdf,
  onOpenTdpFinalPdf,
  onOpenSkolyozFinalPdf
}) => {
  const [homeQuery, setHomeQuery] = useState('');
  const [activeHubTab, setActiveHubTab] = useState<BottomHubTab>('syllabus');
  const bottomWorkspaceRef = useRef<HTMLElement | null>(null);
  const [quickPdfFormat, setQuickPdfFormat] =
    useState<PdfPageFormat>('mobile_phone');
  const [quickPdfTheme, setQuickPdfTheme] =
    useState<PdfColorTheme>('warm_sepia');
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const searchResults = useMemo(
    () => searchHomeResources(homeQuery, selectedExamPeriod, 10),
    [homeQuery, selectedExamPeriod]
  );

  const handleSelectSearchResult = (item: HomeSearchResult) => {
    if (item.type === 'lecture' && item.target.lectureId) {
      onOpenLectures(item.target.lectureId, item.target.examPeriod);
      return;
    }
    if (item.type === 'presentation' && item.target.moduleId) {
      onOpenPresentationsTab(
        'vize_sunum',
        item.target.moduleId,
        item.target.examPeriod
      );
      return;
    }
    if (item.type === 'drug') {
      onOpenDrugsGuide(
        item.target.drugScope ?? 'all',
        item.target.drugQuery ?? ''
      );
      return;
    }
    if (item.type === 'question' && item.target.questionId) {
      onOpenQuestionInSolver(item.target.questionId, 'test');
      return;
    }
    if (item.type === 'flashcard') {
      onOpenPresentationsTab(
        'flashcards',
        undefined,
        item.target.examPeriod ?? selectedExamPeriod
      );
      return;
    }
    if (item.type === 'syllabus') {
      if (item.target.moduleId) {
        onOpenPresentationsTab(
          'vize_sunum',
          item.target.moduleId,
          item.target.examPeriod
        );
      } else if (item.target.lectureId) {
        onOpenLectures(item.target.lectureId, item.target.examPeriod);
      } else {
        setHomeQuery('');
        setActiveHubTab('syllabus');
      }
    }
  };

  const handleQuickDownload = async (
    type:
      | 'presentations'
      | 'presentations_vize'
      | 'amputation_final'
      | 'drugs_all'
      | 'drugs_case'
      | 'drugs_ortho'
      | 'study_guide'
  ) => {
    setDownloadingKey(type);
    setDownloadNotice(null);
    const formatSuffix =
      quickPdfFormat === 'mobile_phone' ? '-Mobil-Telefon-Boyutu' : '-A4-Boyutu';
    const themeSuffix =
      quickPdfTheme === 'night_dark'
        ? '-Gece-Modu'
        : quickPdfTheme === 'warm_sepia'
          ? '-Sepya'
          : '-Beyaz';
    const formatLabel =
      quickPdfFormat === 'mobile_phone' ? 'Mobil Telefon Dostu' : 'Standart A4';

    try {
      if (type === 'amputation_final') {
        await downloadPresentationsMasterPdf(
          'final_all',
          true,
          `DEU-Cerrahi-Final-Konulari-Amputasyon-Anevrizma-TKP-ve-TDP-Taslak${formatSuffix}${themeSuffix}.pdf`,
          quickPdfTheme,
          quickPdfFormat
        );
        setDownloadNotice(
          `Final Konuları (Amputasyon + TKP + Anevrizma/TDP/Skolyoz Taslak + ${finalQuestionsCount} Soru) PDF (${formatLabel}) indirildi.`
        );
      } else if (type === 'presentations_vize') {
        await downloadPresentationsMasterPdf(
          'vize_all',
          true,
          `DEU-Cerrahi-Vize-Konulari-6-Sunum-ve-19-Klasik-Soru${formatSuffix}${themeSuffix}.pdf`,
          quickPdfTheme,
          quickPdfFormat
        );
        setDownloadNotice(
          `Vize Konuları (6 Sunum + ${vizeQuestionsCount} Klasik Soru) PDF (${formatLabel}) indirildi.`
        );
      } else if (type === 'presentations') {
        await downloadPresentationsMasterPdf(
          'all',
          true,
          `DEU-Cerrahi-11-Sunum-Vize-ve-Final-Konu-Tekrar-Rehberi${formatSuffix}${themeSuffix}.pdf`,
          quickPdfTheme,
          quickPdfFormat
        );
        setDownloadNotice(
          `11 Sunum (6 Vize + 5 Final) & ${vizeQuestionsCount + finalQuestionsCount} Klasik Soru PDF (${formatLabel}) indirildi.`
        );
      } else if (type === 'drugs_all') {
        await downloadDrugsGuidePdf(
          'all',
          `DEU-Cerrahi-ve-Ortopedi-${totalDrugsCount}-Ilac-Rehberi${formatSuffix}${themeSuffix}.pdf`,
          quickPdfTheme,
          'all',
          quickPdfFormat
        );
        setDownloadNotice(
          `Tüm ${totalDrugsCount} Cerrahi & Ortopedi İlaç Rehberi PDF (${formatLabel}) indirildi.`
        );
      } else if (type === 'drugs_case') {
        await downloadDrugsGuidePdf(
          'all',
          `DEU-Cerrahi-Vize-ve-Final-Vakasi-${caseDrugsCount}-Ilac-Rehberi${formatSuffix}${themeSuffix}.pdf`,
          quickPdfTheme,
          'vize_vakasi',
          quickPdfFormat
        );
        setDownloadNotice(
          `Vakalarda Kullanılan ${caseDrugsCount} İlaç PDF (${formatLabel}) indirildi.`
        );
      } else if (type === 'drugs_ortho') {
        await downloadDrugsGuidePdf(
          'all',
          `DEU-Ortopedi-Defteri-Vaka-Disi-${orthoExtraDrugsCount}-Ek-Ilac-Rehberi${formatSuffix}${themeSuffix}.pdf`,
          quickPdfTheme,
          'ortopedi_defteri_ek',
          quickPdfFormat
        );
        setDownloadNotice(
          `Ortopedi Servisi İlaç Defteri (Vaka Dışı ${orthoExtraDrugsCount} Ek İlaç) PDF (${formatLabel}) indirildi.`
        );
      } else {
        await downloadStudyGuidePdf(
          {
            include5AxisAndNanda: true,
            includePostOpAndAnesthesia: true,
            includeCategoryTopics: true,
            includeCriticalNumbers: true,
            includeVizeAndDrugs: true,
            includeQuestionsAndRubrics: true,
            questionSourceFilter: 'all',
            categoryFilter: 'all',
            colorTheme: quickPdfTheme,
            pageFormat: quickPdfFormat
          },
          `DEU-Cerrahi-Genel-Tekrar-Tam-Kitapcik${formatSuffix}${themeSuffix}.pdf`
        );
        setDownloadNotice(
          `Genel Tekrar Tam PDF Kitapçığı (${formatLabel}) indirildi.`
        );
      }
    } finally {
      setDownloadingKey(null);
    }
  };

  const classicQuestionsTotal = vizeQuestionsCount + finalQuestionsCount;

  return (
    <div className="space-y-7">
      {/* 1. HERO HEADER + PERIOD SWITCHER + UNIVERSAL INSTANT SEARCH */}
      <section aria-labelledby="welcome-heading" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">
              Dokuz Eylül Üniversitesi Hemşirelik Fakültesi · Şube 1
            </p>
            <h1
              id="welcome-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              Cerrahi Hemşireliği
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Detaylı konu anlatımları, vaka sunumları, ilaç rehberi, çıkma ihtimali yüksek sorular, bilgi kartları ve mobil PDF kitapçıklarına tek ekrandan ulaşın.
            </p>
          </div>

          {/* Clean Period Filter */}
          <div
            role="group"
            aria-label="Sınav Dönemi Seçimi"
            className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              aria-pressed={selectedExamPeriod === 'all'}
              onClick={() => onSelectExamPeriod('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedExamPeriod === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Tümü
            </button>
            <button
              type="button"
              aria-pressed={selectedExamPeriod === 'vize'}
              onClick={() => onSelectExamPeriod('vize')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedExamPeriod === 'vize'
                  ? 'bg-sky-700 text-white'
                  : 'text-slate-600 hover:text-sky-800 hover:bg-slate-50'
              }`}
            >
              Vize (6 Sunum)
            </button>
            <button
              type="button"
              aria-pressed={selectedExamPeriod === 'final'}
              onClick={() => onSelectExamPeriod('final')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedExamPeriod === 'final'
                  ? 'bg-rose-700 text-white'
                  : 'text-slate-600 hover:text-rose-800 hover:bg-slate-50'
              }`}
            >
              Final (5 Sunum)
            </button>
          </div>
        </div>

        {/* Universal Instant Search */}
        <div className="relative">
          <div className="relative flex items-center bg-white border border-slate-300 rounded-xl shadow-2xs focus-within:border-sky-600 focus-within:ring-2 focus-within:ring-sky-100 transition-all">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 ml-4 shrink-0"
            />
            <input
              type="text"
              role="searchbox"
              value={homeQuery}
              onChange={(e) => setHomeQuery(e.target.value)}
              placeholder="İlaç, sunum, soru, bilgi kartı veya hafta ara (örn. Fludex SR, Amputasyon, Anevrizma, KABG, Chvostek)..."
              aria-label="Tüm içeriklerde hızlı arama"
              className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {homeQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setHomeQuery('')}
                aria-label="Aramayı temizle"
                className="mr-3 p-1 text-slate-400 hover:text-slate-700 rounded-md transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick suggestion chips when query is empty */}
          {homeQuery.trim().length < 2 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>Hızlı ara:</span>
              {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setHomeQuery(term)}
                  className="text-slate-600 hover:text-sky-700 underline decoration-slate-300 underline-offset-4 hover:decoration-sky-500 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          {/* Live Search Results Panel */}
          {homeQuery.trim().length >= 2 && (
            <div
              role="region"
              aria-label="Hızlı arama sonuçları"
              className="mt-2 bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden"
            >
              {searchResults.length === 0 ? (
                <div className="px-4 py-5 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    &ldquo;{homeQuery}&rdquo; için{' '}
                    {selectedExamPeriod === 'all'
                      ? 'tüm içeriklerde'
                      : selectedExamPeriod === 'vize'
                        ? 'Vize kapsamında'
                        : 'Final kapsamında'}{' '}
                    eşleşme bulunamadı.
                  </span>
                  {selectedExamPeriod !== 'all' && (
                    <button
                      type="button"
                      onClick={() => onSelectExamPeriod('all')}
                      className="text-xs font-semibold text-sky-700 hover:underline"
                    >
                      Tüm dönemlerde ara
                    </button>
                  )}
                </div>
              ) : (
                <div>
                  <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span className="tabular-nums">
                      {searchResults.length} sonuç gösteriliyor
                    </span>
                    <span>Açmak için bir öğeye tıklayın</span>
                  </div>
                  <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectSearchResult(item)}
                          className="w-full px-4 py-3 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <span className="font-semibold text-sky-700">
                                {item.typeLabel}
                              </span>
                              <span>·</span>
                              <span className="truncate">{item.meta}</span>
                            </div>
                            <div className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {item.subtitle}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Compact Progress & Quick Jump Strip */}
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">İlerleme:</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {overallSummary.solvedCount} / {totalQuestionsCount} soru
              </span>
              <span className="text-slate-300">|</span>
              <span className="font-mono font-semibold text-sky-700 tabular-nums">
                %{overallSummary.overallAccuracyRate} başarı
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenStats}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-sky-700 transition-colors whitespace-nowrap"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>İstatistikler</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenStudyMode(undefined)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Konu Çalışma Modu (4 Aşama)</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenLectures(undefined, selectedExamPeriod)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Konu Anlatımları ({lecturesCount} Ünite)</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAcademicLectures(undefined, selectedExamPeriod)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>Akademik Kaynaklar (14 Hafta)</span>
            </button>
            {onOpenClassicExam && (
              <button
                type="button"
                onClick={() => onOpenClassicExam(selectedExamPeriod)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Klasik Sınav Provası (13 Vaka)</span>
              </button>
            )}
            {selectedExamPeriod === 'vize' ? (
              <button
                type="button"
                onClick={() =>
                  onOpenPresentationsTab('vize_sunum', 'sunum-tiroid', 'vize')
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>6 Vize Sunumu</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-amputasyon-final',
                      'final'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Final: Amputasyon (O.K.)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-anevrizma-final',
                      'final'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Final: Anevrizma (Taslak)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-tkp-final',
                      'final'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-900 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Final: TKP (M.A.)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-tdp-final',
                      'final'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Final: TDP (Taslak)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-skolyoz-final',
                      'final'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Final: Skolyoz (Taslak)</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => onOpenSolver('test', 'all', selectedExamPeriod)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              <span>
                {selectedExamPeriod === 'vize'
                  ? 'Vize Sorularını Çöz'
                  : selectedExamPeriod === 'final'
                    ? 'Final Sorularını Çöz'
                    : 'Soru Çözmeye Başla'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. PRIMARY QUICK-ACCESS DIRECTORY (6 CLEAN SINGLE-LEVEL CARDS COVERING EVERY MODULE) */}
      <section aria-labelledby="modules-directory-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="modules-directory-heading"
            className="text-sm font-semibold text-slate-900"
          >
            Çalışma Modülleri
          </h2>
          <span className="text-xs text-slate-500">
            Tüm bölümlere ve alt araçlara doğrudan geçiş
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Tile 1: Detaylı Konu Anlatımları (NEW DEDICATED SECTION) */}
          <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Konu Anlatımları · {lecturesCount} Detaylı Ünite</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Detaylı Konu Anlatımları
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Patofizyoloji, karşılaştırma tabloları, NANDA bakım planları, acil müdahale protokolleri ve sesli anlatımla Vize &amp; Final müfredatı.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenStudyMode(undefined)}
                  className="inline-flex items-center justify-between px-3 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                >
                  <span>4 Aşamalı Çalışma Modu</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLectures(undefined, selectedExamPeriod)}
                  className="inline-flex items-center justify-between px-3 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <span>Konu Anlatımları ({lecturesCount})</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span className="text-slate-400 font-medium">Ön Hazırlık:</span>
                <button
                  type="button"
                  onClick={() => onOpenLectures('konu-total-kalca-protezi', 'final')}
                  className="text-teal-800 hover:text-teal-950 font-semibold transition-colors"
                >
                  11. Hf Kalça
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenLectures('konu-damar-cerrahisi-pah-aso', 'final')}
                  className="text-teal-800 hover:text-teal-950 font-semibold transition-colors"
                >
                  12. Hf Damar
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenLectures('konu-total-diz-protezi', 'final')}
                  className="text-teal-800 hover:text-teal-950 font-semibold transition-colors"
                >
                  13. Hf Diz
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenLectures('konu-skolyoz-omurga-cerrahisi', 'final')}
                  className="text-teal-800 hover:text-teal-950 font-semibold transition-colors"
                >
                  14. Hf Skolyoz
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenLectures('konu-kalp-kapak-cerrahisi', 'final')}
                  className="text-teal-800 hover:text-teal-950 font-semibold transition-colors"
                >
                  15. Hf Kapak
                </button>
              </div>
            </div>
          </article>

          {/* Tile 2: Vize & Final Sunumları */}
          <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                <Presentation className="w-4 h-4 text-sky-700 shrink-0" />
                <span>Vaka Sunumları · 6 Vize, 5 Final</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Vize &amp; Final Sunumları
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                11 ders ve vaka sunumunun slayt özetleri, hasta bakım planları, 8 parametreli NVT ve sesli dinleme desteği.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() =>
                  onOpenPresentationsTab(
                    'vize_sunum',
                    selectedExamPeriod === 'final'
                      ? 'sunum-amputasyon-final'
                      : undefined,
                    selectedExamPeriod
                  )
                }
                className="w-full inline-flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <span>
                  {selectedExamPeriod === 'vize'
                    ? '6 Vize Sunumunu Aç'
                    : selectedExamPeriod === 'final'
                      ? '5 Final Sunumunu Aç'
                      : 'Tüm Sunumları Aç (11 Modül)'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-amputasyon-final',
                      'final'
                    )
                  }
                  className="text-rose-700 hover:text-rose-800 font-medium transition-colors"
                >
                  Amputasyon (O.K.)
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-anevrizma-final',
                      'final'
                    )
                  }
                  className="text-amber-800 hover:text-amber-900 font-medium transition-colors"
                >
                  Anevrizma (Taslak)
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-tkp-final',
                      'final'
                    )
                  }
                  className="text-rose-700 hover:text-rose-900 font-medium transition-colors"
                >
                  TKP (M.A.)
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-tdp-final',
                      'final'
                    )
                  }
                  className="text-amber-800 hover:text-amber-900 font-medium transition-colors"
                >
                  TDP (Taslak)
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresentationsTab(
                      'vize_sunum',
                      'sunum-skolyoz-final',
                      'final'
                    )
                  }
                  className="text-amber-800 hover:text-amber-900 font-medium transition-colors"
                >
                  Skolyoz (Taslak)
                </button>
              </div>
            </div>
          </article>

          {/* Tile 3: İlaç Rehberi */}
          <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                <Pill className="w-4 h-4 text-teal-700 shrink-0" />
                <span>İlaç Rehberi · {totalDrugsCount} ilaç</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Cerrahi &amp; Ortopedi İlaçları
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Vakalarda geçen {caseDrugsCount} ilaç ile DEÜ Ortopedi Defteri&apos;ndeki vaka dışı {orthoExtraDrugsCount} ek ilaç; pre-op kesme süreleri ve antidotlar.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenDrugsGuide('all', '')}
                className="w-full inline-flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <span>İlaç Rehberini Aç ({totalDrugsCount} İlaç)</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenDrugsGuide('vize_vakasi', '')}
                  className="text-teal-800 hover:text-teal-950 font-medium transition-colors tabular-nums"
                >
                  Vaka İçi ({caseDrugsCount})
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenDrugsGuide('ortopedi_defteri_ek', '')}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors tabular-nums"
                >
                  Ortopedi Ek ({orthoExtraDrugsCount})
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenDrugsGuide('ortopedi_defteri_tumu', '')}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors"
                >
                  Defter Tümü
                </button>
              </div>
            </div>
          </article>

          {/* Tile 4: Soru Çözümü & Soru Bankası */}
          <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                <ClipboardList className="w-4 h-4 text-sky-700 shrink-0" />
                <span>
                  Sorular · {totalQuestionsCount} soru ({classicQuestionsTotal}{' '}
                  klasik)
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Çıkma İhtimali Yüksek Sorular
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Test ve klasik rubrik modunda soru çözün; {vizeQuestionsCount} vize ve {finalQuestionsCount} final klasik sorusunun tam puan cevaplarını inceleyin.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenSolver('test', 'all', selectedExamPeriod)}
                className="w-full inline-flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
              >
                <span>
                  {selectedExamPeriod === 'vize'
                    ? 'Vize Soru Çözücüyü Aç'
                    : selectedExamPeriod === 'final'
                      ? 'Final Soru Çözücüyü Aç'
                      : `Soru Çözücüyü Aç (${totalQuestionsCount} Soru)`}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenSolver('rubrik', 'vize_sunum', 'vize')}
                  className="text-sky-700 hover:text-sky-900 font-medium transition-colors tabular-nums"
                >
                  Vize Klasik ({vizeQuestionsCount})
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenSolver('rubrik', 'final_sunum', 'final')}
                  className="text-rose-700 hover:text-rose-900 font-medium transition-colors tabular-nums"
                >
                  Final Klasik ({finalQuestionsCount})
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenQuestionBank(selectedExamPeriod)}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors"
                >
                  Soru Bankası
                </button>
                {onOpenClassicExam && (
                  <>
                    <span className="text-slate-300">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenClassicExam(selectedExamPeriod)}
                      className="text-teal-800 hover:text-teal-950 font-semibold transition-colors"
                    >
                      Klasik Prova (13 Vaka)
                    </button>
                  </>
                )}
              </div>
            </div>
          </article>

          {/* Tile 5: Bilgi Kartları, Komplikasyonlar & 5 Eksen Rehberi */}
          <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
                <Layers className="w-4 h-4 text-indigo-700 shrink-0" />
                <span>Flashcard ({flashcardsCount}) · 5W &amp; 5 Eksen</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Bilgi Kartları &amp; Klinik Rehber
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Chvostek, 6P, Beck triadı kartlarını tekrar edin; post-op 5W ateş takvimi, antidotlar, sayısal eşikler ve 5 eksen şablonuna ulaşın.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() =>
                  onOpenPresentationsTab(
                    'flashcards',
                    undefined,
                    selectedExamPeriod
                  )
                }
                className="w-full inline-flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <span>Bilgi Kartlarını Aç ({flashcardsCount} Kart)</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenPresentationsTab('komplikasyonlar')}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors"
                >
                  5W &amp; Komplikasyonlar
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenPresentationsTab('klasik_rehber')}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors"
                >
                  5 Eksen &amp; NANDA
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => onOpenPresentationsTab('sayisal_tablo')}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors"
                >
                  Sayısal Değerler
                </button>
              </div>
            </div>
          </article>

          {/* Tile 6: Mobil PDF & Orijinal PDF Arşivleri */}
          <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Smartphone className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>PDF Merkezi · Mobil &amp; A4</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Mobil PDF &amp; Orijinal Kaynaklar
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Telefonda rahat okunan büyük puntolu Sepya/Gece PDF kitapçıkları indirin veya sunum ve ilaç defteri kaynaklarını görüntüleyin.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenPresentationsTab('pdf_cikti')}
                className="w-full inline-flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <span>Gelişmiş PDF Merkezini Aç</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setActiveHubTab('pdfs');
                    bottomWorkspaceRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }}
                  className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
                >
                  Hızlı İndir
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={onOpenOrthoDrugHandbookPdf}
                  className="text-slate-600 hover:text-sky-700 font-medium transition-colors"
                >
                  Ortopedi PDF
                </button>
                <span className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={onOpenAmputationFinalPdf}
                  className="text-slate-600 hover:text-rose-700 font-medium transition-colors"
                >
                  Amputasyon PDF
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. TABBED BOTTOM WORKSPACE: HAFTALIK PROGRAM · 6 CERRAHİ BRANŞ · HIZLI PDF & ARŞİVLER */}
      <section
        ref={bottomWorkspaceRef}
        aria-label="Hızlı Erişim Sekmeleri"
        className="space-y-4 scroll-mt-20"
      >
        <div
          role="tablist"
          aria-label="Ana sayfa alt çalışma sekmeleri"
          className="flex flex-wrap items-center gap-2 border-b border-slate-200"
        >
          <button
            type="button"
            role="tab"
            id="hub-tab-syllabus"
            aria-selected={activeHubTab === 'syllabus'}
            aria-controls="hub-panel-syllabus"
            onClick={() => setActiveHubTab('syllabus')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap ${
              activeHubTab === 'syllabus'
                ? 'border-sky-700 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Haftalık Program (16 Hafta)</span>
          </button>

          <button
            type="button"
            role="tab"
            id="hub-tab-branches"
            aria-selected={activeHubTab === 'branches'}
            aria-controls="hub-panel-branches"
            onClick={() => setActiveHubTab('branches')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap ${
              activeHubTab === 'branches'
                ? 'border-sky-700 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Stethoscope className="w-4 h-4 shrink-0" />
            <span>6 Cerrahi Branş</span>
          </button>

          <button
            type="button"
            role="tab"
            id="hub-tab-pdfs"
            aria-selected={activeHubTab === 'pdfs'}
            aria-controls="hub-panel-pdfs"
            onClick={() => setActiveHubTab('pdfs')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap ${
              activeHubTab === 'pdfs'
                ? 'border-sky-700 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileDown className="w-4 h-4 shrink-0" />
            <span>Hızlı Mobil PDF &amp; Orijinal Kaynaklar</span>
          </button>
        </div>

        {/* TAB PANEL 1: WEEKLY SYLLABUS */}
        {activeHubTab === 'syllabus' && (
          <div
            role="tabpanel"
            id="hub-panel-syllabus"
            aria-labelledby="hub-tab-syllabus"
          >
            <WeeklySyllabusPanel
              selectedExamPeriod={selectedExamPeriod}
              onSelectExamPeriod={onSelectExamPeriod}
              onOpenPresentationModule={(moduleId, period) =>
                onOpenPresentationsTab('vize_sunum', moduleId, period)
              }
              onOpenLecture={onOpenLectures}
              onOpenAcademicWeek={onOpenAcademicLectures}
              onStartCategoryPractice={onStartCategoryPractice}
            />
          </div>
        )}

        {/* TAB PANEL 2: 6 SURGICAL BRANCHES */}
        {activeHubTab === 'branches' && (
          <div
            role="tabpanel"
            id="hub-panel-branches"
            aria-labelledby="hub-tab-branches"
            className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  6 Cerrahi Branşa Göre Soru Başlat
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  İstediğiniz branşa tıklayarak o alanın sorularını doğrudan çözmeye başlayın.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenLectures(undefined, selectedExamPeriod)}
                className="text-xs font-semibold text-sky-700 hover:underline whitespace-nowrap"
              >
                Detaylı konu anlatımlarını aç →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {categories.map((cat) => {
                const stat = categoryStats.find((s) => s.categoryId === cat.id);
                const solved = stat?.solvedCount ?? 0;
                const total = stat?.totalQuestions ?? 0;
                const completion = stat?.completionRate ?? 0;
                const accuracy = stat?.accuracyRate ?? 0;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onStartCategoryPractice(cat.id)}
                    className="group text-left bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-sky-300 rounded-xl p-4 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                          {cat.name}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                          {solved}/{total}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {cat.description}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-600 rounded-full transition-all"
                          style={{ width: `${completion}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                        <span>
                          {solved > 0 ? `%${accuracy} başarı` : 'Henüz çözülmedi'}
                        </span>
                        <span className="font-semibold text-sky-700 inline-flex items-center gap-1">
                          <span>Çöz</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB PANEL 3: QUICK MOBILE PDF DOWNLOADS & ORIGINAL PDF ARCHIVES */}
        {activeHubTab === 'pdfs' && (
          <div
            role="tabpanel"
            id="hub-panel-pdfs"
            aria-labelledby="hub-tab-pdfs"
            className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6"
          >
            {/* Format & Theme Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Hızlı PDF Kitapçık İndirme
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Mobil Telefon boyutu seçiliyken tablolar tek sütunlu büyük puntolu kartlar olarak hazırlanır.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  role="group"
                  aria-label="PDF Sayfa Boyutu"
                  className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50"
                >
                  <button
                    type="button"
                    onClick={() => setQuickPdfFormat('mobile_phone')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      quickPdfFormat === 'mobile_phone'
                        ? 'bg-emerald-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Mobil / Telefon
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickPdfFormat('a4_standard')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      quickPdfFormat === 'a4_standard'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Standart A4
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="PDF Renk Teması"
                  className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50"
                >
                  <button
                    type="button"
                    onClick={() => setQuickPdfTheme('warm_sepia')}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      quickPdfTheme === 'warm_sepia'
                        ? 'bg-amber-800 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Sepya
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickPdfTheme('night_dark')}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      quickPdfTheme === 'night_dark'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Gece
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickPdfTheme('classic_white')}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      quickPdfTheme === 'classic_white'
                        ? 'bg-sky-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Beyaz
                  </button>
                </div>
              </div>
            </div>

            {/* Download Buttons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('presentations_vize')}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {downloadingKey === 'presentations_vize'
                      ? 'Hazırlanıyor...'
                      : 'Vize: 6 Sunum + 19 Soru'}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Sadece vize kapsamı PDF
                  </div>
                </div>
                <FileDown className="w-4 h-4 text-sky-700 shrink-0" />
              </button>

              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('amputation_final')}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-300 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {downloadingKey === 'amputation_final'
                      ? 'Hazırlanıyor...'
                      : `Final: 5 Sunum (${finalQuestionsCount} Soru)`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Amputasyon, Anevrizma, TKP, TDP &amp; Skolyoz PDF
                  </div>
                </div>
                <FileDown className="w-4 h-4 text-rose-700 shrink-0" />
              </button>

              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('presentations')}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {downloadingKey === 'presentations'
                      ? 'Hazırlanıyor...'
                      : `Tüm 11 Sunum + ${classicQuestionsTotal} Soru`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Vize + Final birleşik kitapçık
                  </div>
                </div>
                <FileDown className="w-4 h-4 text-slate-700 shrink-0" />
              </button>

              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('drugs_all')}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {downloadingKey === 'drugs_all'
                      ? 'Hazırlanıyor...'
                      : `Tüm İlaç Rehberi (${totalDrugsCount} İlaç)`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Vaka içi + Ortopedi defteri
                  </div>
                </div>
                <FileDown className="w-4 h-4 text-teal-700 shrink-0" />
              </button>

              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('drugs_case')}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {downloadingKey === 'drugs_case'
                      ? 'Hazırlanıyor...'
                      : `Sadece Vaka İçi İlaçlar (${caseDrugsCount})`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Sunum hastalarının tedavileri
                  </div>
                </div>
                <FileDown className="w-4 h-4 text-teal-700 shrink-0" />
              </button>

              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('drugs_ortho')}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 rounded-lg transition-colors disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {downloadingKey === 'drugs_ortho'
                      ? 'Hazırlanıyor...'
                      : `Ortopedi Defteri Ek (${orthoExtraDrugsCount} İlaç)`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Vakalarda geçmeyen servis ilaçları
                  </div>
                </div>
                <FileDown className="w-4 h-4 text-amber-700 shrink-0" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={downloadingKey !== null}
                onClick={() => handleQuickDownload('study_guide')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {downloadingKey === 'study_guide'
                    ? 'Genel Tekrar Kitapçığı Hazırlanıyor...'
                    : 'Genel Tekrar Tam Kitapçık PDF İndir'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPresentationsTab('pdf_cikti')}
                className="text-xs font-semibold text-sky-700 hover:underline"
              >
                Bölüm seçmeli gelişmiş PDF merkezini aç →
              </button>
            </div>

            {downloadNotice && (
              <div
                role="status"
                className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{downloadNotice}</span>
              </div>
            )}

            {/* Original Source PDF Viewers */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-500">
                Sunum &amp; İlaç Defteri Kaynak PDF&apos;leri (Uygulama İçi Görüntüleyici)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenOrthoDrugHandbookPdf}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4 text-teal-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      Ortopedi İlaç Defteri
                    </div>
                    <div className="text-[11px] text-slate-500">18 Sayfa PDF</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenAmputationFinalPdf}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4 text-rose-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      Final Amputasyon (O.K.)
                    </div>
                    <div className="text-[11px] text-slate-500">107 Sayfa PDF</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenAneurysmFinalPdf}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4 text-amber-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      Final Anevrizma (Taslak)
                    </div>
                    <div className="text-[11px] text-slate-500">99 Sayfa PDF</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenTkpFinalPdf}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4 text-rose-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      Final TKP · M.A.
                    </div>
                    <div className="text-[11px] text-slate-500">113 Sayfa PDF</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenTdpFinalPdf}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4 text-amber-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      Final TDP · M.Y. (Taslak)
                    </div>
                    <div className="text-[11px] text-slate-500">124 Sayfa PDF</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenSkolyozFinalPdf}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-left bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4 text-amber-700 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      Final Skolyoz · S.N.Ö. (Taslak)
                    </div>
                    <div className="text-[11px] text-slate-500">113 Sayfa PDF</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
