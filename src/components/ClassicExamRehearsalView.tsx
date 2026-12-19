import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileDown,
  Pause,
  Play,
  RotateCcw,
  Search,
  X
} from 'lucide-react';
import { CLASSIC_EXAM_CASES } from '../data/classicExamCases';
import { ExamPeriodFilter } from '../types/exam';
import {
  ClassicExamCase,
  ClassicExamPdfAnswerMode,
  ClassicExamPdfScope
} from '../types/classicExam';
import {
  computeClassicCaseScore,
  computeClassicQuestionScore,
  computeOverallClassicRehearsalStats,
  filterClassicExamCases,
  formatExamTimer,
  getClassicCaseMaxPoints
} from '../utils/classicExamLogic';
import {
  downloadClassicExamRehearsalPdf,
  PdfColorTheme,
  PdfPageFormat
} from '../utils/pdfExportBuilder';

interface ClassicExamRehearsalViewProps {
  examPeriodFilter: ExamPeriodFilter;
  onChangeExamPeriod: (period: ExamPeriodFilter) => void;
  initialCaseId?: string;
}

interface StoredRehearsalState {
  answers: Record<string, string>;
  checkedRubrics: Record<string, string[]>;
}

const STORAGE_CLASSIC_REHEARSAL_KEY = 'cerrahi_classic_rehearsal_v1';

type PdfFormatPreset =
  | 'a4_white'
  | 'mobile_sepia'
  | 'mobile_dark'
  | 'a4_sepia';

const PDF_FORMAT_PRESETS: Record<
  PdfFormatPreset,
  { label: string; pageFormat: PdfPageFormat; colorTheme: PdfColorTheme }
> = {
  a4_white: {
    label: 'A4 · Beyaz (Yazıcı Dostu)',
    pageFormat: 'a4_standard',
    colorTheme: 'classic_white'
  },
  mobile_sepia: {
    label: 'Mobil · Sepya (Göz Dostu)',
    pageFormat: 'mobile_phone',
    colorTheme: 'warm_sepia'
  },
  mobile_dark: {
    label: 'Mobil · Gece Modu',
    pageFormat: 'mobile_phone',
    colorTheme: 'night_dark'
  },
  a4_sepia: {
    label: 'A4 · Sıcak Sepya',
    pageFormat: 'a4_standard',
    colorTheme: 'warm_sepia'
  }
};

type TimerPreset = 'stopwatch' | '45m' | '60m';

function getInitialTimerSeconds(preset: TimerPreset): number {
  if (preset === '45m') return 45 * 60;
  if (preset === '60m') return 60 * 60;
  return 0;
}

