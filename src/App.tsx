import { useState, useMemo, useEffect } from 'react';
import { CATEGORIES, EXAM_QUESTIONS } from './data/questions';
import { SURGICAL_FLASHCARDS } from './data/flashcards';
import {
  SURGICAL_DRUGS_ENCYCLOPEDIA,
  DrugUsageScopeFilter
} from './data/drugsGuide';
import {
  CategoryId,
  ExamPeriodFilter,
  QuestionFormat,
  QuestionSourceType,
  UserAnswerRecord
} from './types/exam';
import {
  computeCategoryStats,
  computeOverallSummary,
  filterQuestions,
  getQuestionExamPeriod,
  matchesExamPeriod
} from './utils/examLogic';
import { TopNav, ActiveTab } from './components/TopNav';
import { WelcomeHubView } from './components/WelcomeHubView';
import { LecturesView } from './components/LecturesView';
import { AcademicLecturesView } from './components/AcademicLecturesView';
import { TopicStudyModeView } from './components/TopicStudyModeView';
import { QuestionSolverView } from './components/QuestionSolverView';
import { ClassicExamRehearsalView } from './components/ClassicExamRehearsalView';
import { QuestionBankView } from './components/QuestionBankView';
import {
  PresentationsGuideView,
  StudySubTab
} from './components/PresentationsGuideView';
import { DrugsGuideView } from './components/DrugsGuideView';
import { StatisticsView } from './components/StatisticsView';
import { LECTURE_CHAPTERS } from './data/lectures';
import {
  PdfViewerModal,
  ORTHOPEDICS_DRUG_BOOK_PDF_URL,
  AMPUTATION_FINAL_PDF_URL,
  ANEURYSM_FINAL_PDF_URL,
  TKP_FINAL_PDF_URL,
  TDP_FINAL_PDF_URL,
  SKOLYOZ_FINAL_PDF_URL
} from './components/PdfViewerModal';
import { SpeechProvider } from './context/SpeechContext';
import { SpeechPlayerBar } from './components/SpeechPlayerBar';

