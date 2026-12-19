import React from 'react';
import { X, FileText, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

export const ORTHOPEDICS_DRUG_BOOK_PDF_URL =
  '/assets/aistudio/DOC-20261009-WA0002_261116_222538_56a5119f.pdf';
export const AMPUTATION_FINAL_PDF_URL =
  '/assets/aistudio/Amputasyon_ge_iren_hastan_n_hem_irelik_bak_m__vaka_sunumu_b06c09d0.pdf';
export const ANEURYSM_FINAL_PDF_URL =
  '/assets/aistudio/Sunum_S_ablon_u_b014ed72.pdf';
export const TKP_FINAL_PDF_URL =
  '/assets/aistudio/Total_kal_a_protezi_vaka_sunumu_135393d3.pdf';
export const TDP_FINAL_PDF_URL =
  '/assets/aistudio/tdp_24a0fbbe.pdf';
export const SKOLYOZ_FINAL_PDF_URL =
  '/assets/aistudio/skolyozpdf_261217_061826_d5e9f5f9.pdf';

interface PdfViewerModalProps {
  isOpen: boolean;
  page: number;
  title?: string;
  availablePages?: number[];
  pdfFileUrl?: string;
  totalPages?: number;
  onClose: () => void;
  onChangePage: (page: number) => void;
}

const ORTHOPEDICS_DRUG_BOOK_PAGES = [
  { page: 1, label: 's. 1 · Bölüm 1: Analjezik & NSAİİ' },
  { page: 4, label: 's. 4 · Bölüm 2: Antibiyotikler' },
  { page: 8, label: 's. 8 · Bölüm 3: Antikoagülanlar' },
  { page: 10, label: 's. 10 · Bölüm 4: Elektrolit & Acil' },
  { page: 12, label: 's. 12 · Bölüm 5 & 6: Endokrin & GİS' },
  { page: 13, label: 's. 13 · Bölüm 7: Kardiyovasküler' },
  { page: 15, label: 's. 15 · Bölüm 8: Enteral Nütrisyon' },
  { page: 16, label: 's. 16 · Bölüm 9: Nöropsikiyatri' },
  { page: 17, label: 's. 17 · Bölüm 10: Solunum & Steroid' },
  { page: 18, label: 's. 18 · Bölüm 11: Topikal Onarıcılar' }
];

const AMPUTATION_FINAL_PAGES = [
  { page: 1, label: 's. 1 · Kapak & Ekip' },
  { page: 4, label: 's. 4 · Hasta O.K. & ASY Öykü' },
  { page: 20, label: 's. 20 · Beck Anksiyete & Ölçekler' },
  { page: 27, label: 's. 27 · MESS=9 & Patofizyoloji' },
  { page: 32, label: 's. 32 · 6P & Pre-Op Tanılar' },
  { page: 43, label: 's. 43 · Seviyeler & Ameliyat Notu' },
  { page: 61, label: 's. 61 · Post-Op Seyir & DEÜ NVT' },
  { page: 66, label: 's. 66 · 16 İlaç & LH Kararları' },
  { page: 87, label: 's. 87 · Komplikasyon & Bakım Planı' },
  { page: 100, label: 's. 100 · Taburculuk & 8 Sargı' }
];

const ANEURYSM_FINAL_PAGES = [
  { page: 1, label: 's. 1 · Kapak (Taslak)' },
  { page: 7, label: 's. 7 · Hasta G.Ö. & Soygeçmiş' },
  { page: 29, label: 's. 29 · BTA & RAA Tanı' },
  { page: 30, label: 's. 30 · Anevrizma Tipleri & Laplace' },
  { page: 36, label: 's. 36 · FMD (İnci Dizisi)' },
  { page: 44, label: 's. 44 · Klinik Bulgular & Rüptür' },
  { page: 47, label: 's. 47 · EVAR vs Açık Cerrahi' },
  { page: 56, label: 's. 56 · Pre-Op Hazırlık' },
  { page: 61, label: 's. 61 · Pre-Op Tanılar' },
  { page: 68, label: 's. 68 · İntra-Op Pozisyon & Klempleme' },
  { page: 76, label: 's. 76 · Post-Op İzlem & Komplikasyon' },
  { page: 83, label: 's. 83 · İlaçlar (Arlec/Fludex/Kardozin)' },
  { page: 92, label: 's. 92 · Post-Op Tanılar (Taslak)' }
];

const TKP_FINAL_PAGES = [
  { page: 1, label: 's. 1 · Kapak & Ekip' },
  { page: 5, label: 's. 5 · Hasta M.A. (79/E)' },
  { page: 8, label: 's. 8 · Düzenli İlaçlar (BPH/Şizofreni)' },
  { page: 15, label: 's. 15 · Kan Gazı & Lab' },
  { page: 26, label: 's. 26 · Anatomi & Femur Kırıkları' },
  { page: 38, label: 's. 38 · Parsiyel Protez X-Ray' },
  { page: 44, label: 's. 44 · Pre-Op Bakım Planları' },
  { page: 49, label: 's. 49 · Yağ Embolisi Riski (KD IV)' },
  { page: 51, label: 's. 51 · Antibiyotik Profilaksisi' },
  { page: 55, label: 's. 55 · Ameliyat Notu & PACU' },
  { page: 66, label: 's. 66 · DEÜ 5 Günlük NVT' },
  { page: 68, label: 's. 68 · Post-Op İlaçlar' },
  { page: 79, label: 's. 79 · Post-Op Bakım Planları' },
  { page: 86, label: 's. 86 · DVT/VTE & ICM-VTE 2022' },
  { page: 92, label: 's. 92 · Taburculuk & Dislokasyon' },
  { page: 101, label: 's. 101 · İşe Dönüş & ERAS' },
  { page: 108, label: 's. 108 · Taburculuk Kanıtı' },
  { page: 111, label: 's. 111 · Blooket (17 Soru)' }
];

const TDP_FINAL_PAGES = [
  { page: 1, label: 's. 1 · Kapak (Taslak)' },
  { page: 6, label: 's. 6 · Hasta M.Y. & Cushing/HT' },
  { page: 14, label: 's. 14 · Pre-Op NVT & Ölçekler' },
  { page: 21, label: 's. 21 · Pre-Op Lab (Glukoz/CRP/Kr)' },
  { page: 24, label: 's. 24 · Düzenli İlaçlar (Beloc/Triplixam)' },
  { page: 29, label: 's. 29 · Profilaksi (Cezol/Vancotek)' },
  { page: 34, label: 's. 34 · Diz Anatomisi & Screw-Home' },
  { page: 49, label: 's. 49 · Kellgren–Lawrence & TDP' },
  { page: 60, label: 's. 60 · Pre-Op Bakım Planları & ERAS' },
  { page: 67, label: 's. 67 · Ameliyat Notu (Transamin) & PACU' },
  { page: 74, label: 's. 74 · Foley <24 sa & HT (186/108)' },
  { page: 77, label: 's. 77 · 8. Saat Mobilizasyon (RCT)' },
  { page: 86, label: 's. 86 · Post-Op İlaçlar' },
  { page: 96, label: 's. 96 · Post-Op Bakım Planları & NVT' },
  { page: 104, label: 's. 104 · Taburculuk & Popliteal Yasağı' },
  { page: 114, label: 's. 114 · 5 Ev Egzersizi & Yara' }
];

const SKOLYOZ_FINAL_PAGES = [
  { page: 1, label: 's. 1 · Kapak (Revizesiz Taslak)' },
  { page: 5, label: 's. 5 · Hasta S.N.Ö. & Öykü' },
  { page: 14, label: 's. 14 · Harizmi II & Ölçekler' },
  { page: 22, label: 's. 22 · Omurga & Konjenital Skolyoz' },
  { page: 31, label: 's. 31 · %90 Ek Anomaliler & MR' },
  { page: 33, label: 's. 33 · İlerleme Şiddeti (14°/yıl)' },
  { page: 38, label: 's. 38 · Pre-Op NANDA Tanıları (6)' },
  { page: 45, label: 's. 45 · Kaya 2025 CAE Önleme' },
  { page: 48, label: 's. 48 · Ameliyat Notu (3 İşlem) & PACU' },
  { page: 57, label: 's. 57 · Post-Op NVT & Harizmi II (18p)' },
  { page: 61, label: 's. 61 · AKG (pO₂ 72,6) & Hemogram (Hgb 9,6)' },
  { page: 63, label: 's. 63 · Post-Op İlaçlar (Granitron/Enox/Rodinac)' },
  { page: 73, label: 's. 73 · Post-Op Bakım Planları (10)' },
  { page: 84, label: 's. 84 · 4 Komplikasyon Grubu & Kanıtlar' },
  { page: 90, label: 's. 90 · 4 Dönem İyileşme & BLT (6–12 Hf)' },
  { page: 103, label: 's. 103 · Egzersizler & Yasaklar' }
];

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  isOpen,
  page,
  title,
  availablePages = [],
  pdfFileUrl = ORTHOPEDICS_DRUG_BOOK_PDF_URL,
  totalPages = 18,
  onClose,
  onChangePage
}) => {
  if (!isOpen) return null;

  const isOrthoDrugBook = pdfFileUrl.includes('DOC-20261009-WA0002');
  const isAmputationFinalPdf = pdfFileUrl.includes('Amputasyon_ge_iren');
  const isAneurysmFinalPdf = pdfFileUrl.includes('Sunum_S_ablon_u');
  const isTkpFinalPdf = pdfFileUrl.includes('Total_kal_a_protezi');
  const isTdpFinalPdf = pdfFileUrl.includes('tdp_24a0fbbe');
  const isSkolyozFinalPdf = pdfFileUrl.includes('skolyozpdf_261217');
  const maxPages = isOrthoDrugBook
    ? 18
    : isAmputationFinalPdf
      ? 107
      : isTkpFinalPdf
        ? 113
        : isTdpFinalPdf
          ? 124
          : isSkolyozFinalPdf
            ? 113
            : isAneurysmFinalPdf
              ? 99
              : totalPages;
  const pdfUrl = `${pdfFileUrl}#page=${page}`;
  const quickPages = isOrthoDrugBook
    ? ORTHOPEDICS_DRUG_BOOK_PAGES
    : isAmputationFinalPdf
      ? AMPUTATION_FINAL_PAGES
      : isAneurysmFinalPdf
        ? ANEURYSM_FINAL_PAGES
        : isTkpFinalPdf
          ? TKP_FINAL_PAGES
          : isTdpFinalPdf
            ? TDP_FINAL_PAGES
            : isSkolyozFinalPdf
              ? SKOLYOZ_FINAL_PAGES
              : ORTHOPEDICS_DRUG_BOOK_PAGES;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || `PDF Görüntüleyici Sayfa ${page}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-sky-700 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 truncate">
                {title || 'Cerrahi Hemşireliği Kaynak PDF'}
              </h2>
              <p className="text-xs text-slate-500 font-mono tabular-nums">
                Sayfa {page} / {maxPages} · Dokuz Eylül Üniversitesi Hemşirelik Fakültesi Arşivi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangePage(Math.max(1, page - 1))}
              disabled={page <= 1}
              aria-label="Önceki Sayfa"
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono tabular-nums px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-800">
              s. {page}
            </span>
            <button
              type="button"
              onClick={() => onChangePage(Math.min(maxPages, page + 1))}
              disabled={page >= maxPages}
              aria-label="Sonraki Sayfa"
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <span>Yeni Sekmede Aç</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="PDF Görüntüleyiciyi Kapat"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Page Jump Bar */}
        <div className="px-5 py-2.5 bg-white border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
          {availablePages.length > 0 &&
            !isAmputationFinalPdf &&
            !isAneurysmFinalPdf &&
            !isTkpFinalPdf &&
            !isTdpFinalPdf &&
            !isSkolyozFinalPdf && (
            <div className="flex items-center gap-1.5 pr-3 border-r border-slate-200 shrink-0">
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                İlgili Sayfalar:
              </span>
              {availablePages.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onChangePage(p)}
                  className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors whitespace-nowrap ${
                    page === p
                      ? 'bg-sky-700 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Sayfa {p}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs text-slate-500 whitespace-nowrap">
              {isOrthoDrugBook
                ? 'Bölüm Sayfaları:'
                : isAmputationFinalPdf
                  ? 'Amputasyon Slayt Bölümleri:'
                  : isTkpFinalPdf
                    ? 'TKP Slayt Bölümleri (113 Syf):'
                    : isTdpFinalPdf
                      ? 'TDP Slayt Bölümleri (Taslak):'
                      : isSkolyozFinalPdf
                        ? 'Skolyoz Slayt Bölümleri (Revizesiz Taslak):'
                        : 'Anevrizma Slayt Bölümleri (Taslak):'}
            </span>
            {quickPages.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onChangePage(item.page)}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                  page === item.page
                    ? 'bg-slate-900 text-white font-medium'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* PDF Embed */}
        <div className="flex-1 bg-slate-100 relative">
          <iframe
            key={`${pdfFileUrl}-${page}`}
            src={pdfUrl}
            title={`PDF Görüntüleyici Sayfa ${page}`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
