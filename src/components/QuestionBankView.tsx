import React, { useState } from 'react';
import {
  CategoryId,
  CategoryMeta,
  ExamPeriodFilter,
  ExamQuestion,
  QuestionFormat,
  QuestionSourceType,
  UserAnswerRecord
} from '../types/exam';
import { getExamPeriodLabel, getQuestionExamPeriod } from '../utils/examLogic';
import { Search, ChevronDown, ChevronUp, Play } from 'lucide-react';
import { SpeakButton } from './SpeakButton';
import { buildQuestionSpeechTrack } from '../utils/speechUtils';

interface QuestionBankViewProps {
  questions: ExamQuestion[];
  categories: CategoryMeta[];
  userAnswers: Record<string, UserAnswerRecord>;
  bookmarkedIds: string[];
  selectedCategory: CategoryId | 'all';
  selectedFormat: QuestionFormat | 'all';
  selectedSource: QuestionSourceType | 'all';
  selectedExamPeriod: ExamPeriodFilter;
  selectedStatus: 'all' | 'unsolved' | 'correct' | 'needs_review' | 'bookmarked';
  searchQuery: string;
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onSelectFormat: (fmt: QuestionFormat | 'all') => void;
  onSelectSource: (src: QuestionSourceType | 'all') => void;
  onSelectExamPeriod: (period: ExamPeriodFilter) => void;
  onSelectStatus: (st: 'all' | 'unsolved' | 'correct' | 'needs_review' | 'bookmarked') => void;
  onSearchChange: (q: string) => void;
  onOpenQuestionInSolver: (questionId: string, mode?: 'test' | 'rubrik') => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  questions,
  categories,
  userAnswers,
  selectedCategory,
  selectedFormat,
  selectedSource,
  selectedExamPeriod,
  selectedStatus,
  searchQuery,
  onSelectCategory,
  onSelectFormat,
  onSelectSource,
  onSelectExamPeriod,
  onSelectStatus,
  onSearchChange,
  onOpenQuestionInSolver
}) => {
  const [expandedQuestionIds, setExpandedQuestionIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedQuestionIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter((c) => c.id === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header & Category Summary Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Kategorize Edilmiş Cerrahi Soruları ve Resmi Cevap Anahtarları
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Çıkma ihtimali yüksek sorular ile vize ve final sunumlarındaki tüm sorular{' '}
              <strong className="font-semibold text-slate-800">
                Kardiyoloji, Nöroloji, Ortopedi, Genel Cerrahi, Kadın Doğum ve Çocuk Cerrahisi
              </strong>{' '}
              kategorilerine göre düzenlenmiştir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Soru Bankası Vize ve Final Ayrımı"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onSelectExamPeriod('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedExamPeriod === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                Tümü
              </button>
              <button
                type="button"
                onClick={() => onSelectExamPeriod('vize')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedExamPeriod === 'vize'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-sky-900 hover:bg-sky-50'
                }`}
              >
                Vize Konuları
              </button>
              <button
                type="button"
                onClick={() => onSelectExamPeriod('final')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedExamPeriod === 'final'
                    ? 'bg-rose-700 text-white shadow-xs'
                    : 'text-rose-900 hover:bg-rose-50'
                }`}
              >
                Final Konuları
              </button>
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-600">
              Gösterilen: <strong className="text-slate-900">{questions.length}</strong> Soru
            </div>
          </div>
        </div>

        {/* 6 Category Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat, idx) => {
            const catCount = questions.filter((q) => q.categoryId === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onSelectCategory(isSelected ? 'all' : cat.id)
                }
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-white text-slate-800'
                }`}
              >
                <div className="text-xs font-mono text-slate-500 mb-1">
                  0{idx + 1}. Kategori
                </div>
                <div className="text-sm font-bold text-slate-900 truncate">
                  {cat.name}
                </div>
                <div className="text-xs text-slate-600 mt-1 font-mono tabular-nums">
                  {catCount} Soru
                </div>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-200">
          <div className="md:col-span-5 relative">
            <label htmlFor="question-bank-search" className="sr-only">
              Sorularda Ara
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="question-bank-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Konu, vaka veya anahtar kelime ara (örn. göğüs tüpü, warfarin, kompartman, dermatom)..."
              className="w-full pl-9 pr-3.5 py-2 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-2 focus:outline-sky-600"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="source-select" className="sr-only">
              Soru Kaynağı
            </label>
            <select
              id="source-select"
              value={selectedSource}
              onChange={(e) => onSelectSource(e.target.value as QuestionSourceType | 'all')}
              className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-2 focus:outline-sky-600"
            >
              <option value="all">Kaynak: Tümü (Soru Bankası + Sunumlar)</option>
              <option value="cikmis_sinav">Çıkma İhtimali Yüksek Sorular</option>
              <option value="vize_sunum">Vize Sunumları & Vaka Soruları (19)</option>
              <option value="final_sunum">Final Sunumları (Amputasyon & Anevrizma · 7)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="format-select" className="sr-only">
              Soru Tipi
            </label>
            <select
              id="format-select"
              value={selectedFormat}
              onChange={(e) => onSelectFormat(e.target.value as QuestionFormat | 'all')}
              className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-2 focus:outline-sky-600"
            >
              <option value="all">Tip: Tüm Soru Tipleri</option>
              <option value="coktan_secmeli">Çoktan Seçmeli Test</option>
              <option value="klasik_rubrik">Klasik Olgu & Rubrik</option>
              <option value="tablo_sorusu">Tablo & Karşılaştırma</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="status-select" className="sr-only">
              Çözüm Durumu
            </label>
            <select
              id="status-select"
              value={selectedStatus}
              onChange={(e) => onSelectStatus(e.target.value as any)}
              className="w-full px-3 py-2 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-2 focus:outline-sky-600"
            >
              <option value="all">Durum: Tümü</option>
              <option value="unsolved">Çözülmemiş</option>
              <option value="correct">Tam / Doğru Çözülen</option>
              <option value="needs_review">Tekrar Gerekli / Eksik</option>
              <option value="bookmarked">Tekrar Listem (Favori)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Categorized Question Sections */}
      {questions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            Arama veya filtre kriterlerinize uygun soru bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSelectFormat('all');
              onSelectSource('all');
              onSelectExamPeriod('all');
              onSelectStatus('all');
              onSearchChange('');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleCategories.map((cat) => {
            const catQuestions = questions.filter((q) => q.categoryId === cat.id);
            if (catQuestions.length === 0) return null;

            const totalPoints = catQuestions.reduce((acc, q) => acc + q.points, 0);

            return (
              <section
                key={cat.id}
                aria-labelledby={`heading-${cat.id}`}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                {/* Category Section Header */}
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
                      <span>{cat.clinicalScope}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {catQuestions.length} Soru
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Toplam {totalPoints} Sınav Puanı
                      </span>
                    </div>
                    <h2
                      id={`heading-${cat.id}`}
                      className="text-lg font-bold text-slate-900"
                    >
                      {cat.name} Soruları
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">{cat.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onOpenQuestionInSolver(catQuestions[0].id, 'test');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{cat.name} Testini Çöz</span>
                  </button>
                </div>

                {/* Questions List inside Category */}
                <div className="divide-y divide-slate-200">
                  {catQuestions.map((q) => {
                    const isExpanded = !!expandedQuestionIds[q.id];
                    const record = userAnswers[q.id];
                    const qPeriod = getQuestionExamPeriod(q);

                    return (
                      <div key={q.id} className="p-6 space-y-3 hover:bg-slate-50/50 transition-colors">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span
                              className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded whitespace-nowrap ${
                                qPeriod === 'final'
                                  ? 'bg-rose-700 text-white'
                                  : qPeriod === 'vize'
                                    ? 'bg-sky-100 text-sky-900 border border-sky-200'
                                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                              }`}
                            >
                              {getExamPeriodLabel(qPeriod)}
                            </span>
                            <span className="font-mono font-bold text-slate-900">
                              {q.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-sky-800">
                              {q.subCategory}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums font-semibold text-slate-700">
                              {q.points} Puan
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {q.sourceType === 'final_sunum'
                                ? 'Final Vaka Sunumu'
                                : q.sourceType === 'vize_sunum'
                                  ? 'Vize Sunumu'
                                  : 'Çıkma İhtimali Yüksek'}
                            </span>
                            {record && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={`font-mono tabular-nums font-semibold ${
                                    record.isCorrect
                                      ? 'text-emerald-700'
                                      : 'text-amber-700'
                                  }`}
                                >
                                  {record.isCorrect ? '✓ Tamamlandı' : '▲ Tekrar Önerilir'} (
                                  {record.earnedPoints}/{q.points} pn)
                                </span>
                              </>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <SpeakButton
                              track={buildQuestionSpeechTrack(q, 'full_with_rubric')}
                              label="Sesli Dinle"
                              variant="default"
                            />

                            <button
                              type="button"
                              onClick={() => toggleExpand(q.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                            >
                              <span>
                                {isExpanded ? 'Cevabı Gizle' : 'Resmi Cevap & Rubrik'}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onOpenQuestionInSolver(q.id, 'test')}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                            >
                              Soruyu Çöz
                            </button>
                          </div>
                        </div>

                        <h3 className="text-base font-bold text-slate-900">
                          {q.title}
                        </h3>

                        {q.caseContext && (
                          <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg p-3 leading-relaxed">
                            <strong className="font-semibold text-slate-800">Olgu: </strong>
                            {q.caseContext}
                          </p>
                        )}

                        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                          {q.questionText}
                        </p>

                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-slate-200 bg-slate-50 rounded-xl p-4 space-y-3">
                            <div>
                              <div className="text-xs font-bold text-emerald-900 mb-1">
                                Resmi Cevap Anahtarı ve Klinik Açıklama:
                              </div>
                              <p className="text-xs md:text-sm text-slate-800 leading-relaxed">
                                {q.officialAnswer}
                              </p>
                            </div>

                            <div>
                              <div className="text-xs font-bold text-slate-700 mb-1.5">
                                Rubrik Puanlama Kriterleri (Toplam {q.points} Puan):
                              </div>
                              <ul className="space-y-1 text-xs text-slate-700">
                                {q.rubricItems.map((r) => (
                                  <li
                                    key={r.id}
                                    className="flex items-start justify-between gap-3 bg-white border border-slate-200/80 rounded-md px-3 py-1.5"
                                  >
                                    <span>• {r.criteria}</span>
                                    <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                                      {r.points} pn
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
