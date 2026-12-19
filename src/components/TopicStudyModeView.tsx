import React, { useEffect, useMemo, useState } from 'react';
import { LECTURE_CHAPTERS, LectureChapter } from '../data/lectures';
import { EXAM_QUESTIONS } from '../data/questions';
import { SURGICAL_FLASHCARDS } from '../data/flashcards';
import { ExamPeriodFilter } from '../types/exam';
import {
  buildTopicStudyPlan,
  ChapterStudyProgress,
  computeStudyModeProgress,
  createEmptyChapterStudyProgress,
  getMotivationFeedback,
  RecallRating,
  STUDY_STAGES,
  StudyStageId
} from '../utils/studyModeEngine';
import {
  buildLectureChapterSpeechTrack,
  SpeechTrack,
  splitSpeechIntoChunks
} from '../utils/speechUtils';
import { SpeakButton } from './SpeakButton';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Eye,
  EyeOff,
  FileEdit,
  Flame,
  Hash,
  Lightbulb,
  ListChecks,
  RotateCcw,
  ShieldAlert,
  Stethoscope
} from 'lucide-react';

const STORAGE_STUDY_MODE_KEY = 'cerrahi_study_mode_v1';
const STORAGE_LECTURE_DONE_KEY = 'cerrahi_lectures_completed_v1';

interface TopicStudyModeViewProps {
  initialChapterId?: string;
  examPeriodFilter: ExamPeriodFilter;
  onBackToLectures?: (chapterId: string) => void;
  onOpenQuestionInSolver?: (questionId: string, mode?: 'test' | 'rubrik') => void;
}

const CONFIDENCE_LEVELS = [
  { value: 1, label: '1 · Yeni Başlıyorum' },
  { value: 2, label: '2 · Temel Fikrim Var' },
  { value: 3, label: '3 · Orta Düzey' },
  { value: 4, label: '4 · Oldukça Hakimim' },
  { value: 5, label: '5 · Sınava Hazırım' }
];

function buildQuickSpeechTrack(id: string, title: string, subtitle: string, text: string): SpeechTrack {
  return {
    id,
    title,
    subtitle,
    rawText: text,
    chunks: splitSpeechIntoChunks(text, 170)
  };
}

function renderBoldLead(text: string) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 2 && colonIdx <= 68) {
    return (
      <>
        <strong className="font-semibold text-slate-900">{text.slice(0, colonIdx + 1)}</strong>
        <span>{text.slice(colonIdx + 1)}</span>
      </>
    );
  }
  return text;
}

