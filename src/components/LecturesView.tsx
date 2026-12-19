import React, { useEffect, useMemo, useState } from 'react';
import { LECTURE_CHAPTERS, LectureChapter } from '../data/lectures';
import { CategoryId, ExamPeriodFilter } from '../types/exam';
import {
  computeLectureProgress,
  filterLectureChapters,
  getAdjacentLectures
} from '../utils/lectureLogic';
import { buildLectureChapterSpeechTrack } from '../utils/speechUtils';
import {
  downloadLectureChapterPdf,
  PdfColorTheme,
  PdfPageFormat
} from '../utils/pdfExportBuilder';
import { SpeakButton } from './SpeakButton';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  FileDown,
  GraduationCap,
  Hash,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Pill,
  Play,
  Presentation,
  RotateCcw,
  Search,
  ShieldAlert,
  Stethoscope,
  X
} from 'lucide-react';

interface LecturesViewProps {
  examPeriodFilter: ExamPeriodFilter;
  onChangeExamPeriod: (period: ExamPeriodFilter) => void;
  initialLectureId?: string;
  onStartCategoryPractice: (categoryId: CategoryId) => void;
  onStartStudyMode?: (chapterId: string) => void;
  onOpenPresentation?: (moduleId: string, period?: ExamPeriodFilter) => void;
}

const STORAGE_LECTURE_DONE_KEY = 'cerrahi_lectures_completed_v1';

const BRANCH_FILTERS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'Tüm Branşlar' },
  { id: 'genel_cerrahi', label: 'Genel & Göğüs' },
  { id: 'kardiyoloji', label: 'Kardiyoloji & KVC' },
  { id: 'ortopedi', label: 'Ortopedi' },
  { id: 'noroloji', label: 'Nöroşirürji' },
  { id: 'kadin_dogum', label: 'Kadın Doğum & Çocuk' }
];

function renderHighlightedBullet(text: string) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 2 && colonIdx <= 68) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    return (
      <>
        <strong className="font-semibold text-slate-900">{lead}</strong>
        <span>{rest}</span>
      </>
    );
  }
  return text;
}

