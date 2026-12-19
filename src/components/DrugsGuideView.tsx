import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Pill,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Activity,
  Volume2,
  FileDown,
  Sparkles,
  Syringe,
  Eye,
  Moon,
  Sun,
  Smartphone,
  FileText,
  BookOpen
} from 'lucide-react';
import {
  SURGICAL_DRUGS_ENCYCLOPEDIA,
  DRUG_CATEGORY_TABS,
  DRUG_USAGE_SCOPE_TABS,
  DrugCategoryGroup,
  DrugUsageScopeFilter,
  SurgicalDrugItem,
  filterSurgicalDrugs
} from '../data/drugsGuide';
import { PREOP_DRUG_STOPPING_TABLE } from '../data/presentations';
import { ANESTHESIA_ANTIDOTES_TABLE } from '../data/studyGuide';
import {
  downloadDrugsGuidePdf,
  PDF_THEME_PALETTES,
  PdfColorTheme,
  PdfPageFormat
} from '../utils/pdfExportBuilder';
import { SpeakButton } from './SpeakButton';
import { buildDrugSpeechTrack } from '../utils/speechUtils';
import { useSpeech } from '../context/SpeechContext';

interface DrugsGuideViewProps {
  embedded?: boolean;
  initialUsageScope?: DrugUsageScopeFilter;
  initialSearchQuery?: string;
  onOpenOrthoBookPdf?: (page?: number) => void;
}

