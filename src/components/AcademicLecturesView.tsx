import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ACADEMIC_LECTURE_WEEKS,
  ACADEMIC_SOURCE_TYPE_LABELS,
  computeAcademicLectureProgress,
  filterAcademicLectures,
  formatAcademicBibliographyText,
  getAcademicLibraryStats,
  getAdjacentAcademicLectures
} from '../data/academicLectures';
import {
  AcademicLectureWeek,
  AcademicSourceType
} from '../types/academicLecture';
import { ExamPeriodFilter } from '../types/exam';
import { buildAcademicLectureSpeechTrack } from '../utils/speechUtils';
import {
  downloadAcademicLectureWeekPdf,
  PdfColorTheme,
  PdfPageFormat
} from '../utils/pdfExportBuilder';
import { SpeakButton } from './SpeakButton';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  FileDown,
  Search,
  X
} from 'lucide-react';

interface AcademicLecturesViewProps {
  examPeriodFilter: ExamPeriodFilter;
  onChangeExamPeriod: (period: ExamPeriodFilter) => void;
  initialWeekNumber?: number;
}

const STORAGE_ACADEMIC_DONE_KEY = 'cerrahi_academic_lectures_read_v1';

/**
 * Renders academic prose with interactive inline superscript citation links like [1] or [1, 3].
 */
function renderParagraphWithCitations(
  text: string,
  onJumpToReference: (refId: number) => void
): React.ReactNode {
  const parts = text.split(/(\[\d+(?:,\s*\d+)*\])/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\[(\d+(?:,\s*\d+)*)\]$/);
    if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>;

    const ids = match[1].split(',').map((s) => Number(s.trim()));
    return (
      <sup key={idx} className="ml-0.5 font-mono text-[11px] font-semibold leading-none align-super">
        {ids.map((refId, j) => (
          <React.Fragment key={refId}>
            {j > 0 && <span className="text-slate-400">,</span>}
            <button
              type="button"
              onClick={() => onJumpToReference(refId)}
              title={`Kaynak [${refId}] detayına git`}
              className="inline-flex items-center leading-tight py-0.5 px-0.5 text-indigo-700 hover:text-indigo-900 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600 rounded"
            >
              [{refId}]
            </button>
          </React.Fragment>
        ))}
      </sup>
    );
  });
}

