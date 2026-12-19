import React, { useState, useEffect } from 'react';
import {
  CategoryId,
  CategoryMeta,
  ExamPeriodFilter,
  ExamQuestion,
  QuestionSourceType,
  UserAnswerRecord
} from '../types/exam';
import {
  buildClassicAnswerCoach,
  evaluateMultipleChoice,
  evaluateRubricSelection,
  getExamPeriodLabel,
  getQuestionExamPeriod,
  matchesExamPeriod
} from '../utils/examLogic';
import {
  Bookmark,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Volume2
} from 'lucide-react';
import { SpeakButton } from './SpeakButton';
import { useSpeech } from '../context/SpeechContext';
import { buildQuestionSpeechTrack, SPEECH_RATE_OPTIONS } from '../utils/speechUtils';

interface QuestionSolverViewProps {
  questions: ExamQuestion[];
  allQuestions: ExamQuestion[];
  categories: CategoryMeta[];
  activeQuestion: ExamQuestion | null;
  selectedCategory: CategoryId | 'all';
  selectedSource: QuestionSourceType | 'all';
  selectedExamPeriod: ExamPeriodFilter;
  solvingMode: 'test' | 'rubrik';
  userAnswers: Record<string, UserAnswerRecord>;
  bookmarkedIds: string[];
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onSelectSource: (source: QuestionSourceType | 'all') => void;
  onSelectExamPeriod: (period: ExamPeriodFilter) => void;
  onSelectQuestion: (questionId: string) => void;
  onChangeSolvingMode: (mode: 'test' | 'rubrik') => void;
  onSaveAnswer: (record: UserAnswerRecord) => void;
  onToggleBookmark: (questionId: string) => void;
}

