import { CATEGORIES, EXAM_QUESTIONS } from '../data/questions';
import {
  ORTHOPEDIC_NVT_PARAMETERS_TABLE,
  PREOP_DRUG_STOPPING_TABLE,
  PRESENTATION_MODULES
} from '../data/presentations';
import {
  ANESTHESIA_ANTIDOTES_TABLE,
  ANESTHESIA_COMPLICATIONS,
  CATEGORY_TOPIC_GUIDES,
  CLASSIC_EXAM_5_AXIS_FORMULA,
  CLASSIC_NANDA_TEMPLATES,
  CRITICAL_NUMBERS_TABLE,
  POSTOP_FEVER_TIMELINE_5W,
  VIZE_POSTOP_COMPLICATIONS
} from '../data/studyGuide';
import { CategoryId, QuestionSourceType } from '../types/exam';
import {
  DRUG_CATEGORY_TABS,
  DrugCategoryGroup,
  DrugUsageScopeFilter,
  filterSurgicalDrugs,
  SURGICAL_DRUGS_ENCYCLOPEDIA,
  SurgicalDrugItem
} from '../data/drugsGuide';
import { LECTURE_CHAPTERS, LectureChapter } from '../data/lectures';
import {
  ACADEMIC_LECTURE_WEEKS,
  ACADEMIC_SOURCE_TYPE_LABELS
} from '../data/academicLectures';
import { AcademicLectureWeek } from '../types/academicLecture';
import { CLASSIC_EXAM_CASES } from '../data/classicExamCases';
import {
  ClassicExamCase,
  ClassicExamPdfAnswerMode,
  ClassicExamPdfScope
} from '../types/classicExam';
import { getClassicCaseMaxPoints } from './classicExamLogic';

export type PdfColorTheme = 'classic_white' | 'warm_sepia' | 'night_dark';

export interface PdfThemePalette {
  id: PdfColorTheme;
  label: string;
  shortLabel: string;
  badgeText: string;
  description: string;
  pageBg: string;
  bodyText: string;
  mutedText: string;
  facultyHeader: string;
  docTitle: string;
  sectionHeaderBg: string;
  sectionHeaderText: string;
  subHeader: string;
  cardTitle: string;
  highlightNumbers: string;
  dangerNote: string;
  tableHeaderBg: string;
  tableHeaderText: string;
  tableAltRowBg: string;
  tableBorder: string;
  dividerLine: string;
}

export const PDF_THEME_PALETTES: Record<PdfColorTheme, PdfThemePalette> = {
  classic_white: {
    id: 'classic_white',
    label: 'Klasik Beyaz (Gündüz & Yazıcı Modu)',
    shortLabel: 'Klasik Beyaz',
    badgeText: 'YAZICI DOSTU',
    description:
      'Standart beyaz A4 kağıt üzerine koyu lacivert-siyah metin. Fiziksel yazıcıdan çıktı almak ve gündüz çalışmak için uygundur.',
    pageBg: '#ffffff',
    bodyText: '#0f172a',
    mutedText: '#475569',
    facultyHeader: '#0369a1',
    docTitle: '#0f172a',
    sectionHeaderBg: '#0f172a',
    sectionHeaderText: '#ffffff',
    subHeader: '#0369a1',
    cardTitle: '#0f172a',
    highlightNumbers: '#92400e',
    dangerNote: '#991b1b',
    tableHeaderBg: '#f1f5f9',
    tableHeaderText: '#0f172a',
    tableAltRowBg: '#f8fafc',
    tableBorder: '#cbd5e1',
    dividerLine: '#0369a1'
  },
  warm_sepia: {
    id: 'warm_sepia',
    label: 'Sıcak Sepya / Kitap Kağıdı (Göz Yormayan Mod)',
    shortLabel: 'Sıcak Sepya (Göz Dostu)',
    badgeText: 'GÖZ YORMAYAN KREM',
    description:
      'Beyaz parlamayı kesen sıcak krem-sepya kitap kağıdı (#FBF5E6) üzerine yumuşak kahve-antrasit metin. Tablet, iPad ve bilgisayarda uzun süre okurken gözleri dinlendirir.',
    pageBg: '#fbf5e6',
    bodyText: '#2c221e',
    mutedText: '#5c4d42',
    facultyHeader: '#854d0e',
    docTitle: '#1f1612',
    sectionHeaderBg: '#452c1e',
    sectionHeaderText: '#fef3c7',
    subHeader: '#9a3412',
    cardTitle: '#2c221e',
    highlightNumbers: '#92400e',
    dangerNote: '#991b1b',
    tableHeaderBg: '#efe4c8',
    tableHeaderText: '#2c221e',
    tableAltRowBg: '#f6eed8',
    tableBorder: '#d6c7a7',
    dividerLine: '#9a3412'
  },
  night_dark: {
    id: 'night_dark',
    label: 'Gece Koyu Modu (Karanlıkta Sıfır Parlama)',
    shortLabel: 'Gece Koyu Modu',
    badgeText: 'GECE ÇALIŞMA MODU',
    description:
      'Gece vakti beyaz ekran ışığını tamamen ortadan kaldıran koyu arduvaz-lacivert (#0F172A) sayfa zemini ve göz yormayan yumuşak fildişi-gri metin.',
    pageBg: '#0f172a',
    bodyText: '#e2e8f0',
    mutedText: '#94a3b8',
    facultyHeader: '#38bdf8',
    docTitle: '#f8fafc',
    sectionHeaderBg: '#1e293b',
    sectionHeaderText: '#38bdf8',
    subHeader: '#38bdf8',
    cardTitle: '#f1f5f9',
    highlightNumbers: '#fbbf24',
    dangerNote: '#fca5a5',
    tableHeaderBg: '#1e293b',
    tableHeaderText: '#38bdf8',
    tableAltRowBg: '#162032',
    tableBorder: '#334155',
    dividerLine: '#38bdf8'
  }
};

export type PdfPageFormat = 'mobile_phone' | 'a4_standard';

export interface PdfExportOptions {
  categoryFilter: CategoryId | 'all';
  questionSourceFilter: QuestionSourceType | 'all';
  include5AxisAndNanda: boolean;
  includePostOpAndAnesthesia: boolean;
  includeCategoryTopics: boolean;
  includeCriticalNumbers: boolean;
  includeVizeAndDrugs: boolean;
  includeQuestionsAndRubrics: boolean;
  colorTheme?: PdfColorTheme;
  pageFormat?: PdfPageFormat;
}

export const DEFAULT_PDF_EXPORT_OPTIONS: PdfExportOptions = {
  categoryFilter: 'all',
  questionSourceFilter: 'all',
  include5AxisAndNanda: true,
  includePostOpAndAnesthesia: true,
  includeCategoryTopics: true,
  includeCriticalNumbers: true,
  includeVizeAndDrugs: true,
  includeQuestionsAndRubrics: true,
  colorTheme: 'warm_sepia',
  pageFormat: 'mobile_phone'
};

function createThemeTableLayout(palette: PdfThemePalette) {
  return {
    hLineWidth: (i: number, node: any) =>
      i === 0 || i === 1 || i === node.table.body.length ? 1 : 0.5,
    vLineWidth: () => 0,
    hLineColor: () => palette.tableBorder,
    paddingLeft: () => 5,
    paddingRight: () => 5,
    paddingTop: () => 4,
    paddingBottom: () => 4,
    fillColor: (rowIndex: number) => {
      if (rowIndex === 0) return palette.tableHeaderBg;
      return rowIndex % 2 === 1 ? palette.tableAltRowBg : palette.pageBg;
    }
  };
}

function deepClonePdfNode(node: any): any {
  if (Array.isArray(node)) {
    return node.map(deepClonePdfNode);
  }
  if (node && typeof node === 'object') {
    const out: Record<string, any> = {};
    for (const key of Object.keys(node)) {
      out[key] = deepClonePdfNode(node[key]);
    }
    return out;
  }
  return node;
}

/**
 * Converts wide A4 multi-column tables and canvas divider lines into smartphone-friendly
 * vertical stacked single-column cards so reading on a phone screen requires zero horizontal scrolling.
 */
function adaptContentForMobilePhone(nodes: any[], palette: PdfThemePalette): any[] {
  const tableLayout = createThemeTableLayout(palette);
  const result: any[] = [];

  for (const node of nodes) {
    if (!node || typeof node !== 'object') {
      result.push(node);
      continue;
    }

    // Clamp horizontal canvas divider line to mobile width (332pt)
    if (Array.isArray(node.canvas)) {
      result.push({
        ...node,
        canvas: node.canvas.map((c: any) =>
          c.type === 'line' ? { ...c, x2: Math.min(c.x2 ?? 332, 332) } : c
        )
      });
      continue;
    }

    // Convert multi-column tables into mobile-friendly stacked single-column cards
    if (node.table && Array.isArray(node.table.body)) {
      const body: any[][] = node.table.body;
      const headerRows: number = node.table.headerRows ?? 0;

      if (headerRows === 0 && body.length > 0 && body[0].length === 2) {
        // 2-column key-value drug card table -> stack label above value in 100% width
        const mobileRows: any[][] = body.map((row) => [
          {
            stack: [
              {
                ...(typeof row[0] === 'object' ? row[0] : { text: String(row[0]) }),
                style: 'tableCellBold',
                margin: [0, 0, 0, 2]
              },
              typeof row[1] === 'object' ? row[1] : { text: String(row[1]), style: 'tableCell' }
            ],
            margin: [0, 2, 0, 2]
          }
        ]);
        result.push({
          table: {
            headerRows: 0,
            widths: ['*'],
            body: mobileRows
          },
          layout: tableLayout,
          margin: node.margin ?? [0, 0, 0, 8]
        });
        continue;
      }

      if (headerRows >= 1 && body.length > 1 && body[0].length >= 3) {
        const headers = body[0].map((h: any) =>
          typeof h === 'object' && h.text ? String(h.text) : String(h)
        );
        const dataRows = body.slice(1);
        const mobileCardRows: any[][] = dataRows.map((row, rIdx) => {
          const stackItems: any[] = [];
          row.forEach((cell: any, cIdx: number) => {
            const headerLabel = headers[cIdx] ?? `Alan ${cIdx + 1}`;
            const cellText =
              typeof cell === 'object' && cell !== null && 'text' in cell
                ? cell.text
                : String(cell ?? '');
            const cellStyle =
              typeof cell === 'object' && cell !== null && cell.style
                ? cell.style
                : cIdx === 0
                  ? 'tableCellBold'
                  : 'tableCell';
            stackItems.push({
              text: [
                {
                  text: `${cIdx === 0 ? `#${rIdx + 1} ` : ''}${headerLabel}: `,
                  style: 'tableCellBold'
                },
                {
                  text: cellText,
                  style: cellStyle
                }
              ],
              margin: [0, 1.5, 0, 1.5]
            });
          });
          return [{ stack: stackItems, margin: [0, 2, 0, 2] }];
        });

        result.push({
          table: {
            headerRows: 0,
            widths: ['*'],
            body: mobileCardRows
          },
          layout: tableLayout,
          margin: node.margin ?? [0, 0, 0, 10]
        });
        continue;
      }
    }

    result.push(node);
  }

  return result;
}