function loadRehearsalState(): StoredRehearsalState {
  try {
    const raw = localStorage.getItem(STORAGE_CLASSIC_REHEARSAL_KEY);
    if (!raw) return { answers: {}, checkedRubrics: {} };
    const parsed = JSON.parse(raw);
    return {
      answers:
        parsed && typeof parsed.answers === 'object' && parsed.answers
          ? parsed.answers
          : {},
      checkedRubrics:
        parsed &&
        typeof parsed.checkedRubrics === 'object' &&
        parsed.checkedRubrics
          ? parsed.checkedRubrics
          : {}
    };
  } catch {
    return { answers: {}, checkedRubrics: {} };
  }
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export const ClassicExamRehearsalView: React.FC<
  ClassicExamRehearsalViewProps
> = ({ examPeriodFilter, onChangeExamPeriod, initialCaseId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCaseId, setActiveCaseId] = useState<string>(
    initialCaseId ?? CLASSIC_EXAM_CASES[0].id
  );
  const [rehearsalState, setRehearsalState] =
    useState<StoredRehearsalState>(loadRehearsalState);
  const [revealedQuestions, setRevealedQuestions] = useState<
    Record<string, boolean>
  >({});

  // PDF Export Panel State
  const [pdfScope, setPdfScope] = useState<ClassicExamPdfScope>('single_case');
  const [pdfAnswerMode, setPdfAnswerMode] =
    useState<ClassicExamPdfAnswerMode>('with_solutions');
  const [pdfPreset, setPdfPreset] = useState<PdfFormatPreset>('a4_white');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  // Optional Exam Timer State
  const [timerPreset, setTimerPreset] = useState<TimerPreset>('45m');
  const [timerSeconds, setTimerSeconds] = useState<number>(45 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Persist answers & rubric checks
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_CLASSIC_REHEARSAL_KEY,
        JSON.stringify(rehearsalState)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [rehearsalState]);

  // Sync external initialCaseId when navigated from outside
  useEffect(() => {
    if (initialCaseId) {
      setActiveCaseId(initialCaseId);
    }
  }, [initialCaseId]);

  // Exam timer tick
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (timerPreset === 'stopwatch') {
          return prev + 1;
        }
        if (prev <= 1) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning, timerPreset]);

  const filteredCases = useMemo(
    () =>
      filterClassicExamCases(CLASSIC_EXAM_CASES, {
        examPeriod: examPeriodFilter,
        searchQuery
      }),
    [examPeriodFilter, searchQuery]
  );

  const activeCase: ClassicExamCase | null = useMemo(() => {
    if (filteredCases.length === 0) return null;
    const found = filteredCases.find((c) => c.id === activeCaseId);
    return found ?? filteredCases[0];
  }, [filteredCases, activeCaseId]);

  const activeCaseIndex = useMemo(() => {
    if (!activeCase) return -1;
    return filteredCases.findIndex((c) => c.id === activeCase.id);
  }, [filteredCases, activeCase]);

  const vizeCases = useMemo(
    () => filteredCases.filter((c) => c.examPeriod === 'vize'),
    [filteredCases]
  );
  const finalCases = useMemo(
    () => filteredCases.filter((c) => c.examPeriod === 'final'),
    [filteredCases]
  );

  const overallStats = useMemo(
    () =>
      computeOverallClassicRehearsalStats(
        CLASSIC_EXAM_CASES,
        rehearsalState.checkedRubrics,
        rehearsalState.answers
      ),
    [rehearsalState]
  );

  const activeCaseScore = useMemo(() => {
    if (!activeCase) return null;
    return computeClassicCaseScore(activeCase, rehearsalState.checkedRubrics);
  }, [activeCase, rehearsalState.checkedRubrics]);

  const vizeTotalCount = useMemo(
    () => CLASSIC_EXAM_CASES.filter((c) => c.examPeriod === 'vize').length,
    []
  );
  const finalTotalCount = useMemo(
    () => CLASSIC_EXAM_CASES.filter((c) => c.examPeriod === 'final').length,
    []
  );

  const allActiveSolutionsOpen = useMemo(() => {
    if (!activeCase) return false;
    return activeCase.questions.every((q) => Boolean(revealedQuestions[q.id]));
  }, [activeCase, revealedQuestions]);

  const handleAnswerChange = (questionId: string, value: string) => {
    setRehearsalState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: value
      }
    }));
  };

  const handleToggleRubricItem = (questionId: string, rubricId: string) => {
    setRehearsalState((prev) => {
      const current = prev.checkedRubrics[questionId] ?? [];
      const exists = current.includes(rubricId);
      const nextList = exists
        ? current.filter((id) => id !== rubricId)
        : [...current, rubricId];
      return {
        ...prev,
        checkedRubrics: {
          ...prev.checkedRubrics,
          [questionId]: nextList
        }
      };
    });
  };

  const handleSetAllRubricForQuestion = (
    questionId: string,
    allIds: string[],
    checked: boolean
  ) => {
    setRehearsalState((prev) => ({
      ...prev,
      checkedRubrics: {
        ...prev.checkedRubrics,
        [questionId]: checked ? [...allIds] : []
      }
    }));
  };

  const handleToggleQuestionReveal = (questionId: string) => {
    setRevealedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const handleToggleAllSolutionsInCase = () => {
    if (!activeCase) return;
    const nextValue = !allActiveSolutionsOpen;
    setRevealedQuestions((prev) => {
      const updated = { ...prev };
      activeCase.questions.forEach((q) => {
        updated[q.id] = nextValue;
      });
      return updated;
    });
  };

  const handleResetActiveCase = () => {
    if (!activeCase) return;
    const questionIds = new Set(activeCase.questions.map((q) => q.id));
    setRehearsalState((prev) => {
      const nextAnswers = { ...prev.answers };
      const nextRubrics = { ...prev.checkedRubrics };
      questionIds.forEach((qId) => {
        delete nextAnswers[qId];
        delete nextRubrics[qId];
      });
      return { answers: nextAnswers, checkedRubrics: nextRubrics };
    });
    setRevealedQuestions((prev) => {
      const next = { ...prev };
      questionIds.forEach((qId) => {
        next[qId] = false;
      });
      return next;
    });
  };

  const handleChangeTimerPreset = (preset: TimerPreset) => {
    setIsTimerRunning(false);
    setTimerPreset(preset);
    setTimerSeconds(getInitialTimerSeconds(preset));
  };

  const handleExportPdf = async (overrideScope?: ClassicExamPdfScope) => {
    const scopeToUse = overrideScope ?? pdfScope;
    const presetConfig = PDF_FORMAT_PRESETS[pdfPreset];
    setIsDownloadingPdf(true);
    setPdfNotice(null);
    try {
      const downloadedName = await downloadClassicExamRehearsalPdf({
        scope: scopeToUse,
        caseId: activeCase?.id ?? CLASSIC_EXAM_CASES[0].id,
        answerMode: pdfAnswerMode,
        colorTheme: presetConfig.colorTheme,
        pageFormat: presetConfig.pageFormat
      });
      setPdfNotice(`PDF hazırlandı ve indirildi: ${downloadedName}`);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const renderCaseNavButton = (item: ClassicExamCase) => {
    const isSelected = activeCase?.id === item.id;
    const score = computeClassicCaseScore(item, rehearsalState.checkedRubrics);
    const hasDraft = item.questions.some(
      (q) => (rehearsalState.answers[q.id] ?? '').trim().length > 0
    );

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          setActiveCaseId(item.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
          isSelected
            ? 'bg-sky-50/90 border-sky-300 text-slate-900'
            : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200 text-slate-700'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
          <span className="font-semibold text-slate-700">
            {item.weekLabel}
            {item.isDraft ? ' · Taslak' : ''}
          </span>
          <span
            className={
              score.earnedPoints > 0
                ? 'font-mono font-semibold text-sky-700'
                : 'font-mono text-slate-400'
            }
          >
            {score.earnedPoints}/{score.maxPoints}p
          </span>
        </div>
        <div className="text-xs font-semibold text-slate-900 mt-0.5 leading-snug">
          {item.shortTitle}
        </div>
        <div className="text-[11px] text-slate-500 mt-0.5 truncate">
          {item.patientTag}
          {hasDraft ? ' · Taslak kayıtlı' : ''}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER + OVERALL PROGRESS + EXAM TIMER */}
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">
            Dokuz Eylül Üniversitesi Hemşirelik Fakültesi · Şube 1 · 13 Klinik Vaka
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Klasik Sınav Provası
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Her haftanın klinik vakasına özel çıkabilecek yazılı klasik sorular, tam puan çözümler, etkileşimli puanlama rubriği ve boş/çözümlü PDF sınav kağıdı.
          </p>
        </div>

        {/* Right: Progress Metrics + Compact Exam Timer */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs">
            <div className="text-slate-500">Genel Prova Durumu</div>
            <div className="mt-0.5 flex items-center gap-2 font-mono font-semibold text-slate-900 tabular-nums">
              <span>
                {overallStats.answeredQuestions}/{overallStats.totalQuestions} soru
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-sky-700">
                {overallStats.earnedPoints}/{overallStats.maxPoints} puan (%
                {overallStats.percentage})
              </span>
            </div>
          </div>

          <div
            aria-label="Sınav Zamanlayıcısı"
            className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 flex items-center gap-2.5"
          >
            <Clock className="w-4 h-4 text-slate-500 shrink-0" />
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Süre modu"
                value={timerPreset}
                onChange={(e) =>
                  handleChangeTimerPreset(e.target.value as TimerPreset)
                }
                className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-1.5 py-1 focus:outline-none focus:border-sky-600"
              >
                <option value="45m">45 dk</option>
                <option value="60m">60 dk</option>
                <option value="stopwatch">Kronometre</option>
              </select>
              <span
                className={`font-mono text-sm font-bold tabular-nums min-w-[48px] text-center ${
                  timerPreset !== 'stopwatch' && timerSeconds <= 300
                    ? 'text-rose-700'
                    : 'text-slate-900'
                }`}
              >
                {formatExamTimer(timerSeconds)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsTimerRunning((prev) => !prev)}
                aria-label={isTimerRunning ? 'Zamanlayıcıyı duraklat' : 'Zamanlayıcıyı başlat'}
                className="inline-flex items-center justify-center p-1.5 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                {isTimerRunning ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleChangeTimerPreset(timerPreset)}
                aria-label="Zamanlayıcıyı sıfırla"
                className="inline-flex items-center justify-center p-1.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEDICATED PAGE-SPECIFIC PDF EXPORT BAR */}
      <section
        aria-label="Klasik Sınav PDF Çıktı Paneli"
        className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
      >
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                PDF Kapsamı
              </span>
              <select
                aria-label="Klasik sınav PDF kapsamı"
                value={pdfScope}
                onChange={(e) =>
                  setPdfScope(e.target.value as ClassicExamPdfScope)
                }
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              >
                <option value="single_case">
                  Seçili Vaka ({activeCase ? `${activeCase.weekLabel} · ${activeCase.shortTitle}` : '1 Vaka'})
                </option>
                <option value="final_all">
                  Final Vakaları (9–15. Hafta · {finalTotalCount} Vaka)
                </option>
                <option value="vize_all">
                  Vize Vakaları (1–6. Hafta · {vizeTotalCount} Vaka)
                </option>
                <option value="all">
                  Tüm Dönem ({CLASSIC_EXAM_CASES.length} Vaka · 39 Klasik Soru)
                </option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Sınav Kağıdı Modu
              </span>
              <select
                aria-label="Klasik sınav PDF çözüm modu"
                value={pdfAnswerMode}
                onChange={(e) =>
                  setPdfAnswerMode(e.target.value as ClassicExamPdfAnswerMode)
                }
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              >
                <option value="with_solutions">
                  Sorular + Tam Puan Çözümler &amp; Rubrik
                </option>
                <option value="blank_exam_sheet">
                  Boş Sınav Kağıdı (Çözümsüz · Yazma Çizgili)
                </option>
                <option value="solutions_at_end">
                  Sorular Önde + Cevap Anahtarı Sonda
                </option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Kağıt Boyutu &amp; Tema
              </span>
              <select
                aria-label="Klasik sınav PDF format ve teması"
                value={pdfPreset}
                onChange={(e) =>
                  setPdfPreset(e.target.value as PdfFormatPreset)
                }
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              >
                {(Object.keys(PDF_FORMAT_PRESETS) as PdfFormatPreset[]).map(
                  (key) => (
                    <option key={key} value={key}>
                      {PDF_FORMAT_PRESETS[key].label}
                    </option>
                  )
                )}
              </select>
            </label>
          </div>

          <button
            type="button"
            disabled={isDownloadingPdf}
            onClick={() => handleExportPdf()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="w-4 h-4 shrink-0" />
            <span>
              {isDownloadingPdf
                ? 'PDF Hazırlanıyor...'
                : 'Klasik Sınav PDF İndir'}
            </span>
          </button>
        </div>

        {pdfNotice && (
          <p
            role="status"
            className="text-xs font-medium text-teal-800 bg-teal-50/70 border border-teal-200 rounded-lg px-3 py-2"
          >
            {pdfNotice}
          </p>
        )}
      </section>

      {/* 3. PERIOD FILTER + SEARCH BAR */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Klasik sınav dönemi filtresi"
          className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1 self-start"
        >
          <button
            type="button"
            aria-pressed={examPeriodFilter === 'all'}
            onClick={() => onChangeExamPeriod('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              examPeriodFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Tümü ({CLASSIC_EXAM_CASES.length})
          </button>
          <button
            type="button"
            aria-pressed={examPeriodFilter === 'vize'}
            onClick={() => onChangeExamPeriod('vize')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              examPeriodFilter === 'vize'
                ? 'bg-sky-700 text-white'
                : 'text-slate-600 hover:text-sky-800 hover:bg-slate-50'
            }`}
          >
            Vize ({vizeTotalCount})
          </button>
          <button
            type="button"
            aria-pressed={examPeriodFilter === 'final'}
            onClick={() => onChangeExamPeriod('final')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              examPeriodFilter === 'final'
                ? 'bg-rose-700 text-white'
                : 'text-slate-600 hover:text-rose-800 hover:bg-slate-50'
            }`}
          >
            Final ({finalTotalCount})
          </button>
        </div>

        <div className="relative flex-1 max-w-md">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Vaka, hasta (M.Y., O.K., Ç.E.), ilaç veya kavram ara..."
            aria-label="Klasik sınav vakalarında ara"
            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* 4. MAIN TWO-COLUMN WORKSPACE */}
      {!activeCase ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900">
            Aramanızla eşleşen klinik vaka bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onChangeExamPeriod('all');
            }}
            className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
          >
            Filtreleri temizle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-6 items-start">
          {/* Mobile Case Selector */}
          <div className="lg:hidden">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600">
                Klinik Vaka Seçimi ({filteredCases.length} vaka)
              </span>
              <select
                value={activeCase.id}
                onChange={(e) => setActiveCaseId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-xl"
              >
                {filteredCases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.weekLabel} ({c.examPeriod === 'final' ? 'Final' : 'Vize'}) — {c.shortTitle}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Left Desktop Sticky Sidebar */}
          <aside
            aria-label="Klinik Vaka Listesi"
            className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto bg-white border border-slate-200 rounded-xl p-3 space-y-4"
          >
            {vizeCases.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-sky-800 border-b border-slate-100">
                  Vize Vakaları (1–6. Hafta)
                </div>
                {vizeCases.map(renderCaseNavButton)}
              </div>
            )}

            {finalCases.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-rose-800 border-b border-slate-100">
                  Final Vakaları (9–15. Hafta)
                </div>
                {finalCases.map(renderCaseNavButton)}
              </div>
            )}
          </aside>

          {/* Right Active Case Rehearsal Canvas */}
          <div className="space-y-5 min-w-0">
            {/* Case Vignette & Controls Card */}
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
                    <span className="font-semibold text-slate-800">
                      {activeCase.weekLabel}
                    </span>
                    <span>·</span>
                    <span
                      className={
                        activeCase.examPeriod === 'final'
                          ? 'font-semibold text-rose-700'
                          : 'font-semibold text-sky-700'
                      }
                    >
                      {activeCase.examPeriod === 'final'
                        ? 'Final Dönemi'
                        : 'Vize Dönemi'}
                    </span>
                    <span>·</span>
                    <span>{activeCase.dateLabel}</span>
                    <span>·</span>
                    <span>{activeCase.patientTag}</span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    {activeCase.title}
                  </h2>
                </div>

                {activeCaseScore && (
                  <div className="shrink-0 sm:text-right">
                    <div className="text-[11px] font-medium text-slate-500">
                      Vaka Öz-Değerlendirme
                    </div>
                    <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {activeCaseScore.earnedPoints} / {activeCaseScore.maxPoints}{' '}
                      <span className="text-xs font-semibold text-sky-700">
                        puan (%{activeCaseScore.percentage})
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Clinical Vignette */}
              <div className="bg-slate-50/80 border border-slate-200 rounded-lg p-4 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Klinik Olgu Özeti
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {activeCase.caseVignette}
                </p>
              </div>

              {/* Key Exam Focus List */}
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-700">
                  Bu Vakada Sınavın Temel Odak Noktaları
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1 text-xs text-slate-600 list-disc pl-4">
                  {activeCase.keyExamFocus.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Case Action Bar */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleAllSolutionsInCase}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {allActiveSolutionsOpen ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {allActiveSolutionsOpen
                        ? 'Tüm Çözümleri Gizle'
                        : 'Tüm Çözümleri Göster'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={isDownloadingPdf}
                    onClick={() => handleExportPdf('single_case')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Bu Vakanın PDF&apos;ini İndir</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetActiveCase}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Bu Vakayı Sıfırla</span>
                </button>
              </div>
            </article>

            {/* 3 Classical Exam Question Cards */}
            <div className="space-y-4">
              {activeCase.questions.map((question, qIdx) => {
                const isRevealed = Boolean(revealedQuestions[question.id]);
                const draftText = rehearsalState.answers[question.id] ?? '';
                const checkedIds =
                  rehearsalState.checkedRubrics[question.id] ?? [];
                const questionScore = computeClassicQuestionScore(
                  question,
                  checkedIds
                );
                const earnedQuestionPoints = questionScore.earnedPoints;
                const allRubricIds = question.rubricCriteria.map((r) => r.id);
                const allChecked =
                  allRubricIds.length > 0 &&
                  allRubricIds.every((id) => checkedIds.includes(id));

                return (
                  <section
                    key={question.id}
                    aria-labelledby={`classic-q-title-${question.id}`}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <div className="p-5 sm:p-6 space-y-4">
                      {/* Question Metadata Header */}
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-slate-100">
                        <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2">
                          <span className="font-bold text-slate-900">
                            Soru {qIdx + 1}
                          </span>
                          <span>·</span>
                          <span className="font-mono text-slate-600">
                            {question.code}
                          </span>
                          <span>·</span>
                          <span>{question.focusLabel}</span>
                        </div>
                        <div className="font-mono text-xs font-bold tabular-nums text-slate-800">
                          {earnedQuestionPoints} / {question.points} Puan
                        </div>
                      </div>

                      {/* Question Title & Prompt */}
                      <div className="space-y-2">
                        <h3
                          id={`classic-q-title-${question.id}`}
                          className="text-base font-bold text-slate-900"
                        >
                          {question.title}
                        </h3>
                        <p className="text-sm font-medium text-slate-800 leading-relaxed">
                          {question.questionPrompt}
                        </p>
                      </div>

                      {/* Written Answer Practice Textarea */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <label
                            htmlFor={`classic-answer-${question.id}`}
                            className="font-semibold text-slate-600"
                          >
                            Yazılı Cevap Provası (İsteğe Bağlı)
                          </label>
                          <span className="text-[11px] text-slate-400 tabular-nums">
                            {countWords(draftText)} kelime
                            {draftText.trim().length > 0
                              ? ' · Otomatik kaydedildi'
                              : ''}
                          </span>
                        </div>
                        <textarea
                          id={`classic-answer-${question.id}`}
                          rows={4}
                          value={draftText}
                          onChange={(e) =>
                            handleAnswerChange(question.id, e.target.value)
                          }
                          placeholder="Sınav kağıdındaymış gibi anahtar maddeleri ve hemşirelik girişimlerini buraya yazıp ardından çözümü açarak kendinizi puanlayın..."
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50/60 border border-slate-200 rounded-lg placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-600 resize-y"
                        />
                      </div>

                      {/* Toggle Model Solution & Rubric Button */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          aria-expanded={isRevealed}
                          onClick={() =>
                            handleToggleQuestionReveal(question.id)
                          }
                          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            isRevealed
                              ? 'bg-slate-900 text-white hover:bg-slate-800'
                              : 'bg-sky-700 text-white hover:bg-sky-800'
                          }`}
                        >
                          {isRevealed ? (
                            <ChevronUp className="w-4 h-4 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 shrink-0" />
                          )}
                          <span>
                            {isRevealed
                              ? 'Çözümü ve Rubriği Gizle'
                              : 'Çözümü ve Puanlama Rubriğini Göster'}
                          </span>
                        </button>

                        {!isRevealed && earnedQuestionPoints > 0 && (
                          <span className="text-xs font-mono font-semibold text-teal-700 tabular-nums">
                            Değerlendirildi: {earnedQuestionPoints}/
                            {question.points} puan
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Revealed Solution, Interactive Rubric & Pitfall */}
                    {isRevealed && (
                      <div className="border-t border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5">
                        {/* Model Written Solution */}
                        <div className="space-y-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                            Tam Puan Yazılı Çözüm
                          </h4>
                          <div className="space-y-2.5 text-sm text-slate-800 leading-relaxed">
                            {question.modelAnswer.map((paragraph, pIdx) => (
                              <p key={pIdx}>{paragraph}</p>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Self-Grading Rubric */}
                        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                Etkileşimli Öz-Değerlendirme Rubriği
                              </h4>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                Cevabınızda yer verdiğiniz kriterleri işaretleyerek sınav puanınızı hesaplayın.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleSetAllRubricForQuestion(
                                  question.id,
                                  allRubricIds,
                                  !allChecked
                                )
                              }
                              className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                            >
                              {allChecked ? 'İşaretleri Temizle' : 'Tümünü İşaretle'}
                            </button>
                          </div>

                          <div className="divide-y divide-slate-100">
                            {question.rubricCriteria.map((criterion) => {
                              const isChecked = checkedIds.includes(
                                criterion.id
                              );
                              return (
                                <label
                                  key={criterion.id}
                                  className="py-2.5 flex items-start justify-between gap-3 cursor-pointer hover:bg-slate-50/80 px-2 -mx-2 rounded-md transition-colors"
                                >
                                  <span className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                                    <span
                                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                        isChecked
                                          ? 'bg-teal-700 border-teal-700 text-white'
                                          : 'bg-white border-slate-300'
                                      }`}
                                    >
                                      {isChecked && (
                                        <Check className="w-3 h-3 stroke-[3]" />
                                      )}
                                    </span>
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() =>
                                        handleToggleRubricItem(
                                          question.id,
                                          criterion.id
                                        )
                                      }
                                      className="sr-only"
                                    />
                                    <span
                                      className={
                                        isChecked
                                          ? 'text-slate-900 font-medium'
                                          : 'text-slate-700'
                                      }
                                    >
                                      {criterion.label}
                                    </span>
                                  </span>
                                  <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                                    +{criterion.points} p
                                  </span>
                                </label>
                              );
                            })}
                          </div>

                          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-600">
                              Bu Sorudan Öz-Değerlendirme Puanınız
                            </span>
                            <span className="font-mono text-sm text-teal-800 tabular-nums">
                              {earnedQuestionPoints} / {question.points} puan
                            </span>
                          </div>
                        </div>

                        {/* Exam Pitfall Callout */}
                        <div className="bg-rose-50/70 border border-rose-200 rounded-lg p-3.5 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                          <div className="text-xs text-rose-900 leading-relaxed">
                            <span className="font-bold">
                              Sınavda Puan Kırdıran Tuzak:{' '}
                            </span>
                            <span>{question.examPitfall}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Bottom Prev / Next Case Bar */}
            <nav
              aria-label="Vaka geçişi"
              className="flex items-center justify-between gap-3 pt-2"
            >
              <button
                type="button"
                disabled={activeCaseIndex <= 0}
                onClick={() => {
                  if (activeCaseIndex > 0) {
                    setActiveCaseId(filteredCases[activeCaseIndex - 1].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>
                  {activeCaseIndex > 0
                    ? `Önceki: ${filteredCases[activeCaseIndex - 1].shortTitle}`
                    : 'Önceki Vaka'}
                </span>
              </button>

              <span className="text-xs font-mono text-slate-500 tabular-nums hidden sm:inline">
                Vaka {activeCaseIndex + 1} / {filteredCases.length} · Toplam{' '}
                {getClassicCaseMaxPoints(activeCase)} puan
              </span>

              <button
                type="button"
                disabled={
                  activeCaseIndex < 0 ||
                  activeCaseIndex >= filteredCases.length - 1
                }
                onClick={() => {
                  if (activeCaseIndex < filteredCases.length - 1) {
                    setActiveCaseId(filteredCases[activeCaseIndex + 1].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>
                  {activeCaseIndex >= 0 &&
                  activeCaseIndex < filteredCases.length - 1
                    ? `Sonraki: ${filteredCases[activeCaseIndex + 1].shortTitle}`
                    : 'Sonraki Vaka'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};
