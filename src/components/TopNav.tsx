import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { SURGICAL_DRUGS_ENCYCLOPEDIA } from '../data/drugsGuide';

export type ActiveTab =
  | 'home'
  | 'study_mode'
  | 'lectures'
  | 'academic_lectures'
  | 'presentations'
  | 'drugs'
  | 'solver'
  | 'classic_exam'
  | 'bank'
  | 'stats';

interface TopNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onStartRandomQuiz: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  onStartRandomQuiz,
  theme,
  onToggleTheme
}) => {
  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'study_mode', label: 'Çalışma Modu' },
    { id: 'lectures', label: 'Konu Anlatımı' },
    { id: 'academic_lectures', label: 'Akademik Kaynaklar' },
    { id: 'presentations', label: 'Sunum & Kartlar' },
    { id: 'drugs', label: `İlaçlar (${SURGICAL_DRUGS_ENCYCLOPEDIA.length})` },
    { id: 'solver', label: 'Soru Çözümü' },
    { id: 'classic_exam', label: 'Klasik Prova' },
    { id: 'bank', label: 'Soru Bankası' },
    { id: 'stats', label: 'İstatistik' }
  ];

  const isDark = theme === 'dark';

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-5 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 gap-y-2.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('home');
          }}
          className="text-base xl:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 rounded order-1"
        >
          Cerrahi Hemşireliği
        </a>

        {/* Zone 3: Theme toggle + primary action */}
        <div className="flex items-center gap-2 shrink-0 order-2 lg:order-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aydınlık temaya geç' : 'Karanlık temaya geç'}
            aria-pressed={isDark}
            title={isDark ? 'Aydınlık Tema' : 'Karanlık Tema'}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            )}
            <span className="hidden 2xl:inline">
              {isDark ? 'Aydınlık' : 'Karanlık'}
            </span>
          </button>

          <button
            type="button"
            onClick={onStartRandomQuiz}
            className="px-3 xl:px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Karışık Sınav
          </button>
        </div>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Ana Menü"
          className="w-full lg:w-auto flex items-center gap-2 xl:gap-3 text-[12px] xl:text-[12.5px] font-medium text-slate-600 overflow-x-auto pb-0.5 lg:pb-0 order-3 lg:order-2 border-t border-slate-100 pt-2 lg:border-t-0 lg:pt-0"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