export const DrugsGuideView: React.FC<DrugsGuideViewProps> = ({
  embedded: _embedded = false,
  initialUsageScope = 'all',
  initialSearchQuery = '',
  onOpenOrthoBookPdf
}) => {
  const [selectedUsageScope, setSelectedUsageScope] =
    useState<DrugUsageScopeFilter>(initialUsageScope);
  useEffect(() => {
    setSelectedUsageScope(initialUsageScope);
  }, [initialUsageScope]);
  const [selectedCategory, setSelectedCategory] = useState<DrugCategoryGroup>('all');
  const [selectedPreOpTag, setSelectedPreOpTag] = useState<
    SurgicalDrugItem['preOpActionTag'] | 'all'
  >('all');
  const [onlyPotassiumAffecting, setOnlyPotassiumAffecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);
  const [activeSection, setActiveSection] = useState<
    'all_sections' | 'cards_only' | 'stopping_table' | 'antidotes_table'
  >('all_sections');

  const [pdfTheme, setPdfTheme] = useState<PdfColorTheme>('warm_sepia');
  const [pdfPageFormat, setPdfPageFormat] = useState<PdfPageFormat>('mobile_phone');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const { testAudioSound } = useSpeech();

  const filteredDrugs = useMemo(() => {
    return filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
      usageScope: selectedUsageScope,
      categoryGroup: selectedCategory,
      preOpActionTag: selectedPreOpTag,
      potassiumOnly: onlyPotassiumAffecting,
      searchQuery
    });
  }, [
    selectedUsageScope,
    selectedCategory,
    selectedPreOpTag,
    onlyPotassiumAffecting,
    searchQuery
  ]);

  const scopeCounts = useMemo(() => {
    return {
      all: SURGICAL_DRUGS_ENCYCLOPEDIA.length,
      vize_vakasi: SURGICAL_DRUGS_ENCYCLOPEDIA.filter(
        (d) => d.usageScope === 'vize_vakasi'
      ).length,
      ortopedi_defteri_ek: SURGICAL_DRUGS_ENCYCLOPEDIA.filter(
        (d) => d.usageScope === 'ortopedi_defteri_ek'
      ).length,
      ortopedi_defteri_tumu: SURGICAL_DRUGS_ENCYCLOPEDIA.filter(
        (d) => d.inOrthopedicsHandbook
      ).length
    };
  }, []);

  const handleDownloadDrugsPdf = async (mode: 'all' | 'filtered' = 'all') => {
    setIsDownloadingPdf(true);
    setPdfNotice(null);
    const themeSuffix =
      pdfTheme === 'night_dark'
        ? '-Gece-Koyu'
        : pdfTheme === 'warm_sepia'
          ? '-Sepya'
          : '-Beyaz';
    const formatSuffix = pdfPageFormat === 'mobile_phone' ? '-Mobil-Telefon' : '-A4';
    const formatLabel =
      pdfPageFormat === 'mobile_phone'
        ? 'Mobil Telefon Okuma Dostu Boyut'
        : 'Standart A4 Boyut';
    try {
      if (mode === 'filtered' && filteredDrugs.length < SURGICAL_DRUGS_ENCYCLOPEDIA.length) {
        const fname = `DEU-Cerrahi-Secili-Ilac-Rehberi-${filteredDrugs.length}-Ilac${formatSuffix}${themeSuffix}.pdf`;
        await downloadDrugsGuidePdf(
          selectedCategory,
          fname,
          pdfTheme,
          filteredDrugs,
          pdfPageFormat
        );
        setPdfNotice(
          `Seçili filtredeki ${filteredDrugs.length} ilaç + kesilme ve antidot tabloları (${formatLabel} · ${PDF_THEME_PALETTES[pdfTheme].shortLabel}) PDF olarak cihazınıza indirildi.`
        );
      } else {
        const fname = `DEU-Cerrahi-ve-Ortopedi-${SURGICAL_DRUGS_ENCYCLOPEDIA.length}-Ilac-Rehberi${formatSuffix}${themeSuffix}.pdf`;
        await downloadDrugsGuidePdf('all', fname, pdfTheme, undefined, pdfPageFormat);
        setPdfNotice(
          `Tüm ${SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlaç (32 Vize Vakası + 28 Ortopedi Defteri Ek İlacı) (${formatLabel} · ${PDF_THEME_PALETTES[pdfTheme].shortLabel}) PDF olarak cihazınıza indirildi.`
        );
      }
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const categoryCounts = useMemo(() => {
    const basePool = filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
      usageScope: selectedUsageScope
    });
    const map: Record<string, number> = {
      all: basePool.length
    };
    for (const tab of DRUG_CATEGORY_TABS) {
      if (tab.id !== 'all') {
        map[tab.id] = basePool.filter((d) => d.categoryGroup === tab.id).length;
      }
    }
    return map;
  }, [selectedUsageScope]);

  const renderUsageScopeBadge = (drug: SurgicalDrugItem) => {
    if (drug.usageScope === 'vize_vakasi') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-950 border border-emerald-300">
          <span>VİZE VAKASINDA KULLANILAN İLAÇ</span>
          {drug.inOrthopedicsHandbook && (
            <span className="text-[10px] font-mono bg-emerald-800 text-white px-1.5 py-0.2 rounded ml-1">
              + ORTOPEDİ DEFTERİ
            </span>
          )}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-950 border border-amber-400">
        <span>ORTOPEDİ DEFTERİ — VAKALARDA KULLANILMAYAN EK İLAÇ</span>
      </span>
    );
  };

  const renderPreOpBadge = (tag: SurgicalDrugItem['preOpActionTag']) => {
    switch (tag) {
      case 'kesilir':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md bg-red-100 text-red-900 border border-red-300">
            <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
            <span>PRE-OP KESİLİR</span>
          </span>
        );
      case 'kesilmez_devam':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md bg-teal-100 text-teal-900 border border-teal-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
            <span>KESİLMEZ / DEVAM EDİLİR</span>
          </span>
        );
      case 'antidot':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md bg-purple-100 text-purple-900 border border-purple-300">
            <ShieldAlert className="w-3.5 h-3.5 text-purple-700" />
            <span>ACİL ANTİDOT / REVERSİYON</span>
          </span>
        );
      case 'postop_veya_acil':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md bg-sky-100 text-sky-900 border border-sky-300">
            <Syringe className="w-3.5 h-3.5 text-sky-700" />
            <span>İNTRA-OP / POST-OP KLİNİK İLAÇ</span>
          </span>
        );
    }
  };

  const renderPotassiumBadge = (kEffect: SurgicalDrugItem['affectsPotassium']) => {
    if (!kEffect || kEffect === 'none') return null;
    if (kEffect === 'falls') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
          <Activity className="w-3.5 h-3.5 text-amber-700" />
          <span>K+ DÜŞÜRÜR (HİPOKALEMİ RİSKİ)</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md bg-rose-100 text-rose-900 border border-rose-300">
        <Activity className="w-3.5 h-3.5 text-rose-700" />
        <span>K+ YÜKSELTİR (HİPERKALEMİ RİSKİ)</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-800">
              Cerrahi Farmakoloji · 6 Vize + 5 Final Vakası (Ampütasyon, Anevrizma, TKP, TDP &amp; Skolyoz) &amp; DEÜ Ortopedi İlaç Defteri
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900">
              Cerrahi ve Ortopedi Kapsamlı İlaç Rehberi ({SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlaç &amp; Ajan)
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
              6 Vize + 5 Final (Ampütasyon O.K., Anevrizma G.Ö. Taslak, TKP M.A., TDP M.Y. Taslak &amp; Skolyoz S.N.Ö. Revizesiz Taslak) Vaka Sunumlarında kullanılan{' '}
              <strong>{scopeCounts.vize_vakasi} vaka ilacı</strong> ile eklediğiniz{' '}
              <strong>18 sayfalık DEÜ Ortopedi ve Travmatoloji Kliniği İlaç Defteri</strong>’nde yer alan fakat vaka sunumlarında kullanılmayan{' '}
              <strong>{scopeCounts.ortopedi_defteri_ek} ek servis ilacı</strong> aşağıda net olarak ayrıştırılmıştır.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            {onOpenOrthoBookPdf ? (
              <button
                type="button"
                onClick={() => onOpenOrthoBookPdf(1)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-amber-800 shrink-0" />
                <span>Orijinal 18 Syf Ortopedi İlaç Defteri PDF’ini Aç</span>
              </button>
            ) : (
              <a
                href="/assets/aistudio/DOC-20261009-WA0002_261116_222538_56a5119f.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-amber-800 shrink-0" />
                <span>Orijinal 18 Syf Ortopedi İlaç Defteri PDF’ini Aç</span>
              </a>
            )}

            <button
              type="button"
              onClick={testAudioSound}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-sky-900 bg-sky-50 hover:bg-sky-100 border border-sky-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-sky-700 shrink-0" />
              <span>Sesi Test Et (Türkçe MP3)</span>
            </button>

            <button
              type="button"
              disabled={isDownloadingPdf}
              onClick={() => handleDownloadDrugsPdf('all')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 rounded-xl transition-colors shadow-xs cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-4 h-4 shrink-0" />
              <span>
                {isDownloadingPdf
                  ? 'İlaç Rehberi PDF Hazırlanıyor...'
                  : `Tüm ${SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlacı PDF İndir (${pdfPageFormat === 'mobile_phone' ? 'Mobil Boyut' : 'A4'})`}
              </span>
            </button>

            {filteredDrugs.length > 0 &&
              filteredDrugs.length < SURGICAL_DRUGS_ENCYCLOPEDIA.length && (
                <button
                  type="button"
                  disabled={isDownloadingPdf}
                  onClick={() => handleDownloadDrugsPdf('filtered')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>
                    Seçili {filteredDrugs.length} İlacı PDF İndir ({pdfPageFormat === 'mobile_phone' ? 'Mobil' : 'A4'})
                  </span>
                </button>
              )}
          </div>
        </div>

        {/* Mobile vs A4 Format + Eye-Comfort PDF Color Theme Bar */}
        <div className="no-print mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {/* Device Size Toggle (Mobile Phone vs A4) */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
              PDF Boyutu:
            </span>
            <button
              type="button"
              onClick={() => setPdfPageFormat('mobile_phone')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                pdfPageFormat === 'mobile_phone'
                  ? 'bg-sky-700 text-white border-sky-700 font-bold shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span>Mobil / Telefon Dostu (Büyük Yazı · Tek Sütun)</span>
            </button>
            <button
              type="button"
              onClick={() => setPdfPageFormat('a4_standard')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                pdfPageFormat === 'a4_standard'
                  ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-2xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Standart A4 (Yazıcı)</span>
            </button>
          </div>

          {/* Eye-Comfort Theme Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
              PDF Teması:
            </span>
            <button
              type="button"
              onClick={() => setPdfTheme('warm_sepia')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                pdfTheme === 'warm_sepia'
                  ? 'bg-amber-100 text-amber-950 border-amber-400 font-bold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-amber-700" />
              <span>Sıcak Sepya (Krem)</span>
            </button>
            <button
              type="button"
              onClick={() => setPdfTheme('night_dark')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                pdfTheme === 'night_dark'
                  ? 'bg-slate-900 text-sky-300 border-slate-900 font-bold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-sky-500" />
              <span>Gece Koyu Modu</span>
            </button>
            <button
              type="button"
              onClick={() => setPdfTheme('classic_white')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                pdfTheme === 'classic_white'
                  ? 'bg-sky-700 text-white border-sky-700 font-bold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Klasik Beyaz</span>
            </button>
          </div>
        </div>

        {pdfNotice && (
          <div
            role="status"
            className="no-print mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-300 px-3.5 py-2 rounded-lg"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{pdfNotice}</span>
          </div>
        )}

        {/* VAKA İÇİ vs. ORTOPEDİ DEFTERİ (VAKA DIŞI) AYRIŞTIRMA SEÇİCİSİ */}
        <div className="no-print mt-5 pt-5 border-t border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
              1. Adım: Vize Vakalarında Kullanılanlar vs. Ortopedi Defteri Vaka Dışı İlaçları Ayrıştır
            </div>
            <span className="text-xs text-slate-500">
              Aktif Görünüm: <strong>{filteredDrugs.length} İlaç</strong> gösteriliyor
            </span>
          </div>

          <div
            role="group"
            aria-label="Vaka Kullanım ve Kaynak Ayrıştırma Filtresi"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3"
          >
            {DRUG_USAGE_SCOPE_TABS.map((scopeTab) => {
              const isSelected = selectedUsageScope === scopeTab.id;
              const count = scopeCounts[scopeTab.id];
              return (
                <button
                  key={scopeTab.id}
                  type="button"
                  onClick={() => {
                    setSelectedUsageScope(scopeTab.id);
                    setSelectedCategory('all');
                  }}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                    isSelected
                      ? 'bg-sky-50/90 border-sky-700 shadow-xs'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {scopeTab.label}
                    </span>
                    <span
                      className={`font-mono tabular-nums text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${
                        isSelected
                          ? 'bg-sky-700 text-white'
                          : 'bg-slate-200 text-slate-800'
                      }`}
                    >
                      {count} İlaç
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {scopeTab.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter & Search Controls */}
      <section className="no-print bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
        {/* Search Input & Section Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="İlaç adı, etken madde veya yan etki ara (örn. Vancotek, Kırmızı Adam, KCL, Fenitoin, Jardiance, Aldolan, Rivoksar)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setActiveSection('all_sections')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeSection === 'all_sections'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tüm Rehber (Kartlar + Tablolar)
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('cards_only')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeSection === 'cards_only'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sadece İlaç Kartları ({filteredDrugs.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('stopping_table')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeSection === 'stopping_table'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pre-Op Kesilme Tablosu (14)
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('antidotes_table')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeSection === 'antidotes_table'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Antidot Tablosu (8)
            </button>
          </div>
        </div>

        {/* Vize Case & Orthopedics Handbook Category Tabs */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            2. Adım: Vize Vakası veya Ortopedi Defteri Farmakolojik Bölümüne Göre Filtrele
          </div>
          <div className="flex flex-wrap gap-2">
            {DRUG_CATEGORY_TABS.map((tab) => {
              const count = categoryCounts[tab.id] ?? 0;
              if (tab.id !== 'all' && count === 0) return null;
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1.5 px-1.5 py-0.5 rounded font-mono text-[11px] ${
                      isSelected
                        ? 'bg-sky-800 text-sky-100'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Clinical Rule Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              Perioperatif Durum:
            </span>
            <button
              type="button"
              onClick={() => setSelectedPreOpTag('all')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                selectedPreOpTag === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Tümü
            </button>
            <button
              type="button"
              onClick={() => setSelectedPreOpTag('kesilir')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                selectedPreOpTag === 'kesilir'
                  ? 'bg-red-700 text-white border-red-700'
                  : 'bg-red-50 text-red-900 border-red-200 hover:bg-red-100'
              }`}
            >
              Pre-Op Kesilenler
            </button>
            <button
              type="button"
              onClick={() => setSelectedPreOpTag('kesilmez_devam')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                selectedPreOpTag === 'kesilmez_devam'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              Kesilmeyen / Sabah Devam Edilenler
            </button>
            <button
              type="button"
              onClick={() => setSelectedPreOpTag('antidot')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                selectedPreOpTag === 'antidot'
                  ? 'bg-purple-700 text-white border-purple-700'
                  : 'bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100'
              }`}
            >
              Acil Antidotlar
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-amber-950 bg-amber-50 border border-amber-300 px-3 py-1.5 rounded-xl cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyPotassiumAffecting}
              onChange={(e) => setOnlyPotassiumAffecting(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-amber-400 text-amber-600"
            />
            <span>Sadece Potasyum (K+) Düzeyini Etkileyen İlaçları Göster</span>
          </label>
        </div>
      </section>

      {/* SECTION 1: Detailed Surgical Drug Encyclopedia Cards */}
      {(activeSection === 'all_sections' || activeSection === 'cards_only') && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Detaylı İlaç Kartları ve Hemşirelik Bakım Rehberi ({filteredDrugs.length} İlaç)
              </h2>
              <p className="text-xs text-slate-600">
                Her ilacın üst kısmında <strong>Vize Vakasında Kullanılan İlaç</strong> mı yoksa <strong>Ortopedi Defteri Vaka Dışı Ek İlaç</strong> mı olduğu belirtilmiştir.
              </p>
            </div>
            {(selectedUsageScope !== 'all' ||
              selectedCategory !== 'all' ||
              selectedPreOpTag !== 'all' ||
              onlyPotassiumAffecting ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedUsageScope('all');
                  setSelectedCategory('all');
                  setSelectedPreOpTag('all');
                  setOnlyPotassiumAffecting(false);
                  setSearchQuery('');
                }}
                className="no-print text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                Filtreleri Temizle (Tüm {SURGICAL_DRUGS_ENCYCLOPEDIA.length} İlacı Göster)
              </button>
            )}
          </div>

          {filteredDrugs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800">
                Arama veya filtre kriterlerinize uygun ilaç bulunamadı.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedUsageScope('all');
                  setSelectedCategory('all');
                  setSelectedPreOpTag('all');
                  setOnlyPotassiumAffecting(false);
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-sky-700 rounded-lg cursor-pointer"
              >
                Tüm İlaçları Göster ({SURGICAL_DRUGS_ENCYCLOPEDIA.length})
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5">
              {filteredDrugs.map((drug, idx) => (
                <article
                  key={drug.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-4 break-inside-avoid"
                >
                  {/* Top Row: Badges + SpeakButton */}
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                          #{idx + 1} · {drug.code}
                        </span>
                        {renderUsageScopeBadge(drug)}
                        {renderPreOpBadge(drug.preOpActionTag)}
                        {renderPotassiumBadge(drug.affectsPotassium)}
                      </div>

                      <h3 className="text-lg md:text-xl font-bold text-slate-900">
                        {drug.tradeName}{' '}
                        <span className="text-slate-600 font-semibold text-base">
                          ({drug.activeIngredient})
                        </span>
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span>
                          <strong>Farmakolojik Grup:</strong> {drug.pharmacologicalGroup}
                        </span>
                        <span>·</span>
                        <span>
                          <strong>Yol ve Doz:</strong>{' '}
                          <span className="font-mono text-slate-900 font-semibold">
                            {drug.routeAndDose}
                          </span>
                        </span>
                        <span>·</span>
                        <span>
                          <strong>Vaka / Kaynak:</strong> {drug.vizeCaseOrSource}
                        </span>
                        {drug.orthopedicsSection && (
                          <>
                            <span>·</span>
                            <span className="text-amber-900 font-medium">
                              <strong>Ortopedi Defteri:</strong> {drug.orthopedicsSection}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="no-print shrink-0">
                      <SpeakButton
                        track={buildDrugSpeechTrack(drug)}
                        label="İlacı Sesli Dinle"
                        variant="primary"
                      />
                    </div>
                  </div>

                  {/* Middle Grid: Indication, Mechanism, Perioperative Rule */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        1. Endikasyon (Neden Kullanılır?)
                      </div>
                      <p className="text-xs md:text-sm text-slate-800 leading-relaxed">
                        {drug.indication}
                      </p>
                    </div>

                    <div className="bg-sky-50/60 border border-sky-200 rounded-xl p-3.5 space-y-1.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-sky-900">
                        2. Etki Mekanizması (Nasıl Çalışır?)
                      </div>
                      <p className="text-xs md:text-sm text-slate-800 leading-relaxed">
                        {drug.mechanismOfAction}
                      </p>
                    </div>

                    <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-950">
                        <Clock className="w-3.5 h-3.5 text-amber-700" />
                        <span>3. Ameliyat Öncesi / Sonrası & Güvenlik Kuralı</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-900 font-medium leading-relaxed">
                        {drug.perioperativeRule}
                      </p>
                    </div>
                  </div>

                  {/* Nursing Interventions & Side Effects */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-7 bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-950">
                        4. Hemşirelik Girişimleri ve Klinik İzlem Kriterleri
                      </div>
                      <ul className="space-y-1.5 text-xs md:text-sm text-slate-800">
                        {drug.nursingInterventions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <span className="font-mono font-bold text-emerald-700 mt-0.5">
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
                      <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-3.5 space-y-1.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-rose-950">
                          5. Yan Etkiler ve Toksisite Bulguları
                        </div>
                        <ul className="list-disc list-inside text-xs md:text-sm text-slate-800 space-y-1">
                          {drug.sideEffects.map((se, idxSe) => (
                            <li key={idxSe}>{se}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-purple-50/70 border border-purple-200 rounded-xl p-3.5 space-y-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-purple-950">
                          6. Antidot & Kritik İlaç Etkileşimi
                        </div>
                        <p className="text-xs md:text-sm text-slate-800 leading-relaxed">
                          {drug.antidoteOrCriticalInteraction}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Exam Tip Footer */}
                  <div className="bg-slate-900 text-slate-100 rounded-xl p-3.5 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-xs md:text-sm leading-relaxed">
                      <span className="font-bold text-amber-300 uppercase tracking-wide mr-1.5">
                        Sınav İpucu (Klasik & Vaka Sorusu):
                      </span>
                      <span>{drug.examQuestionTip}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION 2: Pre-Op Drug & Herbal Stopping Master Table */}
      {(activeSection === 'all_sections' || activeSection === 'stopping_table') && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 break-inside-avoid">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-red-800">
              Ameliyat Öncesi İlaç Yönetimi Tam Tablo
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Pre-Op İlaç ve Bitkisel Ürün Kesilme Süreleri Tablosu ({PREOP_DRUG_STOPPING_TABLE.length} Grup)
            </h2>
            <p className="text-xs text-slate-600">
              Klasik sınavda ve vaka sorularında en sık sorulan “Hangi ilaç ameliyattan kaç gün önce kesilir, hangisine sabah yudum suyla devam edilir?” özet tablosu.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3 font-semibold">İlaç Grubu / Kategori</th>
                  <th className="p-3 font-semibold">Örnek İlaçlar / Ürünler</th>
                  <th className="p-3 font-semibold">Ne Zaman Kesilir? / Kural</th>
                  <th className="p-3 font-semibold">Klinik Risk & Hemşirelik Gerekçesi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PREOP_DRUG_STOPPING_TABLE.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'}
                  >
                    <td className="p-3 font-bold text-slate-900">
                      {row.categoryOrAgent}
                    </td>
                    <td className="p-3 font-mono text-xs text-sky-900 font-semibold">
                      {row.examples}
                    </td>
                    <td className="p-3 font-bold text-red-800 bg-red-50/30">
                      {row.stopTimingOrRule}
                    </td>
                    <td className="p-3 text-slate-800 leading-relaxed">
                      {row.clinicalReason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION 3: Anesthesia & Emergency Antidotes Table */}
      {(activeSection === 'all_sections' || activeSection === 'antidotes_table') && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 break-inside-avoid">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-900">
              Toksikoloji & Anestezi Acil Antidotlar
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Cerrahi ve Anesteziye Özgü Acil Antidot / Reversiyon Tablosu ({ANESTHESIA_ANTIDOTES_TABLE.length} Eşleşme)
            </h2>
            <p className="text-xs text-slate-600">
              PACU (Ayılma Ünitesi), Ameliyathane ve Servis takibinde solunum depresyonu, kanama veya malign hipertermi geliştiğinde uygulanan spesifik antidotlar.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3 font-semibold">Toksik Durum / Komplikasyon</th>
                  <th className="p-3 font-semibold">Sorumlu İlaç / Ajanlar</th>
                  <th className="p-3 font-semibold">Spesifik Antidot / Reversiyon</th>
                  <th className="p-3 font-semibold">Hemşirelik İzlemi ve Klinik Not</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ANESTHESIA_ANTIDOTES_TABLE.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'}
                  >
                    <td className="p-3 font-bold text-slate-900">
                      {row.drugGroupOrCondition}
                    </td>
                    <td className="p-3 font-mono text-xs text-slate-700">
                      {row.agents}
                    </td>
                    <td className="p-3 font-mono font-bold text-purple-900 bg-purple-50/40">
                      {row.specificAntidote}
                    </td>
                    <td className="p-3 text-slate-800 leading-relaxed">
                      {row.nursingNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