const STORAGE_ANSWERS_KEY = 'cerrahi_sinav_answers_v1';
const STORAGE_BOOKMARKS_KEY = 'cerrahi_sinav_bookmarks_v1';
const STORAGE_THEME_KEY = 'cerrahi_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'solver';
    } catch {
      // Ignore URL parsing errors
    }
    return 'home';
  });
  const [studySubTab, setStudySubTab] = useState<StudySubTab>('flashcards');
  const [initialPresentationModuleId, setInitialPresentationModuleId] = useState<
    string | undefined
  >(undefined);
  const [initialLectureId, setInitialLectureId] = useState<string | undefined>(
    undefined
  );
  const [initialAcademicWeekNumber, setInitialAcademicWeekNumber] = useState<
    number | undefined
  >(undefined);
  const [studyModeChapterId, setStudyModeChapterId] = useState<string | undefined>(
    undefined
  );
  const [initialDrugScope, setInitialDrugScope] =
    useState<DrugUsageScopeFilter>('all');
  const [initialDrugSearch, setInitialDrugSearch] = useState<string>('');

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedFormat, setSelectedFormat] = useState<QuestionFormat | 'all'>('all');
  const [selectedSource, setSelectedSource] = useState<QuestionSourceType | 'all'>('all');
  const [selectedExamPeriod, setSelectedExamPeriod] = useState<ExamPeriodFilter>('all');
  const [selectedStatus, setSelectedStatus] = useState<
    'all' | 'unsolved' | 'correct' | 'needs_review' | 'bookmarked'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuestionId, setActiveQuestionId] = useState<string>(EXAM_QUESTIONS[0].id);
  const [solvingMode, setSolvingMode] = useState<'test' | 'rubrik'>('test');

  const [userAnswers, setUserAnswers] = useState<Record<string, UserAnswerRecord>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ANSWERS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [pdfModal, setPdfModal] = useState<{
    isOpen: boolean;
    page: number;
    pages: number[];
    title: string;
    pdfFileUrl: string;
    totalPages: number;
  }>({
    isOpen: false,
    page: 1,
    pages: [],
    title: '',
    pdfFileUrl: ORTHOPEDICS_DRUG_BOOK_PDF_URL,
    totalPages: 18
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(userAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [userAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab, activeQuestionId, studySubTab]);

  const solverQuestions = useMemo(() => {
    return filterQuestions(
      EXAM_QUESTIONS,
      {
        categoryId: selectedCategory,
        sourceType: selectedSource,
        examPeriod: selectedExamPeriod
      },
      userAnswers,
      bookmarkedIds
    );
  }, [selectedCategory, selectedSource, selectedExamPeriod, userAnswers, bookmarkedIds]);

  const bankQuestions = useMemo(() => {
    return filterQuestions(
      EXAM_QUESTIONS,
      {
        categoryId: selectedCategory,
        format: selectedFormat,
        sourceType: selectedSource,
        examPeriod: selectedExamPeriod,
        status: selectedStatus,
        searchQuery
      },
      userAnswers,
      bookmarkedIds
    );
  }, [
    selectedCategory,
    selectedFormat,
    selectedSource,
    selectedExamPeriod,
    selectedStatus,
    searchQuery,
    userAnswers,
    bookmarkedIds
  ]);

  const activeQuestion = useMemo(() => {
    const found = solverQuestions.find((q) => q.id === activeQuestionId);
    if (found) return found;
    return solverQuestions[0] ?? null;
  }, [solverQuestions, activeQuestionId]);

  const categoryStats = useMemo(() => {
    return computeCategoryStats(EXAM_QUESTIONS, CATEGORIES, userAnswers);
  }, [userAnswers]);

  const overallSummary = useMemo(() => {
    return computeOverallSummary(categoryStats);
  }, [categoryStats]);

  const vizeQuestionsCount = useMemo(
    () => EXAM_QUESTIONS.filter((q) => q.sourceType === 'vize_sunum').length,
    []
  );

  const finalQuestionsCount = useMemo(
    () => EXAM_QUESTIONS.filter((q) => q.sourceType === 'final_sunum').length,
    []
  );

  const caseDrugsCount = useMemo(
    () =>
      SURGICAL_DRUGS_ENCYCLOPEDIA.filter((d) => d.usageScope === 'vize_vakasi')
        .length,
    []
  );

  const orthoExtraDrugsCount = useMemo(
    () =>
      SURGICAL_DRUGS_ENCYCLOPEDIA.filter(
        (d) => d.usageScope === 'ortopedi_defteri_ek'
      ).length,
    []
  );

  const handleSaveAnswer = (record: UserAnswerRecord) => {
    setUserAnswers((prev) => ({
      ...prev,
      [record.questionId]: record
    }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleStartRandomQuiz = () => {
    const periodPool = EXAM_QUESTIONS.filter((q) =>
      matchesExamPeriod(getQuestionExamPeriod(q), selectedExamPeriod)
    );
    const unsolved = periodPool.filter((q) => !userAnswers[q.id]);
    const pool = unsolved.length > 0 ? unsolved : periodPool.length > 0 ? periodPool : EXAM_QUESTIONS;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    setSelectedCategory('all');
    setSelectedSource('all');
    setActiveQuestionId(randomItem.id);
    setSolvingMode('test');
    setActiveTab('solver');
  };

  const handleOpenQuestionInSolver = (questionId: string, mode?: 'test' | 'rubrik') => {
    const target = EXAM_QUESTIONS.find((q) => q.id === questionId);
    if (target) {
      setSelectedCategory('all');
      setSelectedSource('all');
      setSelectedExamPeriod('all');
      setActiveQuestionId(target.id);
      if (mode) setSolvingMode(mode);
      setActiveTab('solver');
    }
  };

  const handleStartCategoryPractice = (catId: CategoryId) => {
    setSelectedCategory(catId);
    setSelectedSource('all');
    const firstInCat =
      EXAM_QUESTIONS.find(
        (q) =>
          q.categoryId === catId &&
          matchesExamPeriod(getQuestionExamPeriod(q), selectedExamPeriod)
      ) ?? EXAM_QUESTIONS.find((q) => q.categoryId === catId);
    if (firstInCat) {
      setActiveQuestionId(firstInCat.id);
    }
    setActiveTab('solver');
  };

  const handleOpenOrthoBookPdf = (page: number = 1) => {
    setPdfModal({
      isOpen: true,
      page,
      pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
      title:
        'DEÜ Ortopedi ve Travmatoloji Servisi İlaç Defteri (Orijinal 18 Sayfa PDF)',
      pdfFileUrl: ORTHOPEDICS_DRUG_BOOK_PDF_URL,
      totalPages: 18
    });
  };

  const handleOpenAmputationPdf = (page: number = 1) => {
    setPdfModal({
      isOpen: true,
      page,
      pages: [1, 4, 20, 27, 32, 43, 61, 66, 87, 100],
      title:
        'Final Vaka Sunumu: Amputasyon Geçiren Hastanın Hemşirelik Bakımı — Hasta O.K. (Orijinal 107 Sayfa PDF)',
      pdfFileUrl: AMPUTATION_FINAL_PDF_URL,
      totalPages: 107
    });
  };

  const handleOpenAneurysmPdf = (page: number = 1) => {
    setPdfModal({
      isOpen: true,
      page,
      pages: [1, 7, 29, 30, 36, 44, 47, 56, 61, 68, 76, 83, 92],
      title:
        'Final Vaka Sunumu [Taslak]: Anevrizma Cerrahisi — Hasta G.Ö. (Orijinal 99 Sayfa PDF)',
      pdfFileUrl: ANEURYSM_FINAL_PDF_URL,
      totalPages: 99
    });
  };

  const handleOpenTkpPdf = (page: number = 1) => {
    setPdfModal({
      isOpen: true,
      page,
      pages: [1, 5, 8, 15, 26, 38, 44, 49, 51, 55, 66, 68, 79, 86, 92, 101, 108, 111],
      title:
        'Final Vaka Sunumu: Total Kalça Protezi (TKP) — Hasta M.A. (Orijinal 113 Sayfa PDF)',
      pdfFileUrl: TKP_FINAL_PDF_URL,
      totalPages: 113
    });
  };

  const handleOpenTdpPdf = (page: number = 1) => {
    setPdfModal({
      isOpen: true,
      page,
      pages: [1, 6, 14, 21, 24, 29, 34, 49, 60, 67, 74, 77, 86, 96, 104, 114],
      title:
        'Final Vaka Sunumu [Taslak]: Total Diz Protezi (TDP) — Hasta M.Y. (Orijinal 124 Sayfa PDF)',
      pdfFileUrl: TDP_FINAL_PDF_URL,
      totalPages: 124
    });
  };

  const handleOpenSkolyozPdf = (page: number = 1) => {
    setPdfModal({
      isOpen: true,
      page,
      pages: [1, 5, 14, 22, 31, 33, 38, 45, 48, 57, 61, 63, 73, 84, 90, 103],
      title:
        'Final Vaka Sunumu [Revizesiz Taslak]: Konjenital Skolyoz — Hasta S.N.Ö. (Orijinal 113 Sayfa PDF)',
      pdfFileUrl: SKOLYOZ_FINAL_PDF_URL,
      totalPages: 113
    });
  };

  return (
    <SpeechProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-16">
        <TopNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onStartRandomQuiz={handleStartRandomQuiz}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
        />

        <main className="flex-1 max-w-[1360px] w-full mx-auto px-6 py-6">
          {activeTab === 'home' && (
            <WelcomeHubView
              categories={CATEGORIES}
              categoryStats={categoryStats}
              overallSummary={overallSummary}
              selectedExamPeriod={selectedExamPeriod}
              onSelectExamPeriod={setSelectedExamPeriod}
              totalQuestionsCount={EXAM_QUESTIONS.length}
              vizeQuestionsCount={vizeQuestionsCount}
              finalQuestionsCount={finalQuestionsCount}
              flashcardsCount={SURGICAL_FLASHCARDS.length}
              totalDrugsCount={SURGICAL_DRUGS_ENCYCLOPEDIA.length}
              caseDrugsCount={caseDrugsCount}
              orthoExtraDrugsCount={orthoExtraDrugsCount}
              lecturesCount={LECTURE_CHAPTERS.length}
              onOpenStudyMode={(chapterId) => {
                setStudyModeChapterId(chapterId);
                setActiveTab('study_mode');
              }}
              onOpenLectures={(lectureId, examPeriodOverride) => {
                if (examPeriodOverride) setSelectedExamPeriod(examPeriodOverride);
                setInitialLectureId(lectureId);
                setActiveTab('lectures');
              }}
              onOpenAcademicLectures={(weekNumber, examPeriodOverride) => {
                if (examPeriodOverride) setSelectedExamPeriod(examPeriodOverride);
                setInitialAcademicWeekNumber(weekNumber);
                setActiveTab('academic_lectures');
              }}
              onOpenSolver={(mode = 'test', sourceType = 'all', examPeriodOverride) => {
                const targetPeriod = examPeriodOverride ?? selectedExamPeriod;
                setSelectedCategory('all');
                setSelectedSource(sourceType);
                setSelectedExamPeriod(targetPeriod);
                setSolvingMode(mode);
                const firstMatch = EXAM_QUESTIONS.find(
                  (q) =>
                    (sourceType === 'all' || q.sourceType === sourceType) &&
                    matchesExamPeriod(getQuestionExamPeriod(q), targetPeriod)
                );
                if (firstMatch) {
                  setActiveQuestionId(firstMatch.id);
                }
                setActiveTab('solver');
              }}
              onOpenClassicExam={(examPeriodOverride) => {
                if (examPeriodOverride) setSelectedExamPeriod(examPeriodOverride);
                setActiveTab('classic_exam');
              }}
              onOpenQuestionBank={(examPeriodOverride) => {
                if (examPeriodOverride) setSelectedExamPeriod(examPeriodOverride);
                setActiveTab('bank');
              }}
              onOpenPresentationsTab={(subTab, moduleId, examPeriodOverride) => {
                if (examPeriodOverride) setSelectedExamPeriod(examPeriodOverride);
                setInitialPresentationModuleId(moduleId);
                setStudySubTab(subTab);
                setActiveTab('presentations');
              }}
              onOpenDrugsGuide={(scope = 'all', searchTerm = '') => {
                setInitialDrugScope(scope);
                setInitialDrugSearch(searchTerm);
                setActiveTab('drugs');
              }}
              onOpenQuestionInSolver={handleOpenQuestionInSolver}
              onOpenStats={() => setActiveTab('stats')}
              onStartCategoryPractice={handleStartCategoryPractice}
              onOpenOrthoDrugHandbookPdf={() => handleOpenOrthoBookPdf(1)}
              onOpenAmputationFinalPdf={() => handleOpenAmputationPdf(1)}
              onOpenAneurysmFinalPdf={() => handleOpenAneurysmPdf(1)}
              onOpenTkpFinalPdf={() => handleOpenTkpPdf(1)}
              onOpenTdpFinalPdf={() => handleOpenTdpPdf(1)}
              onOpenSkolyozFinalPdf={() => handleOpenSkolyozPdf(1)}
            />
          )}

          {activeTab === 'study_mode' && (
            <TopicStudyModeView
              initialChapterId={studyModeChapterId}
              examPeriodFilter={selectedExamPeriod}
              onBackToLectures={(chapterId) => {
                setInitialLectureId(chapterId);
                setActiveTab('lectures');
              }}
              onOpenQuestionInSolver={handleOpenQuestionInSolver}
            />
          )}

          {activeTab === 'lectures' && (
            <LecturesView
              examPeriodFilter={selectedExamPeriod}
              onChangeExamPeriod={setSelectedExamPeriod}
              initialLectureId={initialLectureId}
              onStartCategoryPractice={handleStartCategoryPractice}
              onStartStudyMode={(chapterId) => {
                setStudyModeChapterId(chapterId);
                setActiveTab('study_mode');
              }}
              onOpenPresentation={(moduleId, period) => {
                if (period) setSelectedExamPeriod(period);
                setInitialPresentationModuleId(moduleId);
                setStudySubTab('vize_sunum');
                setActiveTab('presentations');
              }}
            />
          )}

          {activeTab === 'academic_lectures' && (
            <AcademicLecturesView
              examPeriodFilter={selectedExamPeriod}
              onChangeExamPeriod={setSelectedExamPeriod}
              initialWeekNumber={initialAcademicWeekNumber}
            />
          )}

          {activeTab === 'solver' && (
            <QuestionSolverView
              questions={solverQuestions}
              allQuestions={EXAM_QUESTIONS}
              categories={CATEGORIES}
              activeQuestion={activeQuestion}
              selectedCategory={selectedCategory}
              selectedSource={selectedSource}
              selectedExamPeriod={selectedExamPeriod}
              solvingMode={solvingMode}
              userAnswers={userAnswers}
              bookmarkedIds={bookmarkedIds}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                const pool = EXAM_QUESTIONS.filter(
                  (q) =>
                    (cat === 'all' || q.categoryId === cat) &&
                    matchesExamPeriod(getQuestionExamPeriod(q), selectedExamPeriod)
                );
                if (pool.length > 0) {
                  setActiveQuestionId(pool[0].id);
                }
              }}
              onSelectSource={(src) => {
                setSelectedSource(src);
                if (src === 'final_sunum') {
                  setSelectedExamPeriod('final');
                } else if (src === 'vize_sunum') {
                  setSelectedExamPeriod('vize');
                }
              }}
              onSelectExamPeriod={(period) => {
                setSelectedExamPeriod(period);
                if (period === 'vize' && selectedSource === 'final_sunum') {
                  setSelectedSource('all');
                } else if (period === 'final' && selectedSource === 'vize_sunum') {
                  setSelectedSource('all');
                }
              }}
              onSelectQuestion={setActiveQuestionId}
              onChangeSolvingMode={setSolvingMode}
              onSaveAnswer={handleSaveAnswer}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          {activeTab === 'classic_exam' && (
            <ClassicExamRehearsalView
              examPeriodFilter={selectedExamPeriod}
              onChangeExamPeriod={setSelectedExamPeriod}
            />
          )}

          {activeTab === 'bank' && (
            <QuestionBankView
              questions={bankQuestions}
              categories={CATEGORIES}
              userAnswers={userAnswers}
              bookmarkedIds={bookmarkedIds}
              selectedCategory={selectedCategory}
              selectedFormat={selectedFormat}
              selectedSource={selectedSource}
              selectedExamPeriod={selectedExamPeriod}
              selectedStatus={selectedStatus}
              searchQuery={searchQuery}
              onSelectCategory={setSelectedCategory}
              onSelectFormat={setSelectedFormat}
              onSelectSource={setSelectedSource}
              onSelectExamPeriod={setSelectedExamPeriod}
              onSelectStatus={setSelectedStatus}
              onSearchChange={setSearchQuery}
              onOpenQuestionInSolver={handleOpenQuestionInSolver}
            />
          )}

          {activeTab === 'presentations' && (
            <PresentationsGuideView
              initialSubTab={studySubTab}
              initialModuleId={initialPresentationModuleId}
              examPeriodFilter={selectedExamPeriod}
              onChangeExamPeriod={setSelectedExamPeriod}
              onStartModuleQuiz={(catId, sourceType = 'all') => {
                setSelectedCategory(catId);
                setSelectedSource(sourceType);
                if (sourceType === 'final_sunum') {
                  setSelectedExamPeriod('final');
                } else if (sourceType === 'vize_sunum') {
                  setSelectedExamPeriod('vize');
                }
                const firstMatch = EXAM_QUESTIONS.find(
                  (q) =>
                    q.categoryId === catId &&
                    (sourceType === 'all' || q.sourceType === sourceType)
                );
                if (firstMatch) {
                  setActiveQuestionId(firstMatch.id);
                }
                if (sourceType === 'vize_sunum' || sourceType === 'final_sunum') {
                  setSolvingMode('rubrik');
                }
                setActiveTab('solver');
              }}
              onOpenQuestionInSolver={handleOpenQuestionInSolver}
              onOpenLecture={(lectureId, period) => {
                if (period) setSelectedExamPeriod(period);
                setInitialLectureId(lectureId);
                setActiveTab('lectures');
              }}
              onOpenOrthoBookPdf={handleOpenOrthoBookPdf}
              onOpenAmputationFinalPdf={handleOpenAmputationPdf}
              onOpenAneurysmFinalPdf={handleOpenAneurysmPdf}
              onOpenTkpFinalPdf={handleOpenTkpPdf}
              onOpenTdpFinalPdf={handleOpenTdpPdf}
              onOpenSkolyozFinalPdf={handleOpenSkolyozPdf}
            />
          )}

          {activeTab === 'drugs' && (
            <DrugsGuideView
              initialUsageScope={initialDrugScope}
              initialSearchQuery={initialDrugSearch}
              onOpenOrthoBookPdf={handleOpenOrthoBookPdf}
            />
          )}

          {activeTab === 'stats' && (
            <StatisticsView
              categoryStats={categoryStats}
              overallSummary={overallSummary}
              questions={EXAM_QUESTIONS}
              userAnswers={userAnswers}
              onStartCategoryPractice={handleStartCategoryPractice}
              onOpenQuestion={(id) => handleOpenQuestionInSolver(id, 'test')}
              onResetAllStats={() => {
                setUserAnswers({});
                localStorage.removeItem(STORAGE_ANSWERS_KEY);
              }}
            />
          )}
        </main>

        <footer className="no-print border-t border-slate-200 bg-white py-4 mt-12">
          <div className="max-w-[1360px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              Dokuz Eylül Üniversitesi Hemşirelik Fakültesi · Cerrahi Hemşireliği · Çıkma İhtimali Yüksek Sorular, Vize &amp; Final Sunumları ve İlaç Rehberi
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleOpenSkolyozPdf(1)}
                className="text-amber-700 hover:underline font-medium"
              >
                Final Skolyoz Taslak PDF (113 Syf)
              </button>
              <button
                type="button"
                onClick={() => handleOpenTdpPdf(1)}
                className="text-amber-700 hover:underline font-medium"
              >
                Final TDP Taslak PDF (124 Syf)
              </button>
              <button
                type="button"
                onClick={() => handleOpenTkpPdf(1)}
                className="text-rose-700 hover:underline font-medium"
              >
                Final TKP Vaka Sunumu PDF (113 Syf)
              </button>
              <button
                type="button"
                onClick={() => handleOpenAneurysmPdf(1)}
                className="text-amber-700 hover:underline font-medium"
              >
                Final Anevrizma Taslak PDF (99 Syf)
              </button>
              <button
                type="button"
                onClick={() => handleOpenAmputationPdf(1)}
                className="text-rose-700 hover:underline font-medium"
              >
                Final Amputasyon Vaka Sunumu PDF (107 Syf)
              </button>
              <button
                type="button"
                onClick={() => handleOpenOrthoBookPdf(1)}
                className="text-teal-700 hover:underline font-medium"
              >
                DEÜ Ortopedi Servisi İlaç Defteri PDF (18 Syf)
              </button>
            </div>
          </div>
        </footer>

        <PdfViewerModal
          isOpen={pdfModal.isOpen}
          page={pdfModal.page}
          title={pdfModal.title}
          availablePages={pdfModal.pages}
          pdfFileUrl={pdfModal.pdfFileUrl}
          totalPages={pdfModal.totalPages}
          onClose={() => setPdfModal((prev) => ({ ...prev, isOpen: false }))}
          onChangePage={(newPage) => setPdfModal((prev) => ({ ...prev, page: newPage }))}
        />

        <SpeechPlayerBar />
      </div>
    </SpeechProvider>
  );
}
