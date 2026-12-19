import React, { useState, useEffect, useMemo } from 'react';
import {
  computeFlashcardProgress,
  filterFlashcards,
  FLASHCARD_DECK_TYPES,
  FlashcardDeckType,
  FlashcardItem,
  FlashcardMasteryStatus,
  getFlashcardExamPeriod,
  SURGICAL_FLASHCARDS
} from '../data/flashcards';
import { CATEGORIES } from '../data/questions';
import { CategoryId, ExamPeriodFilter } from '../types/exam';
import { matchesExamPeriod } from '../utils/examLogic';
import {
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Shuffle,
  Search,
  Layers,
  LayoutGrid,
  RotateCcw,
  Volume2
} from 'lucide-react';
import { SpeakButton } from './SpeakButton';
import { buildFlashcardSpeechTrack } from '../utils/speechUtils';

const FLASHCARD_STORAGE_KEY = 'cerrahi_flashcards_mastery_v1';

interface FlashcardsDeckViewProps {
  examPeriodFilter?: ExamPeriodFilter;
  onChangeExamPeriod?: (period: ExamPeriodFilter) => void;
}

export const FlashcardsDeckView: React.FC<FlashcardsDeckViewProps> = ({
  examPeriodFilter = 'all',
  onChangeExamPeriod
}) => {
  const [localExamPeriod, setLocalExamPeriod] = useState<ExamPeriodFilter>(examPeriodFilter);
  useEffect(() => {
    setLocalExamPeriod(examPeriodFilter);
  }, [examPeriodFilter]);

  const activeExamPeriod = onChangeExamPeriod ? examPeriodFilter : localExamPeriod;
  const handleSelectExamPeriod = (period: ExamPeriodFilter) => {
    setLocalExamPeriod(period);
    onChangeExamPeriod?.(period);
  };

  const [selectedDeckType, setSelectedDeckType] = useState<FlashcardDeckType | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'known' | 'review' | 'unseen'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [gridFlippedIds, setGridFlippedIds] = useState<Record<string, boolean>>({});

  const [masteryMap, setMasteryMap] = useState<Record<string, FlashcardMasteryStatus>>(() => {
    try {
      const saved = localStorage.getItem(FLASHCARD_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FLASHCARD_STORAGE_KEY, JSON.stringify(masteryMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteryMap]);

  const periodCards = useMemo(() => {
    if (activeExamPeriod === 'all') return SURGICAL_FLASHCARDS;
    return SURGICAL_FLASHCARDS.filter((c) =>
      matchesExamPeriod(getFlashcardExamPeriod(c), activeExamPeriod)
    );
  }, [activeExamPeriod]);

  const vizeCardsCount = useMemo(
    () =>
      SURGICAL_FLASHCARDS.filter((c) =>
        matchesExamPeriod(getFlashcardExamPeriod(c), 'vize')
      ).length,
    []
  );
  const finalCardsCount = useMemo(
    () =>
      SURGICAL_FLASHCARDS.filter((c) =>
        matchesExamPeriod(getFlashcardExamPeriod(c), 'final')
      ).length,
    []
  );

  const filteredCards = useMemo(() => {
    const base = filterFlashcards(
      SURGICAL_FLASHCARDS,
      {
        deckType: selectedDeckType,
        categoryId: selectedCategory,
        examPeriod: activeExamPeriod,
        masteryFilter,
        searchQuery
      },
      masteryMap
    );

    if (!shuffledOrder) return base;
    const orderMap = new Map(shuffledOrder.map((id, idx) => [id, idx]));
    return [...base].sort(
      (a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
    );
  }, [
    selectedDeckType,
    selectedCategory,
    activeExamPeriod,
    masteryFilter,
    searchQuery,
    masteryMap,
    shuffledOrder
  ]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedDeckType, selectedCategory, activeExamPeriod, masteryFilter, searchQuery]);

  const progress = useMemo(
    () => computeFlashcardProgress(SURGICAL_FLASHCARDS, masteryMap),
    [masteryMap]
  );

  const safeIndex =
    filteredCards.length > 0 ? Math.min(currentIndex, filteredCards.length - 1) : 0;
  const activeCard: FlashcardItem | null = filteredCards[safeIndex] ?? null;

  const handleNextCard = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrevCard = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleMarkMastery = (cardId: string, status: FlashcardMasteryStatus, advance = true) => {
    setMasteryMap((prev) => ({
      ...prev,
      [cardId]: status
    }));
    if (advance && filteredCards.length > 1) {
      setIsFlipped(false);
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }
  };

  const handleShuffleCards = () => {
    const ids = SURGICAL_FLASHCARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleResetProgress = () => {
    setMasteryMap({});
    setShuffledOrder(null);
    setCurrentIndex(0);
    setIsFlipped(false);
    localStorage.removeItem(FLASHCARD_STORAGE_KEY);
  };

  const toggleGridCardFlip = (cardId: string) => {
    setGridFlippedIds((prev) => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Flashcard Deck Filter & Progress Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-bold text-sky-800 uppercase tracking-wider mb-1">
              Aktif Hatırlama (Active Recall) & Hızlı Sınav Tekrarı
            </div>
            <h2 className="text-lg md:text-xl font-bold text-slate-900">
              Cerrahi Bilgi Kartları (Flashcard) Merkezi ({SURGICAL_FLASHCARDS.length} Kart)
            </h2>
            <p className="text-xs md:text-sm text-slate-600 mt-1">
              Cerrahi bakım adımları, komplikasyon belirtileri ve acil müdahale tekniklerini ön yüzde soru/terim, arka yüzde kısa ve öz klinik açıklama ile çalışın.
            </p>
          </div>

          {/* Mastery Progress Summary Bar */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 shrink-0">
            <div className="text-xs">
              <div className="text-slate-500 font-medium">Öğrenilen Kart</div>
              <div className="font-mono tabular-nums font-bold text-emerald-700 text-sm">
                {progress.knownCount} / {progress.total} (%{progress.masteryPercentage})
              </div>
            </div>
            <div className="h-7 w-px bg-slate-200" aria-hidden="true" />
            <div className="text-xs">
              <div className="text-slate-500 font-medium">Tekrar Listesi</div>
              <div className="font-mono tabular-nums font-bold text-amber-700 text-sm">
                {progress.reviewCount} Kart
              </div>
            </div>
            <div className="h-7 w-px bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleShuffleCards}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5 text-sky-700" />
                <span>Karıştır</span>
              </button>
              {(progress.knownCount > 0 || progress.reviewCount > 0) && (
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Sıfırla</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Exam Period Switcher (Vize vs Final Flashcards) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Dönem Ayrımı:
            </span>
            <div
              role="group"
              aria-label="Bilgi Kartı Vize ve Final Ayrımı"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => handleSelectExamPeriod('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeExamPeriod === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                Tüm Kartlar ({SURGICAL_FLASHCARDS.length})
              </button>
              <button
                type="button"
                onClick={() => handleSelectExamPeriod('vize')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeExamPeriod === 'vize'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-sky-900 hover:bg-sky-50'
                }`}
              >
                Vize Konuları ({vizeCardsCount})
              </button>
              <button
                type="button"
                onClick={() => handleSelectExamPeriod('final')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeExamPeriod === 'final'
                    ? 'bg-rose-700 text-white shadow-xs'
                    : 'text-rose-900 hover:bg-rose-50'
                }`}
              >
                Final Konuları ({finalCardsCount})
              </button>
            </div>
          </div>
          <span className="text-xs text-slate-500">
            Gösterilen: <strong className="text-slate-900">{filteredCards.length}</strong> kart
          </span>
        </div>

        {/* 3 Core Deck Type Cards (Cerrahi Bakım, Komplikasyon Belirtileri, Acil Müdahale) */}
        <div
          role="group"
          aria-label="Bilgi Kartı Konu Grubu"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
        >
          {FLASHCARD_DECK_TYPES.map((deck) => {
            const isSelected = selectedDeckType === deck.id;
            const count =
              deck.id === 'all'
                ? periodCards.length
                : periodCards.filter((c) => c.deckType === deck.id).length;

            return (
              <button
                key={deck.id}
                type="button"
                onClick={() => setSelectedDeckType(deck.id)}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-sky-50/90 border-sky-600 text-slate-900 shadow-xs'
                    : 'bg-slate-50 border-slate-200 hover:bg-white text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{deck.label}</span>
                  <span className="font-mono tabular-nums text-xs font-semibold text-sky-800 bg-white border border-slate-200 px-2 py-0.5 rounded">
                    {count}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1">{deck.shortDesc}</div>
              </button>
            );
          })}
        </div>

        {/* Category Filter + Mastery Filter + Search + View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1">
          <div
            role="group"
            aria-label="Bilgi Kartı Cerrahi Kategori Filtresi"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tüm Kategoriler
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mastery Status Filter */}
            <select
              aria-label="Öğrenme Durumu Filtresi"
              value={masteryFilter}
              onChange={(e) => setMasteryFilter(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
            >
              <option value="all">Tüm Durumlar ({SURGICAL_FLASHCARDS.length})</option>
              <option value="review">Tekrar Etmeliyim ({progress.reviewCount})</option>
              <option value="known">Öğrendiklerim ({progress.knownCount})</option>
              <option value="unseen">Henüz Bakılmayan ({progress.unseenCount})</option>
            </select>

            {/* Search Input */}
            <div className="relative w-56">
              <label htmlFor="flashcard-search" className="sr-only">
                Bilgi Kartlarında Ara
              </label>
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="flashcard-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Terim ara (örn. Chvostek, 6P)..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-2 focus:outline-sky-600"
              />
            </div>

            {/* Single Card vs Grid View Toggle */}
            <div
              role="group"
              aria-label="Görünüm Modu"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setViewMode('single')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                  viewMode === 'single'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Tekli Kart</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Tüm Liste ({filteredCards.length})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredCards.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">
            Seçili filtreye uygun bilgi kartı bulunamadı
          </p>
          <p className="text-xs text-slate-600">
            Farklı bir kategori veya konu grubu seçmek için filtreleri sıfırlayabilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDeckType('all');
              setSelectedCategory('all');
              handleSelectExamPeriod('all');
              setMasteryFilter('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
          >
            Tüm Bilgi Kartlarını Göster
          </button>
        </div>
      ) : viewMode === 'single' && activeCard ? (
        /* MODE 1: INTERACTIVE SINGLE FLASHCARD FLIP STUDIO */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Main Flashcard Flip Stage (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Interactive Flip Card */}
            <div
              role="button"
              tabIndex={0}
              aria-label={
                isFlipped
                  ? 'Bilgi kartı arka yüzü (Açıklama). Ön yüze dönmek için tıklayın.'
                  : 'Bilgi kartı ön yüzü (Soru veya Terim). Cevabı görmek için tıklayın.'
              }
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              className={`w-full min-h-[340px] rounded-2xl border-2 p-7 flex flex-col justify-between cursor-pointer transition-all select-none shadow-xs focus-visible:outline-2 focus-visible:outline-sky-600 ${
                isFlipped
                  ? 'bg-emerald-50/40 border-emerald-500 text-slate-900'
                  : 'bg-white border-slate-300 hover:border-sky-600 text-slate-900'
              }`}
            >
              {/* Card Top Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded whitespace-nowrap ${
                      getFlashcardExamPeriod(activeCard) === 'final'
                        ? 'bg-rose-700 text-white'
                        : getFlashcardExamPeriod(activeCard) === 'ortak'
                          ? 'bg-amber-100 text-amber-950 border border-amber-300'
                          : 'bg-sky-100 text-sky-900 border border-sky-200'
                    }`}
                  >
                    {getFlashcardExamPeriod(activeCard) === 'final'
                      ? 'FİNAL KONUSU'
                      : getFlashcardExamPeriod(activeCard) === 'ortak'
                        ? 'VİZE + FİNAL ORTAK'
                        : 'VİZE KONUSU'}
                  </span>
                  <span className="font-mono font-bold text-slate-800">
                    {activeCard.code}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="font-semibold text-sky-800">
                    {activeCard.categoryLabel}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="font-medium text-slate-600">
                    {activeCard.deckTypeLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {masteryMap[activeCard.id] === 'known' && (
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-md">
                      ✓ Öğrenildi
                    </span>
                  )}
                  {masteryMap[activeCard.id] === 'review' && (
                    <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-md">
                      ▲ Tekrar Listesinde
                    </span>
                  )}
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                      isFlipped
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-900 text-white'
                    }`}
                  >
                    {isFlipped ? 'ARKA YÜZ (AÇIKLAMA)' : 'ÖN YÜZ (SORU / TERİM)'}
                  </span>
                </div>
              </div>

              {/* Card Center Body */}
              {!isFlipped ? (
                /* FRONT SIDE: Question or Clinical Term */
                <div className="py-8 space-y-4 my-auto">
                  <div className="text-xs font-semibold text-slate-500">
                    Kaynak: {activeCard.sourceTag}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
                    {activeCard.frontTermOrQuestion}
                  </h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs md:text-sm text-slate-600">
                    <strong className="font-semibold text-slate-800">
                      Klinik İpucu (Odak Noktası):{' '}
                    </strong>
                    {activeCard.frontHint}
                  </div>
                </div>
              ) : (
                /* BACK SIDE: Concise Explanation & Golden Rule / Critical Number */
                <div className="py-6 space-y-4 my-auto">
                  <div className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                    Kısa ve Öz Klinik Açıklama / Müdahale:
                  </div>
                  <p className="text-base md:text-lg font-medium text-slate-900 leading-relaxed whitespace-pre-line bg-white border border-emerald-200 rounded-xl p-4">
                    {activeCard.backConciseAnswer}
                  </p>
                  <div className="bg-amber-50/90 border border-amber-300 rounded-xl p-3.5 text-xs md:text-sm text-amber-950 font-mono">
                    <strong className="font-bold font-sans text-amber-950 block mb-0.5">
                      Sınav Altın Kuralı & Kritik Sayısal Sınır:
                    </strong>
                    {activeCard.backKeyRuleOrNumber}
                  </div>
                </div>
              )}

              {/* Card Bottom Flip Hint */}
              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono tabular-nums">
                  Kart {safeIndex + 1} / {filteredCards.length}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-sky-800">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>
                    {isFlipped
                      ? 'Ön Yüze (Soruya) Dönmek İçin Tıklayın'
                      : 'Kartı Çevirip Kısa Açıklamayı Görmek İçin Tıklayın'}
                  </span>
                </span>
              </div>
            </div>

            {/* Action & Navigation Controls Under Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Önceki Kart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{isFlipped ? 'Ön Yüzü Göster' : 'Kartı Çevir (Cevabı Gör)'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleMarkMastery(activeCard.id, 'review', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-lg transition-colors"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tekrar Etmeliyim</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMarkMastery(activeCard.id, 'known', true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-950 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded-lg transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Biliyorum / Öğrendim</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <span>Sonraki Kart</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Flashcard Sesli Okuma Bar */}
              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Volume2 className="w-3.5 h-3.5 text-sky-700" />
                  <span>Kartı Sesli Dinle:</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <SpeakButton
                    track={buildFlashcardSpeechTrack(activeCard, 'front')}
                    label="Ön Yüzü (Soruyu) Dinle"
                    variant="default"
                  />
                  <SpeakButton
                    track={buildFlashcardSpeechTrack(activeCard, 'back')}
                    label="Arka Yüzü (Açıklamayı) Dinle"
                    variant="default"
                  />
                  <SpeakButton
                    track={buildFlashcardSpeechTrack(activeCard, 'both')}
                    label="Tam Kartı (Ön + Arka) Dinle"
                    variant="primary"
                    showStopWhenActive
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Deck Navigator List (4 cols) */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Destedeki Kartlar ({filteredCards.length})
              </h3>
              <span className="text-xs text-slate-500">Hızlı Seçim</span>
            </div>

            <div className="max-h-[380px] overflow-y-auto space-y-1.5 pr-1">
              {filteredCards.map((card, idx) => {
                const isCurrent = card.id === activeCard.id;
                const status = masteryMap[card.id];

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start justify-between gap-2.5 ${
                      isCurrent
                        ? 'bg-sky-50/90 border-sky-600 text-slate-900'
                        : 'bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-0.5">
                        <span className="font-mono font-bold text-slate-700">
                          {String(idx + 1).padStart(2, '0')}. {card.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{card.categoryLabel}</span>
                      </div>
                      <div className="text-xs font-medium text-slate-900 line-clamp-2">
                        {card.frontTermOrQuestion}
                      </div>
                    </div>

                    <span className="text-xs font-mono shrink-0">
                      {status === 'known' ? (
                        <span className="text-emerald-700 font-bold">✓</span>
                      ) : status === 'review' ? (
                        <span className="text-amber-700 font-bold">▲</span>
                      ) : (
                        <span className="text-slate-300">•</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      ) : (
        /* MODE 2: ALL FLASHCARDS INTERACTIVE GRID VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCards.map((card, idx) => {
            const cardFlipped = Boolean(gridFlippedIds[card.id]);
            const status = masteryMap[card.id];

            return (
              <div
                key={card.id}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                  cardFlipped
                    ? 'bg-emerald-50/40 border-emerald-400'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-200 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-slate-800">
                        {String(idx + 1).padStart(2, '0')}. {card.code}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      <span className="font-semibold text-sky-800">
                        {card.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      <span className="text-slate-600">{card.deckTypeLabel}</span>
                    </div>

                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                      {cardFlipped ? 'ARKA YÜZ' : 'ÖN YÜZ'}
                    </span>
                  </div>

                  {!cardFlipped ? (
                    <div className="space-y-2 py-2">
                      <h3 className="text-sm md:text-base font-bold text-slate-900">
                        {card.frontTermOrQuestion}
                      </h3>
                      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                        <strong className="font-semibold text-slate-800">İpucu: </strong>
                        {card.frontHint}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 py-1">
                      <div className="text-xs font-bold text-slate-500">
                        Soru: {card.frontTermOrQuestion}
                      </div>
                      <p className="text-xs md:text-sm text-slate-900 bg-white border border-emerald-200 rounded-lg p-3 leading-relaxed whitespace-pre-line">
                        {card.backConciseAnswer}
                      </p>
                      <div className="text-xs font-mono text-amber-950 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                        <strong className="font-sans font-bold">Altın Kural: </strong>
                        {card.backKeyRuleOrNumber}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleGridCardFlip(card.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>{cardFlipped ? 'Soruya Dön' : 'Cevabı Gör'}</span>
                    </button>

                    <SpeakButton
                      track={buildFlashcardSpeechTrack(card, 'both')}
                      label="Sesli Dinle"
                      variant="subtle"
                    />
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleMarkMastery(card.id, 'review', false)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors ${
                        status === 'review'
                          ? 'bg-amber-200 border-amber-400 text-amber-950'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-amber-50'
                      }`}
                    >
                      ▲ Tekrar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMarkMastery(card.id, 'known', false)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors ${
                        status === 'known'
                          ? 'bg-emerald-200 border-emerald-400 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-emerald-50'
                      }`}
                    >
                      ✓ Öğrendim
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