export const TopicStudyModeView: React.FC<TopicStudyModeViewProps> = ({
  initialChapterId,
  examPeriodFilter,
  onBackToLectures,
  onOpenQuestionInSolver
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>(() => {
    if (initialChapterId && LECTURE_CHAPTERS.some((c) => c.id === initialChapterId)) {
      return initialChapterId;
    }
    if (examPeriodFilter === 'final') {
      return (
        LECTURE_CHAPTERS.find((c) => c.examPeriod === 'final')?.id ??
        LECTURE_CHAPTERS[0].id
      );
    }
    return LECTURE_CHAPTERS[0].id;
  });

  useEffect(() => {
    if (initialChapterId && LECTURE_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setSelectedChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  const [progressMap, setProgressMap] = useState<Record<string, ChapterStudyProgress>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STUDY_MODE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Per-view transient UI state
  const [activeLectureStep, setActiveLectureStep] = useState<number>(0);
  const [activeRecallIdx, setActiveRecallIdx] = useState<number>(0);
  const [recallRevealed, setRecallRevealed] = useState<boolean>(false);
  const [recallShowHint, setRecallShowHint] = useState<boolean>(false);
  const [recallScratchpad, setRecallScratchpad] = useState<string>('');
  const [recallOnlyReview, setRecallOnlyReview] = useState<boolean>(false);
  const [recallStreak, setRecallStreak] = useState<number>(0);
  const [activeClassicIdx, setActiveClassicIdx] = useState<number>(0);
  const [showSummaryBanner, setShowSummaryBanner] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STUDY_MODE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage errors
    }
  }, [progressMap]);

  const chapter: LectureChapter = useMemo(
    () =>
      LECTURE_CHAPTERS.find((c) => c.id === selectedChapterId) ?? LECTURE_CHAPTERS[0],
    [selectedChapterId]
  );

  const studyPlan = useMemo(
    () => buildTopicStudyPlan(chapter, EXAM_QUESTIONS, SURGICAL_FLASHCARDS),
    [chapter]
  );

  const chapterProgress: ChapterStudyProgress = useMemo(
    () => progressMap[chapter.id] ?? createEmptyChapterStudyProgress(chapter.id),
    [progressMap, chapter.id]
  );

  const metrics = useMemo(
    () => computeStudyModeProgress(studyPlan, chapterProgress),
    [studyPlan, chapterProgress]
  );

  // Reset transient indices when switching topics
  useEffect(() => {
    setActiveLectureStep(0);
    setActiveRecallIdx(0);
    setRecallRevealed(false);
    setRecallShowHint(false);
    setRecallScratchpad('');
    setRecallOnlyReview(false);
    setRecallStreak(0);
    setActiveClassicIdx(0);
    setShowSummaryBanner(false);
  }, [chapter.id]);

  // Sync completed status into global Lectures completion storage when topic finishes
  useEffect(() => {
    if (metrics.isFullyCompleted && !chapterProgress.completedAt) {
      const nowIso = new Date().toISOString();
      setProgressMap((prev) => ({
        ...prev,
        [chapter.id]: {
          ...(prev[chapter.id] ?? createEmptyChapterStudyProgress(chapter.id)),
          completedAt: nowIso,
          updatedAt: nowIso
        }
      }));
      try {
        const raw = localStorage.getItem(STORAGE_LECTURE_DONE_KEY);
        const existing: string[] = raw ? JSON.parse(raw) : [];
        if (!existing.includes(chapter.id)) {
          localStorage.setItem(
            STORAGE_LECTURE_DONE_KEY,
            JSON.stringify([...existing, chapter.id])
          );
        }
      } catch {
        // Ignore storage sync error
      }
    }
  }, [metrics.isFullyCompleted, chapterProgress.completedAt, chapter.id]);

  const completedTopicsCount = useMemo(() => {
    return LECTURE_CHAPTERS.filter((ch) => {
      const saved = progressMap[ch.id];
      if (!saved) return false;
      if (saved.completedAt) return true;
      const p = buildTopicStudyPlan(ch, EXAM_QUESTIONS, SURGICAL_FLASHCARDS);
      return computeStudyModeProgress(p, saved).isFullyCompleted;
    }).length;
  }, [progressMap]);

  const motivation = useMemo(
    () =>
      getMotivationFeedback(
        chapterProgress.activeStage,
        metrics,
        recallStreak,
        completedTopicsCount,
        LECTURE_CHAPTERS.length
      ),
    [chapterProgress.activeStage, metrics, recallStreak, completedTopicsCount]
  );

  const updateProgress = (
    updater: (prev: ChapterStudyProgress) => ChapterStudyProgress
  ) => {
    setProgressMap((prevMap) => {
      const current = prevMap[chapter.id] ?? createEmptyChapterStudyProgress(chapter.id);
      const next = updater(current);
      return {
        ...prevMap,
        [chapter.id]: {
          ...next,
          updatedAt: new Date().toISOString()
        }
      };
    });
  };

  const setActiveStage = (stage: StudyStageId) => {
    updateProgress((prev) => ({ ...prev, activeStage: stage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetTopicProgress = () => {
    setProgressMap((prev) => ({
      ...prev,
      [chapter.id]: createEmptyChapterStudyProgress(chapter.id)
    }));
    setActiveLectureStep(0);
    setActiveRecallIdx(0);
    setRecallRevealed(false);
    setRecallShowHint(false);
    setRecallScratchpad('');
    setRecallOnlyReview(false);
    setRecallStreak(0);
    setActiveClassicIdx(0);
    setShowSummaryBanner(false);
  };

  // Next recommended topic
  const nextChapter = useMemo(() => {
    const idx = LECTURE_CHAPTERS.findIndex((c) => c.id === chapter.id);
    if (idx >= 0 && idx < LECTURE_CHAPTERS.length - 1) {
      return LECTURE_CHAPTERS[idx + 1];
    }
    return LECTURE_CHAPTERS[0];
  }, [chapter.id]);

  // Lecture steps = sections + 3 summary sub-steps (Kritik Eşikler, NANDA, Aciller)
  const totalLectureSteps = chapter.sections.length + 3;
  const clampedLectureStep = Math.min(activeLectureStep, totalLectureSteps - 1);

  // Active recall filtered deck
  const visibleRecallCards = useMemo(() => {
    if (!recallOnlyReview) return studyPlan.recallCards;
    const needReview = studyPlan.recallCards.filter((card) => {
      const r = chapterProgress.recallRatings[card.id];
      return r === 'again' || r === 'partial';
    });
    return needReview.length > 0 ? needReview : studyPlan.recallCards;
  }, [studyPlan.recallCards, recallOnlyReview, chapterProgress.recallRatings]);

  const safeRecallIdx = Math.min(
    activeRecallIdx,
    Math.max(0, visibleRecallCards.length - 1)
  );
  const currentRecallCard = visibleRecallCards[safeRecallIdx];

  const handleRateRecallCard = (rating: RecallRating) => {
    if (!currentRecallCard) return;
    updateProgress((prev) => ({
      ...prev,
      recallRatings: {
        ...prev.recallRatings,
        [currentRecallCard.id]: rating
      }
    }));

    if (rating === 'mastered') {
      setRecallStreak((s) => s + 1);
    } else if (rating === 'again') {
      setRecallStreak(0);
    }

    setRecallRevealed(false);
    setRecallShowHint(false);
    setRecallScratchpad('');
    if (safeRecallIdx < visibleRecallCards.length - 1) {
      setActiveRecallIdx(safeRecallIdx + 1);
    }
  };

  const currentClassicQuestion =
    studyPlan.classicQuestions[
      Math.min(activeClassicIdx, Math.max(0, studyPlan.classicQuestions.length - 1))
    ];

  const motivationToneClasses =
    motivation.tone === 'complete'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : motivation.tone === 'streak'
        ? 'bg-teal-50 border-teal-200 text-teal-950'
        : motivation.tone === 'support'
          ? 'bg-amber-50 border-amber-200 text-amber-950'
          : 'bg-sky-50 border-sky-200 text-sky-950';

  const stageStatusMap: Record<StudyStageId, { done: boolean; percent: number }> = {
    warmup: { done: metrics.isWarmupDone, percent: metrics.warmupPercent },
    lecture: { done: metrics.isLectureDone, percent: metrics.lecturePercent },
    recall: { done: metrics.isRecallDone, percent: metrics.recallPercent },
    classic: { done: metrics.isClassicDone, percent: metrics.classicPercent }
  };

  return (
    <div className="space-y-6">
      {/* 1. TOP STUDY STUDIO HEADER: TOPIC SELECTOR, OVERALL PROGRESS & MOTIVATION */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
              <span className="font-semibold text-teal-700">4 Aşamalı Konu Çalışma Modu</span>
              <span aria-hidden="true">·</span>
              <span>Ünite {chapter.chapterNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.weekLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Genel Tamamlama: {completedTopicsCount} / {LECTURE_CHAPTERS.length} konu
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug text-balance">
              {chapter.title}
            </h1>
          </div>

          {/* Topic Switcher & Return Link */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <label className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs">
              <span className="text-slate-500 font-medium whitespace-nowrap">Konu Seç:</span>
              <select
                aria-label="Çalışılacak konuyu seç"
                value={chapter.id}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="bg-transparent font-semibold text-slate-900 focus:outline-none max-w-[220px] sm:max-w-[270px] cursor-pointer"
              >
                {LECTURE_CHAPTERS.map((ch) => {
                  const done = Boolean(progressMap[ch.id]?.completedAt);
                  return (
                    <option key={ch.id} value={ch.id}>
                      {done ? '✓ ' : ''}
                      {ch.chapterNumber}. {ch.shortTitle}
                      {ch.seminarPrep ? ' (Ön Hazırlık)' : ''}
                    </option>
                  );
                })}
              </select>
            </label>

            {onBackToLectures && (
              <button
                type="button"
                onClick={() => onBackToLectures(chapter.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Tam Metin Anlatım</span>
              </button>
            )}
          </div>
        </div>

        {/* Overall Topic Progress Bar */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
              <span className="font-semibold text-slate-900 tabular-nums">
                Konu İlerlemesi: %{metrics.overallPercent}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="tabular-nums">
                {metrics.completedStagesCount} / 4 aşama tamamlandı
              </span>
              {recallStreak >= 2 && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-teal-700 tabular-nums">
                    <Flame className="w-3.5 h-3.5 shrink-0" />
                    <span>Aktif Seri: {recallStreak} doğru hatırlama</span>
                  </span>
                </>
              )}
            </div>

            {metrics.overallPercent > 0 && (
              <button
                type="button"
                onClick={handleResetTopicProgress}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Bu Konuyu Sıfırla</span>
              </button>
            )}
          </div>

          <div
            className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={metrics.overallPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Konu çalışma modu genel ilerlemesi"
          >
            <div
              className={`h-full transition-all duration-300 ${
                metrics.isFullyCompleted ? 'bg-emerald-600' : 'bg-teal-600'
              }`}
              style={{ width: `${Math.max(metrics.overallPercent, 3)}%` }}
            />
          </div>
        </div>

        {/* 4-Stage Interactive Stepper */}
        <nav
          aria-label="Çalışma modu 4 aşama"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1"
        >
          {STUDY_STAGES.map((stage) => {
            const isActive = chapterProgress.activeStage === stage.id;
            const status = stageStatusMap[stage.id];
            return (
              <button
                key={stage.id}
                type="button"
                aria-current={isActive ? 'step' : undefined}
                onClick={() => setActiveStage(stage.id)}
                className={`text-left rounded-lg border px-3.5 py-3 transition-colors space-y-1.5 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : status.done
                      ? 'bg-emerald-50/70 border-emerald-200 text-slate-900 hover:bg-emerald-50'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      isActive
                        ? 'text-teal-300'
                        : status.done
                          ? 'text-emerald-700'
                          : 'text-slate-500'
                    }`}
                  >
                    Aşama 0{stage.stepNumber}
                  </span>
                  {status.done ? (
                    <CheckCircle2
                      aria-label="Aşama tamamlandı"
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-emerald-300' : 'text-emerald-600'
                      }`}
                    />
                  ) : (
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      %{status.percent}
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold leading-snug truncate">
                  {stage.shortLabel}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Live Context-Aware Motivation Strip */}
        <div
          className={`rounded-lg border px-4 py-3 flex items-start gap-3 ${motivationToneClasses}`}
        >
          {motivation.tone === 'complete' ? (
            <Award className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          ) : motivation.tone === 'streak' ? (
            <Flame className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
          ) : (
            <Compass className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5 text-xs sm:text-sm min-w-0">
            <div className="font-bold">{motivation.headline}</div>
            <p className="opacity-90 leading-relaxed">{motivation.message}</p>
          </div>
        </div>
      </section>

      {/* COMPLETION CELEBRATION PANEL (when fully completed or triggered after Stage 4) */}
      {(showSummaryBanner || metrics.isFullyCompleted) && (
        <section
          aria-label="Konu tamamlama özeti"
          className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <Award className="w-4 h-4 shrink-0" />
                <span>4 Aşamalı Çalışma Döngüsü Tamamlandı</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Tebrikler! “{chapter.shortTitle}” konusunu baştan sona bitirdin.
              </h2>
              <p className="text-sm text-slate-700">
                Ünite otomatik olarak tamamlandı işaretlendi. İstersen zorlandığın kartları tekrar edebilir veya sıradaki konuya geçebilirsin.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedChapterId(nextChapter.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Sonraki Konuya Geç: {nextChapter.shortTitle}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="bg-white border border-emerald-200 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-500">Aktif Geri Çağırma</div>
              <div className="text-lg font-bold font-mono text-slate-900 tabular-nums mt-0.5">
                {metrics.masteredRecallCount} / {metrics.totalRecallCount} kart (%{metrics.recallAccuracyPercent})
              </div>
            </div>
            <div className="bg-white border border-emerald-200 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-500">Klasik Rubrik Puanı</div>
              <div className="text-lg font-bold font-mono text-slate-900 tabular-nums mt-0.5">
                {metrics.classicEarnedPoints} / {metrics.classicMaxPoints} puan (%{metrics.classicScorePercent})
              </div>
            </div>
            <div className="bg-white border border-emerald-200 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-500">Toplam Bitirilen Konu</div>
              <div className="text-lg font-bold font-mono text-emerald-700 tabular-nums mt-0.5">
                {completedTopicsCount} / {LECTURE_CHAPTERS.length} ünite
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 1: ÖN HAZIRLIK (WARM-UP & PRE-STUDY ACTIVATION)
         ===================================================================== */}
      {chapterProgress.activeStage === 'warmup' && (
        <section className="space-y-5" aria-label="1. Aşama Ön Hazırlık">
          {/* 1A. Self-assessment confidence baseline */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-mono font-semibold text-teal-700">
                1. Aşama · Ön Hazırlık
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Başlamadan Önce: Bu Konuya Şu An Ne Kadar Hakimsin?
              </h2>
              <p className="text-sm text-slate-600">
                Başlangıç seviyeni işaretle; çalışma sonunda ne kadar yol aldığını net göreceksin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {CONFIDENCE_LEVELS.map((lvl) => {
                const selected = chapterProgress.initialConfidence === lvl.value;
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      updateProgress((prev) => ({
                        ...prev,
                        initialConfidence: lvl.value
                      }))
                    }
                    className={`px-3 py-2.5 text-xs font-semibold rounded-lg border text-center transition-colors ${
                      selected
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    {lvl.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1B. Upcoming Seminar Context (if Week 11-15) */}
          {chapter.seminarPrep && (
            <div className="bg-teal-50/60 border border-teal-200 rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-teal-900">
                <span className="font-mono font-bold">
                  {chapter.seminarPrep.weekNumber}. Hafta Vaka Sunumu Odağı · {chapter.seminarPrep.dateLabel}
                </span>
                <span>
                  {chapter.seminarPrep.instructor} · {chapter.seminarPrep.presenters}
                </span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {chapter.seminarPrep.seminarFocus}
              </p>
              <div className="text-xs text-slate-700">
                <strong className="font-semibold text-slate-900">Vaka dosyasında beklenen ilaçlar: </strong>
                {chapter.seminarPrep.expectedCaseDrugs.slice(0, 4).join(' · ')}
              </div>
            </div>
          )}

          {/* 1C. Checkable Learning Objectives */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-sky-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  Öğrenme Hedeflerini Gözden Geçir
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {chapterProgress.checkedObjectiveIndices.length} / {chapter.learningObjectives.length} hedef işaretlendi
              </span>
            </div>

            <div className="space-y-2">
              {chapter.learningObjectives.map((obj, idx) => {
                const checked = chapterProgress.checkedObjectiveIndices.includes(idx);
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-emerald-50/60 border-emerald-200 text-slate-900'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        updateProgress((prev) => {
                          const exists = prev.checkedObjectiveIndices.includes(idx);
                          return {
                            ...prev,
                            checkedObjectiveIndices: exists
                              ? prev.checkedObjectiveIndices.filter((i) => i !== idx)
                              : [...prev.checkedObjectiveIndices, idx]
                          };
                        })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 shrink-0"
                    />
                    <span className="text-sm leading-relaxed">{obj}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 1D. Pre-Study Brain Activation: Guess Critical Thresholds */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-teal-700 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">
                  Ön Bilgi Aktivasyonu: Kritik Eşikleri Tahmin Et
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {chapterProgress.revealedWarmupIds.length} / {studyPlan.warmupPreviews.length} kontrol edildi
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Konuyu okumadan önce cevabı tahmin etmek dikkatini kilitler. Kartlara tıklayıp doğru değeri kontrol et.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {studyPlan.warmupPreviews.map((item) => {
                const isOpen = chapterProgress.revealedWarmupIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-3 bg-slate-50/50"
                  >
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {item.prompt}
                    </p>
                    {isOpen ? (
                      <div className="space-y-1 pt-2 border-t border-slate-200">
                        <div className="font-mono text-sm font-bold text-teal-700">
                          {item.answer}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.clinicalMeaning}
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          updateProgress((prev) => ({
                            ...prev,
                            revealedWarmupIds: prev.revealedWarmupIds.includes(item.id)
                              ? prev.revealedWarmupIds
                              : [...prev.revealedWarmupIds, item.id]
                          }))
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>Tahmin Ettim, Cevabı Gör</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage 1 Bottom CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-500 tabular-nums">
              Ön Hazırlık Tamamlanma: %{metrics.warmupPercent}
            </span>
            <button
              type="button"
              onClick={() => setActiveStage('lecture')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <span>2. Aşamaya Geç: Konu Anlatımı</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 2: ADIM ADIM KONU ANLATIMI (PROGRESSIVE LECTURE DELIVERY)
         ===================================================================== */}
      {chapterProgress.activeStage === 'lecture' && (
        <section className="space-y-5" aria-label="2. Aşama Konu Anlatımı">
          {/* Sub-step selector bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {chapter.sections.map((sec, idx) => {
                const done = chapterProgress.completedSectionIds.includes(sec.id);
                const active = clampedLectureStep === idx;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveLectureStep(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : done
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    <span>Bölüm {idx + 1}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setActiveLectureStep(chapter.sections.length)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  clampedLectureStep === chapter.sections.length
                    ? 'bg-slate-900 text-white border-slate-900'
                    : chapterProgress.includeNumbersReviewed
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                }`}
              >
                {chapterProgress.includeNumbersReviewed && (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>Kritik Eşikler</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveLectureStep(chapter.sections.length + 1)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  clampedLectureStep === chapter.sections.length + 1
                    ? 'bg-slate-900 text-white border-slate-900'
                    : chapterProgress.includeNandaReviewed
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                }`}
              >
                {chapterProgress.includeNandaReviewed && (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>NANDA Bakım</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveLectureStep(chapter.sections.length + 2)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  clampedLectureStep === chapter.sections.length + 2
                    ? 'bg-slate-900 text-white border-slate-900'
                    : chapterProgress.includeEmergenciesReviewed
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                }`}
              >
                {chapterProgress.includeEmergenciesReviewed && (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>Acil Protokoller</span>
              </button>
            </div>

            <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
              Adım {clampedLectureStep + 1} / {totalLectureSteps} (%{metrics.lecturePercent})
            </span>
          </div>

          {/* Focused Lecture Content Card */}
          {clampedLectureStep < chapter.sections.length ? (
            (() => {
              const sec = chapter.sections[clampedLectureStep];
              const isSectionDone = chapterProgress.completedSectionIds.includes(sec.id);
              return (
                <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                        Konu Anlatımı · Bölüm {clampedLectureStep + 1} / {chapter.sections.length}
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                        {sec.title}
                      </h2>
                    </div>

                    <SpeakButton
                      track={buildLectureChapterSpeechTrack(chapter, clampedLectureStep)}
                      label="Bölümü Dinle"
                      variant="primary"
                      size="sm"
                    />
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-prose">
                    {sec.summary}
                  </p>

                  <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {sec.keyPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-slate-400 mt-1 select-none"
                        >
                          —
                        </span>
                        <span>{renderBoldLead(pt)}</span>
                      </li>
                    ))}
                  </ul>

                  {sec.comparisonTable && (
                    <div className="space-y-2 pt-1">
                      <h3 className="text-xs font-semibold text-slate-700">
                        {sec.comparisonTable.title}
                      </h3>
                      <div className="overflow-x-auto border border-slate-200 rounded-lg">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              {sec.comparisonTable.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {sec.comparisonTable.rows.map((row, rIdx) => (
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

                  {sec.clinicalNote && (
                    <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                        <span>Klinik Altın Kural</span>
                      </div>
                      <p className="text-sm text-amber-950 leading-relaxed">
                        {sec.clinicalNote}
                      </p>
                    </div>
                  )}

                  {/* Mark understood + Next step */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={clampedLectureStep === 0}
                      onClick={() => setActiveLectureStep((s) => Math.max(0, s - 1))}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Önceki Bölüm</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateProgress((prev) => ({
                            ...prev,
                            completedSectionIds: prev.completedSectionIds.includes(sec.id)
                              ? prev.completedSectionIds
                              : [...prev.completedSectionIds, sec.id]
                          }));
                          setActiveLectureStep((s) => Math.min(totalLectureSteps - 1, s + 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {isSectionDone
                            ? 'Sonraki Adıma Geç'
                            : 'Anladım & Sonraki Adıma Geç'}
                        </span>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })()
          ) : clampedLectureStep === chapter.sections.length ? (
            /* Sub-step: Critical Numbers */
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-sky-700 shrink-0" />
                  <h2 className="text-lg font-bold text-slate-900">
                    Kritik Sayısal Değerler ve Klinik Eşikler ({chapter.criticalNumbers.length})
                  </h2>
                </div>
                <SpeakButton
                  track={buildQuickSpeechTrack(
                    `study-num-${chapter.id}`,
                    `${chapter.shortTitle} · Kritik Eşikler`,
                    'Sayısal Değerler Sesli Tekrar',
                    chapter.criticalNumbers
                      .map((n) => `${n.label}: ${n.value}. ${n.note}`)
                      .join(' ')
                  )}
                  label="Eşikleri Dinle"
                  size="sm"
                />
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-2.5 font-semibold text-slate-900">Parametre</th>
                      <th className="px-4 py-2.5 font-semibold text-slate-900">Kritik Eşik / Değer</th>
                      <th className="px-4 py-2.5 font-semibold text-slate-900">Klinik Anlamı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {chapter.criticalNumbers.map((num, idx) => (
                      <tr key={idx} className="align-top">
                        <td className="px-4 py-2.5 font-semibold text-slate-900">
                          {num.label}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-bold text-sky-800 whitespace-nowrap tabular-nums">
                          {num.value}
                        </td>
                        <td className="px-4 py-2.5 text-slate-700 leading-relaxed">
                          {num.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLectureStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Önceki Adım</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateProgress((prev) => ({ ...prev, includeNumbersReviewed: true }));
                    setActiveLectureStep(chapter.sections.length + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Eşikleri İnceledim → NANDA Bakım</span>
                </button>
              </div>
            </article>
          ) : clampedLectureStep === chapter.sections.length + 1 ? (
            /* Sub-step: NANDA Care Plans */
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Stethoscope className="w-4 h-4 text-teal-700 shrink-0" />
                <h2 className="text-lg font-bold text-slate-900">
                  NANDA Hemşirelik Bakım Planları ({chapter.nandaCarePlans.length})
                </h2>
              </div>

              <div className="space-y-4">
                {chapter.nandaCarePlans.map((plan, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3 bg-slate-50/40"
                  >
                    <div className="space-y-0.5">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        {idx + 1}. {plan.diagnosis}
                      </h3>
                      <p className="text-xs text-slate-600">
                        <strong className="font-semibold text-slate-800">İlişkili Faktör:</strong>{' '}
                        {plan.etiology}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                      {plan.interventions.map((intv, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-teal-700 font-bold">
                            •
                          </span>
                          <span>{intv}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-200 text-xs sm:text-sm text-emerald-900">
                      <strong className="font-semibold">Beklenen Sonuç (NOC):</strong>{' '}
                      {plan.expectedOutcome}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLectureStep(chapter.sections.length)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kritik Eşikler</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateProgress((prev) => ({ ...prev, includeNandaReviewed: true }));
                    setActiveLectureStep(chapter.sections.length + 2);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>NANDA Planlarını İnceledim → Acil Protokoller</span>
                </button>
              </div>
            </article>
          ) : (
            /* Sub-step: Red-Flag Emergencies */
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                <h2 className="text-lg font-bold text-slate-900">
                  Acil Komplikasyonlar ve İlk Müdahaleler ({chapter.emergencies.length})
                </h2>
              </div>

              <div className="space-y-3.5">
                {chapter.emergencies.map((em, idx) => (
                  <div
                    key={idx}
                    className="bg-rose-50/50 border border-rose-200 rounded-lg p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{em.name}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong className="font-semibold text-slate-900">Erken Belirtiler:</strong>{' '}
                      {em.earlySigns}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <strong className="font-semibold text-rose-900">Acil Müdahale:</strong>{' '}
                      {em.immediateIntervention}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLectureStep(chapter.sections.length + 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>NANDA Bakım</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateProgress((prev) => ({
                      ...prev,
                      includeEmergenciesReviewed: true,
                      completedSectionIds: Array.from(
                        new Set([
                          ...prev.completedSectionIds,
                          ...chapter.sections.map((s) => s.id)
                        ])
                      )
                    }));
                    setActiveStage('recall');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                >
                  <span>3. Aşamaya Geç: Aktif Geri Çağırma</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </article>
          )}
        </section>
      )}

      {/* =====================================================================
          STAGE 3: AKTİF GERİ ÇAĞIRMA (ACTIVE RECALL DRILL + QUICK CHECK)
         ===================================================================== */}
      {chapterProgress.activeStage === 'recall' && (
        <section className="space-y-5" aria-label="3. Aşama Aktif Geri Çağırma">
          {/* Recall Progress & Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              <span className="font-bold text-slate-900 tabular-nums">
                Kart {safeRecallIdx + 1} / {visibleRecallCards.length}
              </span>
              <span className="text-emerald-700 font-semibold tabular-nums">
                Hatırlanan: {metrics.masteredRecallCount}
              </span>
              <span className="text-amber-700 font-semibold tabular-nums">
                Kısmen: {metrics.partialRecallCount}
              </span>
              <span className="text-rose-700 font-semibold tabular-nums">
                Tekrar: {metrics.againRecallCount}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {metrics.againRecallCount + metrics.partialRecallCount > 0 && (
                <button
                  type="button"
                  aria-pressed={recallOnlyReview}
                  onClick={() => {
                    setRecallOnlyReview((v) => !v);
                    setActiveRecallIdx(0);
                    setRecallRevealed(false);
                    setRecallShowHint(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                    recallOnlyReview
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                  }`}
                >
                  {recallOnlyReview
                    ? 'Tüm Kartları Göster'
                    : `Sadece Zorlandıklarım (${metrics.againRecallCount + metrics.partialRecallCount})`}
                </button>
              )}
            </div>
          </div>

          {/* Active Recall Card */}
          {currentRecallCard && (
            <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-semibold text-teal-700">
                  {currentRecallCard.sourceLabel}
                </span>
                {chapterProgress.recallRatings[currentRecallCard.id] && (
                  <span className="font-medium text-slate-600">
                    Önceki değerlendirme:{' '}
                    {chapterProgress.recallRatings[currentRecallCard.id] === 'mastered'
                      ? 'Hatırladım'
                      : chapterProgress.recallRatings[currentRecallCard.id] === 'partial'
                        ? 'Kısmen'
                        : 'Tekrar Gerekli'}
                  </span>
                )}
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentRecallCard.prompt}
              </h2>

              {/* Optional mental recall note input */}
              <div className="space-y-2">
                <label
                  htmlFor="recall-scratchpad"
                  className="block text-xs font-medium text-slate-500"
                >
                  Zihninden çağır veya cevabı açmadan önce kısaca anahtar kelimelerini yaz (isteğe bağlı):
                </label>
                <textarea
                  id="recall-scratchpad"
                  rows={2}
                  value={recallScratchpad}
                  onChange={(e) => setRecallScratchpad(e.target.value)}
                  placeholder="Örn. 90 derece fleksiyon yasağı, abduksiyon yastığı..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-600 focus:outline-none"
                />
              </div>

              {/* Hint & Reveal Actions */}
              {!recallRevealed ? (
                <div className="space-y-3">
                  {recallShowHint && (
                    <div className="bg-amber-50/70 border border-amber-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-amber-950">
                      <strong className="font-semibold">İpucu: </strong>
                      {currentRecallCard.hint}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRecallRevealed(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>Cevabı Göster ve Kendini Değerlendir</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRecallShowHint((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      {recallShowHint ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Lightbulb className="w-3.5 h-3.5" />
                      )}
                      <span>{recallShowHint ? 'İpucunu Gizle' : 'İpucu Göster'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 pt-2 border-t border-slate-200">
                  <div className="bg-teal-50/60 border border-teal-200 rounded-lg p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-teal-900">
                        Doğru Klinik Cevap
                      </span>
                      <SpeakButton
                        track={buildQuickSpeechTrack(
                          `recall-${currentRecallCard.id}`,
                          currentRecallCard.sourceLabel,
                          'Aktif Geri Çağırma Cevabı',
                          `${currentRecallCard.prompt} Doğru cevap: ${currentRecallCard.answer}`
                        )}
                        label="Cevabı Dinle"
                        size="sm"
                      />
                    </div>
                    <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed">
                      {currentRecallCard.answer}
                    </p>
                  </div>

                  {/* Self-rating buttons */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-600">
                      Cevabı ne kadar doğru hatırladın?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleRateRecallCard('again')}
                        className="px-4 py-2.5 text-xs font-bold text-rose-900 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors"
                      >
                        Tekrar Gerekli (Unuttum)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateRecallCard('partial')}
                        className="px-4 py-2.5 text-xs font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                      >
                        Kısmen Hatırladım
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateRecallCard('mastered')}
                        className="px-4 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                      >
                        Net Hatırladım ✓
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Card pagination */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={safeRecallIdx === 0}
                  onClick={() => {
                    setActiveRecallIdx((i) => Math.max(0, i - 1));
                    setRecallRevealed(false);
                    setRecallShowHint(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Önceki Kart</span>
                </button>
                <button
                  type="button"
                  disabled={safeRecallIdx >= visibleRecallCards.length - 1}
                  onClick={() => {
                    setActiveRecallIdx((i) =>
                      Math.min(visibleRecallCards.length - 1, i + 1)
                    );
                    setRecallRevealed(false);
                    setRecallShowHint(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-40"
                >
                  <span>Sonraki Kart</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          )}

          {/* Chapter QuickCheck Mini Quiz */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Hızlı Klinik Kontrol Sorusu
              </h3>
              <span className="text-xs text-slate-500">Ünite Pekiştirme</span>
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              {chapter.quickCheck.prompt}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {chapter.quickCheck.options.map((opt, oIdx) => {
                const chosen = chapterProgress.quickCheckAnswerIndex;
                const isPicked = chosen === oIdx;
                const isCorrect = oIdx === chapter.quickCheck.correctIndex;
                let style =
                  'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300';
                if (chosen !== null) {
                  if (isCorrect) {
                    style = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold';
                  } else if (isPicked) {
                    style = 'bg-rose-50 border-rose-300 text-rose-950';
                  }
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() =>
                      updateProgress((prev) => ({
                        ...prev,
                        quickCheckAnswerIndex: oIdx
                      }))
                    }
                    className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors ${style}`}
                  >
                    <span className="font-mono font-bold mr-2">
                      {String.fromCharCode(65 + oIdx)})
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {chapterProgress.quickCheckAnswerIndex !== null && (
              <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                <strong className="font-semibold text-sky-900">Açıklama: </strong>
                {chapter.quickCheck.rationale}
              </div>
            )}
          </div>

          {/* Stage 3 Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setActiveStage('lecture')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Konu Anlatımına Dön</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStage('classic')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <span>4. Aşamaya Geç: Klasik Sınava Hazırlık</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </section>
      )}

      {/* =====================================================================
          STAGE 4: KLASİK SINAVA HAZIRLIK (WRITTEN DRAFT + RUBRIC SELF-GRADING)
         ===================================================================== */}
      {chapterProgress.activeStage === 'classic' && currentClassicQuestion && (
        <section className="space-y-5" aria-label="4. Aşama Klasik Sınava Hazırlık">
          {/* Classic Questions Tabs + Live Score */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {studyPlan.classicQuestions.map((cq, idx) => {
                const active = activeClassicIdx === idx;
                const evaluated = chapterProgress.classicRevealedIds.includes(cq.id);
                return (
                  <button
                    key={cq.id}
                    type="button"
                    onClick={() => setActiveClassicIdx(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : evaluated
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                    }`}
                  >
                    {evaluated && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    <span>Klasik Soru {idx + 1}</span>
                    <span className="font-mono text-[11px] opacity-80 tabular-nums">
                      ({cq.totalPoints}p)
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono font-bold text-teal-800 tabular-nums">
              Rubrik Puanı: {metrics.classicEarnedPoints} / {metrics.classicMaxPoints} puan (%
              {metrics.classicScorePercent})
            </div>
          </div>

          {/* Active Classic Question Card */}
          {(() => {
            const cq = currentClassicQuestion;
            const draftText = chapterProgress.classicDrafts[cq.id] ?? '';
            const isRubricOpen = chapterProgress.classicRevealedIds.includes(cq.id);
            const checkedRubrics = chapterProgress.classicCheckedRubrics[cq.id] ?? [];
            const questionEarned = cq.rubricItems.reduce(
              (sum, item) => (checkedRubrics.includes(item.id) ? sum + item.points : sum),
              0
            );
            const wordCount = draftText.trim()
              ? draftText.trim().split(/\s+/).length
              : 0;

            return (
              <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-rose-700">{cq.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cq.sourceLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-slate-700 tabular-nums">
                        {cq.totalPoints} Puan
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{cq.title}</h2>
                  </div>

                  {cq.linkedBankQuestionId && onOpenQuestionInSolver && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuestionInSolver(cq.linkedBankQuestionId!, 'rubrik')
                      }
                      className="text-xs font-semibold text-sky-700 hover:underline whitespace-nowrap"
                    >
                      Soru Çözücüde Aç →
                    </button>
                  )}
                </div>

                {cq.caseContext && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-900">Klinik Olgu: </strong>
                    {cq.caseContext}
                  </div>
                )}

                <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                  {cq.prompt}
                </p>

                {/* Student Written Draft Box */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <label
                      htmlFor={`classic-draft-${cq.id}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-700"
                    >
                      <FileEdit className="w-3.5 h-3.5 text-teal-700" />
                      <span>Klasik Sınav Cevap Taslağın (Maddeler halinde yaz)</span>
                    </label>
                    <span className="font-mono tabular-nums">{wordCount} kelime</span>
                  </div>
                  <textarea
                    id={`classic-draft-${cq.id}`}
                    rows={5}
                    value={draftText}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateProgress((prev) => ({
                        ...prev,
                        classicDrafts: {
                          ...prev.classicDrafts,
                          [cq.id]: val
                        }
                      }));
                    }}
                    placeholder="1) Öncelikli klinik bulgu / tanı...&#10;2) İlk hemşirelik müdahalesi ve kritik sayısal eşik...&#10;3) İzlem ve değerlendirme ölçütü..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-600 focus:outline-none leading-relaxed"
                  />
                </div>

                {!isRubricOpen ? (
                  <button
                    type="button"
                    onClick={() =>
                      updateProgress((prev) => ({
                        ...prev,
                        classicRevealedIds: prev.classicRevealedIds.includes(cq.id)
                          ? prev.classicRevealedIds
                          : [...prev.classicRevealedIds, cq.id]
                      }))
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <ClipboardCheck className="w-4 h-4 shrink-0" />
                    <span>Model Cevabı &amp; Rubrik Puanlamasını Aç</span>
                  </button>
                ) : (
                  <div className="space-y-4 pt-3 border-t border-slate-200">
                    {/* Model Answer with Gemini TTS */}
                    <div className="bg-teal-50/60 border border-teal-200 rounded-lg p-4 sm:p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-teal-900">
                          Tam Puan Model Cevap Anahtarı
                        </span>
                        <SpeakButton
                          track={buildQuickSpeechTrack(
                            `classic-ans-${cq.id}`,
                            `${cq.code} · Model Cevap`,
                            'Klasik Sınav Tam Puan Cevabı',
                            `${cq.prompt} Tam puan model cevap: ${cq.modelAnswer}`
                          )}
                          label="Model Cevabı Dinle"
                          size="sm"
                        />
                      </div>
                      <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                        {cq.modelAnswer}
                      </p>
                      <p className="text-xs text-slate-600 pt-1 border-t border-teal-200/70">
                        <strong className="font-semibold text-slate-800">Sınav İpucu: </strong>
                        {cq.examTip}
                      </p>
                    </div>

                    {/* Interactive Rubric Checklist */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          Rubrik Öz-Değerlendirme (Yazdığın / Bildiğin Maddeleri İşaretle)
                        </h3>
                        <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                          Bu Sorudan Puanın: {questionEarned} / {cq.totalPoints}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {cq.rubricItems.map((item) => {
                          const checked = checkedRubrics.includes(item.id);
                          return (
                            <label
                              key={item.id}
                              className={`flex items-start justify-between gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                                checked
                                  ? 'bg-emerald-50/70 border-emerald-200 text-slate-900'
                                  : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-white'
                              }`}
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    updateProgress((prev) => {
                                      const prevList =
                                        prev.classicCheckedRubrics[cq.id] ?? [];
                                      const nextList = prevList.includes(item.id)
                                        ? prevList.filter((id) => id !== item.id)
                                        : [...prevList, item.id];
                                      return {
                                        ...prev,
                                        classicCheckedRubrics: {
                                          ...prev.classicCheckedRubrics,
                                          [cq.id]: nextList
                                        }
                                      };
                                    })
                                  }
                                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 shrink-0"
                                />
                                <span className="text-xs sm:text-sm leading-relaxed">
                                  {item.criteria}
                                </span>
                              </div>
                              <span className="font-mono text-xs font-bold text-slate-700 shrink-0 tabular-nums">
                                +{item.points}p
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Classic Pagination / Finish */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeClassicIdx > 0) {
                        setActiveClassicIdx((i) => i - 1);
                      } else {
                        setActiveStage('recall');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>
                      {activeClassicIdx > 0 ? 'Önceki Klasik Soru' : 'Aktif Geri Çağırmaya Dön'}
                    </span>
                  </button>

                  {activeClassicIdx < studyPlan.classicQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveClassicIdx((i) => i + 1);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                    >
                      <span>Sonraki Klasik Soru ({activeClassicIdx + 2}/{studyPlan.classicQuestions.length})</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        updateProgress((prev) => ({
                          ...prev,
                          classicRevealedIds: Array.from(
                            new Set([...prev.classicRevealedIds, cq.id])
                          ),
                          completedAt: prev.completedAt ?? new Date().toISOString()
                        }));
                        setShowSummaryBanner(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                    >
                      <Award className="w-4 h-4 shrink-0" />
                      <span>Konu Çalışmasını Tamamla</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })()}
        </section>
      )}
    </div>
  );
};