export function buildStudyGuidePdfDefinition(options: PdfExportOptions): any {
  const themeKey: PdfColorTheme = options.colorTheme ?? 'classic_white';
  const pageFormat: PdfPageFormat = options.pageFormat ?? 'a4_standard';
  const isMobile = pageFormat === 'mobile_phone';
  const palette = PDF_THEME_PALETTES[themeKey] ?? PDF_THEME_PALETTES.classic_white;
  const tableLayout = createThemeTableLayout(palette);

  const content: any[] = [];
  const selectedCategoryName =
    options.categoryFilter === 'all'
      ? 'Tüm Cerrahi Kategorileri (6 Kategori Tam Tekrar)'
      : CATEGORIES.find((c) => c.id === options.categoryFilter)?.name ?? 'Cerrahi';

  // Document Cover / Title Banner
  content.push(
    {
      text: `DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · [${palette.badgeText}]`,
      style: 'facultyHeader'
    },
    {
      text: 'CERRAHİ HASTALIKLARI HEMŞİRELİĞİ — GENEL TEKRAR VE KLASİK SINAV EL KİTABI',
      style: 'docTitle'
    },
    {
      text: `Kapsam: ${selectedCategoryName} · Çıkma İhtimali Yüksek Sorular & Rubrikleri, Vize/Final Sunumları, Post-Op ve Anestezi Komplikasyonları`,
      style: 'docSubtitle',
      margin: [0, 2, 0, 12]
    },
    {
      canvas: [
        {
          type: 'line',
          x1: 0,
          y1: 0,
          x2: 515,
          y2: 0,
          lineWidth: 1.5,
          lineColor: palette.dividerLine
        }
      ],
      margin: [0, 0, 0, 14]
    }
  );

  // SECTION 1: 5-AXIS FORMULA & NANDA TEMPLATES
  if (options.include5AxisAndNanda) {
    content.push({
      text: 'BÖLÜM 1: KLASİK SINAVDA TAM PUAN ALMA FORMÜLÜ (5 EKSENLİ RUBRİK İSKELETİ & NANDA ŞABLONLARI)',
      style: 'sectionHeader'
    });

    CLASSIC_EXAM_5_AXIS_FORMULA.forEach((axis) => {
      content.push(
        {
          text: `Eksen ${axis.step} — ${axis.title}`,
          style: 'subHeader',
          margin: [0, 6, 0, 2]
        },
        {
          text: axis.description,
          style: 'bodyItalic',
          margin: [0, 0, 0, 3]
        },
        {
          ul: [...axis.examples],
          style: 'listText',
          margin: [0, 0, 0, 6]
        }
      );
    });

    content.push({
      text: 'En Sık Sorulan 6 Hemşirelik Tanısı (NANDA) İçin Kurtarıcı Tam Puan Cümleleri',
      style: 'subHeader',
      margin: [0, 10, 0, 6]
    });

    CLASSIC_NANDA_TEMPLATES.forEach((tpl) => {
      content.push(
        {
          text: tpl.diagnosisTitle,
          style: 'cardTitle',
          margin: [0, 6, 0, 2]
        },
        {
          text: `Soru Kalıbı: ${tpl.whenAsked} | Hedef: ${tpl.targetOutcome}`,
          style: 'smallMeta',
          margin: [0, 0, 0, 3]
        },
        {
          ol: [...tpl.mustWriteSentences],
          style: 'listText',
          margin: [0, 0, 0, 3]
        },
        {
          text: `Kritik Sayısal Sınırlar: ${tpl.criticalNumbers.join('  |  ')}`,
          style: 'highlightNumbers',
          margin: [0, 0, 0, 2]
        },
        {
          text: `Sınavda Puan Kaybettiren Hata: ${tpl.commonMistakeToAvoid}`,
          style: 'dangerNote',
          margin: [0, 0, 0, 6]
        }
      );
    });
  }

  // SECTION 2: POST-OP COMPLICATIONS (5W + 5 VIZE TOPICS) & ANESTHESIA COMPLICATIONS
  if (options.includePostOpAndAnesthesia) {
    content.push({
      text: 'BÖLÜM 2: POST-OP KOMPLİKASYONLAR (5W KURALI & VİZE KONULARI) VE ANESTEZİYE ÖZGÜ KOMPLİKASYONLAR',
      style: 'sectionHeader',
      pageBreak: content.length > 5 ? 'before' : undefined
    });

    content.push({
      text: '2.A — Postoperatif Ateş ve Komplikasyonların Gelişim Gününe Göre Ayırıcı Tanısı (5W Kuralı)',
      style: 'subHeader',
      margin: [0, 4, 0, 6]
    });

    content.push({
      table: {
        headerRows: 1,
        widths: [85, 85, 105, 110, '*'],
        body: [
          [
            { text: 'Zaman Dilimi', style: 'tableHeader' },
            { text: '5W Kodu', style: 'tableHeader' },
            { text: 'En Sık Neden', style: 'tableHeader' },
            { text: 'Klinik Bulgular', style: 'tableHeader' },
            { text: 'Hemşirelik Girişimi', style: 'tableHeader' }
          ],
          ...POSTOP_FEVER_TIMELINE_5W.map((row) => [
            { text: row.period, style: 'tableCellBold' },
            { text: row.wCode, style: 'tableCell' },
            { text: row.primaryCause, style: 'tableCellBold' },
            { text: row.clinicalSigns, style: 'tableCell' },
            { text: row.nursingInterventions, style: 'tableCell' }
          ])
        ]
      },
      layout: tableLayout,
      margin: [0, 0, 0, 12]
    });

    const filteredVizeComps =
      options.categoryFilter === 'all'
        ? VIZE_POSTOP_COMPLICATIONS
        : VIZE_POSTOP_COMPLICATIONS.filter((g) => g.categoryId === options.categoryFilter);

    if (filteredVizeComps.length > 0) {
      content.push({
        text: '2.B — Vize ve Final Konularına Dahil Olan Cerrahilerin Spesifik Post-Op Komplikasyonları',
        style: 'subHeader',
        margin: [0, 6, 0, 6]
      });

      filteredVizeComps.forEach((grp) => {
        content.push(
          {
            text: `${grp.topicTitle} (${grp.caseReference})`,
            style: 'cardTitle',
            margin: [0, 6, 0, 4]
          },
          {
            table: {
              headerRows: 1,
              widths: [110, 110, 135, '*'],
              body: [
                [
                  { text: 'Komplikasyon', style: 'tableHeader' },
                  { text: 'Zaman ve Neden', style: 'tableHeader' },
                  { text: 'Klinik Bulgular', style: 'tableHeader' },
                  { text: 'Hemşirelik Yönetimi', style: 'tableHeader' }
                ],
                ...grp.complications.map((c) => [
                  { text: c.name, style: 'tableCellBold' },
                  { text: c.timingAndCause, style: 'tableCell' },
                  { text: c.clinicalFindings, style: 'tableCell' },
                  { text: c.nursingManagement, style: 'tableCell' }
                ])
              ]
            },
            layout: tableLayout,
            margin: [0, 0, 0, 10]
          }
        );
      });
    }

    content.push({
      text: '2.C — Anesteziye Özgü Komplikasyonlar (Genel, Malign Hipertermi, Spinal/Epidural, LAST ve PACU)',
      style: 'subHeader',
      margin: [0, 8, 0, 6]
    });

    ANESTHESIA_COMPLICATIONS.forEach((sec) => {
      content.push(
        {
          text: sec.title,
          style: 'cardTitle',
          margin: [0, 6, 0, 4]
        },
        {
          table: {
            headerRows: 1,
            widths: [105, 115, 135, '*'],
            body: [
              [
                { text: 'Komplikasyon', style: 'tableHeader' },
                { text: 'Tetikleyici / Mekanizma', style: 'tableHeader' },
                { text: 'Erken ve Klasik Bulgular', style: 'tableHeader' },
                { text: 'Acil Müdahale ve Bakım', style: 'tableHeader' }
              ],
              ...sec.items.map((item) => [
                { text: item.complication, style: 'tableCellBold' },
                { text: item.triggerOrMechanism, style: 'tableCell' },
                { text: item.earlyAndClassicSigns, style: 'tableCell' },
                { text: item.emergencyAndNursingAction, style: 'tableCell' }
              ])
            ]
          },
          layout: tableLayout,
          margin: [0, 0, 0, 10]
        }
      );
    });

    content.push({
      text: '2.D — Anestezi ve Cerrahi Acillerde Spesifik Antidotlar (Panzehirler) Tablosu',
      style: 'subHeader',
      margin: [0, 6, 0, 6]
    });

    content.push({
      table: {
        headerRows: 1,
        widths: [120, 120, 120, '*'],
        body: [
          [
            { text: 'Klinik Durum / İlaç Grubu', style: 'tableHeader' },
            { text: 'Tetikleyici İlaçlar', style: 'tableHeader' },
            { text: 'Spesifik Antidot', style: 'tableHeader' },
            { text: 'Hemşirelik ve Sınav Notu', style: 'tableHeader' }
          ],
          ...ANESTHESIA_ANTIDOTES_TABLE.map((row) => [
            { text: row.drugGroupOrCondition, style: 'tableCellBold' },
            { text: row.agents, style: 'tableCell' },
            { text: row.specificAntidote, style: 'tableCellBold' },
            { text: row.nursingNote, style: 'tableCell' }
          ])
        ]
      },
      layout: tableLayout,
      margin: [0, 0, 0, 12]
    });
  }

  // SECTION 3: 6 SURGICAL CATEGORIES DETAILED TOPIC REVIEW
  if (options.includeCategoryTopics) {
    const topicGuides =
      options.categoryFilter === 'all'
        ? CATEGORY_TOPIC_GUIDES
        : CATEGORY_TOPIC_GUIDES.filter((g) => g.categoryId === options.categoryFilter);

    content.push({
      text: 'BÖLÜM 3: CERRAHİ KATEGORİLERİNİN DETAYLI KONU TEKRARI VE HAFIZA KODLARI (MNEMONİKLER)',
      style: 'sectionHeader',
      pageBreak: content.length > 5 ? 'before' : undefined
    });

    topicGuides.forEach((guide, idx) => {
      content.push(
        {
          text: `${idx + 1}. ${guide.categoryName} — ${guide.title}`,
          style: 'subHeader',
          margin: [0, 8, 0, 2]
        },
        {
          text: guide.subtitle,
          style: 'bodyItalic',
          margin: [0, 0, 0, 4]
        },
        {
          text: 'A) Patofizyoloji ve Temel Klinik Kavramlar:',
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        },
        {
          ul: [...guide.pathophysiologyAndConcept],
          style: 'listText',
          margin: [0, 0, 0, 4]
        },
        {
          text: 'B) Ameliyat Öncesi (Pre-Op) Altın Kurallar:',
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        },
        {
          ul: [...guide.preOpGoldenRules],
          style: 'listText',
          margin: [0, 0, 0, 4]
        },
        {
          text: 'C) Ameliyat Sonrası (Post-Op) Hemşirelik Bakımı ve Özel İzlem İlkeleri:',
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        },
        {
          ul: [...guide.postOpNursingCare],
          style: 'listText',
          margin: [0, 0, 0, 4]
        },
        {
          text: 'D) Hafıza Kodları (Mnemonikler):',
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        },
        {
          ul: guide.mnemonics.map(
            (m) => `${m.code} (${m.meaning}): ${m.details.join(' | ')}`
          ),
          style: 'listText',
          margin: [0, 0, 0, 4]
        },
        {
          text: 'E) Klasik Sınav Cevap Şablonları:',
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        }
      );

      guide.classicExamBlueprint.forEach((bp) => {
        content.push(
          {
            text: bp.questionPattern,
            style: 'highlightNumbers',
            margin: [0, 2, 0, 2]
          },
          {
            ul: [...bp.howToAnswerStepByStep],
            style: 'listText',
            margin: [0, 0, 0, 6]
          }
        );
      });
    });
  }

  // SECTION 4: CRITICAL NUMERICAL VALUES TABLE
  if (options.includeCriticalNumbers) {
    const filteredNums =
      options.categoryFilter === 'all'
        ? CRITICAL_NUMBERS_TABLE
        : CRITICAL_NUMBERS_TABLE.filter(
            (n) =>
              n.categoryId === options.categoryFilter || n.categoryId === 'genel_ilke'
          );

    content.push({
      text: 'BÖLÜM 4: CERRAHİ HEMŞİRELİĞİ KRİTİK SAYISAL DEĞERLER, DERECELER VE SAATLİK SINIRLAR TABLOSU',
      style: 'sectionHeader',
      pageBreak: content.length > 5 ? 'before' : undefined
    });

    content.push({
      table: {
        headerRows: 1,
        widths: [85, 115, 110, 110, '*'],
        body: [
          [
            { text: 'Kategori', style: 'tableHeader' },
            { text: 'Parametre / Kural', style: 'tableHeader' },
            { text: 'Normal / Hedef Değer', style: 'tableHeader' },
            { text: 'Kritik / Tehlike Sınırı', style: 'tableHeader' },
            { text: 'Sınav Notu', style: 'tableHeader' }
          ],
          ...filteredNums.map((row) => [
            { text: row.categoryLabel, style: 'tableCellBold' },
            { text: row.parameter, style: 'tableCellBold' },
            { text: row.normalOrTargetValue, style: 'tableCell' },
            { text: row.criticalOrDangerLimit, style: 'tableCell' },
            { text: row.examNote, style: 'tableCell' }
          ])
        ]
      },
      layout: tableLayout,
      margin: [0, 4, 0, 12]
    });
  }

  // SECTION 5: 6 MIDTERM PRESENTATIONS ULTRA-DETAILED GUIDE & PERIOPERATIVE DRUGS
  if (options.includeVizeAndDrugs) {
    const modules =
      options.categoryFilter === 'all'
        ? PRESENTATION_MODULES
        : PRESENTATION_MODULES.filter((m) => m.categoryId === options.categoryFilter);

    if (modules.length > 0) {
      content.push({
        text: 'BÖLÜM 5: 6 VİZE SUNUMU ULTRA-DETAYLI KONU TEKRARI, VAKA ANALİZLERİ VE İLAÇ REHBERİ',
        style: 'sectionHeader',
        pageBreak: content.length > 5 ? 'before' : undefined
      });

      modules.forEach((mod, idx) => {
        content.push(
          {
            text: `SUNUM 0${idx + 1}: ${mod.title}`,
            style: 'subHeader',
            margin: [0, 8, 0, 2]
          },
          {
            text: `${mod.courseCode} · ${mod.instructor}`,
            style: 'smallMeta',
            margin: [0, 0, 0, 3]
          },
          {
            text: `Klinik Vaka Senaryosu ve Bulgular: ${mod.patientCase}`,
            style: 'bodyItalic',
            margin: [0, 0, 0, 5]
          },
          {
            text: 'A) Sunumdaki Temel Klinik İlkeler ve Patofizyoloji:',
            style: 'cardTitle',
            margin: [0, 2, 0, 2]
          },
          {
            ul: [...mod.keyHighlights],
            style: 'listText',
            margin: [0, 0, 0, 5]
          },
          {
            text:
              mod.examPeriod === 'final'
                ? 'B) Final Sınavında Çıkabilecek Sorular ve Kritik Noktalar (Altın Kurallar):'
                : 'B) Vize Sınavında Çıkabilecek Sorular ve Kritik Noktalar (Altın Kurallar):',
            style: 'highlightNumbers',
            margin: [0, 2, 0, 2]
          },
          {
            ul: [...mod.criticalExamPearls],
            style: 'listText',
            margin: [0, 0, 0, 5]
          }
        );

        mod.detailedSections.forEach((sec) => {
          content.push(
            {
              text: sec.heading,
              style: 'cardTitle',
              margin: [0, 4, 0, 2]
            },
            {
              ul: [...sec.bullets],
              style: 'listText',
              margin: [0, 0, 0, 5]
            }
          );
        });

        if (mod.carePlanDetails.length > 0) {
          content.push({
            text: 'Sunumdaki NANDA Hemşirelik Tanıları ve Tam Puan Bakım Planı:',
            style: 'cardTitle',
            margin: [0, 4, 0, 3]
          });

          mod.carePlanDetails.forEach((cp) => {
            content.push(
              {
                text: `• Tanı: ${cp.diagnosis}`,
                style: 'bodyBold',
                margin: [0, 2, 0, 1]
              },
              {
                text: `  Neden & Bulgular: ${cp.causeAndSigns} | Hedef: ${cp.targetOutcome}`,
                style: 'smallMeta',
                margin: [0, 0, 0, 2]
              },
              {
                ul: [...cp.interventions],
                style: 'listText',
                margin: [8, 0, 0, 4]
              }
            );
          });
        }

        if (mod.dischargeEducation.length > 0) {
          content.push(
            {
              text: 'Taburculuk ve Evde Bakım Eğitimi:',
              style: 'cardTitle',
              margin: [0, 4, 0, 2]
            },
            {
              ul: [...mod.dischargeEducation],
              style: 'listText',
              margin: [0, 0, 0, 8]
            }
          );
        }
      });

      // Pre-Op Drug Stopping & Continuation Table
      content.push(
        {
          text: 'Tablo 5.1: Ameliyat Öncesi (Pre-Op) Kesilmesi Gereken ve Devam Eden İlaçlar / Bitkisel Ürünler',
          style: 'subHeader',
          margin: [0, 8, 0, 4]
        },
        {
          table: {
            headerRows: 1,
            widths: [110, 110, 125, '*'],
            body: [
              [
                { text: 'İlaç / Ürün Grubu', style: 'tableHeader' },
                { text: 'Örnek İlaçlar', style: 'tableHeader' },
                { text: 'Kesilme Zamanı / Kural', style: 'tableHeader' },
                { text: 'Klinik Gerekçe ve Sınav Notu', style: 'tableHeader' }
              ],
              ...PREOP_DRUG_STOPPING_TABLE.map((row) => [
                { text: row.categoryOrAgent, style: 'tableCellBold' },
                { text: row.examples, style: 'tableCell' },
                { text: row.stopTimingOrRule, style: 'tableCellBold' },
                { text: row.clinicalReason, style: 'tableCell' }
              ])
            ]
          },
          layout: tableLayout,
          margin: [0, 0, 0, 10]
        }
      );

      // Orthopedic Neurovascular Assessment (NVT) 8 Parameters Table
      content.push(
        {
          text: 'Tablo 5.2: DEÜ Ortopedi Nörovasküler Takip (NVT) 8 Parametresi ve Klinik Yorumu (Prof. Dr. Özlem Bilik)',
          style: 'subHeader',
          margin: [0, 8, 0, 4]
        },
        {
          text: 'NVT Sıklığı (İlk 24 Saat): İlk 4 saat SAATTE BİR (1 saatte bir) -> Sonraki 4 saat 2 SAATTE BİR -> Geriye kalan 16 saat 4 SAATTE BİR -> İlk 24 saatten sonra 12 SAATTE BİR.',
          style: 'highlightNumbers',
          margin: [0, 0, 0, 4]
        },
        {
          table: {
            headerRows: 1,
            widths: [85, 125, 95, '*'],
            body: [
              [
                { text: 'NVT Parametresi', style: 'tableHeader' },
                { text: 'Değerlendirme Yöntemi', style: 'tableHeader' },
                { text: 'Normal Bulgu', style: 'tableHeader' },
                { text: 'Patolojik Bulgu ve Klinik Anlamı (Arter vs Ven vs Sinir)', style: 'tableHeader' }
              ],
              ...ORTHOPEDIC_NVT_PARAMETERS_TABLE.map((row) => [
                { text: row.parameter, style: 'tableCellBold' },
                { text: row.assessmentMethod, style: 'tableCell' },
                { text: row.normalFinding, style: 'tableCell' },
                { text: row.abnormalInterpretation, style: 'tableCellBold' }
              ])
            ]
          },
          layout: tableLayout,
          margin: [0, 0, 0, 10]
        }
      );

      const drugs = modules.flatMap((m) => m.drugs);
      if (drugs.length > 0) {
        content.push(
          {
            text: 'Tablo 5.3: Vize ve Final Sunumlarında Geçen Tüm Perioperatif İlaçların Farmakolojik Rehberi',
            style: 'subHeader',
            margin: [0, 8, 0, 4]
          },
          {
            table: {
              headerRows: 1,
              widths: [95, 95, 110, 100, '*'],
              body: [
                [
                  { text: 'İlaç & Etken Madde', style: 'tableHeader' },
                  { text: 'Grup & Endikasyon', style: 'tableHeader' },
                  { text: 'Etki Mekanizması', style: 'tableHeader' },
                  { text: 'Önemli Yan Etkiler', style: 'tableHeader' },
                  { text: 'Perioperatif Kural', style: 'tableHeader' }
                ],
                ...drugs.map((d) => [
                  { text: `${d.name}\n(${d.activeIngredient})`, style: 'tableCellBold' },
                  { text: `${d.group}\n${d.indication}`, style: 'tableCell' },
                  { text: d.mechanism, style: 'tableCell' },
                  { text: d.sideEffects, style: 'tableCell' },
                  { text: d.perioperativeRule, style: 'tableCellBold' }
                ])
              ]
            },
            layout: tableLayout,
            margin: [0, 0, 0, 12]
          }
        );
      }
    }
  }

  // SECTION 6: CATEGORIZED EXAM QUESTIONS & OFFICIAL RUBRIC ANSWERS
  if (options.includeQuestionsAndRubrics) {
    const questions = EXAM_QUESTIONS.filter((q) => {
      if (options.categoryFilter !== 'all' && q.categoryId !== options.categoryFilter) {
        return false;
      }
      if (
        options.questionSourceFilter !== 'all' &&
        q.sourceType !== options.questionSourceFilter
      ) {
        return false;
      }
      return true;
    });

    content.push({
      text: `BÖLÜM 6: KATEGORİLERE GÖRE ÇIKMA İHTİMALİ YÜKSEK SORULAR VE VİZE/FİNAL RUBRİK CEVAP ANAHTARI (${questions.length} SORU)`,
      style: 'sectionHeader',
      pageBreak: content.length > 5 ? 'before' : undefined
    });

    const targetCategories =
      options.categoryFilter === 'all'
        ? CATEGORIES
        : CATEGORIES.filter((c) => c.id === options.categoryFilter);

    targetCategories.forEach((cat) => {
      const catQuestions = questions.filter((q) => q.categoryId === cat.id);
      if (catQuestions.length === 0) return;

      content.push({
        text: `${cat.name.toUpperCase()} (${catQuestions.length} Soru)`,
        style: 'subHeader',
        margin: [0, 8, 0, 4]
      });

      catQuestions.forEach((q) => {
        content.push(
          {
            text: `[${q.code}] ${q.title} (${q.points} Puan · ${q.examSource})`,
            style: 'cardTitle',
            margin: [0, 5, 0, 2]
          },
          ...(q.caseContext
            ? [
                {
                  text: `Olgu: ${q.caseContext}`,
                  style: 'bodyItalic',
                  margin: [0, 0, 0, 2]
                }
              ]
            : []),
          {
            text: `Soru: ${q.questionText}`,
            style: 'bodyBold',
            margin: [0, 0, 0, 3]
          },
          {
            text: `Resmi Cevap Özeti: ${q.officialAnswer}`,
            style: 'listText',
            margin: [0, 0, 0, 2]
          },
          {
            ul: q.rubricItems.map(
              (r) => `[+${r.points} Puan] ${r.criteria}`
            ),
            style: 'smallMeta',
            margin: [0, 0, 0, 6]
          }
        );
      });
    });
  }

  const finalContent = isMobile
    ? adaptContentForMobilePhone(content, palette)
    : content;

  return {
    pageSize: isMobile ? { width: 360, height: 640 } : 'A4',
    pageMargins: isMobile ? [14, 26, 14, 22] : [36, 44, 36, 44],
    background: (_currentPage: number, pageSize: { width: number; height: number }) => ({
      canvas: [
        {
          type: 'rect',
          x: 0,
          y: 0,
          w: pageSize.width,
          h: pageSize.height,
          color: palette.pageBg
        }
      ]
    }),
    header: (currentPage: number, pageCount: number) => ({
      columns: [
        {
          text: isMobile
            ? `DEÜ Cerrahi · Mobil Okuma (${palette.shortLabel})`
            : `DEÜ Hemşirelik Fakültesi · Cerrahi Hastalıkları Hemşireliği Genel Tekrar (${palette.shortLabel})`,
          style: 'pageHeaderLeft'
        },
        {
          text: `Sayfa ${currentPage} / ${pageCount}`,
          alignment: 'right',
          style: 'pageHeaderRight'
        }
      ],
      margin: isMobile ? [14, 10, 14, 0] : [36, 18, 36, 0]
    }),
    content: finalContent,
    defaultStyle: {
      font: 'Roboto',
      fontSize: isMobile ? 10.8 : 9,
      lineHeight: isMobile ? 1.32 : 1.25,
      color: palette.bodyText
    },
    styles: {
      facultyHeader: {
        fontSize: isMobile ? 9.5 : 8.5,
        bold: true,
        color: palette.facultyHeader
      },
      docTitle: {
        fontSize: isMobile ? 14.5 : 13.5,
        bold: true,
        color: palette.docTitle,
        margin: [0, 2, 0, 2]
      },
      docSubtitle: {
        fontSize: isMobile ? 10 : 9,
        color: palette.mutedText
      },
      sectionHeader: {
        fontSize: isMobile ? 11.8 : 11,
        bold: true,
        color: palette.sectionHeaderText,
        background: palette.sectionHeaderBg,
        margin: [0, 8, 0, 6]
      },
      subHeader: {
        fontSize: isMobile ? 11.2 : 10,
        bold: true,
        color: palette.subHeader
      },
      cardTitle: {
        fontSize: isMobile ? 10.8 : 9.5,
        bold: true,
        color: palette.cardTitle
      },
      bodyBold: {
        fontSize: isMobile ? 10.5 : 8.8,
        bold: true,
        color: palette.bodyText
      },
      bodyItalic: {
        fontSize: isMobile ? 10 : 8.5,
        italics: true,
        color: palette.mutedText
      },
      listText: {
        fontSize: isMobile ? 10.4 : 8.5,
        color: palette.bodyText
      },
      smallMeta: {
        fontSize: isMobile ? 9.5 : 8,
        color: palette.mutedText
      },
      highlightNumbers: {
        fontSize: isMobile ? 10.4 : 8.5,
        bold: true,
        color: palette.highlightNumbers
      },
      dangerNote: {
        fontSize: isMobile ? 10.2 : 8.3,
        bold: true,
        color: palette.dangerNote
      },
      tableHeader: {
        fontSize: isMobile ? 10 : 8,
        bold: true,
        color: palette.tableHeaderText,
        fillColor: palette.tableHeaderBg
      },
      tableCell: {
        fontSize: isMobile ? 10.2 : 7.8,
        color: palette.bodyText
      },
      tableCellBold: {
        fontSize: isMobile ? 10.4 : 7.8,
        bold: true,
        color: palette.cardTitle
      },
      pageHeaderLeft: {
        fontSize: isMobile ? 8 : 7.5,
        color: palette.mutedText
      },
      pageHeaderRight: {
        fontSize: isMobile ? 8 : 7.5,
        bold: true,
        color: palette.mutedText
      }
    }
  };
}