export const LecturesView: React.FC<LecturesViewProps> = ({
  examPeriodFilter,
  onChangeExamPeriod,
  initialLectureId,
  onStartCategoryPractice,
  onStartStudyMode,
  onOpenPresentation
}) => {
  const [branchFilter, setBranchFilter] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [upcomingOnly, setUpcomingOnly] = useState(false);
  const [selectedLectureId, setSelectedLectureId] = useState<string>(
    initialLectureId ?? LECTURE_CHAPTERS[0].id
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [revealedQAs, setRevealedQAs] = useState<Record<string, boolean>>({});
  const [quickCheckSelection, setQuickCheckSelection] = useState<Record<string, number>>({});
  const [pdfPreset, setPdfPreset] = useState<
    'mobile_sepia' | 'a4_white' | 'mobile_dark' | 'a4_sepia'
  >('mobile_sepia');
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LECTURE_DONE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LECTURE_DONE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    if (initialLectureId) {
      const target = LECTURE_CHAPTERS.find((c) => c.id === initialLectureId);
      if (target) {
        setSelectedLectureId(target.id);
        if (upcomingOnly && !target.seminarPrep) {
          setUpcomingOnly(false);
        }
      }
    }
  }, [initialLectureId, upcomingOnly]);

  const upcomingCount = useMemo(
    () => LECTURE_CHAPTERS.filter((c) => Boolean(c.seminarPrep)).length,
    []
  );

  const filteredChapters = useMemo(
    () =>
      filterLectureChapters(LECTURE_CHAPTERS, {
        examPeriod: examPeriodFilter,
        categoryId: branchFilter,
        searchQuery,
        upcomingOnly
      }),
    [examPeriodFilter, branchFilter, searchQuery, upcomingOnly]
  );

  const activeChapter: LectureChapter | null = useMemo(() => {
    const inFiltered = filteredChapters.find((c) => c.id === selectedLectureId);
    if (inFiltered) return inFiltered;
    return filteredChapters[0] ?? null;
  }, [filteredChapters, selectedLectureId]);

  const progress = useMemo(
    () => computeLectureProgress(LECTURE_CHAPTERS, completedIds),
    [completedIds]
  );

  const adjacent = useMemo(
    () =>
      activeChapter
        ? getAdjacentLectures(filteredChapters, activeChapter.id)
        : { prev: null, next: null },
    [filteredChapters, activeChapter]
  );

  const handleSelectChapter = (chapterId: string) => {
    setSelectedLectureId(chapterId);
    setMobileMenuOpen(false);
    setCollapsedSections({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompleted = (chapterId: string) => {
    setCompletedIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const allSectionsCollapsed =
    activeChapter !== null &&
    activeChapter.sections.every((s) => collapsedSections[s.id]);

  const handleToggleAllSections = () => {
    if (!activeChapter) return;
    const nextValue = !allSectionsCollapsed;
    const updated: Record<string, boolean> = {};
    for (const sec of activeChapter.sections) {
      updated[sec.id] = nextValue;
    }
    setCollapsedSections(updated);
  };

  const handleDownloadActiveChapterPdf = async () => {
    if (!activeChapter) return;
    setIsExportingPdf(true);
    setPdfNotice(null);
    const presetMap: Record<
      typeof pdfPreset,
      { theme: PdfColorTheme; format: PdfPageFormat; label: string }
    > = {
      mobile_sepia: {
        theme: 'warm_sepia',
        format: 'mobile_phone',
        label: 'Mobil · Sepya'
      },
      a4_white: {
        theme: 'classic_white',
        format: 'a4_standard',
        label: 'A4 · Klasik Beyaz'
      },
      mobile_dark: {
        theme: 'night_dark',
        format: 'mobile_phone',
        label: 'Mobil · Gece Modu'
      },
      a4_sepia: {
        theme: 'warm_sepia',
        format: 'a4_standard',
        label: 'A4 · Sepya'
      }
    };
    const chosen = presetMap[pdfPreset];
    try {
      await downloadLectureChapterPdf(
        activeChapter,
        chosen.theme,
        chosen.format
      );
      setPdfNotice(
        `"${activeChapter.shortTitle}" tekil konu anlatımı PDF'i (${chosen.label}) indirildi.`
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const isCompleted = activeChapter ? completedIds.includes(activeChapter.id) : false;
  const selectedQuizIdx = activeChapter ? quickCheckSelection[activeChapter.id] : undefined;

  return (
    <div className="space-y-6">
      {/* Top Header & Global Filter Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500">
              Cerrahi Hemşireliği · Kapsamlı Ders Notları ve Klinik Bakım Rehberi
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Detaylı Konu Anlatımları
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              Vize ve Final müfredatındaki {LECTURE_CHAPTERS.length} detaylı cerrahi hemşireliği ünitesi ile 11–15. hafta gelecek vaka sunumlarına özel ön hazırlık dosyaları, hoca soruları, NANDA bakım planları ve sesli anlatım bir arada.
            </p>
          </div>

          {/* Reading Progress Summary */}
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0 min-w-[220px]">
            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
              <span className="text-slate-500">Okuma İlerlemesi</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {progress.completedCount} / {progress.totalCount} ünite (%{progress.percentage})
              </span>
            </div>
            <div
              className="w-full sm:w-56 h-2 bg-slate-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progress.percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Konu anlatımları tamamlanma yüzdesi"
            >
              <div
                className="h-full bg-sky-600 transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search + Exam Period + Branch Filters */}
        <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            {/* Search input */}
            <div className="relative flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-lg focus-within:bg-white focus-within:border-sky-600 focus-within:ring-2 focus-within:ring-sky-100 transition-all">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-slate-400 ml-3 shrink-0"
              />
              <input
                type="text"
                role="searchbox"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Konu, bulgu, NANDA tanısı veya kavram ara (örn. Chvostek, Beck, Endoleak, Log-rolling, Pilor)..."
                aria-label="Konu anlatımlarında ara"
                className="w-full bg-transparent px-2.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Konu aramasını temizle"
                  className="mr-2 p-1 text-slate-400 hover:text-slate-700 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Period & Upcoming Seminar Prep segmented control */}
            <div
              role="group"
              aria-label="Konu anlatımları dönem filtresi"
              className="inline-flex flex-wrap items-center bg-slate-100 rounded-lg p-1 self-start md:self-auto shrink-0 gap-0.5"
            >
              <button
                type="button"
                aria-pressed={!upcomingOnly && examPeriodFilter === 'all'}
                onClick={() => {
                  setUpcomingOnly(false);
                  onChangeExamPeriod('all');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  !upcomingOnly && examPeriodFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tümü ({LECTURE_CHAPTERS.length})
              </button>
              <button
                type="button"
                aria-pressed={!upcomingOnly && examPeriodFilter === 'vize'}
                onClick={() => {
                  setUpcomingOnly(false);
                  onChangeExamPeriod('vize');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  !upcomingOnly && examPeriodFilter === 'vize'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                Vize
              </button>
              <button
                type="button"
                aria-pressed={!upcomingOnly && examPeriodFilter === 'final'}
                onClick={() => {
                  setUpcomingOnly(false);
                  onChangeExamPeriod('final');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  !upcomingOnly && examPeriodFilter === 'final'
                    ? 'bg-rose-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-rose-800'
                }`}
              >
                Final
              </button>
              <button
                type="button"
                aria-pressed={upcomingOnly}
                onClick={() => {
                  const next = !upcomingOnly;
                  setUpcomingOnly(next);
                  if (next && examPeriodFilter === 'vize') {
                    onChangeExamPeriod('all');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  upcomingOnly
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-teal-800 hover:text-teal-950'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Gelecek Sunumlar ({upcomingCount})</span>
              </button>
            </div>
          </div>

          {/* Branch filter row */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {BRANCH_FILTERS.map((branch) => {
              const active = branchFilter === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBranchFilter(branch.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {branch.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Chapter Picker */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-left"
        >
          <div className="min-w-0">
            <div className="text-xs text-slate-500 tabular-nums">
              Ünite Listesi ({filteredChapters.length} ünite)
            </div>
            <div className="text-sm font-semibold text-slate-900 truncate">
              {activeChapter
                ? `${activeChapter.chapterNumber}. ${activeChapter.shortTitle}`
                : 'Ünite Seçin'}
            </div>
          </div>
          {mobileMenuOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobil ünite listesi"
            className="mt-2 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden"
          >
            {filteredChapters.map((ch) => {
              const isSelected = activeChapter?.id === ch.id;
              const done = completedIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`w-full px-4 py-3 text-left flex items-start gap-3 transition-colors ${
                    isSelected ? 'bg-sky-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-slate-400 mt-0.5 tabular-nums">
                    {ch.chapterNumber}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900">
                      {ch.shortTitle}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {ch.weekLabel} · {ch.readTimeMinutes} dk
                    </div>
                  </div>
                  {done && (
                    <CheckCircle2
                      aria-label="Tamamlandı"
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Main Two-Column Desktop Study Layout */}
      {filteredChapters.length === 0 || !activeChapter ? (
        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-bold text-slate-900">
            Aramanızla eşleşen konu anlatımı bulunamadı
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Farklı bir anahtar kelime deneyin veya dönem/branş filtrelerini sıfırlayın.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setBranchFilter('all');
              setUpcomingOnly(false);
              onChangeExamPeriod('all');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Filtreleri Sıfırla</span>
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Chapter Directory (Desktop) */}
          <aside
            aria-label="Konu Anlatımları Ünite Listesi"
            className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-20"
          >
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Üniteler
                </span>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {filteredChapters.length} / {LECTURE_CHAPTERS.length}
                </span>
              </div>

              <nav className="divide-y divide-slate-100 max-h-[calc(100vh-11rem)] overflow-y-auto">
                {filteredChapters.map((ch) => {
                  const isSelected = activeChapter.id === ch.id;
                  const done = completedIds.includes(ch.id);
                  const periodColor =
                    ch.examPeriod === 'final'
                      ? 'text-rose-700'
                      : ch.examPeriod === 'vize'
                        ? 'text-sky-700'
                        : 'text-teal-700';

                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleSelectChapter(ch.id)}
                      aria-current={isSelected ? 'page' : undefined}
                      className={`w-full px-4 py-3 text-left transition-colors flex items-start gap-3 ${
                        isSelected
                          ? 'bg-sky-50/80'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold mt-0.5 tabular-nums ${
                          isSelected ? 'text-sky-700' : 'text-slate-400'
                        }`}
                      >
                        {ch.chapterNumber}
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div
                          className={`text-sm leading-snug ${
                            isSelected
                              ? 'font-bold text-slate-900'
                              : 'font-semibold text-slate-800'
                          }`}
                        >
                          {ch.shortTitle}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-slate-500">
                          {ch.seminarPrep ? (
                            <span className="font-semibold text-teal-700">
                              Ön Hazırlık · {ch.seminarPrep.dateLabel}
                            </span>
                          ) : (
                            <span className={`font-medium ${periodColor}`}>
                              {ch.examPeriod === 'final'
                                ? 'Final'
                                : ch.examPeriod === 'vize'
                                  ? 'Vize'
                                  : 'Ortak'}
                            </span>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{ch.readTimeMinutes} dk</span>
                        </div>
                      </div>
                      {done ? (
                        <CheckCircle2
                          aria-label="Tamamlandı"
                          className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        />
                      ) : (
                        <Circle
                          aria-hidden="true"
                          className="w-4 h-4 text-slate-300 shrink-0 mt-0.5"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Detailed Reading Canvas */}
          <article className="lg:col-span-8 xl:col-span-9 space-y-6 min-w-0">
            {/* Chapter Title & Action Header */}
            <header className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  Ünite {activeChapter.chapterNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.weekLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  ~{activeChapter.readTimeMinutes} dk okuma
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug text-balance">
                  {activeChapter.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
                  {activeChapter.subtitle}
                </p>
              </div>

              {/* Action Row */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                {onStartStudyMode && (
                  <button
                    type="button"
                    onClick={() => onStartStudyMode(activeChapter.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>Çalışma Modunu Başlat (4 Aşama)</span>
                  </button>
                )}

                <SpeakButton
                  track={buildLectureChapterSpeechTrack(activeChapter)}
                  label="Üniteyi Sesli Dinle"
                  variant="primary"
                />

                <div className="inline-flex items-center rounded-lg border border-indigo-200 bg-indigo-50/70 overflow-hidden">
                  <label htmlFor="lecture-pdf-preset" className="sr-only">
                    PDF Format ve Tema Seçimi
                  </label>
                  <select
                    id="lecture-pdf-preset"
                    value={pdfPreset}
                    onChange={(e) =>
                      setPdfPreset(
                        e.target.value as
                          | 'mobile_sepia'
                          | 'a4_white'
                          | 'mobile_dark'
                          | 'a4_sepia'
                      )
                    }
                    className="bg-transparent pl-2.5 pr-1.5 py-2 text-[11px] font-semibold text-indigo-950 focus:outline-none cursor-pointer"
                  >
                    <option value="mobile_sepia">Mobil · Sepya</option>
                    <option value="a4_white">A4 · Beyaz</option>
                    <option value="mobile_dark">Mobil · Gece</option>
                    <option value="a4_sepia">A4 · Sepya</option>
                  </select>
                  <button
                    type="button"
                    disabled={isExportingPdf}
                    onClick={handleDownloadActiveChapterPdf}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isExportingPdf ? 'Hazırlanıyor...' : 'Bu Konuyu PDF İndir'}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCompleted(activeChapter.id)}
                  aria-pressed={isCompleted}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    isCompleted
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isCompleted ? 'Tamamlandı (Geri Al)' : 'Tamamlandı Olarak İşaretle'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onStartCategoryPractice(activeChapter.categoryId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 shrink-0" />
                  <span>İlgili Soruları Çöz</span>
                </button>

                {activeChapter.linkedPresentationId && onOpenPresentation && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPresentation(
                        activeChapter.linkedPresentationId!,
                        activeChapter.examPeriod === 'ortak'
                          ? 'all'
                          : activeChapter.examPeriod
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Presentation className="w-3.5 h-3.5 shrink-0" />
                    <span>Vaka Sunumuna Git</span>
                  </button>
                )}
              </div>

              {pdfNotice && (
                <p
                  role="status"
                  className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2"
                >
                  {pdfNotice}
                </p>
              )}

              {/* In-chapter Quick Jump Links */}
              <nav
                aria-label="Ünite içi bölümler"
                className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500"
              >
                {activeChapter.seminarPrep && (
                  <a
                    href="#bolum-sunum-hazirlik"
                    className="font-semibold text-teal-700 hover:underline"
                  >
                    Sunuma Ön Hazırlık ({activeChapter.seminarPrep.weekNumber}. Hafta)
                  </a>
                )}
                <a href="#bolum-hedefler" className="hover:text-sky-700 hover:underline">
                  Öğrenme Hedefleri
                </a>
                <a href="#bolum-anlatim" className="hover:text-sky-700 hover:underline">
                  Detaylı Anlatım ({activeChapter.sections.length})
                </a>
                <a href="#bolum-sayisal" className="hover:text-sky-700 hover:underline">
                  Kritik Eşikler ({activeChapter.criticalNumbers.length})
                </a>
                <a href="#bolum-nanda" className="hover:text-sky-700 hover:underline">
                  NANDA Bakım ({activeChapter.nandaCarePlans.length})
                </a>
                <a href="#bolum-aciller" className="hover:text-sky-700 hover:underline">
                  Acil Müdahaleler ({activeChapter.emergencies.length})
                </a>
                <a href="#bolum-sinav" className="hover:text-sky-700 hover:underline">
                  Sınav İpuçları
                </a>
                <a href="#bolum-pekistirme" className="hover:text-sky-700 hover:underline">
                  Hızlı Pekiştirme
                </a>
              </nav>
            </header>

            {/* 0. Upcoming Case Presentation Seminar Prep Briefing */}
            {activeChapter.seminarPrep && (
              <section
                id="bolum-sunum-hazirlik"
                aria-labelledby="seminar-prep-heading"
                className="bg-teal-50/50 border border-teal-200 rounded-xl p-5 sm:p-6 space-y-5 scroll-mt-24"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-teal-200/80">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono font-semibold text-teal-800">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {activeChapter.seminarPrep.weekNumber}. HAFTA VAKA SUNUMUNA ÖN HAZIRLIK
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeChapter.seminarPrep.dateLabel}</span>
                    </div>
                    <h3
                      id="seminar-prep-heading"
                      className="text-base sm:text-lg font-bold text-slate-900"
                    >
                      Derste Sunuma Hazır Gitme Dosyası
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-3xl">
                      {activeChapter.seminarPrep.seminarFocus}
                    </p>
                  </div>

                  <div className="text-xs text-slate-700 space-y-1 sm:text-right shrink-0">
                    <div>
                      <strong className="font-semibold text-slate-900">Öğretim Üyesi:</strong>{' '}
                      {activeChapter.seminarPrep.instructor}
                    </div>
                    <div>
                      <strong className="font-semibold text-slate-900">Sunum Ekibi:</strong>{' '}
                      {activeChapter.seminarPrep.presenters}
                    </div>
                  </div>
                </div>

                {/* Watch list during presentation */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <GraduationCap className="w-4 h-4 text-teal-700 shrink-0" />
                    <h4>Sunumu Dinlerken Mutlaka Takip Edeceğin 6 Nokta</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-800 leading-relaxed">
                    {activeChapter.seminarPrep.mustWatchInPresentation.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{renderHighlightedBullet(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expected Case Drugs & Assessment Scales */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <Pill className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span>Vaka Dosyasında Beklenen İlaçlar</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeChapter.seminarPrep.expectedCaseDrugs.map((drug, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-slate-400">•</span>
                          <span>{drug}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <ClipboardCheck className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                      <span>Vaka Sunumunda Beklenen Ölçek &amp; Skorlar</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeChapter.seminarPrep.assessmentScales.map((scale, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-slate-400">•</span>
                          <span>{scale}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Likely Instructor Questions (Interactive Self-Check) */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <HelpCircle className="w-4 h-4 text-teal-700 shrink-0" />
                      <h4>
                        Hocanın Derste Sorabileceği Sorular &amp; Hazır Cevaplar (
                        {activeChapter.seminarPrep.likelyInstructorQuestions.length})
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const qas = activeChapter.seminarPrep!.likelyInstructorQuestions;
                        const allOpen = qas.every(
                          (_, idx) => revealedQAs[`${activeChapter.id}-qa-${idx}`]
                        );
                        const nextState = { ...revealedQAs };
                        qas.forEach((_, idx) => {
                          nextState[`${activeChapter.id}-qa-${idx}`] = !allOpen;
                        });
                        setRevealedQAs(nextState);
                      }}
                      className="text-xs font-semibold text-teal-800 hover:underline"
                    >
                      {activeChapter.seminarPrep.likelyInstructorQuestions.every(
                        (_, idx) => revealedQAs[`${activeChapter.id}-qa-${idx}`]
                      )
                        ? 'Tüm Cevapları Gizle'
                        : 'Tüm Cevapları Göster'}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {activeChapter.seminarPrep.likelyInstructorQuestions.map((qa, idx) => {
                      const qaKey = `${activeChapter.id}-qa-${idx}`;
                      const isOpen = Boolean(revealedQAs[qaKey]);
                      return (
                        <div
                          key={qaKey}
                          className="bg-white border border-slate-200 rounded-lg overflow-hidden"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setRevealedQAs((prev) => ({
                                ...prev,
                                [qaKey]: !prev[qaKey]
                              }))
                            }
                            className="w-full px-4 py-3 text-left flex items-start justify-between gap-3 hover:bg-slate-50 transition-colors"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span className="font-mono text-xs font-bold text-teal-700 mt-0.5 shrink-0 tabular-nums">
                                S{idx + 1}.
                              </span>
                              <span className="text-sm font-semibold text-slate-900 leading-snug">
                                {qa.question}
                              </span>
                            </div>
                            <span className="text-xs font-semibold text-sky-700 shrink-0 mt-0.5 whitespace-nowrap">
                              {isOpen ? 'Gizle' : 'Cevabı Gör'}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="px-4 py-3.5 bg-slate-50/80 border-t border-slate-200 text-sm text-slate-800 leading-relaxed">
                              <strong className="font-semibold text-teal-900">
                                Hazır Klinik Cevap:{' '}
                              </strong>
                              {qa.modelAnswer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* 1. Learning Objectives */}
            <section
              id="bolum-hedefler"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-sky-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  Öğrenme Hedefleri
                </h3>
              </div>
              <ol className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {activeChapter.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 2. Detailed Lecture Sections */}
            <section id="bolum-anlatim" className="space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
                  <h3 className="text-base font-bold text-slate-900">
                    Detaylı Konu Anlatımı
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAllSections}
                  className="text-xs font-semibold text-slate-600 hover:text-sky-700 transition-colors"
                >
                  {allSectionsCollapsed ? 'Tüm Bölümleri Genişlet' : 'Tüm Bölümleri Daralt'}
                </button>
              </div>

              {activeChapter.sections.map((section, idx) => {
                const isCollapsed = Boolean(collapsedSections[section.id]);
                return (
                  <div
                    key={section.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
                      <button
                        type="button"
                        onClick={() => toggleSection(section.id)}
                        aria-expanded={!isCollapsed}
                        className="flex-1 min-w-0 flex items-center gap-2.5 text-left"
                      >
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <h4 className="text-base font-bold text-slate-900 leading-snug">
                          {section.title}
                        </h4>
                      </button>
                      <SpeakButton
                        track={buildLectureChapterSpeechTrack(activeChapter, idx)}
                        label="Bölümü Dinle"
                        size="sm"
                      />
                    </div>

                    {!isCollapsed && (
                      <div className="p-5 sm:p-6 space-y-5">
                        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-prose">
                          {section.summary}
                        </p>

                        <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                          {section.keyPoints.map((point, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-3"
                            >
                              <span
                                aria-hidden="true"
                                className="font-mono text-xs text-slate-400 mt-1 select-none"
                              >
                                —
                              </span>
                              <span>{renderHighlightedBullet(point)}</span>
                            </li>
                          ))}
                        </ul>

                        {section.comparisonTable && (
                          <div className="space-y-2 pt-1">
                            <h5 className="text-xs font-semibold text-slate-700">
                              {section.comparisonTable.title}
                            </h5>
                            <div className="overflow-x-auto border border-slate-200 rounded-lg">
                              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-200">
                                    {section.comparisonTable.headers.map((header, hIdx) => (
                                      <th
                                        key={hIdx}
                                        className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap"
                                      >
                                        {header}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {section.comparisonTable.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="align-top">
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className={`px-3.5 py-2.5 leading-relaxed ${
                                            cIdx === 0
                                              ? 'font-semibold text-slate-900 whitespace-nowrap'
                                              : 'text-slate-700'
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {section.clinicalNote && (
                          <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                              <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                              <span>Klinik Altın Kural</span>
                            </div>
                            <p className="text-sm text-amber-950 leading-relaxed">
                              {section.clinicalNote}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            {/* 3. Critical Numeric Thresholds */}
            <section
              id="bolum-sayisal"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-sky-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  Kritik Sayısal Eşikler ve Klinik Sınırlar
                </h3>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-2.5 font-semibold text-slate-900">Parametre</th>
                      <th className="px-4 py-2.5 font-semibold text-slate-900">Hedef / Kritik Değer</th>
                      <th className="px-4 py-2.5 font-semibold text-slate-900">Klinik Anlamı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeChapter.criticalNumbers.map((item, idx) => (
                      <tr key={idx} className="align-top">
                        <td className="px-4 py-2.5 font-semibold text-slate-900">
                          {item.label}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-semibold text-sky-800 tabular-nums whitespace-nowrap">
                          {item.value}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600 leading-relaxed">
                          {item.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 4. NANDA Nursing Care Plans */}
            <section
              id="bolum-nanda"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-teal-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  NANDA Hemşirelik Tanıları ve Bakım Planları
                </h3>
              </div>

              <div className="divide-y divide-slate-200">
                {activeChapter.nandaCarePlans.map((plan, idx) => (
                  <div
                    key={idx}
                    className={idx === 0 ? 'pb-5 space-y-3' : 'pt-5 pb-1 space-y-3'}
                  >
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        {idx + 1}. {plan.diagnosis}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600">
                        <strong className="font-semibold text-slate-800">Etiyoloji:</strong>{' '}
                        {plan.etiology}
                      </p>
                      <p className="text-xs sm:text-sm text-teal-800">
                        <strong className="font-semibold">Beklenen Hasta Sonucu (NOC):</strong>{' '}
                        {plan.expectedOutcome}
                      </p>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                      {plan.interventions.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5">
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Red Flags & Emergency Protocols */}
            <section
              id="bolum-aciller"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  Kırmızı Bayraklar ve Acil Hemşirelik Müdahaleleri
                </h3>
              </div>

              <div className="space-y-4">
                {activeChapter.emergencies.map((em, idx) => (
                  <div
                    key={idx}
                    className="bg-rose-50/60 border border-rose-200 rounded-lg p-4 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        aria-hidden="true"
                        className="w-4 h-4 text-rose-700 shrink-0"
                      />
                      <h4 className="text-sm sm:text-base font-bold text-rose-900">
                        ACİL: {em.name}
                      </h4>
                    </div>
                    <div className="space-y-1.5 text-sm text-slate-800 leading-relaxed">
                      <p>
                        <strong className="font-semibold text-slate-900">
                          Erken Belirtiler:
                        </strong>{' '}
                        {em.earlySigns}
                      </p>
                      {em.lateSigns && (
                        <p>
                          <strong className="font-semibold text-rose-800">
                            Geç / Tehlike Bulguları:
                          </strong>{' '}
                          {em.lateSigns}
                        </p>
                      )}
                      <p className="pt-1 text-slate-900">
                        <strong className="font-semibold text-rose-900">
                          Acil Hemşirelik Girişimi:
                        </strong>{' '}
                        {em.immediateIntervention}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Exam Pearls */}
            <section
              id="bolum-sinav"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  Sınavda Tam Puan İpuçları
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {activeChapter.examTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-amber-700 mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 7. Quick Self-Check Comprehension Question */}
            <section
              id="bolum-pekistirme"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-sky-700 shrink-0" />
                  <h3 className="text-base font-bold text-slate-900">
                    Ünite Sonu Hızlı Pekiştirme Sorusu
                  </h3>
                </div>
                {selectedQuizIdx !== undefined && (
                  <button
                    type="button"
                    onClick={() =>
                      setQuickCheckSelection((prev) => {
                        const copy = { ...prev };
                        delete copy[activeChapter.id];
                        return copy;
                      })
                    }
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    Tekrar Dene
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-[15px] font-medium text-slate-900 leading-relaxed">
                {activeChapter.quickCheck.prompt}
              </p>

              <div className="space-y-2">
                {activeChapter.quickCheck.options.map((opt, idx) => {
                  const answered = selectedQuizIdx !== undefined;
                  const isPicked = selectedQuizIdx === idx;
                  const isCorrect = idx === activeChapter.quickCheck.correctIndex;

                  let btnClass =
                    'bg-slate-50/70 hover:bg-slate-100 border-slate-200 text-slate-800';
                  if (answered) {
                    if (isCorrect) {
                      btnClass =
                        'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold';
                    } else if (isPicked) {
                      btnClass = 'bg-rose-50 border-rose-300 text-rose-950';
                    } else {
                      btnClass = 'bg-slate-50/40 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setQuickCheckSelection((prev) => ({
                          ...prev,
                          [activeChapter.id]: idx
                        }))
                      }
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${btnClass}`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedQuizIdx !== undefined && (
                <div
                  className={`rounded-lg border p-4 text-sm leading-relaxed space-y-1 ${
                    selectedQuizIdx === activeChapter.quickCheck.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="font-bold">
                    {selectedQuizIdx === activeChapter.quickCheck.correctIndex
                      ? 'Doğru yanıt!'
                      : 'Yanlış yanıt — Klinik gerekçeyi inceleyin:'}
                  </div>
                  <p>{activeChapter.quickCheck.rationale}</p>
                </div>
              )}
            </section>

            {/* Chapter Footer Pagination */}
            <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              {adjacent.prev ? (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(adjacent.prev!.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500">Önceki Ünite</div>
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {adjacent.prev.chapterNumber}. {adjacent.prev.shortTitle}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {adjacent.next && (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(adjacent.next!.id)}
                  className="inline-flex items-center justify-end gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-right transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-300">Sonraki Ünite</div>
                    <div className="text-xs font-semibold truncate">
                      {adjacent.next.chapterNumber}. {adjacent.next.shortTitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </footer>
          </article>
        </div>
      )}
    </div>
  );
};
