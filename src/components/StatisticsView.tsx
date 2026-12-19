import React, { useState } from 'react';
import {
  CategoryId,
  CategoryStat,
  ExamQuestion,
  UserAnswerRecord
} from '../types/exam';
import { OverallSummary } from '../utils/examLogic';
import { Play, RotateCcw } from 'lucide-react';

interface StatisticsViewProps {
  categoryStats: CategoryStat[];
  overallSummary: OverallSummary;
  questions: ExamQuestion[];
  userAnswers: Record<string, UserAnswerRecord>;
  onStartCategoryPractice: (categoryId: CategoryId) => void;
  onOpenQuestion: (questionId: string) => void;
  onResetAllStats: () => void;
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({
  categoryStats,
  overallSummary,
  questions,
  userAnswers,
  onStartCategoryPractice,
  onOpenQuestion,
  onResetAllStats
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const weakQuestions = questions.filter((q) => {
    const rec = userAnswers[q.id];
    return rec && !rec.isCorrect;
  });

  return (
    <div className="space-y-6">
      {/* Top 4-Column KPI Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Çözülen Soru / Toplam Soru
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1.5">
            {overallSummary.solvedCount} / {overallSummary.totalQuestions}
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
            Tamamlanma Oranı: %{overallSummary.overallCompletionRate}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Genel Sınav Başarı Oranı
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-sky-700 mt-1.5">
            %{overallSummary.overallAccuracyRate}
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
            {overallSummary.correctCount} Tam Doğru · {overallSummary.partialCount} Kısmi ·{' '}
            {overallSummary.incorrectCount} Yanlış
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Kazanılan Sınav Puanı (Rubrik + Test)
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1.5">
            {overallSummary.earnedPoints} / {overallSummary.maxPossiblePoints} pn
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
            Çözülen Soruların Maksimum Puanı: {overallSummary.solvedMaxPoints} pn
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Kategori Odak Analizi
          </div>
          {overallSummary.weakestCategory ? (
            <>
              <div className="text-base font-bold text-slate-900 mt-1.5 truncate">
                Tekrar Önerisi: {overallSummary.weakestCategory.categoryName}
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                Başarı: %{overallSummary.weakestCategory.accuracyRate} · En Güçlü:{' '}
                {overallSummary.strongestCategory?.categoryName} (%
                {overallSummary.strongestCategory?.accuracyRate})
              </div>
            </>
          ) : (
            <>
              <div className="text-base font-bold text-slate-900 mt-1.5">
                Henüz Soru Çözülmedi
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Analiz için soru çözmeye başlayın
              </div>
            </>
          )}
        </div>
      </div>

      {/* Category Breakdown Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Cerrahi Branş ve Kategorilere Göre Başarı İstatistikleri
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Kardiyoloji, Nöroloji, Ortopedi, Genel Cerrahi, Kadın Doğum ve Çocuk Cerrahisi kategorilerindeki performansınız.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 bg-white border border-slate-200 rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>İlerlemeyi Sıfırla</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-red-700 font-medium">
                Tüm kayıtlar silinsin mi?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAllStats();
                  setConfirmReset(false);
                }}
                className="px-3 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md"
              >
                Evet, Sıfırla
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-200 hover:bg-slate-300 rounded-md"
              >
                İptal
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-5">Kategori</th>
                <th className="py-3.5 px-4 text-right">Çözülen / Toplam</th>
                <th className="py-3.5 px-4 text-right">Doğru / Kısmi / Yanlış</th>
                <th className="py-3.5 px-4 text-right">Kazanılan Puan</th>
                <th className="py-3.5 px-5">Başarı Oranı</th>
                <th className="py-3.5 px-5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs md:text-sm">
              {categoryStats.map((stat, idx) => (
                <tr key={stat.categoryId} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-slate-900">
                    <span className="font-mono text-xs text-slate-400 mr-2">
                      0{idx + 1}.
                    </span>
                    {stat.categoryName}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {stat.solvedCount} / {stat.totalQuestions} (%{stat.completionRate})
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    <span className="text-emerald-700 font-semibold">
                      {stat.correctCount}D
                    </span>{' '}
                    ·{' '}
                    <span className="text-amber-700 font-semibold">
                      {stat.partialCount}K
                    </span>{' '}
                    ·{' '}
                    <span className="text-red-700 font-semibold">
                      {stat.incorrectCount}Y
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                    {stat.earnedPoints} / {stat.maxPossiblePoints} pn
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden shrink-0">
                        <div
                          className={`h-full transition-all ${
                            stat.accuracyRate >= 70
                              ? 'bg-emerald-600'
                              : stat.accuracyRate >= 40
                              ? 'bg-amber-500'
                              : 'bg-sky-600'
                          }`}
                          style={{ width: `${stat.accuracyRate}%` }}
                        />
                      </div>
                      <span className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                        {stat.solvedCount > 0 ? `%${stat.accuracyRate}` : '—'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => onStartCategoryPractice(stat.categoryId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Play className="w-3 h-3" />
                      <span>Kategoriyi Çöz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Weak / Needs Review Questions Section */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Tekrar Edilmesi Önerilen Sorular ({weakQuestions.length})
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Yanlış cevapladığınız veya rubrik puanlamasında eksik kaldığınız sorular burada listelenir.
            </p>
          </div>
        </div>

        {weakQuestions.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-6 text-center text-xs md:text-sm text-slate-600">
            Şu anda yanlış veya eksik puanlı sorunuz bulunmuyor. Yeni sorular çözerek kendinizi deneyebilirsiniz.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {weakQuestions.map((q) => {
              const rec = userAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-amber-900 font-semibold">
                      {q.code} · Aldığınız Puan: {rec?.earnedPoints ?? 0} / {q.points} pn
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5 line-clamp-1">
                      {q.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">{q.subCategory}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQuestion(q.id)}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0"
                  >
                    Tekrar Çöz
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