export const QuestionSolverView: React.FC<QuestionSolverViewProps> = ({
  questions,
  allQuestions,
  categories,
  activeQuestion,
  selectedCategory,
  selectedSource,
  selectedExamPeriod,
  solvingMode,
  userAnswers,
  bookmarkedIds,
  onSelectCategory,
  onSelectSource,
  onSelectExamPeriod,
  onSelectQuestion,
  onChangeSolvingMode,
  onSaveAnswer,
  onToggleBookmark
}) => {
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | 'c' | 'd' | 'e' | null>(null);
  const [hasSubmittedTest, setHasSubmittedTest] = useState(false);
  const [checkedRubrics, setCheckedRubrics] = useState<string[]>([]);
  const [userNotes, setUserNotes] = useState('');
  const [showOfficialRubric, setShowOfficialRubric] = useState(true);
  const [rubricSavedBanner, setRubricSavedBanner] = useState(false);

  const {
    rate,
    setRate,
    autoReadOnNavigate,
    setAutoReadOnNavigate,
    playTrack
  } = useSpeech();

  useEffect(() => {
    if (!activeQuestion) return;
    const existing = userAnswers[activeQuestion.id];
    if (existing) {
      setSelectedOption(existing.selectedOptionId ?? null);
      setHasSubmittedTest(existing.mode === 'test' && !!existing.selectedOptionId);
      setCheckedRubrics(existing.checkedRubricIds ?? []);
      setUserNotes(existing.userNotes ?? '');
      setShowOfficialRubric(true);
    } else {
      setSelectedOption(null);
      setHasSubmittedTest(false);
      setCheckedRubrics([]);
      setUserNotes('');
      setShowOfficialRubric(true);
    }
    setRubricSavedBanner(false);

    if (autoReadOnNavigate) {
      playTrack(
        buildQuestionSpeechTrack(
          activeQuestion,
          solvingMode === 'test' ? 'question_only' : 'full_with_rubric'
        )
      );
    }
  }, [activeQuestion?.id]);

  if (!activeQuestion) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-base font-semibold text-slate-900 mb-2">
          Seçili filtreye uygun soru bulunamadı
        </p>
        <p className="text-sm text-slate-600 mb-5">
          Tüm cerrahi kategorilerini görüntülemek için kategori filtresini sıfırlayabilirsiniz.
        </p>
        <button
          type="button"
          onClick={() => {
            onSelectCategory('all');
            onSelectSource('all');
            onSelectExamPeriod('all');
          }}
          className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
        >
          Tüm Soruları Göster
        </button>
      </div>
    );
  }

  const currentIndex = questions.findIndex((q) => q.id === activeQuestion.id);
  const prevQuestion = currentIndex > 0 ? questions[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex >= 0 && currentIndex < questions.length - 1
      ? questions[currentIndex + 1]
      : null;

  const categoryName =
    categories.find((c) => c.id === activeQuestion.categoryId)?.name ?? 'Cerrahi';
  const isBookmarked = bookmarkedIds.includes(activeQuestion.id);
  const savedRecord = userAnswers[activeQuestion.id];

  const handleCheckTestAnswer = () => {
    if (!selectedOption) return;
    const evaluation = evaluateMultipleChoice(activeQuestion, selectedOption);
    setHasSubmittedTest(true);
    onSaveAnswer({
      questionId: activeQuestion.id,
      mode: 'test',
      selectedOptionId: selectedOption,
      isCorrect: evaluation.isCorrect,
      earnedPoints: evaluation.earnedPoints,
      maxPoints: evaluation.maxPoints,
      answeredAt: new Date().toISOString()
    });
  };

  const handleToggleRubricItem = (rubricId: string) => {
    setCheckedRubrics((prev) =>
      prev.includes(rubricId) ? prev.filter((id) => id !== rubricId) : [...prev, rubricId]
    );
    setRubricSavedBanner(false);
  };

  const handleSaveRubricEvaluation = () => {
    const evaluation = evaluateRubricSelection(activeQuestion, checkedRubrics);
    onSaveAnswer({
      questionId: activeQuestion.id,
      mode: 'rubrik',
      isCorrect: evaluation.isCorrect,
      earnedPoints: evaluation.earnedPoints,
      maxPoints: evaluation.maxPoints,
      checkedRubricIds: checkedRubrics,
      userNotes,
      answeredAt: new Date().toISOString()
    });
    setRubricSavedBanner(true);
  };

  const handleResetQuestion = () => {
    setSelectedOption(null);
    setHasSubmittedTest(false);
    setCheckedRubrics([]);
    setShowOfficialRubric(false);
    setRubricSavedBanner(false);
  };

  const currentRubricEval = evaluateRubricSelection(activeQuestion, checkedRubrics);
  const classicCoach = buildClassicAnswerCoach(activeQuestion);

  const handleFillModelClassicAnswer = () => {
    setUserNotes(classicCoach.modelEssayFullText);
    setCheckedRubrics(activeQuestion.rubricItems.map((r) => r.id));
    setRubricSavedBanner(false);
  };

  const questionOnlyTrack = buildQuestionSpeechTrack(activeQuestion, 'question_only');
  const answerOnlyTrack = buildQuestionSpeechTrack(activeQuestion, 'answer_only');
  const fullQuestionTrack = buildQuestionSpeechTrack(activeQuestion, 'full_with_rubric');

  const vizePeriodCount = allQuestions.filter((q) =>
    matchesExamPeriod(getQuestionExamPeriod(q), 'vize')
  ).length;
  const finalPeriodCount = allQuestions.filter((q) =>
    matchesExamPeriod(getQuestionExamPeriod(q), 'final')
  ).length;
  const activePeriod = getQuestionExamPeriod(activeQuestion);

  return (
    <div className="space-y-5">
      {/* Exam Period (Vize vs Final) + Category & Source Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        {/* Top Row: Vize / Final Dönem Ayrımı + Source Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sınav Dönemi:
            </span>
            <div
              role="group"
              aria-label="Sınav Dönemi Filtresi (Vize ve Final Ayrımı)"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onSelectExamPeriod('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedExamPeriod === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                Tümü ({allQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => onSelectExamPeriod('vize')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedExamPeriod === 'vize'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-sky-900 hover:bg-sky-50'
                }`}
              >
                Vize Konuları ({vizePeriodCount})
              </button>
              <button
                type="button"
                onClick={() => onSelectExamPeriod('final')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedExamPeriod === 'final'
                    ? 'bg-rose-700 text-white shadow-xs'
                    : 'text-rose-900 hover:bg-rose-50'
                }`}
              >
                Final Konuları ({finalPeriodCount})
              </button>
            </div>
          </div>

          {/* Source Filter Segmented Control */}
          <div
            role="group"
            aria-label="Soru Kaynağı Filtresi"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start lg:self-auto overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => onSelectSource('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedSource === 'all'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tüm Kaynaklar
            </button>
            <button
              type="button"
              onClick={() => onSelectSource('cikmis_sinav')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedSource === 'cikmis_sinav'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Çıkma İhtimali Yüksek Sorular
            </button>
            <button
              type="button"
              onClick={() => onSelectSource('vize_sunum')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedSource === 'vize_sunum'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Vize Sunumları
            </button>
            <button
              type="button"
              onClick={() => onSelectSource('final_sunum')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedSource === 'final_sunum'
                  ? 'bg-rose-700 text-white shadow-xs font-semibold'
                  : 'text-rose-800 hover:bg-rose-50'
              }`}
            >
              Final: Amputasyon
            </button>
          </div>
        </div>

        {/* Bottom Row: Category Filter */}
        <div
          role="group"
          aria-label="Cerrahi Kategori Filtresi"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
        >
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tüm Kategoriler ({allQuestions.filter((q) => matchesExamPeriod(getQuestionExamPeriod(q), selectedExamPeriod)).length})
          </button>
          {categories.map((cat) => {
            const count = allQuestions.filter(
              (q) =>
                q.categoryId === cat.id &&
                matchesExamPeriod(getQuestionExamPeriod(q), selectedExamPeriod)
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  selectedCategory === cat.id
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout: Left Interactive Question Stage (65%) + Right Question Deck (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Question Stage */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          {/* Top Metadata & Actions Row (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span
                className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded whitespace-nowrap ${
                  activePeriod === 'final'
                    ? 'bg-rose-700 text-white'
                    : activePeriod === 'vize'
                      ? 'bg-sky-100 text-sky-900 border border-sky-200'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {getExamPeriodLabel(activePeriod)}
              </span>
              <span className="font-mono font-semibold text-slate-800">
                {activeQuestion.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-sky-800">{categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeQuestion.subCategory}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums font-semibold text-slate-700">
                {activeQuestion.points} Puan
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleBookmark(activeQuestion.id)}
                aria-label={
                  isBookmarked ? 'Tekrar listesinden çıkar' : 'Tekrar listesine ekle'
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  isBookmarked
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isBookmarked ? 'fill-amber-500 text-amber-600' : ''
                  }`}
                />
                <span>{isBookmarked ? 'Tekrar Listesinde' : 'Tekrar Listesine Ekle'}</span>
              </button>
            </div>
          </div>

          {/* SESLİ OKUMA ASİSTANI TOOLBAR */}
          <div className="bg-sky-50/60 border border-sky-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-950 mr-1">
                <Volume2 className="w-4 h-4 text-sky-700" />
                <span>Sesli Okuma:</span>
              </span>

              <SpeakButton
                track={questionOnlyTrack}
                label="Soruyu & Şıkları Dinle"
                variant="primary"
              />

              <SpeakButton
                track={answerOnlyTrack}
                label="Resmi Cevabı & Rubriği Dinle"
                variant="default"
              />

              <SpeakButton
                track={fullQuestionTrack}
                label="Tamamını Dinle (Soru + Cevap)"
                variant="amber"
                showStopWhenActive
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div
                role="group"
                aria-label="Sesli Okuma Hızı"
                className="flex items-center gap-1 bg-white border border-sky-200 rounded-lg p-0.5"
              >
                {SPEECH_RATE_OPTIONS.map((opt) => {
                  const isCurrentRate = Math.abs(rate - opt.value) < 0.02;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRate(opt.value)}
                      className={`px-2 py-1 text-[11px] font-mono font-bold rounded-md transition-colors ${
                        isCurrentRate
                          ? 'bg-sky-700 text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {opt.value}x
                    </button>
                  );
                })}
              </div>

              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white border border-sky-200 px-2.5 py-1 rounded-lg cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoReadOnNavigate}
                  onChange={(e) => setAutoReadOnNavigate(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-sky-700"
                />
                <span>Sonraki Soruda Otomatik Oku</span>
              </label>
            </div>
          </div>

          {/* Clinical Case Context ("Olgu") if available */}
          {activeQuestion.caseContext && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="text-xs font-semibold text-slate-500 mb-1">
                Klinik Olgu Senaryosu · {activeQuestion.examSource}
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {activeQuestion.caseContext}
              </p>
            </div>
          )}

          {/* Question Headline & Prompt */}
          <div className="space-y-2.5">
            <h1 className="text-lg md:text-xl font-bold text-slate-900 leading-snug">
              {activeQuestion.title}
            </h1>
            <p className="text-sm md:text-base text-slate-800 leading-relaxed whitespace-pre-line">
              {activeQuestion.questionText}
            </p>
          </div>

          {/* Solving Mode Switcher (Interactive Segmented Buttons) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div
              role="group"
              aria-label="Çözüm Modu Seçimi"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onChangeSolvingMode('test')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  solvingMode === 'test'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Test Modu (Çoktan Seçmeli)
              </button>
              <button
                type="button"
                onClick={() => onChangeSolvingMode('rubrik')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  solvingMode === 'rubrik'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Klasik & Resmi Rubrik Puanlama ({activeQuestion.rubricItems.length} Kriter)
              </button>
            </div>

            {(hasSubmittedTest || savedRecord) && (
              <button
                type="button"
                onClick={handleResetQuestion}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Soruyu Tekrar Çöz</span>
              </button>
            )}
          </div>

          {/* MODE 1: Multiple-Choice Test Mode */}
          {solvingMode === 'test' ? (
            <div className="space-y-4">
              <div role="radiogroup" aria-label="Soru Şıkları" className="space-y-2.5">
                {activeQuestion.options.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  const isCorrectOption = opt.id === activeQuestion.correctOptionId;

                  let containerClasses =
                    'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                  let badgeClasses = 'bg-slate-100 text-slate-700 border-slate-200';

                  if (hasSubmittedTest) {
                    if (isCorrectOption) {
                      containerClasses = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                      badgeClasses = 'bg-emerald-600 text-white border-emerald-600';
                    } else if (isSelected && !isCorrectOption) {
                      containerClasses = 'border-red-400 bg-red-50/70 text-red-950';
                      badgeClasses = 'bg-red-600 text-white border-red-600';
                    }
                  } else if (isSelected) {
                    containerClasses = 'border-sky-600 bg-sky-50/70 text-slate-900';
                    badgeClasses = 'bg-sky-700 text-white border-sky-700';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        if (!hasSubmittedTest) {
                          setSelectedOption(opt.id);
                        }
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-sky-600 ${containerClasses}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg border text-xs font-mono font-bold uppercase flex items-center justify-center shrink-0 mt-0.5 ${badgeClasses}`}
                      >
                        {opt.id}
                      </span>
                      <span className="text-sm leading-relaxed flex-1">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {!hasSubmittedTest ? (
                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-slate-500">
                    Bir seçenek işaretleyip cevabınızı kontrol edin.
                  </span>
                  <button
                    type="button"
                    disabled={!selectedOption}
                    onClick={handleCheckTestAnswer}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:text-slate-500 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Cevabı Kontrol Et
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    {selectedOption === activeQuestion.correctOptionId ? (
                      <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span>
                          ● DOĞRU CEVAP · +{activeQuestion.points} / {activeQuestion.points} Puan Kazanıldı
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm font-bold text-red-800">
                        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                        <span>
                          ▲ YANLIŞ CEVAP · Doğru Seçenek:{' '}
                          {activeQuestion.correctOptionId.toUpperCase()} Şıkkı
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="text-sm text-slate-800 leading-relaxed space-y-2 pt-1 border-t border-slate-200">
                    <p>
                      <strong className="font-semibold text-slate-900">
                        Klinik Açıklama ve Gerekçe:{' '}
                      </strong>
                      {activeQuestion.explanation}
                    </p>
                    <p className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-3">
                      <strong className="font-semibold text-slate-900">
                        Resmi Cevap Anahtarı Özeti:{' '}
                      </strong>
                      {activeQuestion.officialAnswer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* MODE 2: Classic & Official Rubric Self-Evaluation Mode */
            <div className="space-y-4">
              {/* Classical Exam Answering Coach Banner */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-xs md:text-sm font-bold text-amber-950">
                      Klasik Sınav Cevaplama Koçu (Tam Puan İpucu · {classicCoach.totalPoints} Puan / {classicCoach.criteriaCount} Kriter)
                    </h2>
                    <p className="text-xs text-amber-900 mt-0.5">
                      Sınav kağıdında tam puan almak için cevabınızda aşağıdaki anahtar kavramları ve sayısal sınırları mutlaka geçirin:
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleFillModelClassicAnswer}
                    className="px-3 py-1.5 text-xs font-semibold text-amber-950 bg-amber-200/80 hover:bg-amber-300/80 rounded-lg transition-colors shrink-0"
                  >
                    Örnek Tam Puan Cevabı Yazı Alanına Aktar
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white/90 border border-amber-200/80 rounded-lg p-3">
                    <span className="font-bold text-slate-900 block mb-1">
                      Kağıtta Geçmesi Gereken Anahtar Kavramlar:
                    </span>
                    <span className="text-slate-700 leading-relaxed">
                      {classicCoach.mustIncludeKeywords.join(' · ')}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-amber-200/80 rounded-lg p-3">
                    <span className="font-bold text-slate-900 block mb-1">
                      Rubrikte Puan Getiren Kritik Sayısal Sınırlar:
                    </span>
                    <span className="font-mono text-slate-800 leading-relaxed">
                      {classicCoach.extractedNumbers.length > 0
                        ? classicCoach.extractedNumbers.join(' · ')
                        : 'Spesifik klinik gözlem ve pozisyon kuralları'}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="classic-answer-input"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Kendi Klasik Sınav Cevabınızı Yazın (İsteğe Bağlı Çalışma Alanı)
                </label>
                <textarea
                  id="classic-answer-input"
                  rows={5}
                  value={userNotes}
                  onChange={(e) => setUserNotes(e.target.value)}
                  placeholder="Sınav kağıdına yazacağınız hemşirelik tanısı, gerekçe ve girişimleri maddeler halinde buraya yazıp resmi rubrik ile karşılaştırabilirsiniz..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white p-3.5 text-sm text-slate-900 focus:outline-2 focus:outline-sky-600"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      Resmi Sınav Rubriği ve Puanlama Kriterleri
                    </h2>
                    <p className="text-xs text-slate-600">
                      Cevabınızda yer verdiğiniz doğru girişimleri işaretleyerek sınav puanınızı hesaplayın.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOfficialRubric((prev) => !prev)}
                    className="px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-100/80 hover:bg-sky-200/70 rounded-lg transition-colors"
                  >
                    {showOfficialRubric
                      ? 'Tam Cevap Metnini Gizle'
                      : 'Tam Cevap Anahtarını Göster'}
                  </button>
                </div>

                {showOfficialRubric && (
                  <div className="bg-white border border-slate-200 rounded-lg p-3.5 text-xs text-slate-800 leading-relaxed">
                    <strong className="font-semibold text-slate-900 block mb-1">
                      Resmi Cevap Anahtarı (Tam Puan: {activeQuestion.points} Puan):
                    </strong>
                    {activeQuestion.officialAnswer}
                  </div>
                )}

                <div className="space-y-2">
                  {activeQuestion.rubricItems.map((item) => {
                    const isChecked = checkedRubrics.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start justify-between gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          isChecked
                            ? 'bg-emerald-50/80 border-emerald-400 text-emerald-950'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100/60'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleRubricItem(item.id)}
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-600"
                          />
                          <span className="text-xs md:text-sm leading-relaxed">
                            {item.criteria}
                          </span>
                        </div>
                        <span className="text-xs font-mono tabular-nums font-semibold text-slate-700 shrink-0">
                          +{item.points} pn
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200">
                  <div className="text-xs md:text-sm font-mono tabular-nums text-slate-800">
                    Hesaplanan Rubrik Puanı:{' '}
                    <strong className="font-bold text-slate-900">
                      {currentRubricEval.earnedPoints} / {activeQuestion.points} Puan
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveRubricEvaluation}
                    className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
                  >
                    Rubrik Puanımı Kaydet
                  </button>
                </div>

                {rubricSavedBanner && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-100/80 border border-emerald-300 rounded-lg px-3.5 py-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Rubrik değerlendirmeniz ({currentRubricEval.earnedPoints} /{' '}
                      {activeQuestion.points} Puan) istatistiklerinize kaydedildi.
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bottom Question Navigation Bar */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <button
              type="button"
              disabled={!prevQuestion}
              onClick={() => prevQuestion && onSelectQuestion(prevQuestion.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Önceki Soru</span>
            </button>

            <span className="text-xs font-mono tabular-nums text-slate-500">
              Soru {currentIndex + 1} / {questions.length}
            </span>

            <button
              type="button"
              disabled={!nextQuestion}
              onClick={() => nextQuestion && onSelectQuestion(nextQuestion.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 rounded-lg transition-colors"
            >
              <span>Sonraki Soru</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Zone: Question Deck & Category Progress */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Quick Category Progress Summary */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Aktif Liste İlerlemesi
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                {questions.filter((q) => !!userAnswers[q.id]).length} / {questions.length} Çözüldü
              </span>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-all"
                style={{
                  width: `${
                    questions.length > 0
                      ? Math.round(
                          (questions.filter((q) => !!userAnswers[q.id]).length /
                            questions.length) *
                            100
                        )
                      : 0
                  }%`
                }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
                <div className="text-xs text-slate-500">Tam/Doğru</div>
                <div className="text-sm font-mono tabular-nums font-bold text-emerald-700">
                  {questions.filter((q) => userAnswers[q.id]?.isCorrect).length}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
                <div className="text-xs text-slate-500">Kısmi/Tekrar</div>
                <div className="text-sm font-mono tabular-nums font-bold text-amber-700">
                  {
                    questions.filter(
                      (q) => userAnswers[q.id] && !userAnswers[q.id].isCorrect
                    ).length
                  }
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
                <div className="text-xs text-slate-500">Kalan</div>
                <div className="text-sm font-mono tabular-nums font-bold text-slate-800">
                  {questions.filter((q) => !userAnswers[q.id]).length}
                </div>
              </div>
            </div>
          </div>

          {/* Question Navigator List */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Sorular ({questions.length})
              </h2>
              <span className="text-xs text-slate-500">Hızlı Geçiş</span>
            </div>

            <div className="max-h-[460px] overflow-y-auto space-y-1.5 pr-1">
              {questions.map((q, idx) => {
                const isCurrent = q.id === activeQuestion.id;
                const record = userAnswers[q.id];
                const catShort =
                  categories.find((c) => c.id === q.categoryId)?.shortName ?? '';

                let statusLabel = 'Çözülmedi';
                let statusColor = 'text-slate-400';
                if (record) {
                  if (record.isCorrect) {
                    statusLabel = `✓ ${record.earnedPoints}/${q.points}p`;
                    statusColor = 'text-emerald-700 font-semibold';
                  } else {
                    statusLabel = `▲ ${record.earnedPoints}/${q.points}p`;
                    statusColor = 'text-amber-700 font-semibold';
                  }
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onSelectQuestion(q.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start justify-between gap-2.5 ${
                      isCurrent
                        ? 'bg-sky-50/90 border-sky-600 text-slate-900'
                        : 'bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-0.5">
                        <span className="font-mono font-semibold text-slate-700">
                          {String(idx + 1).padStart(2, '0')}. {q.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{catShort}</span>
                      </div>
                      <div className="text-xs font-medium text-slate-900 line-clamp-2">
                        {q.title}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-mono tabular-nums whitespace-nowrap shrink-0 ${statusColor}`}
                    >
                      {statusLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
