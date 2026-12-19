import React, { useState } from 'react';
import { CategoryId, ExamPeriodFilter } from '../types/exam';
import {
  filterSyllabusByPeriod,
  getSyllabusSummary,
  SyllabusWeekItem,
  WEEKLY_SYLLABUS_SUBE1
} from '../data/syllabus';
import {
  downloadAcademicLectureWeekPdf,
  downloadLectureChapterPdf,
  PdfColorTheme,
  PdfPageFormat
} from '../utils/pdfExportBuilder';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileDown,
  GraduationCap,
  Play,
  Presentation
} from 'lucide-react';

interface WeeklySyllabusPanelProps {
  selectedExamPeriod: ExamPeriodFilter;
  onSelectExamPeriod: (period: ExamPeriodFilter) => void;
  onOpenPresentationModule: (moduleId: string, period?: ExamPeriodFilter) => void;
  onOpenLecture?: (lectureId: string, period?: ExamPeriodFilter) => void;
  onOpenAcademicWeek?: (weekNumber: number, period?: ExamPeriodFilter) => void;
  onStartCategoryPractice?: (categoryId: CategoryId) => void;
  compact?: boolean;
}

export const WeeklySyllabusPanel: React.FC<WeeklySyllabusPanelProps> = ({
  selectedExamPeriod,
  onSelectExamPeriod,
  onOpenPresentationModule,
  onOpenLecture,
  onOpenAcademicWeek,
  onStartCategoryPractice
}) => {
  const [downloadingWeekNum, setDownloadingWeekNum] = useState<number | null>(
    null
  );
  const [pdfPreset, setPdfPreset] = useState<
    'mobile_sepia' | 'a4_white' | 'mobile_dark'
  >('mobile_sepia');

  const visibleWeeks = filterSyllabusByPeriod(
    WEEKLY_SYLLABUS_SUBE1,
    selectedExamPeriod
  );
  const summary = getSyllabusSummary(WEEKLY_SYLLABUS_SUBE1);

  const vizeWeeks = visibleWeeks.filter((w) => w.period === 'vize');
  const finalWeeks = visibleWeeks.filter((w) => w.period === 'final');

  const handleDownloadWeekLecturePdf = async (week: SyllabusWeekItem) => {
    setDownloadingWeekNum(week.weekNumber);
    const presetMap: Record<
      typeof pdfPreset,
      { theme: PdfColorTheme; format: PdfPageFormat }
    > = {
      mobile_sepia: { theme: 'warm_sepia', format: 'mobile_phone' },
      a4_white: { theme: 'classic_white', format: 'a4_standard' },
      mobile_dark: { theme: 'night_dark', format: 'mobile_phone' }
    };
    const { theme, format } = presetMap[pdfPreset];
    try {
      if (week.linkedLectureId) {
        await downloadLectureChapterPdf(
          week.linkedLectureId,
          theme,
          format,
          `${week.weekNumber}. Hafta · ${week.dateLabel}`
        );
      } else {
        await downloadAcademicLectureWeekPdf(week.weekNumber, theme, format);
      }
    } finally {
      setDownloadingWeekNum(null);
    }
  };

  const renderWeekRow = (week: SyllabusWeekItem) => {
    const isFinal = week.period === 'final';
    const isExam = week.entryType === 'ara_sinav';
    const isHoliday = week.entryType === 'tatil';
    const isEval = week.entryType === 'degerlendirme';

    const rowBg = isExam
      ? 'bg-amber-50/90 border-amber-400'
      : isHoliday
        ? 'bg-slate-50 border-slate-200'
        : isEval
          ? 'bg-indigo-50/50 border-indigo-200'
          : week.status === 'yuklendi'
            ? isFinal
              ? 'bg-rose-50/50 border-rose-300'
              : 'bg-sky-50/40 border-sky-200'
            : week.status === 'taslak'
              ? 'bg-amber-50/60 border-amber-300'
              : week.status === 'referans_mevcut'
                ? 'bg-emerald-50/40 border-emerald-200'
                : 'bg-white border-slate-200 border-dashed';

    return (
      <div
        key={week.weekNumber}
        className={`rounded-xl border p-3.5 md:p-4 transition-colors flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 ${rowBg}`}
      >
        <div className="flex items-start gap-3 min-w-0">
          {/* Week & Date Badge */}
          <div
            className={`shrink-0 w-24 rounded-lg px-2.5 py-2 text-center border ${
              isExam
                ? 'bg-amber-400 text-slate-950 border-amber-500'
                : isFinal
                  ? 'bg-rose-700 text-white border-rose-800'
                  : 'bg-slate-900 text-white border-slate-800'
            }`}
          >
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider">
              {week.weekNumber}. Hafta
            </div>
            <div className="text-[11px] font-mono opacity-90 mt-0.5">
              {week.dateLabel}
            </div>
          </div>

          {/* Topic, Presenters & Instructor */}
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded whitespace-nowrap ${
                  isExam
                    ? 'bg-amber-500 text-slate-950'
                    : isFinal
                      ? 'bg-rose-100 text-rose-900'
                      : 'bg-sky-100 text-sky-900'
                }`}
              >
                {isExam
                  ? 'ARA SINAV'
                  : isFinal
                    ? 'FİNAL DÖNEMİ'
                    : 'VİZE DÖNEMİ'}
              </span>

              {week.status === 'yuklendi' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-700 text-white whitespace-nowrap">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>SUNUM YÜKLENDİ</span>
                </span>
              )}

              {week.status === 'taslak' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-amber-600 text-white whitespace-nowrap">
                  <Clock className="w-3 h-3" />
                  <span>TASLAK · REVİZE BEKLENİYOR</span>
                </span>
              )}

              {week.status === 'referans_mevcut' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-teal-700 text-white whitespace-nowrap">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>REFERANS VAKA YÜKLÜ</span>
                </span>
              )}

              {week.status === 'bekleniyor' && (
                <>
                  {week.linkedLectureId && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-teal-700 text-white whitespace-nowrap">
                      <BookOpen className="w-3 h-3" />
                      <span>ÖN HAZIRLIK HAZIR</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300 whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    <span>SUNUM BEKLENİYOR</span>
                  </span>
                </>
              )}

              <span className="text-[11px] font-mono text-slate-500">
                {week.timeSlot}
              </span>
            </div>

            <h4 className="text-xs md:text-sm font-bold text-slate-900 leading-snug">
              {week.topicTitle}
            </h4>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
              <span>
                <strong className="font-semibold text-slate-800">Öğretim Üyesi:</strong>{' '}
                {week.instructor}
              </span>
              {week.presenters && (
                <span>
                  <strong className="font-semibold text-slate-800">Sunum:</strong>{' '}
                  {week.presenters}
                </span>
              )}
              <span className="text-slate-500">· {week.statusNote}</span>
            </div>
          </div>
        </div>

        {/* Right Action Button(s) */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 pl-0 lg:pl-2">
          {week.linkedModuleId && (
            <button
              type="button"
              onClick={() =>
                onOpenPresentationModule(
                  week.linkedModuleId!,
                  week.status === 'referans_mevcut'
                    ? 'all'
                    : week.period === 'final'
                      ? 'final'
                      : 'vize'
                )
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                isFinal
                  ? 'bg-rose-700 hover:bg-rose-800 text-white'
                  : 'bg-sky-700 hover:bg-sky-800 text-white'
              }`}
            >
              <Presentation className="w-3.5 h-3.5 shrink-0" />
              <span>
                {week.status === 'referans_mevcut'
                  ? 'Referans Sunumu Aç'
                  : week.status === 'taslak'
                    ? 'Taslak Sunumu Aç'
                    : 'Sunumu Aç'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}

          {week.linkedLectureId && onOpenLecture && (
            <button
              type="button"
              onClick={() => onOpenLecture(week.linkedLectureId!, week.period)}
              className={
                !week.linkedModuleId
                  ? 'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap'
                  : 'inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap'
              }
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>
                {!week.linkedModuleId ? 'Sunuma Ön Hazırlık Aç' : 'Konu Anlatımı'}
              </span>
              {!week.linkedModuleId && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
            </button>
          )}

          {(week.entryType === 'ders_vaka' ||
            week.entryType === 'degerlendirme') &&
            onOpenAcademicWeek && (
              <button
                type="button"
                onClick={() => onOpenAcademicWeek(week.weekNumber, week.period)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <BookMarked className="w-3.5 h-3.5 shrink-0" />
                <span>Akademik Kaynak</span>
              </button>
            )}

          {(week.entryType === 'ders_vaka' ||
            week.entryType === 'degerlendirme') && (
            <button
              type="button"
              disabled={downloadingWeekNum !== null}
              onClick={() => handleDownloadWeekLecturePdf(week)}
              aria-label={`${week.weekNumber}. Hafta Konu Anlatımı PDF İndir`}
              title={`${week.weekNumber}. Hafta Tekil Konu Anlatımı PDF İndir`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>
                {downloadingWeekNum === week.weekNumber
                  ? 'Hazırlanıyor...'
                  : 'Konu PDF'}
              </span>
            </button>
          )}

          {!week.linkedModuleId && week.linkedCategoryId && onStartCategoryPractice && (
            <button
              type="button"
              onClick={() => onStartCategoryPractice(week.linkedCategoryId!)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 text-sky-700 shrink-0" />
              <span>Branş Soruları</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      aria-labelledby="weekly-syllabus-heading"
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-5"
    >
      {/* Header & Period Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-md">
            <Calendar className="w-3.5 h-3.5 text-indigo-700" />
            <span>ŞUBE 1 · HAFTA HAFTA KONU LİSTESİ (16 HAFTA)</span>
          </div>
          <h2
            id="weekly-syllabus-heading"
            className="text-base md:text-lg font-bold text-slate-900"
          >
            Haftalık Vize &amp; Final Konu Akışı ve Vaka Sunumu Takibi
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
            Programda tarih veya sıra değişiklikleri olabilir; yeni vaka sunumları oluştukça ilgili haftaya doğrudan eklenir. Şu an{' '}
            <strong>
              {summary.uploadedCount} / {summary.academicWeeksCount} ders &amp; vaka sunumu
            </strong>{' '}
            ekli ({summary.upcomingCount} vaka sunumu bekleniyor).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-1.5">
            <FileDown className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <label htmlFor="syllabus-pdf-preset" className="text-[11px] font-semibold text-emerald-900">
              PDF:
            </label>
            <select
              id="syllabus-pdf-preset"
              value={pdfPreset}
              onChange={(e) =>
                setPdfPreset(
                  e.target.value as 'mobile_sepia' | 'a4_white' | 'mobile_dark'
                )
              }
              className="bg-transparent text-xs font-bold text-emerald-950 focus:outline-none cursor-pointer"
            >
              <option value="mobile_sepia">Mobil · Sepya</option>
              <option value="a4_white">A4 · Beyaz</option>
              <option value="mobile_dark">Mobil · Gece</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="Haftalık Program Dönem Filtresi"
            className="inline-flex flex-wrap items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl p-1 shrink-0"
          >
            <button
              type="button"
              aria-pressed={selectedExamPeriod === 'all'}
              onClick={() => onSelectExamPeriod('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                selectedExamPeriod === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              Tümü (16 Hafta)
            </button>
            <button
              type="button"
              aria-pressed={selectedExamPeriod === 'vize'}
              onClick={() => onSelectExamPeriod('vize')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                selectedExamPeriod === 'vize'
                  ? 'bg-sky-700 text-white'
                  : 'text-sky-900 hover:bg-white'
              }`}
            >
              Vize Dönemi (Hafta 1–8)
            </button>
            <button
              type="button"
              aria-pressed={selectedExamPeriod === 'final'}
              onClick={() => onSelectExamPeriod('final')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                selectedExamPeriod === 'final'
                  ? 'bg-rose-700 text-white'
                  : 'text-rose-900 hover:bg-white'
              }`}
            >
              Final Dönemi (Hafta 9–16)
            </button>
          </div>
        </div>
      </div>

      {/* Vize Weeks Section */}
      {vizeWeeks.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-sky-200">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-sky-700 text-white">
                1. BÖLÜM · VİZE KONULARI (1–7. HAFTA → 8. HAFTA ARA SINAV)
              </span>
              <span className="text-xs text-slate-600">
                17.09.2026 – 05.11.2026
              </span>
            </div>
          </div>
          <div className="space-y-2">{vizeWeeks.map(renderWeekRow)}</div>
        </div>
      )}

      {/* Final Weeks Section */}
      {finalWeeks.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-rose-200">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-rose-700 text-white">
                2. BÖLÜM · FİNAL KONULARI (9–16. HAFTA → FİNAL SINAVI)
              </span>
              <span className="text-xs text-slate-600">
                12.11.2026 – 31.12.2026
              </span>
            </div>
          </div>
          <div className="space-y-2">{finalWeeks.map(renderWeekRow)}</div>

          {/* Final Exam Milestone Footer */}
          <div className="rounded-xl border-2 border-rose-600 bg-rose-50 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-rose-700 shrink-0" />
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-rose-900">
                  DÖNEM SONU · FİNAL SINAVI
                </div>
                <div className="text-xs text-rose-950">
                  9–15. hafta vaka sunumları (Ampütasyon, Anevrizma, Total Kalça/Diz Protezi, Damar Cerrahisi [PAH/ASO], Skolyoz/Omurga, Kalp Kapak Cerrahisi) &amp; genel cerrahi hemşireliği ilkeleri. (KABG 6. haftada Vize konusu olarak işlendi.)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