export const AcademicLecturesView: React.FC<AcademicLecturesViewProps> = ({
  examPeriodFilter,
  onChangeExamPeriod,
  initialWeekNumber
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWeekId, setSelectedWeekId] = useState<string>(() => {
    if (typeof initialWeekNumber === 'number') {
      const found = ACADEMIC_LECTURE_WEEKS.find(
        (w) => w.weekNumber === initialWeekNumber
      );
      if (found) return found.id;
    }
    return ACADEMIC_LECTURE_WEEKS[0].id;
  });
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});
  const [refFilter, setRefFilter] = useState<AcademicSourceType | 'all'>('all');
  const [highlightedRefId, setHighlightedRefId] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pdfPreset, setPdfPreset] = useState<
    'mobile_sepia' | 'a4_white' | 'mobile_dark' | 'a4_sepia'
  >('mobile_sepia');
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const highlightTimerRef = useRef<number | null>(null);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACADEMIC_DONE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_ACADEMIC_DONE_KEY,
        JSON.stringify(completedIds)
      );
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    if (typeof initialWeekNumber === 'number') {
      const found = ACADEMIC_LECTURE_WEEKS.find(
        (w) => w.weekNumber === initialWeekNumber
      );
      if (found) {
        setSelectedWeekId(found.id);
      }
    }
  }, [initialWeekNumber]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const libraryStats = useMemo(
    () => getAcademicLibraryStats(ACADEMIC_LECTURE_WEEKS),
    []
  );

  const filteredWeeks = useMemo(
    () =>
      filterAcademicLectures(ACADEMIC_LECTURE_WEEKS, {
        examPeriod: examPeriodFilter,
        searchQuery
      }),
    [examPeriodFilter, searchQuery]
  );

  const activeWeek: AcademicLectureWeek | null = useMemo(() => {
    const match = filteredWeeks.find((w) => w.id === selectedWeekId);
    if (match) return match;
    return filteredWeeks[0] ?? null;
  }, [filteredWeeks, selectedWeekId]);

  const progress = useMemo(
    () => computeAcademicLectureProgress(ACADEMIC_LECTURE_WEEKS, completedIds),
    [completedIds]
  );

  const adjacent = useMemo(
    () =>
      activeWeek
        ? getAdjacentAcademicLectures(filteredWeeks, activeWeek.id)
        : { prev: null, next: null },
    [filteredWeeks, activeWeek]
  );

  const vizeSidebarWeeks = useMemo(
    () => filteredWeeks.filter((w) => w.examPeriod === 'vize'),
    [filteredWeeks]
  );

  const finalSidebarWeeks = useMemo(
    () => filteredWeeks.filter((w) => w.examPeriod === 'final'),
    [filteredWeeks]
  );

  const visibleReferences = useMemo(() => {
    if (!activeWeek) return [];
    if (refFilter === 'all') return activeWeek.references;
    return activeWeek.references.filter((r) => r.sourceType === refFilter);
  }, [activeWeek, refFilter]);

  const handleSelectWeek = (weekId: string) => {
    setSelectedWeekId(weekId);
    setMobileIndexOpen(false);
    setCollapsedSections({});
    setRefFilter('all');
    setHighlightedRefId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompleted = (weekId: string) => {
    setCompletedIds((prev) =>
      prev.includes(weekId)
        ? prev.filter((id) => id !== weekId)
        : [...prev, weekId]
    );
  };

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleJumpToReference = (refId: number) => {
    setRefFilter('all');
    setHighlightedRefId(refId);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedRefId(null);
    }, 2800);

    window.setTimeout(() => {
      const el = document.getElementById(`academic-ref-${refId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 40);
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const renderSidebarItem = (week: AcademicLectureWeek) => {
    const isSelected = activeWeek?.id === week.id;
    const isDone = completedIds.includes(week.id);
    return (
      <li key={week.id}>
        <button
          type="button"
          onClick={() => handleSelectWeek(week.id)}
          aria-current={isSelected ? 'page' : undefined}
          className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2.5 cursor-pointer ${
            isSelected
              ? 'bg-slate-900 text-white'
              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <div className="min-w-0">
            <div
              className={`text-[11px] font-mono tabular-nums ${
                isSelected ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {week.weekLabel} · {week.dateLabel}
            </div>
            <div className="text-xs font-semibold leading-snug mt-0.5 truncate">
              {week.shortTitle}
            </div>
          </div>
          {isDone ? (
            <CheckCircle2
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                isSelected ? 'text-emerald-400' : 'text-emerald-600'
              }`}
              aria-label="Okundu"
            />
          ) : (
            <Circle
              className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                isSelected ? 'text-slate-500' : 'text-slate-300'
              }`}
              aria-hidden="true"
            />
          )}
        </button>
      </li>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">
              Cerrahi Hemşireliği · Yalnızca Uluslararası Kılavuzlar, Ders Kitapları ve Hakemli Literatür
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Akademik Kaynaklı Konu Anlatımları
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
              Tüm dönem haftaları için ders kitapları (Brunner &amp; Suddarth, Lewis, Alexander&apos;s, Karadakovan), klinik uygulama kılavuzları (WHO, CDC, AORN, ATA, ERAS, AAOS, ACC/AHA, ESC/ESVS, SOSORT) ve NANDA-I/NOC/NIC taksonomisiyle hazırlanmış bağımsız akademik kaynak arşivi.
            </p>
          </div>

          <div className="shrink-0 lg:text-right space-y-1.5 min-w-[210px]">
            <div className="flex items-center lg:justify-end gap-2 text-xs text-slate-500 tabular-nums">
              <span>Akademik okuma</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-900">
                {progress.completedCount} / {progress.totalCount} hafta (%{progress.percentage})
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-700 transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 tabular-nums">
              {libraryStats.totalWeeks} ders haftası · {libraryStats.totalReferences} APA kaynak · {libraryStats.totalEvidenceItems} kanıt önerisi
            </p>
          </div>
        </div>

        {/* Search + Period Filter Row */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 pt-1">
          <div className="relative flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-xl focus-within:bg-white focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 ml-3.5 shrink-0"
            />
            <input
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Akademik konu, kılavuz (ERAS, ACC/AHA, ESC, ATA, AAOS), NANDA tanısı veya APA yazar ara..."
              aria-label="Akademik konu anlatımlarında ara"
              className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Aramayı temizle"
                className="mr-2.5 p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Akademik Dönem Filtresi"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              aria-pressed={examPeriodFilter === 'all'}
              onClick={() => onChangeExamPeriod('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                examPeriodFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tüm Haftalar ({libraryStats.totalWeeks})
            </button>
            <button
              type="button"
              aria-pressed={examPeriodFilter === 'vize'}
              onClick={() => onChangeExamPeriod('vize')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                examPeriodFilter === 'vize'
                  ? 'bg-white text-sky-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Vize ({libraryStats.vizeWeeksCount})
            </button>
            <button
              type="button"
              aria-pressed={examPeriodFilter === 'final'}
              onClick={() => onChangeExamPeriod('final')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                examPeriodFilter === 'final'
                  ? 'bg-white text-rose-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Final ({libraryStats.finalWeeksCount})
            </button>
          </div>
        </div>
      </section>

      {/* Mobile Week Selector */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileIndexOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
        >
          <span className="truncate">
            {activeWeek
              ? `${activeWeek.weekLabel} · ${activeWeek.shortTitle}`
              : 'Hafta Seçin'}
          </span>
          {mobileIndexOpen ? (
            <ChevronUp className="w-4 h-4 shrink-0 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 shrink-0 text-slate-500" />
          )}
        </button>

        {mobileIndexOpen && (
          <div className="mt-2 bg-white border border-slate-200 rounded-xl p-3 space-y-3">
            {vizeSidebarWeeks.length > 0 && (
              <div>
                <p className="px-2 pb-1.5 text-[11px] font-semibold text-slate-500">
                  Vize Dönemi (Hafta 1–6)
                </p>
                <ul className="space-y-1">{vizeSidebarWeeks.map(renderSidebarItem)}</ul>
              </div>
            )}
            {finalSidebarWeeks.length > 0 && (
              <div>
                <p className="px-2 pb-1.5 text-[11px] font-semibold text-slate-500">
                  Final Dönemi (Hafta 9–16)
                </p>
                <ul className="space-y-1">{finalSidebarWeeks.map(renderSidebarItem)}</ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Two-Column Reading Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-6 items-start">
        {/* Sticky Left Sidebar: Week Index */}
        <aside
          aria-label="Haftalık Akademik Konu Dizini"
          className="hidden lg:block sticky top-20 bg-white border border-slate-200 rounded-2xl p-4 space-y-4 max-h-[calc(100vh-7rem)] overflow-y-auto"
        >
          <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-900">
              Haftalık Dizin
            </span>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {filteredWeeks.length} / {ACADEMIC_LECTURE_WEEKS.length}
            </span>
          </div>

          {filteredWeeks.length === 0 ? (
            <p className="text-xs text-slate-500 px-1 py-4">
              Arama ölçütünüze uygun akademik hafta bulunamadı.
            </p>
          ) : (
            <div className="space-y-4">
              {vizeSidebarWeeks.length > 0 && (
                <div className="space-y-1.5">
                  <div className="px-2 text-[11px] font-semibold text-sky-800">
                    Vize Dönemi · Hafta 1–6
                  </div>
                  <ul className="space-y-1">
                    {vizeSidebarWeeks.map(renderSidebarItem)}
                  </ul>
                </div>
              )}

              {examPeriodFilter === 'all' && searchQuery.trim() === '' && (
                <div className="px-3 py-2 text-[11px] text-slate-500 border-y border-slate-100 space-y-0.5">
                  <div>7. Hafta · 29 Ekim Resmi Tatil</div>
                  <div>8. Hafta · Ara Sınav (Vize)</div>
                </div>
              )}

              {finalSidebarWeeks.length > 0 && (
                <div className="space-y-1.5">
                  <div className="px-2 text-[11px] font-semibold text-rose-800">
                    Final Dönemi · Hafta 9–16
                  </div>
                  <ul className="space-y-1">
                    {finalSidebarWeeks.map(renderSidebarItem)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </aside>

        {/* Right Academic Manuscript Surface */}
        {!activeWeek ? (
          <section className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              Seçili filtreyle eşleşen akademik konu anlatımı bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onChangeExamPeriod('all');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          </section>
        ) : (
          <article className="space-y-6 min-w-0">
            {/* Chapter Title & Abstract Card */}
            <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                  <span className="font-mono font-semibold text-indigo-700">
                    {activeWeek.weekLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeWeek.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeWeek.examPeriod === 'vize'
                      ? 'Vize Dönemi'
                      : 'Final Dönemi'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeWeek.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>~{activeWeek.estimatedReadMinutes} dk okuma</span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-slate-900 leading-snug text-balance">
                  {activeWeek.title}
                </h2>

                <p className="text-[15px] text-slate-600 leading-relaxed max-w-[74ch]">
                  {activeWeek.abstract}
                </p>
              </div>

              {/* Keywords (Unboxed Typographic Metadata) */}
              <div className="text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700 mr-2">
                  Anahtar Kavramlar:
                </span>
                {activeWeek.keywords.map((kw, i) => (
                  <React.Fragment key={kw}>
                    {i > 0 && (
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                    )}
                    <span>{kw}</span>
                  </React.Fragment>
                ))}
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                <SpeakButton
                  track={buildAcademicLectureSpeechTrack(activeWeek)}
                  label="Akademik Metni Dinle"
                  variant="primary"
                />

                <button
                  type="button"
                  onClick={() => toggleCompleted(activeWeek.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    completedIds.includes(activeWeek.id)
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {completedIds.includes(activeWeek.id)
                      ? 'Okundu İşaretli'
                      : 'Okundu Olarak İşaretle'}
                  </span>
                </button>

                <div className="inline-flex items-center rounded-lg border border-indigo-200 bg-indigo-50/70 overflow-hidden">
                  <label htmlFor="academic-pdf-preset" className="sr-only">
                    Akademik PDF Format ve Tema Seçimi
                  </label>
                  <select
                    id="academic-pdf-preset"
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
                    onClick={async () => {
                      setIsExportingPdf(true);
                      const presetMap: Record<
                        typeof pdfPreset,
                        { theme: PdfColorTheme; format: PdfPageFormat }
                      > = {
                        mobile_sepia: {
                          theme: 'warm_sepia',
                          format: 'mobile_phone'
                        },
                        a4_white: {
                          theme: 'classic_white',
                          format: 'a4_standard'
                        },
                        mobile_dark: {
                          theme: 'night_dark',
                          format: 'mobile_phone'
                        },
                        a4_sepia: {
                          theme: 'warm_sepia',
                          format: 'a4_standard'
                        }
                      };
                      const chosen = presetMap[pdfPreset];
                      try {
                        await downloadAcademicLectureWeekPdf(
                          activeWeek,
                          chosen.theme,
                          chosen.format
                        );
                      } finally {
                        setIsExportingPdf(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isExportingPdf ? 'Hazırlanıyor...' : 'Bu Haftayı PDF İndir'}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(
                      formatAcademicBibliographyText(activeWeek),
                      `all-${activeWeek.id}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedKey === `all-${activeWeek.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Kaynakça Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>APA Kaynakçayı Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              {/* In-Page Section Links */}
              <nav
                aria-label="Bölüm içi hızlı geçiş"
                className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-slate-500 pt-1"
              >
                <a
                  href="#akad-kuramsal"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Kuramsal Anlatım ({activeWeek.sections.length})
                </a>
                <a
                  href="#akad-kanit"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Kılavuz Önerileri ({activeWeek.evidenceRecommendations.length})
                </a>
                <a
                  href="#akad-nanda"
                  className="hover:text-indigo-700 transition-colors"
                >
                  NANDA-I · NOC · NIC ({activeWeek.nursingProcess.length})
                </a>
                <a
                  href="#akad-parametreler"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Klinik Parametreler ({activeWeek.clinicalParameters.length})
                </a>
                <a
                  href="#akad-kaynakca"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Kaynakça · APA ({activeWeek.references.length})
                </a>
              </nav>
            </header>

            {/* 1. Kuramsal ve Patofizyolojik Anlatım */}
            <section
              id="akad-kuramsal"
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Kuramsal ve Klinik Anlatım
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Metin içindeki [1] gibi atıf numaralarına tıklayarak ilgili APA kaynağa doğrudan ulaşabilirsiniz.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {activeWeek.sections.map((sec, secIdx) => {
                  const isCollapsed = Boolean(collapsedSections[sec.id]);
                  return (
                    <div
                      key={sec.id}
                      className={secIdx === 0 ? 'pb-6' : 'py-6 last:pb-0'}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleSection(sec.id)}
                          aria-expanded={!isCollapsed}
                          className="text-left flex-1 flex items-center justify-between gap-3 group cursor-pointer"
                        >
                          <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                            {sec.heading}
                          </h4>
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>
                      </div>

                      {!isCollapsed && (
                        <div className="mt-4 space-y-5">
                          <div className="space-y-3.5 max-w-[74ch]">
                            {sec.paragraphs.map((p, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-[15px] text-slate-700 leading-[1.72]"
                              >
                                {renderParagraphWithCitations(
                                  p,
                                  handleJumpToReference
                                )}
                              </p>
                            ))}
                          </div>

                          {sec.structuredPoints.length > 0 && (
                            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-slate-100">
                              {sec.structuredPoints.map((pt, ptIdx) => (
                                <div key={ptIdx} className="space-y-1">
                                  <dt className="text-xs font-bold text-slate-900">
                                    {pt.term}
                                  </dt>
                                  <dd className="text-sm text-slate-600 leading-relaxed">
                                    {renderParagraphWithCitations(
                                      pt.detail,
                                      handleJumpToReference
                                    )}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          )}

                          {sec.comparisonTable && (
                            <div className="pt-2 space-y-2">
                              <p className="text-xs font-semibold text-slate-700">
                                {sec.comparisonTable.caption}
                              </p>
                              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                                <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                                  <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                                      {sec.comparisonTable.headers.map((h) => (
                                        <th
                                          key={h}
                                          scope="col"
                                          className="px-3.5 py-2.5 font-semibold whitespace-nowrap"
                                        >
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100">
                                    {sec.comparisonTable.rows.map((row, rIdx) => (
                                      <tr
                                        key={rIdx}
                                        className="align-top hover:bg-slate-50/70 transition-colors"
                                      >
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
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 2. Kanıt Düzeyine Göre Kılavuz Önerileri */}
            <section
              id="akad-kanit"
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 scroll-mt-24"
            >
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Kanıt Düzeyine Göre Klinik Kılavuz Önerileri
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Uluslararası rehberlerden ve sistematik derlemelerden doğrudan derlenen öneri düzeyleri
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {activeWeek.evidenceRecommendations.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-4 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <p className="text-sm text-slate-800 leading-relaxed max-w-[70ch]">
                      {item.recommendation}
                    </p>
                    <div className="shrink-0 sm:text-right space-y-0.5 text-xs">
                      <div className="font-semibold text-indigo-700">
                        {item.evidenceLevel}
                      </div>
                      <div className="text-slate-500">
                        <span>{item.sourceShort}</span>{' '}
                        <button
                          type="button"
                          onClick={() => handleJumpToReference(item.citationId)}
                          className="font-mono font-semibold text-indigo-700 hover:underline cursor-pointer"
                        >
                          [{item.citationId}]
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. NANDA-I / NOC / NIC Hemşirelik Süreci */}
            <section
              id="akad-nanda"
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-24"
            >
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  NANDA-I · NOC · NIC Hemşirelik Süreci Çerçevesi
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Taksonomik hemşirelik tanıları, beklenen hasta sonuçları, girişimler ve fizyolojik gerekçeler
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {activeWeek.nursingProcess.map((np, idx) => (
                  <div key={idx} className="py-5 first:pt-1 last:pb-0 space-y-3">
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-slate-500">
                        {np.domain}
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        NANDA-I: {np.nandaDiagnosis}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700">
                        <span className="font-semibold text-slate-900">
                          NOC Beklenen Sonuç:
                        </span>{' '}
                        {np.nocOutcome}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-slate-700">
                        NIC Hemşirelik Girişimleri
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 leading-relaxed">
                        {np.nicInterventions.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      <span className="font-semibold text-slate-800">
                        Bilimsel Gerekçe:
                      </span>{' '}
                      {renderParagraphWithCitations(
                        np.rationale,
                        handleJumpToReference
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Fizyolojik ve Klinik Eşik Değerleri */}
            <section
              id="akad-parametreler"
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 scroll-mt-24"
            >
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Fizyolojik Referans ve Klinik Eşik Değerleri
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Literatür ve kılavuz bazlı sayısal izlem parametreleri
                </p>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Parametre
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Referans / Hedef
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Patolojik Eşik
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Fizyolojik Gerekçe
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeWeek.clinicalParameters.map((cp, idx) => (
                      <tr
                        key={idx}
                        className="align-top hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                          {cp.parameter}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono tabular-nums text-emerald-800">
                          {cp.referenceRange}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono tabular-nums text-rose-800">
                          {cp.pathologicalThreshold}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-600 leading-relaxed">
                          {cp.physiologicalRationale}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 5. Akademik Kaynakça (APA 7) */}
            <section
              id="akad-kaynakca"
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                    <BookMarked
                      aria-hidden="true"
                      className="w-4 h-4 text-indigo-700 shrink-0"
                    />
                    <span>Akademik Kaynakça (APA 7)</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Bu bölümdeki tüm ifadeler yalnızca aşağıdaki akademik kaynaklara dayandırılmıştır.
                  </p>
                </div>

                {/* Source Type Filter */}
                <div
                  role="group"
                  aria-label="Kaynak türü filtresi"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
                >
                  {(
                    [
                      'all',
                      'ders_kitabi',
                      'kilavuz',
                      'derleme_makale',
                      'etik_standart'
                    ] as const
                  ).map((st) => {
                    const count =
                      st === 'all'
                        ? activeWeek.references.length
                        : activeWeek.references.filter((r) => r.sourceType === st)
                            .length;
                    if (st !== 'all' && count === 0) return null;
                    return (
                      <button
                        key={st}
                        type="button"
                        aria-pressed={refFilter === st}
                        onClick={() => setRefFilter(st)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          refFilter === st
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {st === 'all'
                          ? `Tümü (${count})`
                          : `${ACADEMIC_SOURCE_TYPE_LABELS[st]} (${count})`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ol className="divide-y divide-slate-100">
                {visibleReferences.map((ref) => {
                  const isHighlighted = highlightedRefId === ref.id;
                  const copyKey = `ref-${activeWeek.id}-${ref.id}`;
                  return (
                    <li
                      key={ref.id}
                      id={`academic-ref-${ref.id}`}
                      data-highlighted={isHighlighted ? 'true' : undefined}
                      className={`py-3.5 first:pt-1 last:pb-0 flex items-start justify-between gap-4 rounded-lg transition-colors ${
                        isHighlighted ? 'bg-indigo-50 px-3 -mx-3' : ''
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs text-slate-500 tabular-nums">
                          <span className="font-mono font-bold text-indigo-700 mr-1.5">
                            [{ref.id}]
                          </span>
                          <span>
                            {ACADEMIC_SOURCE_TYPE_LABELS[ref.sourceType]}
                          </span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span>{ref.year}</span>
                        </div>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          {ref.citation}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyText(ref.citation, copyKey)}
                        aria-label={`Kaynak ${ref.id} APA atfını kopyala`}
                        title="APA atfını kopyala"
                        className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedKey === copyKey ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Previous / Next Academic Week Navigation */}
            <nav
              aria-label="Haftalar arası geçiş"
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1"
            >
              {adjacent.prev ? (
                <button
                  type="button"
                  onClick={() => handleSelectWeek(adjacent.prev!.id)}
                  className="flex items-center gap-2.5 px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-left transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-500">
                      Önceki · {adjacent.prev.weekLabel}
                    </div>
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {adjacent.prev.shortTitle}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {adjacent.next && (
                <button
                  type="button"
                  onClick={() => handleSelectWeek(adjacent.next!.id)}
                  className="flex items-center justify-end gap-2.5 px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-right transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-500">
                      Sonraki · {adjacent.next.weekLabel}
                    </div>
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {adjacent.next.shortTitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                </button>
              )}
            </nav>
          </article>
        )}
      </div>
    </div>
  );
};