/**
 * Builds an exhaustively detailed standalone PDF exclusively for the 6 uploaded Vize Presentations
 * (including slide-by-slide notes, full NANDA care plans, discharge education, drug tables, and 19 classical questions).
 */
export function buildPresentationsMasterPdfDefinition(
  selectedModuleId: string | 'all' | 'vize_all' | 'final_all' = 'all',
  includeVizeClassicalQuestions = true,
  colorTheme: PdfColorTheme = 'warm_sepia',
  pageFormat: PdfPageFormat = 'a4_standard'
): any {
  const palette = PDF_THEME_PALETTES[colorTheme] ?? PDF_THEME_PALETTES.warm_sepia;
  const tableLayout = createThemeTableLayout(palette);

  const isVizeAll = selectedModuleId === 'vize_all';
  const isFinalOnly =
    selectedModuleId === 'final_all' ||
    selectedModuleId === 'sunum-amputasyon-final' ||
    selectedModuleId === 'sunum-anevrizma-final' ||
    selectedModuleId === 'sunum-tkp-final' ||
    selectedModuleId === 'sunum-tdp-final' ||
    selectedModuleId === 'sunum-skolyoz-final';

  const targetModules =
    selectedModuleId === 'all'
      ? PRESENTATION_MODULES
      : isVizeAll
        ? PRESENTATION_MODULES.filter((m) => m.examPeriod !== 'final')
        : selectedModuleId === 'final_all'
          ? PRESENTATION_MODULES.filter((m) => m.examPeriod === 'final')
          : PRESENTATION_MODULES.filter((m) => m.id === selectedModuleId);

  const content: any[] = [
    {
      text: `DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · CERRAHİ HEMŞİRELİĞİ · [${palette.badgeText}]`,
      style: 'facultyHeader'
    },
    {
      text:
        selectedModuleId === 'all'
          ? '11 CERRAHİ SUNUM (6 VİZE + 5 FİNAL: AMPUTASYON, ANEVRİZMA, TKP, TDP & SKOLYOZ TASLAK) ULTRA-DETAYLI KONU TEKRAR, VAKA ANALİZİ, NANDA BAKIM PLANI VE İLAÇ REHBERİ'
          : isVizeAll
            ? '6 VİZE SUNUMU ULTRA-DETAYLI KONU TEKRAR, VAKA ANALİZİ, NANDA BAKIM PLANI VE İLAÇ REHBERİ'
            : selectedModuleId === 'final_all'
              ? 'FİNAL KONULARI: AMPUTASYON (O.K.), ANEVRİZMA (G.Ö.), TKP (M.A.), TDP (M.Y.) & SKOLYOZ (S.N.Ö. · TASLAK) ULTRA-DETAYLI KONU TEKRAR VE BAKIM PLANI'
              : `${targetModules[0]?.title ?? 'Sunum'} - Ultra-Detaylı Konu Tekrar Kitapçığı`,
      style: 'docTitle'
    },
    {
      text:
        selectedModuleId === 'final_all'
          ? 'Final Kapsamı: 1) Amputasyon (O.K. · 107 Slayt) + 2) Anevrizma [TASLAK] (G.Ö. · 99 Slayt) + 3) TKP (M.A. · 113 Slayt) + 4) TDP [TASLAK] (M.Y. · 124 Slayt) + 5) Skolyoz [REVİZESİZ TASLAK] (S.N.Ö. · 113 Slayt) + 16 Final Klasik Sorusu & Rubrik Çözümü'
          : selectedModuleId === 'sunum-anevrizma-final'
            ? 'Final Konusu [TASLAK]: Anevrizma Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (Hasta G.Ö., 44/K · Renal Arter Anevrizması & FMD · 99 Slayt) — Not: Sunumun son slaytları (bakım planı/taburculuk) revize beklemektedir.'
            : selectedModuleId === 'sunum-tkp-final'
              ? 'Final Konusu: Total Kalça Protezi Ameliyatı Geçiren Hastanın Hemşirelik Bakımı (Hasta M.A., 79/E · Bilateral Femur Fraktürü / Sol Parsiyel Kalça Protezi · 113 Slayt) + Yağ Embolisi Bakım Planı & 17 Blooket Sorusu'
              : selectedModuleId === 'sunum-tdp-final'
                ? 'Final Konusu [TASLAK]: Total Diz Protezi Ameliyatı Geçiren Hastanın Hemşirelik Bakımı (Hasta M.Y., 59/K · Sol Gonartroz / Sol Total Diz Protezi · 124 Slayt) — Not: Taslak versiyondur; nihai sürüm gelince güncellenecektir.'
                : selectedModuleId === 'sunum-skolyoz-final'
                  ? 'Final Konusu [REVİZESİZ TASLAK]: Skolyoz Yapılan Hastanın Hemşirelik Bakımı (Hasta S.N.Ö., 12/K · Konjenital Skolyoz · T5–L4 + Ponte L1–L4 + Sağ 5–6–7 Kostoplasti · 113 Slayt) — Not: Revizesiz taslak versiyondur; nihai sürüm gelince güncellenecektir.'
                  : isFinalOnly
                    ? 'Final Konusu: Amputasyon Geçiren Hastanın Hemşirelik Bakımı (Hasta O.K., 23/E · Sol Diz Altı / Transtibial Amputasyon · 107 Slayt) + 16 İlaç & LH Klinik Kararları + 8 Pre-Op/Post-Op NANDA Bakım Planı + Final Klasik Soruları'
                    : isVizeAll
                      ? 'Vize Kapsamı: 1) Tiroidektomi (Ç.E.) · 2) Göğüs Cerrahisi VATS (A.G.S.) · 3) Kırık & Travma (S.S.) · 4) CABG (Z.K. · 6. Hafta) · 5) Ameliyathane · 6) Kanıta Dayalı Hemşirelik (KDH) + Perioperatif İlaçlar + 19 Vize Klasik Sorusu'
                      : 'Kapsam: 1) Tiroidektomi (Ç.E.) · 2) Göğüs Cerrahisi VATS (A.G.S.) · 3) Kırık & Travma (S.S.) · 4) CABG (Z.K.) · 5) Ameliyathane · 6) KDH · 7) [FİNAL] Amputasyon (O.K.) · 8) [FİNAL TASLAK] Anevrizma (G.Ö.) · 9) [FİNAL] TKP (M.A.) · 10) [FİNAL TASLAK] TDP (M.Y.) · 11) [FİNAL REVİZESİZ TASLAK] Skolyoz (S.N.Ö.) + 35 Sunum Klasik Sorusu & Rubrik Çözümü',
      style: 'docSubtitle',
      margin: [0, 2, 0, 12]
    }
  ];

  targetModules.forEach((mod, idx) => {
    content.push(
      {
        text: `SUNUM ${idx + 1}: ${mod.title.toUpperCase()}${mod.isDraft ? ' [TASLAK]' : ''}`,
        style: 'sectionHeader',
        pageBreak: idx > 0 ? 'before' : undefined
      },
      {
        text: `Ders / Klinik: ${mod.courseCode}  |  Sorumlu Öğretim Üyesi / Hazırlayan: ${mod.instructor}`,
        style: 'smallMeta',
        margin: [0, 0, 0, 4]
      }
    );

    if (mod.isDraft && mod.draftNotice) {
      content.push({
        text: `TASLAK SUNUM UYARISI: ${mod.draftNotice}`,
        style: 'highlightNumbers',
        margin: [0, 2, 0, 6]
      });
    }

    content.push(
      {
        text: `1. KLİNİK VAKA TANITIMI, ÖYKÜ VE TANI BULGULARI:\n${mod.patientCase}`,
        style: 'bodyItalic',
        margin: [0, 0, 0, 6]
      },
      {
        text: '2. SUNUMDAKİ TEMEL KLİNİK BİLGİLER, PATOFİZYOLOJİ VE KANITA DAYALI İLKELER:',
        style: 'subHeader',
        margin: [0, 4, 0, 3]
      },
      {
        ul: [...mod.keyHighlights],
        style: 'listText',
        margin: [0, 0, 0, 6]
      },
      {
        text:
          mod.examPeriod === 'final'
            ? '3. FİNAL SINAVINDA ÇIKABİLECEK SORULAR, KRİTİK NOKTALAR VE TUZAKLAR:'
            : '3. VİZE SINAVINDA ÇIKABİLECEK SORULAR, KRİTİK NOKTALAR VE TUZAKLAR:',
        style: 'highlightNumbers',
        margin: [0, 4, 0, 3]
      },
      {
        ul: [...mod.criticalExamPearls],
        style: 'listText',
        margin: [0, 0, 0, 6]
      }
    );

    // Detailed Slide-by-Slide Sections
    mod.detailedSections.forEach((sec) => {
      content.push(
        {
          text: `4. DETAYLI KONU ANLATIMI — ${sec.heading}`,
          style: 'subHeader',
          margin: [0, 5, 0, 2]
        },
        {
          ul: [...sec.bullets],
          style: 'listText',
          margin: [0, 0, 0, 5]
        }
      );
    });

    // Full NANDA Care Plans from the Presentation
    if (mod.carePlanDetails.length > 0) {
      content.push({
        text: '5. SUNUMDA YER ALAN NANDA HEMŞİRELİK TANILARI VE TAM PUAN KLASİK BAKIM PLANI:',
        style: 'subHeader',
        margin: [0, 6, 0, 3]
      });

      mod.carePlanDetails.forEach((cp) => {
        content.push(
          {
            text: `Hemşirelik Tanısı: ${cp.diagnosis}`,
            style: 'cardTitle',
            margin: [0, 3, 0, 1]
          },
          {
            text: `• Etiyoloji / Tanımlayıcı Özellikler: ${cp.causeAndSigns}\n• Beklenen Hasta Sonucu (Hedef): ${cp.targetOutcome}`,
            style: 'smallMeta',
            margin: [0, 0, 0, 2]
          },
          {
            text: 'Hemşirelik Girişimleri:',
            style: 'bodyBold',
            margin: [0, 1, 0, 1]
          },
          {
            ul: [...cp.interventions],
            style: 'listText',
            margin: [8, 0, 0, 5]
          }
        );
      });
    }

    // All Nursing Diagnoses List
    content.push(
      {
        text: 'Sunumda Ele Alınan Tüm Hemşirelik Tanıları Listesi:',
        style: 'bodyBold',
        margin: [0, 3, 0, 2]
      },
      {
        ol: [...mod.nursingDiagnoses],
        style: 'listText',
        margin: [0, 0, 0, 6]
      }
    );

    // Discharge Education
    if (mod.dischargeEducation.length > 0) {
      content.push(
        {
          text: '6. TABURCULUK VE EVDE BAKIM EĞİTİMİ KURALLARI:',
          style: 'subHeader',
          margin: [0, 5, 0, 2]
        },
        {
          ul: [...mod.dischargeEducation],
          style: 'listText',
          margin: [0, 0, 0, 6]
        }
      );
    }

    // Drugs specific to this presentation
    if (mod.drugs.length > 0) {
      content.push(
        {
          text: `7. BU SUNUMDA GEÇEN İLAÇLARIN FARMAKOLOJİK VE PERİOPERATİF REHBERİ (${mod.drugs.length} İlaç Grubu):`,
          style: 'subHeader',
          margin: [0, 6, 0, 4]
        },
        {
          table: {
            headerRows: 1,
            widths: [90, 95, 110, 100, '*'],
            body: [
              [
                { text: 'İlaç Adı & Etken Madde', style: 'tableHeader' },
                { text: 'Grup & Kullanım Amacı', style: 'tableHeader' },
                { text: 'Etki Mekanizması', style: 'tableHeader' },
                { text: 'Önemli Yan Etkiler', style: 'tableHeader' },
                { text: 'Perioperatif Hemşirelik Kuralı', style: 'tableHeader' }
              ],
              ...mod.drugs.map((d) => [
                { text: `${d.name}\n(${d.activeIngredient})`, style: 'tableCellBold' },
                { text: `${d.group}\n${d.indication}`, style: 'tableCell' },
                { text: d.mechanism, style: 'tableCell' },
                { text: d.sideEffects, style: 'tableCell' },
                { text: d.perioperativeRule, style: 'tableCellBold' }
              ])
            ]
          },
          layout: tableLayout,
          margin: [0, 0, 0, 10]
        }
      );
    }
  });

  // Special Reference Tables (When 'all', 'vize_all', or relevant module is selected)
  if (
    selectedModuleId === 'all' ||
    selectedModuleId === 'vize_all' ||
    selectedModuleId === 'sunum-tiroid'
  ) {
    content.push(
      {
        text: 'ÖZEL TABLO A: AMELİYAT ÖNCESİ (PRE-OP) KESİLMESİ GEREKEN VE DEVAM EDEN İLAÇLAR / BİTKİSEL ÜRÜNLER',
        style: 'sectionHeader',
        pageBreak: 'before'
      },
      {
        table: {
          headerRows: 1,
          widths: [110, 110, 125, '*'],
          body: [
            [
              { text: 'İlaç / Bitkisel Ürün Grubu', style: 'tableHeader' },
              { text: 'Örnek Ajanlar', style: 'tableHeader' },
              { text: 'Kesilme Süresi / Kural', style: 'tableHeader' },
              { text: 'Klinik Gerekçe ve Sınav Notu', style: 'tableHeader' }
            ],
            ...PREOP_DRUG_STOPPING_TABLE.map((row) => [
              { text: row.categoryOrAgent, style: 'tableCellBold' },
              { text: row.examples, style: 'tableCell' },
              { text: row.stopTimingOrRule, style: 'tableCellBold' },
              { text: row.clinicalReason, style: 'tableCell' }
            ])
          ]
        },
        layout: tableLayout,
        margin: [0, 4, 0, 12]
      }
    );
  }

  if (
    selectedModuleId === 'all' ||
    selectedModuleId === 'vize_all' ||
    selectedModuleId === 'final_all' ||
    selectedModuleId === 'sunum-ortopedi' ||
    selectedModuleId === 'sunum-amputasyon-final' ||
    selectedModuleId === 'sunum-tkp-final' ||
    selectedModuleId === 'sunum-tdp-final' ||
    selectedModuleId === 'sunum-skolyoz-final'
  ) {
    content.push(
      {
        text: 'ÖZEL TABLO B: DEÜ ORTOPEDİ NÖROVASKÜLER TAKİP (NVT) SIKLIĞI VE 8 PARAMETRE YORUMU',
        style: 'sectionHeader'
      },
      {
        text: 'Kanıta Dayalı NVT Sıklığı (Önal, Bilik ve ark. 2015): Post-op ilk 24 saatte -> İlk 4 saat SAATTE BİR (1 saatte bir), Sonraki 4 saat 2 SAATTE BİR, Kalan 16 saat 4 SAATTE BİR; 24 saatten sonra 12 SAATTE BİR (Sorun yoksa 5. günde sonlandırılır).',
        style: 'highlightNumbers',
        margin: [0, 2, 0, 4]
      },
      {
        table: {
          headerRows: 1,
          widths: [85, 125, 95, '*'],
          body: [
            [
              { text: 'NVT Parametresi', style: 'tableHeader' },
              { text: 'Değerlendirme Yöntemi', style: 'tableHeader' },
              { text: 'Normal Bulgu', style: 'tableHeader' },
              { text: 'Patolojik Bulgu ve Klinik Anlamı (Arter vs Ven vs Sinir)', style: 'tableHeader' }
            ],
            ...ORTHOPEDIC_NVT_PARAMETERS_TABLE.map((row) => [
              { text: row.parameter, style: 'tableCellBold' },
              { text: row.assessmentMethod, style: 'tableCell' },
              { text: row.normalFinding, style: 'tableCell' },
              { text: row.abnormalInterpretation, style: 'tableCellBold' }
            ])
          ]
        },
        layout: tableLayout,
        margin: [0, 0, 0, 12]
      }
    );
  }

  // Vize & Final Classical Exam Questions & Solutions
  if (includeVizeClassicalQuestions) {
    const sunumQuestions =
      selectedModuleId === 'sunum-anevrizma-final'
        ? EXAM_QUESTIONS.filter(
            (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-anv-')
          )
        : selectedModuleId === 'sunum-tkp-final'
          ? EXAM_QUESTIONS.filter(
              (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-tkp-')
            )
          : selectedModuleId === 'sunum-tdp-final'
            ? EXAM_QUESTIONS.filter(
                (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-tdp-')
              )
            : selectedModuleId === 'sunum-skolyoz-final'
              ? EXAM_QUESTIONS.filter(
                  (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-skol-')
                )
              : selectedModuleId === 'sunum-amputasyon-final'
                ? EXAM_QUESTIONS.filter(
                    (q) => q.sourceType === 'final_sunum' && q.id.startsWith('fnl-amp-')
                  )
                : isFinalOnly
                  ? EXAM_QUESTIONS.filter((q) => q.sourceType === 'final_sunum')
                  : selectedModuleId === 'all'
                    ? EXAM_QUESTIONS.filter(
                        (q) => q.sourceType === 'vize_sunum' || q.sourceType === 'final_sunum'
                      )
                    : EXAM_QUESTIONS.filter((q) => q.sourceType === 'vize_sunum');

    const classicSectionTitle =
      selectedModuleId === 'sunum-anevrizma-final'
        ? `EK BÖLÜM: FİNAL ANEVRİZMA VAKASI [TASLAK] (HASTA G.Ö.) KLASİK SINAV SORULARI VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
        : selectedModuleId === 'sunum-tkp-final'
          ? `EK BÖLÜM: FİNAL TKP VAKASI (HASTA M.A.) KLASİK SINAV SORULARI VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
          : selectedModuleId === 'sunum-tdp-final'
            ? `EK BÖLÜM: FİNAL TDP VAKASI [TASLAK] (HASTA M.Y.) KLASİK SINAV SORULARI VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
            : selectedModuleId === 'sunum-skolyoz-final'
              ? `EK BÖLÜM: FİNAL SKOLYOZ VAKASI [REVİZESİZ TASLAK] (HASTA S.N.Ö.) KLASİK SINAV SORULARI VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
              : selectedModuleId === 'sunum-amputasyon-final'
                ? `EK BÖLÜM: FİNAL AMPUTASYON VAKASI (HASTA O.K.) KLASİK SINAV SORULARI VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
                : isFinalOnly
                  ? `EK BÖLÜM: FİNAL VAKA SUNUMLARI (AMPUTASYON O.K., ANEVRİZMA G.Ö., TKP M.A., TDP M.Y. & SKOLYOZ S.N.Ö.) KLASİK SINAV SORULARI VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
                  : isVizeAll
                    ? `EK BÖLÜM: 6 VİZE SUNUMUNA GÖRE ÇIKABİLECEK KLASİK SORULAR VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`
                    : `EK BÖLÜM: VİZE & FİNAL SUNUMLARINA GÖRE ÇIKABİLECEK KLASİK SORULAR VE TAM PUAN RUBRİK ÇÖZÜMLERİ (${sunumQuestions.length} SORU)`;

    content.push({
      text: classicSectionTitle,
      style: 'sectionHeader',
      pageBreak: 'before'
    });

    sunumQuestions.forEach((q, idx) => {
      content.push(
        {
          text: `SORU ${idx + 1} [${q.code}] — ${q.title} (${q.points} Puan)`,
          style: 'subHeader',
          margin: [0, 6, 0, 2]
        },
        ...(q.caseContext
          ? [
              {
                text: `Klinik Olgu: ${q.caseContext}`,
                style: 'bodyItalic',
                margin: [0, 0, 0, 2]
              }
            ]
          : []),
        {
          text: `Klasik Soru: ${q.questionText}`,
          style: 'bodyBold',
          margin: [0, 0, 0, 3]
        },
        {
          text: `Tam Puan Klasik Cevap Anahtarı: ${q.officialAnswer}`,
          style: 'listText',
          margin: [0, 0, 0, 2]
        },
        {
          ul: q.rubricItems.map((r) => `[+${r.points} Puan] ${r.criteria}`),
          style: 'smallMeta',
          margin: [0, 0, 0, 6]
        }
      );
    });
  }

  const isMobile = pageFormat === 'mobile_phone';
  const baseDoc = buildStudyGuidePdfDefinition({
    categoryFilter: 'all',
    questionSourceFilter: 'vize_sunum',
    include5AxisAndNanda: false,
    includePostOpAndAnesthesia: false,
    includeCategoryTopics: false,
    includeCriticalNumbers: false,
    includeVizeAndDrugs: false,
    includeQuestionsAndRubrics: false,
    colorTheme,
    pageFormat
  });

  const finalContent = isMobile
    ? adaptContentForMobilePhone(content, palette)
    : content;

  return {
    ...baseDoc,
    header: (currentPage: number, pageCount: number) => ({
      columns: [
        {
          text: isFinalOnly
            ? isMobile
              ? `DEÜ Final · Amputasyon, Anevrizma, TKP, TDP & Skolyoz · Mobil (${palette.shortLabel})`
              : `DEÜ Cerrahi Hemşireliği · Final Vaka Sunumları (${palette.shortLabel})`
            : isVizeAll
              ? isMobile
                ? `DEÜ 6 Vize Sunumu · Mobil Mod (${palette.shortLabel})`
                : `DEÜ Cerrahi Hemşireliği · 6 Vize Sunumu Konu Tekrar Kitapçığı (${palette.shortLabel})`
              : isMobile
                ? `DEÜ 11 Sunum (Vize+Final) · Mobil Mod (${palette.shortLabel})`
                : `DEÜ Cerrahi Hemşireliği · 11 Sunum (6 Vize + 5 Final) Konu Tekrar Kitapçığı (${palette.shortLabel})`,
          style: 'pageHeaderLeft'
        },
        {
          text: `Sayfa ${currentPage} / ${pageCount}`,
          alignment: 'right',
          style: 'pageHeaderRight'
        }
      ],
      margin: isMobile ? [14, 10, 14, 0] : [36, 18, 36, 0]
    }),
    content: finalContent
  };
}

export async function downloadStudyGuidePdf(
  options: PdfExportOptions,
  filename = 'DEU_Cerrahi_Hemsireligi_Genel_Tekrar_Rehberi.pdf'
): Promise<void> {
  const pdfMakeModule = await import('pdfmake/build/pdfmake');
  const pdfFontsModule = await import('pdfmake/build/vfs_fonts');

  const pdfMake: any = (pdfMakeModule as any).default ?? pdfMakeModule;
  const pdfFonts: any = (pdfFontsModule as any).default ?? pdfFontsModule;
  const vfsData = pdfFonts?.pdfMake?.vfs ?? pdfFonts?.vfs ?? pdfFonts;

  if (typeof pdfMake.addVirtualFileSystem === 'function') {
    pdfMake.addVirtualFileSystem(vfsData);
  } else {
    pdfMake.vfs = vfsData;
  }

  const docDefinition = buildStudyGuidePdfDefinition(options);
  const safeDocDef = {
    ...docDefinition,
    content: deepClonePdfNode(docDefinition.content)
  };
  pdfMake.createPdf(safeDocDef).download(filename);
}

export async function downloadPresentationsMasterPdf(
  selectedModuleId: string | 'all' = 'all',
  includeVizeClassicalQuestions = true,
  filename = 'DEU-6-Vize-Sunumu-Ultra-Detayli-Konu-Tekrar-Kitapcigi.pdf',
  colorTheme: PdfColorTheme = 'warm_sepia',
  pageFormat: PdfPageFormat = 'mobile_phone'
): Promise<void> {
  const pdfMakeModule = await import('pdfmake/build/pdfmake');
  const pdfFontsModule = await import('pdfmake/build/vfs_fonts');

  const pdfMake: any = (pdfMakeModule as any).default ?? pdfMakeModule;
  const pdfFonts: any = (pdfFontsModule as any).default ?? pdfFontsModule;
  const vfsData = pdfFonts?.pdfMake?.vfs ?? pdfFonts?.vfs ?? pdfFonts;

  if (typeof pdfMake.addVirtualFileSystem === 'function') {
    pdfMake.addVirtualFileSystem(vfsData);
  } else {
    pdfMake.vfs = vfsData;
  }

  const docDefinition = buildPresentationsMasterPdfDefinition(
    selectedModuleId,
    includeVizeClassicalQuestions,
    colorTheme,
    pageFormat
  );
  const safeDocDef = {
    ...docDefinition,
    content: deepClonePdfNode(docDefinition.content)
  };
  pdfMake.createPdf(safeDocDef).download(filename);
}

/**
 * Builds a PDF booklet for the 60-Drug Surgical & DEÜ Orthopedics Pharmacology Encyclopedia,
 * Pre-Op Drug Stopping Table (14 groups), and Anesthesia Emergency Antidotes Table (8 pairs).
 */
export function buildDrugsGuidePdfDefinition(
  categoryFilter: DrugCategoryGroup = 'all',
  colorTheme: PdfColorTheme = 'warm_sepia',
  customDrugsOrScope?: SurgicalDrugItem[] | DrugUsageScopeFilter,
  pageFormat: PdfPageFormat = 'a4_standard'
): any {
  const palette = PDF_THEME_PALETTES[colorTheme] ?? PDF_THEME_PALETTES.warm_sepia;
  const tableLayout = createThemeTableLayout(palette);
  const isMobile = pageFormat === 'mobile_phone';

  const targetDrugs = Array.isArray(customDrugsOrScope)
    ? customDrugsOrScope.length > 0
      ? customDrugsOrScope
      : SURGICAL_DRUGS_ENCYCLOPEDIA
    : filterSurgicalDrugs(SURGICAL_DRUGS_ENCYCLOPEDIA, {
        usageScope: customDrugsOrScope ?? 'all',
        categoryGroup: categoryFilter
      });

  const selectedTabLabel =
    DRUG_CATEGORY_TABS.find((t) => t.id === categoryFilter)?.label ??
    `Tüm İlaçlar (${targetDrugs.length} İlaç & Ajan)`;

  const content: any[] = [
    {
      text: `DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · CERRAHİ & ORTOPEDİ KLİNİĞİ · [${palette.badgeText}${isMobile ? ' · MOBİL TELEFON OKUMA MODU' : ''}]`,
      style: 'facultyHeader'
    },
    {
      text:
        categoryFilter === 'all' && targetDrugs.length === SURGICAL_DRUGS_ENCYCLOPEDIA.length
          ? `CERRAHİ FARMAKOLOJİ, 6 VİZE + 4 FİNAL VAKASI VE DEÜ ORTOPEDİ SERVİSİ İLAÇ REHBERİ (${targetDrugs.length} İLAÇ)`
          : `CERRAHİ & ORTOPEDİ İLAÇ REHBERİ (${selectedTabLabel} · ${targetDrugs.length} İLAÇ)`,
      style: 'docTitle'
    },
    {
      text: 'Kapsam: Vize ve Final Vakalarında Kullanılan İlaçlar (42 İlaç) + DEÜ Ortopedi Servisi El Defteri Vaka Dışı Ek Klinik İlaçları (28 İlaç) · Etki Mekanizması · Pre-Op Kesilme/Devam Kuralları · Hemşirelik Girişimleri · Antidotlar',
      style: 'docSubtitle',
      margin: [0, 2, 0, 10]
    },
    {
      text: `BÖLÜM 1: DETAYLI CERRAHİ VE ORTOPEDİ İLAÇ KARTLARI (${targetDrugs.length} İLAÇ)`,
      style: 'sectionHeader'
    }
  ];

  targetDrugs.forEach((drug, idx) => {
    const kBadge =
      drug.affectsPotassium === 'falls'
        ? '  |  [K+ DÜŞÜRÜR / HİPOKALEMİ RİSKİ!]'
        : drug.affectsPotassium === 'rises'
          ? '  |  [K+ YÜKSELTİR / HİPERKALEMİ RİSKİ!]'
          : '';
    const scopeTag =
      drug.usageScope === 'vize_vakasi'
        ? '[VİZE / FİNAL VAKASINDA KULLANILAN İLAÇ]'
        : '[ORTOPEDİ DEFTERİ — VAKALARDA KULLANILMAYAN EK İLAÇ]';

    content.push(
      {
        text: `${idx + 1}. [${drug.code}] ${drug.tradeName} (${drug.activeIngredient})`,
        style: 'subHeader',
        margin: [0, 6, 0, 2]
      },
      {
        text: `${scopeTag}  |  Grup: ${drug.categoryGroupLabel}  |  Yol ve Doz: ${drug.routeAndDose}`,
        style: 'smallMeta',
        margin: [0, 0, 0, 2]
      },
      {
        text: `Vaka / Kaynak: ${drug.vizeCaseOrSource}  |  Perioperatif Durum: ${drug.preOpActionLabel}${kBadge}`,
        style: 'highlightNumbers',
        margin: [0, 0, 0, 4]
      },
      {
        table: {
          headerRows: 0,
          widths: ['26%', '74%'],
          body: [
            [
              { text: '1. Endikasyon (Kullanım Amacı)', style: 'tableCellBold' },
              { text: drug.indication, style: 'tableCell' }
            ],
            [
              { text: '2. Etki Mekanizması', style: 'tableCellBold' },
              { text: drug.mechanismOfAction, style: 'tableCell' }
            ],
            [
              { text: '3. Perioperatif Kural (Pre/Post-Op)', style: 'tableCellBold' },
              { text: drug.perioperativeRule, style: 'dangerNote' }
            ],
            [
              { text: '4. Hemşirelik Girişimleri & İzlem', style: 'tableCellBold' },
              {
                ul: [...drug.nursingInterventions],
                style: 'tableCell'
              }
            ],
            [
              { text: '5. Yan Etkiler & Toksisite', style: 'tableCellBold' },
              {
                text: drug.sideEffects.join(' • '),
                style: 'tableCell'
              }
            ],
            [
              { text: '6. Antidot & Kritik Etkileşim', style: 'tableCellBold' },
              { text: drug.antidoteOrCriticalInteraction, style: 'tableCellBold' }
            ],
            [
              { text: '7. Sınav İpucu (Klasik & Vaka)', style: 'tableCellBold' },
              { text: drug.examQuestionTip, style: 'highlightNumbers' }
            ]
          ]
        },
        layout: tableLayout,
        margin: [0, 0, 0, 8]
      }
    );
  });

  // SECTION 2: PRE-OP DRUG STOPPING MASTER TABLE
  content.push(
    {
      text: `BÖLÜM 2: AMELİYAT ÖNCESİ İLAÇ VE BİTKİSEL ÜRÜN KESİLME SÜRELERİ TABLOSU (${PREOP_DRUG_STOPPING_TABLE.length} GRUP)`,
      style: 'sectionHeader',
      pageBreak: 'before'
    },
    {
      table: {
        headerRows: 1,
        widths: ['22%', '22%', '24%', '32%'],
        body: [
          [
            { text: 'İlaç Grubu / Kategori', style: 'tableHeader' },
            { text: 'Örnek İlaçlar / Ürünler', style: 'tableHeader' },
            { text: 'Kesilme / Uygulama Kuralı', style: 'tableHeader' },
            { text: 'Klinik Risk ve Hemşirelik Gerekçesi', style: 'tableHeader' }
          ],
          ...PREOP_DRUG_STOPPING_TABLE.map((row) => [
            { text: row.categoryOrAgent, style: 'tableCellBold' },
            { text: row.examples, style: 'tableCell' },
            { text: row.stopTimingOrRule, style: 'dangerNote' },
            { text: row.clinicalReason, style: 'tableCell' }
          ])
        ]
      },
      layout: tableLayout,
      margin: [0, 2, 0, 12]
    }
  );

  // SECTION 3: ANESTHESIA & SURGICAL ANTIDOTES TABLE
  content.push(
    {
      text: `BÖLÜM 3: CERRAHİ VE ANESTEZİYE ÖZGÜ ACİL ANTİDOT / REVERSİYON TABLOSU (${ANESTHESIA_ANTIDOTES_TABLE.length} EŞLEŞME)`,
      style: 'sectionHeader'
    },
    {
      table: {
        headerRows: 1,
        widths: ['23%', '23%', '22%', '32%'],
        body: [
          [
            { text: 'Toksik Durum / Komplikasyon', style: 'tableHeader' },
            { text: 'Sorumlu İlaç / Ajanlar', style: 'tableHeader' },
            { text: 'Spesifik Antidot / Reversiyon', style: 'tableHeader' },
            { text: 'Hemşirelik İzlemi ve Klinik Not', style: 'tableHeader' }
          ],
          ...ANESTHESIA_ANTIDOTES_TABLE.map((row) => [
            { text: row.drugGroupOrCondition, style: 'tableCellBold' },
            { text: row.agents, style: 'tableCell' },
            { text: row.specificAntidote, style: 'highlightNumbers' },
            { text: row.nursingNote, style: 'tableCell' }
          ])
        ]
      },
      layout: tableLayout,
      margin: [0, 2, 0, 10]
    }
  );

  const baseDoc = buildStudyGuidePdfDefinition({
    categoryFilter: 'all',
    questionSourceFilter: 'all',
    include5AxisAndNanda: false,
    includePostOpAndAnesthesia: false,
    includeCategoryTopics: false,
    includeCriticalNumbers: false,
    includeVizeAndDrugs: false,
    includeQuestionsAndRubrics: false,
    colorTheme,
    pageFormat
  });

  const finalContent = isMobile
    ? adaptContentForMobilePhone(content, palette)
    : content;

  return {
    ...baseDoc,
    header: (currentPage: number, pageCount: number) => ({
      columns: [
        {
          text: isMobile
            ? `DEÜ İlaç Rehberi · Mobil Mod (${palette.shortLabel})`
            : `DEÜ Hemşirelik Fakültesi · Cerrahi & Ortopedi İlaç Rehberi (${palette.shortLabel})`,
          style: 'pageHeaderLeft'
        },
        {
          text: `Sayfa ${currentPage} / ${pageCount}`,
          alignment: 'right',
          style: 'pageHeaderRight'
        }
      ],
      margin: isMobile ? [14, 10, 14, 0] : [36, 18, 36, 0]
    }),
    content: finalContent
  };
}

export async function downloadDrugsGuidePdf(
  categoryFilter: DrugCategoryGroup = 'all',
  filename = 'DEU-Cerrahi-ve-Ortopedi-60-Ilac-Rehberi-Kitapcigi.pdf',
  colorTheme: PdfColorTheme = 'warm_sepia',
  customDrugsOrScope?: SurgicalDrugItem[] | DrugUsageScopeFilter,
  pageFormat: PdfPageFormat = 'mobile_phone'
): Promise<void> {
  const pdfMakeModule = await import('pdfmake/build/pdfmake');
  const pdfFontsModule = await import('pdfmake/build/vfs_fonts');

  const pdfMake: any = (pdfMakeModule as any).default ?? pdfMakeModule;
  const pdfFonts: any = (pdfFontsModule as any).default ?? pdfFontsModule;
  const vfsData = pdfFonts?.pdfMake?.vfs ?? pdfFonts?.vfs ?? pdfFonts;

  if (typeof pdfMake.addVirtualFileSystem === 'function') {
    pdfMake.addVirtualFileSystem(vfsData);
  } else {
    pdfMake.vfs = vfsData;
  }

  const docDefinition = buildDrugsGuidePdfDefinition(
    categoryFilter,
    colorTheme,
    customDrugsOrScope,
    pageFormat
  );
  const safeDocDef = {
    ...docDefinition,
    content: deepClonePdfNode(docDefinition.content)
  };
  pdfMake.createPdf(safeDocDef).download(filename);
}

/**
 * Converts a Turkish string into an ASCII-safe kebab-case PDF filename segment.
 */
export function slugifyPdfFilename(raw: string): string {
  const trMap: Record<string, string> = {
    ç: 'c',
    Ç: 'C',
    ğ: 'g',
    Ğ: 'G',
    ı: 'i',
    İ: 'I',
    ö: 'o',
    Ö: 'O',
    ş: 's',
    Ş: 'S',
    ü: 'u',
    Ü: 'U'
  };
  return raw
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => trMap[ch] ?? ch)
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

async function triggerPdfMakeDownload(
  docDefinition: any,
  filename: string
): Promise<void> {
  const pdfMakeModule = await import('pdfmake/build/pdfmake');
  const pdfFontsModule = await import('pdfmake/build/vfs_fonts');

  const pdfMake: any = (pdfMakeModule as any).default ?? pdfMakeModule;
  const pdfFonts: any = (pdfFontsModule as any).default ?? pdfFontsModule;
  const vfsData = pdfFonts?.pdfMake?.vfs ?? pdfFonts?.vfs ?? pdfFonts;

  if (typeof pdfMake.addVirtualFileSystem === 'function') {
    pdfMake.addVirtualFileSystem(vfsData);
  } else {
    pdfMake.vfs = vfsData;
  }

  const safeDocDef = {
    ...docDefinition,
    content: deepClonePdfNode(docDefinition.content)
  };
  pdfMake.createPdf(safeDocDef).download(filename);
}

function buildEqualWidths(colCount: number): string[] {
  if (colCount <= 1) return ['*'];
  const pct = Math.floor(100 / colCount);
  return Array.from({ length: colCount }, (_, i) =>
    i === colCount - 1 ? '*' : `${pct}%`
  );
}

/**
 * Builds a complete, standalone single-week / single-chapter PDF for any LectureChapter
 * in LECTURE_CHAPTERS, with full mobile-phone (360x640) or A4 support and eye-comfort themes.
 */
export function buildLectureChapterPdfDefinition(
  chapterOrId: LectureChapter | string,
  colorTheme: PdfColorTheme = 'warm_sepia',
  pageFormat: PdfPageFormat = 'mobile_phone',
  weekOverrideLabel?: string
): any {
  const chapter: LectureChapter | undefined =
    typeof chapterOrId === 'string'
      ? LECTURE_CHAPTERS.find((c) => c.id === chapterOrId)
      : chapterOrId;

  if (!chapter) {
    throw new Error(`Lecture chapter not found: ${String(chapterOrId)}`);
  }

  const palette = PDF_THEME_PALETTES[colorTheme] ?? PDF_THEME_PALETTES.warm_sepia;
  const tableLayout = createThemeTableLayout(palette);
  const isMobile = pageFormat === 'mobile_phone';
  const effectiveWeekLabel = weekOverrideLabel ?? chapter.weekLabel;
  const periodLabel =
    chapter.examPeriod === 'final'
      ? 'FİNAL DÖNEMİ'
      : chapter.examPeriod === 'vize'
        ? 'VİZE DÖNEMİ'
        : 'VİZE & FİNAL ORTAK';

  const content: any[] = [
    {
      text: `DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · ${periodLabel} · ${palette.badgeText}`,
      style: 'facultyHeader'
    },
    {
      text: `${effectiveWeekLabel} — ${chapter.title}`,
      style: 'docTitle'
    },
    {
      text: chapter.subtitle,
      style: 'docSubtitle'
    },
    {
      text: `Ünite ${chapter.chapterNumber} · Branş: ${chapter.categoryLabel} · Tahmini Okuma: ~${chapter.readTimeMinutes} dk · Format: ${isMobile ? 'Mobil Telefon Okuma Dostu' : 'Standart A4'} · Tema: ${palette.shortLabel}`,
      style: 'smallMeta',
      margin: [0, 0, 0, 4]
    },
    {
      canvas: [
        {
          type: 'line',
          x1: 0,
          y1: 2,
          x2: 523,
          y2: 2,
          lineWidth: 1.5,
          lineColor: palette.dividerLine
        }
      ],
      margin: [0, 0, 0, 10]
    }
  ];

  // 1. Learning Objectives
  if (chapter.learningObjectives.length > 0) {
    content.push(
      {
        text: '1. ÖĞRENME HEDEFLERİ VE DERS KAPSAMI',
        style: 'sectionHeader'
      },
      {
        ul: [...chapter.learningObjectives],
        style: 'listText',
        margin: [0, 2, 0, 8]
      }
    );
  }

  // Optional Seminar Prep Block (Weeks 11-15)
  if (chapter.seminarPrep) {
    const sp = chapter.seminarPrep;
    content.push(
      {
        text: `SUNUM ÖN HAZIRLIK DOSYASI (${sp.weekNumber}. HAFTA · ${sp.dateLabel})`,
        style: 'sectionHeader'
      },
      {
        text: `Öğretim Üyesi: ${sp.instructor}  |  Sunum Ekibi: ${sp.presenters}`,
        style: 'smallMeta',
        margin: [0, 0, 0, 3]
      },
      {
        text: `Sunum Odağı: ${sp.seminarFocus}`,
        style: 'bodyItalic',
        margin: [0, 0, 0, 5]
      },
      {
        text: 'Sunumda Mutlaka Dikkat Edilmesi Gereken Kritik Başlıklar:',
        style: 'cardTitle',
        margin: [0, 2, 0, 2]
      },
      {
        ul: [...sp.mustWatchInPresentation],
        style: 'listText',
        margin: [0, 0, 0, 5]
      },
      {
        text: 'Vakada Beklenen Başlıca İlaçlar:',
        style: 'cardTitle',
        margin: [0, 2, 0, 2]
      },
      {
        ul: [...sp.expectedCaseDrugs],
        style: 'listText',
        margin: [0, 0, 0, 5]
      },
      {
        text: 'Kullanılacak Değerlendirme Ölçekleri:',
        style: 'cardTitle',
        margin: [0, 2, 0, 2]
      },
      {
        ul: [...sp.assessmentScales],
        style: 'listText',
        margin: [0, 0, 0, 5]
      }
    );

    if (sp.likelyInstructorQuestions.length > 0) {
      content.push({
        text: 'Hocanın Sorabileceği Kritik Sorular ve Örnek Cevaplar:',
        style: 'subHeader',
        margin: [0, 4, 0, 3]
      });
      sp.likelyInstructorQuestions.forEach((qa, idx) => {
        content.push(
          {
            text: `Soru ${idx + 1}: ${qa.question}`,
            style: 'bodyBold',
            margin: [0, 2, 0, 1]
          },
          {
            text: `Cevap: ${qa.modelAnswer}`,
            style: 'listText',
            margin: [0, 0, 0, 5]
          }
        );
      });
    }
  }

  // 2. Detailed Lecture Sections
  content.push({
    text: `2. DETAYLI KONU ANLATIMI VE KLİNİK REHBER (${chapter.sections.length} BÖLÜM)`,
    style: 'sectionHeader'
  });

  chapter.sections.forEach((sec, idx) => {
    content.push(
      {
        text: `${idx + 1}. ${sec.title}`,
        style: 'subHeader',
        margin: [0, 6, 0, 2]
      },
      {
        text: sec.summary,
        style: 'bodyItalic',
        margin: [0, 0, 0, 4]
      },
      {
        ul: [...sec.keyPoints],
        style: 'listText',
        margin: [0, 0, 0, 4]
      }
    );

    if (sec.clinicalNote) {
      content.push({
        text: `Klinik Not: ${sec.clinicalNote}`,
        style: 'highlightNumbers',
        margin: [0, 1, 0, 5]
      });
    }

    if (sec.comparisonTable && sec.comparisonTable.headers.length > 0) {
      content.push(
        {
          text: `Tablo: ${sec.comparisonTable.title}`,
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        },
        {
          table: {
            headerRows: 1,
            widths: buildEqualWidths(sec.comparisonTable.headers.length),
            body: [
              sec.comparisonTable.headers.map((h) => ({
                text: h,
                style: 'tableHeader'
              })),
              ...sec.comparisonTable.rows.map((row) =>
                row.map((cell, cIdx) => ({
                  text: cell,
                  style: cIdx === 0 ? 'tableCellBold' : 'tableCell'
                }))
              )
            ]
          },
          layout: tableLayout,
          margin: [0, 2, 0, 8]
        }
      );
    }
  });

  // 3. Critical Numbers Table
  if (chapter.criticalNumbers.length > 0) {
    content.push(
      {
        text: `3. KRİTİK SAYISAL DEĞERLER VE KLİNİK EŞİKLER (${chapter.criticalNumbers.length} PARAMETRE)`,
        style: 'sectionHeader'
      },
      {
        table: {
          headerRows: 1,
          widths: ['32%', '24%', '44%'],
          body: [
            [
              { text: 'Parametre / Ölçüt', style: 'tableHeader' },
              { text: 'Kritik Değer / Eşik', style: 'tableHeader' },
              { text: 'Klinik Yorum ve Hemşirelik Notu', style: 'tableHeader' }
            ],
            ...chapter.criticalNumbers.map((cn) => [
              { text: cn.label, style: 'tableCellBold' },
              { text: cn.value, style: 'highlightNumbers' },
              { text: cn.note, style: 'tableCell' }
            ])
          ]
        },
        layout: tableLayout,
        margin: [0, 2, 0, 10]
      }
    );
  }

  // 4. NANDA Care Plans
  if (chapter.nandaCarePlans.length > 0) {
    content.push({
      text: `4. NANDA HEMŞİRELİK TANILARI VE BAKIM PLANLARI (${chapter.nandaCarePlans.length} TANI)`,
      style: 'sectionHeader'
    });

    chapter.nandaCarePlans.forEach((cp, idx) => {
      content.push(
        {
          text: `${idx + 1}. Tanı: ${cp.diagnosis}`,
          style: 'subHeader',
          margin: [0, 5, 0, 2]
        },
        {
          text: `Etiyoloji / İlişkili Faktör: ${cp.etiology}`,
          style: 'smallMeta',
          margin: [0, 0, 0, 1]
        },
        {
          text: `Beklenen Hasta Sonucu (Hedef): ${cp.expectedOutcome}`,
          style: 'bodyItalic',
          margin: [0, 0, 0, 2]
        },
        {
          ul: [...cp.interventions],
          style: 'listText',
          margin: [4, 0, 0, 6]
        }
      );
    });
  }

  // 5. Emergencies
  if (chapter.emergencies.length > 0) {
    content.push(
      {
        text: `5. ACİL KOMPLİKASYONLAR VE HEMŞİRELİK MÜDAHALE PROTOKOLLERİ (${chapter.emergencies.length} PROTOKOL)`,
        style: 'sectionHeader'
      },
      {
        table: {
          headerRows: 1,
          widths: ['22%', '24%', '20%', '34%'],
          body: [
            [
              { text: 'Acil Durum / Komplikasyon', style: 'tableHeader' },
              { text: 'Erken Belirtiler', style: 'tableHeader' },
              { text: 'Geç / Kritik Bulgular', style: 'tableHeader' },
              { text: 'Acil Hemşirelik Müdahalesi', style: 'tableHeader' }
            ],
            ...chapter.emergencies.map((em) => [
              { text: em.name, style: 'dangerNote' },
              { text: em.earlySigns, style: 'tableCell' },
              { text: em.lateSigns ?? '—', style: 'tableCell' },
              { text: em.immediateIntervention, style: 'tableCellBold' }
            ])
          ]
        },
        layout: tableLayout,
        margin: [0, 2, 0, 10]
      }
    );
  }

  // 6. Exam Tips
  if (chapter.examTips.length > 0) {
    const tipsHeading =
      chapter.examPeriod === 'final'
        ? '6. FİNAL SINAVINDA ÇIKABİLECEK SORULAR VE TAM PUAN İPUÇLARI'
        : chapter.examPeriod === 'vize'
          ? '6. VİZE SINAVINDA ÇIKABİLECEK SORULAR VE TAM PUAN İPUÇLARI'
          : '6. SINAVDA ÇIKABİLECEK SORULAR VE TAM PUAN İPUÇLARI';
    content.push(
      {
        text: tipsHeading,
        style: 'sectionHeader'
      },
      {
        ul: [...chapter.examTips],
        style: 'listText',
        margin: [0, 2, 0, 8]
      }
    );
  }

  // 7. Quick Self-Check Question
  const optionLetters = ['A', 'B', 'C', 'D', 'E'];
  content.push(
    {
      text: '7. HIZLI KENDİNİ DEĞERLENDİRME SORUSU VE ÇÖZÜMÜ',
      style: 'sectionHeader'
    },
    {
      text: `Soru: ${chapter.quickCheck.prompt}`,
      style: 'bodyBold',
      margin: [0, 2, 0, 3]
    },
    {
      ul: chapter.quickCheck.options.map(
        (opt, i) => `${optionLetters[i] ?? i + 1}) ${opt}`
      ),
      style: 'listText',
      margin: [0, 0, 0, 4]
    },
    {
      text: `Doğru Cevap: ${optionLetters[chapter.quickCheck.correctIndex] ?? chapter.quickCheck.correctIndex + 1}) ${chapter.quickCheck.options[chapter.quickCheck.correctIndex]}`,
      style: 'highlightNumbers',
      margin: [0, 0, 0, 2]
    },
    {
      text: `Açıklama: ${chapter.quickCheck.rationale}`,
      style: 'bodyItalic',
      margin: [0, 0, 0, 8]
    }
  );

  const baseDoc = buildStudyGuidePdfDefinition({
    categoryFilter: 'all',
    questionSourceFilter: 'all',
    include5AxisAndNanda: false,
    includePostOpAndAnesthesia: false,
    includeCategoryTopics: false,
    includeCriticalNumbers: false,
    includeVizeAndDrugs: false,
    includeQuestionsAndRubrics: false,
    colorTheme,
    pageFormat
  });

  const finalContent = isMobile
    ? adaptContentForMobilePhone(content, palette)
    : content;

  return {
    ...baseDoc,
    header: (currentPage: number, pageCount: number) => ({
      columns: [
        {
          text: isMobile
            ? `${effectiveWeekLabel} · ${chapter.shortTitle}`
            : `DEÜ Cerrahi Hemşireliği · ${effectiveWeekLabel} · ${chapter.shortTitle} (${palette.shortLabel})`,
          style: 'pageHeaderLeft'
        },
        {
          text: `Sayfa ${currentPage} / ${pageCount}`,
          alignment: 'right',
          style: 'pageHeaderRight'
        }
      ],
      margin: isMobile ? [14, 10, 14, 0] : [36, 18, 36, 0]
    }),
    content: finalContent
  };
}

export async function downloadLectureChapterPdf(
  chapterOrId: LectureChapter | string,
  colorTheme: PdfColorTheme = 'warm_sepia',
  pageFormat: PdfPageFormat = 'mobile_phone',
  weekOverrideLabel?: string
): Promise<string> {
  const chapter: LectureChapter | undefined =
    typeof chapterOrId === 'string'
      ? LECTURE_CHAPTERS.find((c) => c.id === chapterOrId)
      : chapterOrId;
  if (!chapter) {
    throw new Error(`Lecture chapter not found: ${String(chapterOrId)}`);
  }

  const weekSlug = slugifyPdfFilename(weekOverrideLabel ?? chapter.weekLabel);
  const titleSlug = slugifyPdfFilename(chapter.shortTitle);
  const formatTag = pageFormat === 'mobile_phone' ? 'Mobil' : 'A4';
  const themeTag =
    colorTheme === 'night_dark'
      ? 'Gece'
      : colorTheme === 'warm_sepia'
        ? 'Sepya'
        : 'Beyaz';
  const filename = `DEU-Konu-Anlatimi-${weekSlug}-${titleSlug}-${formatTag}-${themeTag}.pdf`;

  const docDefinition = buildLectureChapterPdfDefinition(
    chapter,
    colorTheme,
    pageFormat,
    weekOverrideLabel
  );
  await triggerPdfMakeDownload(docDefinition, filename);
  return filename;
}

/**
 * Builds a scholarly single-week PDF for any week in ACADEMIC_LECTURE_WEEKS (purely academic
 * sources with APA citations, evidence grades, NANDA/NOC/NIC, and clinical parameters).
 */
export function buildAcademicLectureWeekPdfDefinition(
  weekOrNumber: AcademicLectureWeek | number,
  colorTheme: PdfColorTheme = 'warm_sepia',
  pageFormat: PdfPageFormat = 'mobile_phone'
): any {
  const week: AcademicLectureWeek | undefined =
    typeof weekOrNumber === 'number'
      ? ACADEMIC_LECTURE_WEEKS.find((w) => w.weekNumber === weekOrNumber)
      : weekOrNumber;

  if (!week) {
    throw new Error(`Academic lecture week not found: ${String(weekOrNumber)}`);
  }

  const palette = PDF_THEME_PALETTES[colorTheme] ?? PDF_THEME_PALETTES.warm_sepia;
  const tableLayout = createThemeTableLayout(palette);
  const isMobile = pageFormat === 'mobile_phone';
  const periodLabel =
    week.examPeriod === 'final' ? 'FİNAL DÖNEMİ' : 'VİZE DÖNEMİ';

  const content: any[] = [
    {
      text: `DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · AKADEMİK KONU ANLATIMI · ${periodLabel}`,
      style: 'facultyHeader'
    },
    {
      text: `${week.weekLabel} (${week.dateLabel}) — ${week.title}`,
      style: 'docTitle'
    },
    {
      text: week.abstract,
      style: 'docSubtitle'
    },
    {
      text: `Branş: ${week.categoryLabel} · Anahtar Kavramlar: ${week.keywords.join(' · ')} · ~${week.estimatedReadMinutes} dk okuma · ${week.references.length} Akademik Kaynak`,
      style: 'smallMeta',
      margin: [0, 0, 0, 4]
    },
    {
      canvas: [
        {
          type: 'line',
          x1: 0,
          y1: 2,
          x2: 523,
          y2: 2,
          lineWidth: 1.5,
          lineColor: palette.dividerLine
        }
      ],
      margin: [0, 0, 0, 10]
    }
  ];

  // 1. Theoretical Sections
  content.push({
    text: `1. KURAMSAL KONU ANLATIMI (${week.sections.length} BÖLÜM)`,
    style: 'sectionHeader'
  });

  week.sections.forEach((sec, idx) => {
    content.push({
      text: `${idx + 1}. ${sec.heading}`,
      style: 'subHeader',
      margin: [0, 6, 0, 2]
    });

    sec.paragraphs.forEach((p) => {
      content.push({
        text: p,
        style: 'listText',
        margin: [0, 0, 0, 4]
      });
    });

    if (sec.structuredPoints.length > 0) {
      content.push({
        ul: sec.structuredPoints.map(
          (pt) => `${pt.term}: ${pt.detail} [${pt.citationIds.join(', ')}]`
        ),
        style: 'listText',
        margin: [0, 0, 0, 5]
      });
    }

    if (sec.comparisonTable && sec.comparisonTable.headers.length > 0) {
      content.push(
        {
          text: `Tablo: ${sec.comparisonTable.caption}`,
          style: 'cardTitle',
          margin: [0, 3, 0, 2]
        },
        {
          table: {
            headerRows: 1,
            widths: buildEqualWidths(sec.comparisonTable.headers.length),
            body: [
              sec.comparisonTable.headers.map((h) => ({
                text: h,
                style: 'tableHeader'
              })),
              ...sec.comparisonTable.rows.map((row) =>
                row.map((cell, cIdx) => ({
                  text: cell,
                  style: cIdx === 0 ? 'tableCellBold' : 'tableCell'
                }))
              )
            ]
          },
          layout: tableLayout,
          margin: [0, 2, 0, 8]
        }
      );
    }
  });

  // 2. Evidence Recommendations
  if (week.evidenceRecommendations.length > 0) {
    content.push(
      {
        text: `2. KANITA DAYALI KILAVUZ ÖNERİLERİ (${week.evidenceRecommendations.length} ÖNERİ)`,
        style: 'sectionHeader'
      },
      {
        table: {
          headerRows: 1,
          widths: ['54%', '22%', '24%'],
          body: [
            [
              { text: 'Klinik Öneri', style: 'tableHeader' },
              { text: 'Kanıt Düzeyi / Öneri Sınıfı', style: 'tableHeader' },
              { text: 'Kaynak Kılavuz', style: 'tableHeader' }
            ],
            ...week.evidenceRecommendations.map((rec) => [
              { text: `${rec.recommendation} [${rec.citationId}]`, style: 'tableCell' },
              { text: rec.evidenceLevel, style: 'highlightNumbers' },
              { text: rec.sourceShort, style: 'tableCellBold' }
            ])
          ]
        },
        layout: tableLayout,
        margin: [0, 2, 0, 10]
      }
    );
  }

  // 3. NANDA / NOC / NIC
  if (week.nursingProcess.length > 0) {
    content.push({
      text: `3. NANDA-I / NOC / NIC HEMŞİRELİK SÜRECİ (${week.nursingProcess.length} TANI)`,
      style: 'sectionHeader'
    });

    week.nursingProcess.forEach((np, idx) => {
      content.push(
        {
          text: `${idx + 1}. ${np.nandaDiagnosis} (${np.domain}) [${np.citationId}]`,
          style: 'subHeader',
          margin: [0, 5, 0, 2]
        },
        {
          text: `NOC Beklenen Sonuç: ${np.nocOutcome}`,
          style: 'bodyItalic',
          margin: [0, 0, 0, 2]
        },
        {
          ul: [...np.nicInterventions],
          style: 'listText',
          margin: [4, 0, 0, 2]
        },
        {
          text: `Bilimsel Gerekçe: ${np.rationale}`,
          style: 'smallMeta',
          margin: [0, 0, 0, 6]
        }
      );
    });
  }

  // 4. Clinical Parameters
  if (week.clinicalParameters.length > 0) {
    content.push(
      {
        text: `4. KLİNİK PARAMETRELER VE PATOLOJİK EŞİKLER (${week.clinicalParameters.length} PARAMETRE)`,
        style: 'sectionHeader'
      },
      {
        table: {
          headerRows: 1,
          widths: ['24%', '20%', '22%', '34%'],
          body: [
            [
              { text: 'Parametre', style: 'tableHeader' },
              { text: 'Referans Aralığı', style: 'tableHeader' },
              { text: 'Patolojik Eşik', style: 'tableHeader' },
              { text: 'Fizyolojik Gerekçe', style: 'tableHeader' }
            ],
            ...week.clinicalParameters.map((cp) => [
              { text: cp.parameter, style: 'tableCellBold' },
              { text: cp.referenceRange, style: 'tableCell' },
              { text: cp.pathologicalThreshold, style: 'dangerNote' },
              { text: cp.physiologicalRationale, style: 'tableCell' }
            ])
          ]
        },
        layout: tableLayout,
        margin: [0, 2, 0, 10]
      }
    );
  }

  // 5. APA Bibliography
  if (week.references.length > 0) {
    content.push(
      {
        text: `5. APA AKADEMİK KAYNAKÇA (${week.references.length} KAYNAK)`,
        style: 'sectionHeader'
      },
      {
        ul: week.references.map(
          (ref) =>
            `[${ref.id}] (${ACADEMIC_SOURCE_TYPE_LABELS[ref.sourceType]}) ${ref.citation}`
        ),
        style: 'smallMeta',
        margin: [0, 2, 0, 8]
      }
    );
  }

  const baseDoc = buildStudyGuidePdfDefinition({
    categoryFilter: 'all',
    questionSourceFilter: 'all',
    include5AxisAndNanda: false,
    includePostOpAndAnesthesia: false,
    includeCategoryTopics: false,
    includeCriticalNumbers: false,
    includeVizeAndDrugs: false,
    includeQuestionsAndRubrics: false,
    colorTheme,
    pageFormat
  });

  const finalContent = isMobile
    ? adaptContentForMobilePhone(content, palette)
    : content;

  return {
    ...baseDoc,
    header: (currentPage: number, pageCount: number) => ({
      columns: [
        {
          text: isMobile
            ? `Akademik · ${week.weekLabel} · ${week.shortTitle}`
            : `DEÜ Akademik Kaynaklar · ${week.weekLabel} · ${week.shortTitle} (${palette.shortLabel})`,
          style: 'pageHeaderLeft'
        },
        {
          text: `Sayfa ${currentPage} / ${pageCount}`,
          alignment: 'right',
          style: 'pageHeaderRight'
        }
      ],
      margin: isMobile ? [14, 10, 14, 0] : [36, 18, 36, 0]
    }),
    content: finalContent
  };
}

export async function downloadAcademicLectureWeekPdf(
  weekOrNumber: AcademicLectureWeek | number,
  colorTheme: PdfColorTheme = 'warm_sepia',
  pageFormat: PdfPageFormat = 'mobile_phone'
): Promise<string> {
  const week: AcademicLectureWeek | undefined =
    typeof weekOrNumber === 'number'
      ? ACADEMIC_LECTURE_WEEKS.find((w) => w.weekNumber === weekOrNumber)
      : weekOrNumber;
  if (!week) {
    throw new Error(`Academic lecture week not found: ${String(weekOrNumber)}`);
  }

  const titleSlug = slugifyPdfFilename(week.shortTitle);
  const formatTag = pageFormat === 'mobile_phone' ? 'Mobil' : 'A4';
  const themeTag =
    colorTheme === 'night_dark'
      ? 'Gece'
      : colorTheme === 'warm_sepia'
        ? 'Sepya'
        : 'Beyaz';
  const filename = `DEU-Akademik-Konu-${week.weekNumber}-Hafta-${titleSlug}-${formatTag}-${themeTag}.pdf`;

  const docDefinition = buildAcademicLectureWeekPdfDefinition(
    week,
    colorTheme,
    pageFormat
  );
  await triggerPdfMakeDownload(docDefinition, filename);
  return filename;
}

export interface ClassicExamPdfExportOptions {
  scope: ClassicExamPdfScope;
  caseId?: string;
  answerMode: ClassicExamPdfAnswerMode;
  colorTheme?: PdfColorTheme;
  pageFormat?: PdfPageFormat;
}

function buildRuledWritingLines(
  lineCount: number,
  width: number,
  lineColor: string
): any[] {
  return Array.from({ length: lineCount }, () => ({
    canvas: [
      {
        type: 'line',
        x1: 0,
        y1: 14,
        x2: width,
        y2: 14,
        lineWidth: 0.6,
        lineColor
      }
    ],
    margin: [0, 0, 0, 2]
  }));
}

/**
 * Builds a dedicated Classical Exam Rehearsal PDF for either a single clinical case,
 * Vize (6 cases), Final (7 cases), or all 13 cases in 3 modes:
 * - with_solutions: questions + model answers + rubrics inline
 * - blank_exam_sheet: printable exam sheet with ruled lines, zero solutions
 * - solutions_at_end: full exam questions first, answer key & rubrics on trailing pages
 */
export function buildClassicExamRehearsalPdfDefinition(
  options: ClassicExamPdfExportOptions
): any {
  const colorTheme = options.colorTheme ?? 'classic_white';
  const pageFormat = options.pageFormat ?? 'a4_standard';
  const palette = PDF_THEME_PALETTES[colorTheme] ?? PDF_THEME_PALETTES.classic_white;
  const tableLayout = createThemeTableLayout(palette);
  const isMobile = pageFormat === 'mobile_phone';
  const lineWidth = isMobile ? 330 : 520;

  let targetCases: ClassicExamCase[];
  if (options.scope === 'single_case') {
    const matched = options.caseId
      ? CLASSIC_EXAM_CASES.find((c) => c.id === options.caseId)
      : CLASSIC_EXAM_CASES[0];
    if (!matched) {
      throw new Error(`Classic exam case not found: ${String(options.caseId)}`);
    }
    targetCases = [matched];
  } else if (options.scope === 'vize_all') {
    targetCases = CLASSIC_EXAM_CASES.filter((c) => c.examPeriod === 'vize');
  } else if (options.scope === 'final_all') {
    targetCases = CLASSIC_EXAM_CASES.filter((c) => c.examPeriod === 'final');
  } else {
    targetCases = CLASSIC_EXAM_CASES;
  }

  const totalQuestions = targetCases.reduce((acc, c) => acc + c.questions.length, 0);
  const totalPoints = targetCases.reduce((acc, c) => acc + getClassicCaseMaxPoints(c), 0);

  const scopeTitle =
    options.scope === 'single_case'
      ? `${targetCases[0].weekLabel} — ${targetCases[0].title}`
      : options.scope === 'vize_all'
        ? 'VİZE DÖNEMİ KLASİK SINAV PROVASI (1–6. HAFTA · 6 VAKA)'
        : options.scope === 'final_all'
          ? 'FİNAL DÖNEMİ KLASİK SINAV PROVASI (9–15. HAFTA · 7 VAKA)'
          : 'TÜM DÖNEM KLASİK SINAV PROVASI (13 KLİNİK VAKA · 39 KLASİK SORU)';

  const modeLabel =
    options.answerMode === 'blank_exam_sheet'
      ? 'BOŞ SINAV KAĞIDI (ÇÖZÜMSÜZ PROVA)'
      : options.answerMode === 'solutions_at_end'
        ? 'SORULAR ÖNDE + CEVAP ANAHTARI SONDA'
        : 'SORULAR + TAM PUAN ÇÖZÜMLER VE RUBRİK';

  const content: any[] = [
    {
      text: `DOKUZ EYLÜL ÜNİVERSİTESİ HEMŞİRELİK FAKÜLTESİ · KLASİK SINAV PROVASI · ${modeLabel}`,
      style: 'facultyHeader'
    },
    {
      text: scopeTitle,
      style: 'docTitle'
    },
    {
      text: `Kapsam: ${targetCases.length} Klinik Vaka · ${totalQuestions} Klasik Soru · Toplam ${totalPoints} Puan · Format: ${isMobile ? 'Mobil Telefon' : 'A4 Yazıcı Dostu'} · Tema: ${palette.shortLabel}`,
      style: 'docSubtitle',
      margin: [0, 1, 0, 6]
    },
    {
      canvas: [
        {
          type: 'line',
          x1: 0,
          y1: 2,
          x2: lineWidth,
          y2: 2,
          lineWidth: 1.5,
          lineColor: palette.dividerLine
        }
      ],
      margin: [0, 0, 0, 8]
    }
  ];

  // Exam paper header box for blank sheet or solutions_at_end
  if (
    options.answerMode === 'blank_exam_sheet' ||
    options.answerMode === 'solutions_at_end'
  ) {
    content.push({
      table: {
        headerRows: 0,
        widths: ['50%', '50%'],
        body: [
          [
            { text: 'Adı Soyadı: ________________________________', style: 'tableCellBold' },
            { text: 'Öğrenci No / Şube: ________________________', style: 'tableCellBold' }
          ],
          [
            { text: 'Tarih: ____ / ____ / 2026', style: 'tableCell' },
            { text: `Alınan Puan: ________ / ${totalPoints}`, style: 'tableCellBold' }
          ]
        ]
      },
      layout: tableLayout,
      margin: [0, 0, 0, 10]
    });
  }

  // Render Cases & Questions
  targetCases.forEach((examCase, caseIdx) => {
    const periodTag = examCase.examPeriod === 'final' ? 'FİNAL' : 'VİZE';
    const caseMaxPts = getClassicCaseMaxPoints(examCase);

    content.push(
      {
        text: `VAKA ${caseIdx + 1} · ${examCase.weekLabel.toUpperCase()} (${periodTag}) — ${examCase.title.toUpperCase()}`,
        style: 'sectionHeader',
        pageBreak: caseIdx > 0 ? 'before' : undefined
      },
      {
        text: `${examCase.patientTag}  ·  ${examCase.categoryLabel}  ·  Tarih: ${examCase.dateLabel}  ·  Toplam ${caseMaxPts} Puan${examCase.isDraft ? '  ·  [Taslak Sunum Verisi]' : ''}`,
        style: 'smallMeta',
        margin: [0, 0, 0, 4]
      },
      {
        text: `Klinik Olgu Özeti: ${examCase.caseVignette}`,
        style: 'bodyItalic',
        margin: [0, 0, 0, 6]
      }
    );

    if (options.answerMode === 'with_solutions' && examCase.keyExamFocus.length > 0) {
      content.push(
        {
          text: 'Bu Vakada Sınavın Temel Odak Noktaları:',
          style: 'cardTitle',
          margin: [0, 2, 0, 2]
        },
        {
          ul: [...examCase.keyExamFocus],
          style: 'smallMeta',
          margin: [0, 0, 0, 6]
        }
      );
    }

    examCase.questions.forEach((q, qIdx) => {
      content.push(
        {
          text: `SORU ${qIdx + 1} [${q.code}] — ${q.title} (${q.points} Puan · ${q.focusLabel})`,
          style: 'subHeader',
          margin: [0, 6, 0, 2]
        },
        {
          text: q.questionPrompt,
          style: 'bodyBold',
          margin: [0, 0, 0, 4]
        }
      );

      if (options.answerMode === 'blank_exam_sheet') {
        content.push(
          ...buildRuledWritingLines(isMobile ? 6 : 8, lineWidth, palette.tableBorder),
          { text: '', margin: [0, 0, 0, 6] }
        );
      } else if (options.answerMode === 'solutions_at_end') {
        content.push(
          ...buildRuledWritingLines(isMobile ? 4 : 5, lineWidth, palette.tableBorder),
          { text: '', margin: [0, 0, 0, 4] }
        );
      } else {
        content.push(
          {
            text: 'Tam Puan Yazılı Çözüm:',
            style: 'cardTitle',
            margin: [0, 3, 0, 2]
          },
          {
            stack: q.modelAnswer.map((para) => ({
              text: para,
              style: 'listText',
              margin: [0, 0, 0, 3]
            })),
            margin: [4, 0, 0, 4]
          },
          {
            text: `Puanlama Rubriği (Toplam ${q.points} Puan):`,
            style: 'cardTitle',
            margin: [0, 2, 0, 2]
          },
          {
            table: {
              headerRows: 1,
              widths: ['*', 54],
              body: [
                [
                  { text: 'Değerlendirme Kriteri', style: 'tableHeader' },
                  { text: 'Puan', style: 'tableHeader', alignment: 'right' }
                ],
                ...q.rubricCriteria.map((rc) => [
                  { text: rc.label, style: 'tableCell' },
                  { text: `+${rc.points} p`, style: 'tableCellBold', alignment: 'right' }
                ])
              ]
            },
            layout: tableLayout,
            margin: [0, 0, 0, 4]
          },
          {
            text: `Sınavda Puan Kırdıran Tuzak: ${q.examPitfall}`,
            style: 'dangerNote',
            margin: [0, 0, 0, 8]
          }
        );
      }
    });
  });

  // Trailing Answer Key section when solutions_at_end is selected
  if (options.answerMode === 'solutions_at_end') {
    content.push({
      text: `CEVAP ANAHTARI VE PUANLAMA RUBRİĞİ (${targetCases.length} VAKA · ${totalQuestions} SORU)`,
      style: 'sectionHeader',
      pageBreak: 'before'
    });

    targetCases.forEach((examCase, caseIdx) => {
      content.push({
        text: `VAKA ${caseIdx + 1} (${examCase.weekLabel}) — ${examCase.shortTitle} (${examCase.patientTag})`,
        style: 'subHeader',
        margin: [0, 6, 0, 3]
      });

      examCase.questions.forEach((q, qIdx) => {
        content.push(
          {
            text: `Soru ${qIdx + 1} [${q.code}] — ${q.title} (${q.points} Puan)`,
            style: 'cardTitle',
            margin: [0, 4, 0, 2]
          },
          {
            text: 'Tam Puan Yazılı Çözüm:',
            style: 'bodyBold',
            margin: [0, 1, 0, 2]
          },
          {
            stack: q.modelAnswer.map((para) => ({
              text: para,
              style: 'listText',
              margin: [0, 0, 0, 2.5]
            })),
            margin: [4, 0, 0, 3]
          },
          {
            ul: q.rubricCriteria.map((rc) => `[+${rc.points} Puan] ${rc.label}`),
            style: 'smallMeta',
            margin: [0, 0, 0, 3]
          },
          {
            text: `Sınavda Puan Kırdıran Tuzak: ${q.examPitfall}`,
            style: 'dangerNote',
            margin: [0, 0, 0, 6]
          }
        );
      });
    });
  }

  const baseDoc = buildStudyGuidePdfDefinition({
    categoryFilter: 'all',
    questionSourceFilter: 'all',
    include5AxisAndNanda: false,
    includePostOpAndAnesthesia: false,
    includeCategoryTopics: false,
    includeCriticalNumbers: false,
    includeVizeAndDrugs: false,
    includeQuestionsAndRubrics: false,
    colorTheme,
    pageFormat
  });

  const finalContent = isMobile
    ? adaptContentForMobilePhone(content, palette)
    : content;

  const headerShortScope =
    options.scope === 'single_case'
      ? `${targetCases[0].weekLabel} · ${targetCases[0].shortTitle}`
      : options.scope === 'vize_all'
        ? 'Vize (6 Vaka)'
        : options.scope === 'final_all'
          ? 'Final (7 Vaka)'
          : 'Tüm 13 Vaka';

  return {
    ...baseDoc,
    header: (currentPage: number, pageCount: number) => ({
      columns: [
        {
          text: isMobile
            ? `Klasik Prova · ${headerShortScope}`
            : `DEÜ Cerrahi Hemşireliği · Klasik Sınav Provası · ${headerShortScope} (${palette.shortLabel})`,
          style: 'pageHeaderLeft'
        },
        {
          text: `Sayfa ${currentPage} / ${pageCount}`,
          alignment: 'right',
          style: 'pageHeaderRight'
        }
      ],
      margin: isMobile ? [14, 10, 14, 0] : [36, 18, 36, 0]
    }),
    content: finalContent
  };
}

export async function downloadClassicExamRehearsalPdf(
  options: ClassicExamPdfExportOptions
): Promise<string> {
  const colorTheme = options.colorTheme ?? 'classic_white';
  const pageFormat = options.pageFormat ?? 'a4_standard';
  const formatTag = pageFormat === 'mobile_phone' ? 'Mobil' : 'A4';
  const themeTag =
    colorTheme === 'night_dark'
      ? 'Gece'
      : colorTheme === 'warm_sepia'
        ? 'Sepya'
        : 'Beyaz';
  const modeTag =
    options.answerMode === 'blank_exam_sheet'
      ? 'Bos-Sinav-Kagidi'
      : options.answerMode === 'solutions_at_end'
        ? 'Cevap-Anahtari-Sonda'
        : 'Cozumlu-ve-Rubrikli';

  let scopeSlug = 'Tum-13-Vaka';
  if (options.scope === 'single_case') {
    const target = options.caseId
      ? CLASSIC_EXAM_CASES.find((c) => c.id === options.caseId)
      : CLASSIC_EXAM_CASES[0];
    if (target) {
      scopeSlug = `${target.weekNumber}-Hafta-${slugifyPdfFilename(target.shortTitle)}`;
    }
  } else if (options.scope === 'vize_all') {
    scopeSlug = 'Vize-6-Vaka';
  } else if (options.scope === 'final_all') {
    scopeSlug = 'Final-7-Vaka';
  }

  const filename = `DEU-Klasik-Sinav-Provasi-${scopeSlug}-${modeTag}-${formatTag}-${themeTag}.pdf`;
  const docDefinition = buildClassicExamRehearsalPdfDefinition(options);
  await triggerPdfMakeDownload(docDefinition, filename);
  return filename;
}




