import { CategoryId, ExamPeriodFilter } from '../types/exam';

export type SyllabusEntryType =
  | 'ders_vaka'
  | 'tatil'
  | 'ara_sinav'
  | 'degerlendirme';

export type SyllabusPresentationStatus =
  | 'yuklendi'
  | 'taslak'
  | 'referans_mevcut'
  | 'bekleniyor'
  | 'ozel';

export interface SyllabusWeekItem {
  weekNumber: number;
  dateLabel: string;
  timeSlot: string;
  period: 'vize' | 'final';
  entryType: SyllabusEntryType;
  topicTitle: string;
  presenters?: string;
  instructor: string;
  linkedModuleId?: string;
  linkedLectureId?: string;
  linkedCategoryId?: CategoryId;
  status: SyllabusPresentationStatus;
  statusNote: string;
}

export const WEEKLY_SYLLABUS_SUBE1: SyllabusWeekItem[] = [
  {
    weekNumber: 1,
    dateLabel: '17.09.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ders_vaka',
    topicTitle:
      'İntörn Tanıtım Sunumu · Ameliyathane Hemşireliği ve Çalışan Güvenliği (ICN 2021 Etik Kodlar)',
    instructor: 'Doç. Dr. Eda A. Kankaya',
    linkedModuleId: 'sunum-ameliyathane-kdh',
    linkedLectureId: 'konu-perioperatif-ameliyathane-eras',
    linkedCategoryId: 'genel_cerrahi',
    status: 'yuklendi',
    statusNote: 'Sunum notları & klasik sorular yüklendi'
  },
  {
    weekNumber: 2,
    dateLabel: '24.09.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ders_vaka',
    topicTitle:
      'Örnek Vaka (Tiroid Cerrahisi) ve Hasta Güvenliği (ICN 2021 Etik Kodlar)',
    instructor: 'Prof. Dr. Özlem Bilik',
    linkedModuleId: 'sunum-tiroid',
    linkedLectureId: 'konu-tiroid-cerrahisi',
    linkedCategoryId: 'genel_cerrahi',
    status: 'yuklendi',
    statusNote: 'Hasta Ç.E. vaka sunumu & bakım planı yüklendi'
  },
  {
    weekNumber: 3,
    dateLabel: '01.10.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ders_vaka',
    topicTitle: 'Kanıta Dayalı Hemşirelik',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer',
    linkedModuleId: 'sunum-kdh',
    linkedLectureId: 'konu-perioperatif-ameliyathane-eras',
    linkedCategoryId: 'genel_cerrahi',
    status: 'yuklendi',
    statusNote: 'PICO, kanıt düzeyleri, ERAS & Aldrete yüklendi'
  },
  {
    weekNumber: 4,
    dateLabel: '08.10.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ders_vaka',
    topicTitle:
      'Göğüs Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (Lobektomi / VATS)',
    presenters: 'Mukaddes GÜNGÖR',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer',
    linkedModuleId: 'sunum-gogus',
    linkedLectureId: 'konu-gogus-cerrahisi-drenaj',
    linkedCategoryId: 'genel_cerrahi',
    status: 'yuklendi',
    statusNote: 'Hasta A.G.S. VATS vaka sunumu yüklendi'
  },
  {
    weekNumber: 5,
    dateLabel: '15.10.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ders_vaka',
    topicTitle:
      'Kırık / Omuz Cerrahisi Geçirmiş, Alçılı veya Çoklu Travmalı Hastanın Hemşirelik Bakımı',
    presenters: 'Yağmur ÖZÇELİK, Jennet AKMURADOVA',
    instructor: 'Prof. Dr. Özlem Bilik',
    linkedModuleId: 'sunum-ortopedi',
    linkedLectureId: 'konu-kirik-travma-kompartman',
    linkedCategoryId: 'ortopedi',
    status: 'yuklendi',
    statusNote: 'Hasta S.S. kırık/travma & 8 parametreli NVT yüklendi'
  },
  {
    weekNumber: 6,
    dateLabel: '22.10.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ders_vaka',
    topicTitle: 'KABG Cerrahisi Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Sude SAPMAZ',
    instructor: 'Doç. Dr. Eda A. Kankaya',
    linkedModuleId: 'sunum-kardiyoloji',
    linkedLectureId: 'konu-kabg-kpb-bakim',
    linkedCategoryId: 'kardiyoloji',
    status: 'yuklendi',
    statusNote:
      '12. hafta ile konu yer değiştirerek Vize kapsamında işlendi · Sude Sapmaz CABG vaka sunumu (Z.K.) & soruları yüklü'
  },
  {
    weekNumber: 7,
    dateLabel: '29.10.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'tatil',
    topicTitle: '29 Ekim Cumhuriyet Bayramı (Resmi Tatil)',
    instructor: 'Resmi Tatil',
    status: 'ozel',
    statusNote: 'Ders yapılmayacaktır'
  },
  {
    weekNumber: 8,
    dateLabel: '05.11.2026',
    timeSlot: '08.30-12.15',
    period: 'vize',
    entryType: 'ara_sinav',
    topicTitle: 'ARA SINAV (VİZE)',
    instructor: 'Doç. Dr. Eda A. Kankaya',
    status: 'ozel',
    statusNote: '1–6. hafta konuları kapsamı'
  },
  {
    weekNumber: 9,
    dateLabel: '12.11.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle: 'Ampütasyon Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Merve SANDALOĞLU, Mehmet Hüseyin DERDİYOK',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer',
    linkedModuleId: 'sunum-amputasyon-final',
    linkedLectureId: 'konu-amputasyon-bakim',
    linkedCategoryId: 'ortopedi',
    status: 'yuklendi',
    statusNote: 'Hasta O.K. (107 slayt) + 16 ilaç + 8 bakım planı + 4 soru yüklendi'
  },
  {
    weekNumber: 10,
    dateLabel: '19.11.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle: 'Anevrizma Cerrahisi Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Eyüphan ERCAN',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer',
    linkedModuleId: 'sunum-anevrizma-final',
    linkedLectureId: 'konu-anevrizma-damar-cerrahisi',
    linkedCategoryId: 'kardiyoloji',
    status: 'taslak',
    statusNote:
      'Taslak sürüm yüklendi (Hasta G.Ö. · Renal Arter Anevrizması · 99 slayt · Revize sürüm gelince güncellenecek)'
  },
  {
    weekNumber: 11,
    dateLabel: '26.11.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle: 'Total Kalça Protezi Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Nilay İBİŞ, Mustafa SÖNMEZ',
    instructor: 'Prof. Dr. Özlem Bilik',
    linkedModuleId: 'sunum-tkp-final',
    linkedLectureId: 'konu-total-kalca-protezi',
    linkedCategoryId: 'ortopedi',
    status: 'yuklendi',
    statusNote:
      'Nihai sürüm yüklendi (Hasta M.A. · 79/E · Bilateral Femur Fraktürü / Sol Parsiyel Kalça Protezi · 113 slayt · Yağ Embolisi bakım planı & 17 Blooket sorusu dahil)'
  },
  {
    weekNumber: 12,
    dateLabel: '03.12.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle:
      'Damar Cerrahisi (Anevrizma, PAH, ASO) Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Rabia KOÇ',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer',
    linkedLectureId: 'konu-damar-cerrahisi-pah-aso',
    linkedCategoryId: 'kardiyoloji',
    status: 'bekleniyor',
    statusNote:
      '6. hafta KABG ile yer değiştirerek Final kapsamına alındı · Ön hazırlık konu anlatımı & hoca soruları hazır'
  },
  {
    weekNumber: 13,
    dateLabel: '10.12.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle: 'Total Diz Protezi Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Ayda Nur UÇAR',
    instructor: 'Prof. Dr. Özlem Bilik',
    linkedModuleId: 'sunum-tdp-final',
    linkedLectureId: 'konu-total-diz-protezi',
    linkedCategoryId: 'ortopedi',
    status: 'taslak',
    statusNote:
      'Taslak sürüm yüklendi (Hasta M.Y. · Sol Gonartroz / Sol TDP · 124 slayt · Nihai sürüm gelince güncellenecek)'
  },
  {
    weekNumber: 14,
    dateLabel: '17.12.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle: 'Skolyoz / Omurga Cerrahisi Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Dilek GÜNDÜZ, Mevlüt Kerim ÖZTÜRK',
    instructor: 'Prof. Dr. Özlem Bilik',
    linkedModuleId: 'sunum-skolyoz-final',
    linkedLectureId: 'konu-skolyoz-omurga-cerrahisi',
    linkedCategoryId: 'ortopedi',
    status: 'taslak',
    statusNote:
      'Revizesiz taslak yüklendi (Hasta S.N.Ö. · Konjenital Skolyoz · T5–L4 + Ponte + Kostoplasti · 113 slayt · Nihai sürüm gelince güncellenecek)'
  },
  {
    weekNumber: 15,
    dateLabel: '24.12.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'ders_vaka',
    topicTitle: 'Kalp Kapak Cerrahisi Yapılan Hastanın Hemşirelik Bakımı',
    presenters: 'Heja ÖKTEN',
    instructor: 'Doç. Dr. Eda A. Kankaya',
    linkedLectureId: 'konu-kalp-kapak-cerrahisi',
    linkedCategoryId: 'kardiyoloji',
    status: 'bekleniyor',
    statusNote:
      'Sunuma ön hazırlık konu anlatımı (Warfarin/INR, pacemaker, endokardit) & hoca soruları hazır'
  },
  {
    weekNumber: 16,
    dateLabel: '31.12.2026',
    timeSlot: '08.30-12.15',
    period: 'final',
    entryType: 'degerlendirme',
    topicTitle: 'Reflekşın · Geri Bildirim Alma ve Verme',
    instructor: 'Doç. Dr. Eda A. Kankaya',
    status: 'ozel',
    statusNote: 'Dönem sonu değerlendirme · ardından FİNAL SINAVI'
  }
];

export function filterSyllabusByPeriod(
  items: SyllabusWeekItem[],
  period: ExamPeriodFilter
): SyllabusWeekItem[] {
  if (period === 'all') return items;
  return items.filter((item) => item.period === period);
}

export function getSyllabusSummary(items: SyllabusWeekItem[]) {
  const academicWeeks = items.filter((w) => w.entryType === 'ders_vaka');
  const uploadedCount = academicWeeks.filter(
    (w) =>
      w.status === 'yuklendi' ||
      w.status === 'taslak' ||
      w.status === 'referans_mevcut'
  ).length;
  const upcomingCount = academicWeeks.filter((w) => w.status === 'bekleniyor').length;
  const vizeTopicsCount = academicWeeks.filter((w) => w.period === 'vize').length;
  const finalTopicsCount = academicWeeks.filter((w) => w.period === 'final').length;

  return {
    totalWeeks: items.length,
    academicWeeksCount: academicWeeks.length,
    uploadedCount,
    upcomingCount,
    vizeTopicsCount,
    finalTopicsCount
  };
}
