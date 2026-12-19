import { normalizeTurkish } from '../utils/examLogic';

export type DrugCategoryGroup =
  | 'all'
  | 'tiroid_vaka'
  | 'gogus_vaka'
  | 'ortopedi_vaka'
  | 'cabg_kardiyoloji'
  | 'antikoagulan_kopruleme'
  | 'anestezi_antidot'
  | 'ortopedi_antibiyotik'
  | 'ortopedi_analjezik_kas'
  | 'ortopedi_kardiyo_elektrolit'
  | 'ortopedi_sss_endokrin_diger';

export type DrugUsageScope = 'vize_vakasi' | 'ortopedi_defteri_ek';

export type DrugUsageScopeFilter =
  | 'all'
  | 'vize_vakasi'
  | 'ortopedi_defteri_ek'
  | 'ortopedi_defteri_tumu';

export type DrugPreOpActionTag =
  | 'kesilir'
  | 'kesilmez_devam'
  | 'postop_veya_acil'
  | 'antidot';

export interface SurgicalDrugItem {
  id: string;
  code: string;
  tradeName: string;
  activeIngredient: string;
  pharmacologicalGroup: string;
  routeAndDose: string;
  categoryGroup: Exclude<DrugCategoryGroup, 'all'>;
  categoryGroupLabel: string;
  vizeCaseOrSource: string;
  usageScope: DrugUsageScope;
  usageScopeLabel: string;
  inOrthopedicsHandbook: boolean;
  orthopedicsSection?: string;
  preOpActionTag: DrugPreOpActionTag;
  preOpActionLabel: string;
  indication: string;
  mechanismOfAction: string;
  sideEffects: string[];
  perioperativeRule: string;
  nursingInterventions: string[];
  antidoteOrCriticalInteraction: string;
  examQuestionTip: string;
  affectsPotassium?: 'falls' | 'rises' | 'none';
}

export const DRUG_USAGE_SCOPE_TABS: {
  id: DrugUsageScopeFilter;
  label: string;
  badge: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'Tüm İlaçlar (Vize & Final Vakaları + Ortopedi Defteri)',
    badge: '70 İLAÇ',
    description:
      '6 Vize Sunumu + 5 Final Vakası (Amputasyon O.K., Anevrizma G.Ö. Taslak, TKP M.A., TDP M.Y. Taslak & Skolyoz S.N.Ö. Revizesiz Taslak) sunumlarında kullanılan 42 ilaç ile DEÜ Ortopedi Servisi İlaç Defteri’ndeki 28 vaka dışı ek ilacın tamamı.'
  },
  {
    id: 'vize_vakasi',
    label: 'Sadece Vaka Sunumlarında (Vize & Final) Kullanılanlar',
    badge: '42 VAKA İLACI',
    description:
      'Tiroidektomi (Ç.E.), Göğüs VATS (A.G.S.), Kırık (S.S.), CABG (Z.K.), Final Amputasyon (O.K.), Final Anevrizma (G.Ö.), Final TKP (M.A.), Final TDP (M.Y.) ve Final Skolyoz (S.N.Ö. Taslak) sunumlarında doğrudan geçen ilaçlar.'
  },
  {
    id: 'ortopedi_defteri_ek',
    label: 'Ortopedi Defteri — Vakalarda Kullanılmayan Ek İlaçlar',
    badge: '28 VAKA DIŞI İLAÇ',
    description:
      'DEÜ Ortopedi ve Travmatoloji Kliniği İlaç Defteri’nde yer alan ancak vaka sunumlarında doğrudan kullanılmayan ekstra klinik servis ilaçları.'
  },
  {
    id: 'ortopedi_defteri_tumu',
    label: 'DEÜ Ortopedi Servisi İlaç Defteri (Tam Liste)',
    badge: '54 DEFTER İLACI',
    description:
      '18 sayfalık DEÜ Ortopedi Kliniği İlaç Rehberi ve Hemşirelik El Defteri’ndeki 11 bölümün tamamı (Vakalarda geçen ortak ilaçlar + Vaka dışı ek ilaçlar).'
  }
];

export const DRUG_CATEGORY_TABS: {
  id: DrugCategoryGroup;
  label: string;
  shortDesc: string;
}[] = [
  {
    id: 'all',
    label: 'Tüm Gruplar',
    shortDesc: '6 Vize + 5 Final (Amputasyon, Anevrizma, TKP, TDP & Skolyoz) Sunumu & DEÜ Ortopedi El Defteri (11 Bölüm)'
  },
  {
    id: 'tiroid_vaka',
    label: '1. Tiroidektomi Vakası (Ç.E.)',
    shortDesc: 'Levotiron, Metpamit, Novalgine, Nexium, Kalsiyum Glukonat, PTU'
  },
  {
    id: 'gogus_vaka',
    label: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    shortDesc: 'Tensart, Norvasc, Diaformin, Pratin, Desyrel, Mucinac, Tropisal, Budenosin'
  },
  {
    id: 'ortopedi_vaka',
    label: '3. Kırık, TKP, TDP & Skolyoz Ortopedi Vakaları (S.S., M.A., M.Y. & S.N.Ö.)',
    shortDesc: 'Cezol, Petisel, Ramadex/Contramal, Granitron, Transamin, Triplixam, Vasoserc, Avodart, Zyzapin, Abilify, Duphalac'
  },
  {
    id: 'cabg_kardiyoloji',
    label: '4. CABG & Damar/Anevrizma Cerrahisi (Z.K. & G.Ö.)',
    shortDesc: 'Trinity, Furoson, Aldactone/Spylacton, Fludex SR, Kardozin, Saneloc, Coraspin, Klogel, Actrapid'
  },
  {
    id: 'antikoagulan_kopruleme',
    label: '5. Antikoagülanlar & Köprüleme',
    shortDesc: 'Coumadin, Clexane/Oksapar, Heparin & Protamin, Rivoksar, Pletal, Tromboflat'
  },
  {
    id: 'anestezi_antidot',
    label: '6. Anestezi Acilleri & Antidotlar',
    shortDesc: 'Dantrolen, Nalokson, Flumazenil, Sugammadeks, Neostigmin+Atropin'
  },
  {
    id: 'ortopedi_antibiyotik',
    label: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    shortDesc: 'Vancotek, Tekosit, Polinoksid, Klindaver, Genthaver, Merosid, Tipraxin, Biteral, Cipropol, Roxipime, Fungidas'
  },
  {
    id: 'ortopedi_analjezik_kas',
    label: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    shortDesc: 'Partemol IV, Arveles, Dikloron, Epoxx, Fentanil, Buscopan, Naprosyn/Hirelix Jel'
  },
  {
    id: 'ortopedi_kardiyo_elektrolit',
    label: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    shortDesc: 'KCL %7.5-%22.5, Magnezyum %15, Adrenalin, Aritmal, Cordarone, Delix/Kaptoril, Adalat, Dilatrend'
  },
  {
    id: 'ortopedi_sss_endokrin_diger',
    label: '10. Ortopedi Defteri: Nöropsikiyatri, Steroid, SGLT2 & Yara (Vaka Dışı)',
    shortDesc: 'Jardiance, Epilepton (Fenitoin), Epilem, Haldol/Quelept, Diazem/Dormicum, Prednol/Pronizol, Balaban/Fito'
  }
];

export const SURGICAL_DRUGS_ENCYCLOPEDIA: SurgicalDrugItem[] = [
  // ============================================================================
  // 1. TİROİDEKTOMİ VİZE SUNUMU İLAÇLARI (HASTA Ç.E. VAKASI)
  // ============================================================================
  {
    id: 'drug-levotiron',
    code: 'İLAÇ-01',
    tradeName: 'Levotiron / Euthyrox 100 mcg Tablet',
    activeIngredient: 'Levotiroksin sodyum (Sentetik T4)',
    pharmacologicalGroup: 'Tiroid Hormonu Replasmanı',
    routeAndDose: '1x1/2 veya 1x100 mcg PO (Ağızdan - Sabah Aç Karnına)',
    categoryGroup: 'tiroid_vaka',
    categoryGroupLabel: '1. Tiroidektomi Vakası (Ç.E.)',
    vizeCaseOrSource: 'Tiroidektomi Vize Sunumu (Hasta Ç.E. - 58y K)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan İlaç (Tiroidektomi - Ç.E.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'KESİLMEZ · Ameliyat Sabahı Devam Edilir',
    indication:
      'Hipotiroidizm tedavisi, Multinodüler Guatrda TSH baskılanması ve Total Tiroidektomi sonrası ömür boyu tiroid hormonu replasmanı.',
    mechanismOfAction:
      'Sentetik tiroksin (T4) hormonudur; periferik dokularda aktif form olan T3’e (triiyodotironin) dönüşerek bazal metabolizma hızını, protein sentezini ve kalp/sinir sistemi duyarlılığını düzenler; hipofizden aşırı TSH salınımını baskılar.',
    sideEffects: [
      'Doz fazlalığında iyatrojenik hipertiroidi (taşikardi, çarpıntı, aritmi, anjina pektoris)',
      'El titremesi (tremor), sinirlilik, uykusuzluk, sıcak intoleransı ve aşırı terleme',
      'İshal, hızlı kilo kaybı ve uzun süreli yüksek dozda osteoporoz (kemik erimesi)'
    ],
    perioperativeRule:
      'Ameliyat öncesi KESİLMEZ! Yarı ömrü ~7 gün olduğu için hasta ötiroid durumu korumak adına ameliyat sabahı 1 yudum su ile ilacını içebilir.',
    nursingInterventions: [
      'Her sabah kahvaltıdan en az 30–60 dakika önce AÇ KARNINA bir bardak su ile alınması öğretilir.',
      'Kalsiyum preparatları, demir ilaçları ve mide koruyucular (PPİ / antiasitler) Levotiron emilimini bozduğu için aralarında en az 4 SAAT bırakılmalıdır.',
      'Uygulama öncesi nabız kontrol edilir (Nabız >100/dk veya göğüs ağrısı varsa hekime bildirilir).',
      'TSH düzeyi stabil olana kadar 1–2 ayda bir, sonrasında yılda bir kontrol edilmesi gerektiği ve ilacın ÖMÜR BOYU asla kendi kendine bırakılmaması gerektiği anlatılır.'
    ],
    antidoteOrCriticalInteraction:
      'Kalsiyum, Demir, Sukralfat ve PPİ’ler emilimini azaltır; Varfarin (Coumadin) etkisini artırarak kanama riskini yükseltir.',
    examQuestionTip:
      'Klasik sınavda Tiroidektomi taburculuk eğitiminde mutlaka sorulur: "Sabah aç karnına, kahvaltıdan 30–60 dk önce, kalsiyum/demir ile 4 saat ara bırakılarak ömür boyu kullanılır."'
  },
  {
    id: 'drug-metpamit',
    code: 'İLAÇ-02',
    tradeName: 'Metpamid / Metpamit 10 mg/2 ml Ampul & Tablet',
    activeIngredient: 'Metoklopramid HCl',
    pharmacologicalGroup: 'Dopamin D2 Reseptör Antagonisti Antiemetik & Prokinetik',
    routeAndDose: '3x10 mg IV (Yavaş İV / Kısa İnfüzyon) veya PO',
    categoryGroup: 'tiroid_vaka',
    categoryGroupLabel: '1. Tiroidektomi Vakası (Ç.E.)',
    vizeCaseOrSource: 'Tiroidektomi Vize Sunumu (Ç.E.) & DEÜ Ortopedi İlaç Defteri (Bölüm 6)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 6 — Gastrointestinal Sistem İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Post-Op PONV Profilaksisi & Tedavisi',
    indication:
      'Ameliyat sonrası bulantı ve kusmanın (PONV) önlenmesi/tedavisi, opioid kaynaklı mide stazının giderilmesi ve mide boşalmasının hızlandırılması.',
    mechanismOfAction:
      'Beyin sapındaki Kemoreseptör Tetikleyici Zonda (CTZ) dopamin (D2) ve yüksek dozda 5-HT3 reseptörlerini bloke ederek kusma refleksini baskılar; alt özofagus sfinkter basıncını artırır ve mide-duodenum peristaltizmini hızlandırır.',
    sideEffects: [
      'Hızlı İV uygulamada Ekstrapiramidal Semptomlar (EPS): Akut distoni, boyun kaslarında kasılma (tortikolis), gözlerin yukarı kayması (okulogirik kriz), akatizi',
      'Uyuşukluk, sedasyon, yorgunluk ve baş dönmesi',
      'Geçici kan basıncı değişimleri ve diyare'
    ],
    perioperativeRule:
      'Tiroidektomi, göz ve beyin cerrahisi sonrası öğürme/kusma venöz basıncı artırıp dikiş hattında KANAMA ve HEMATOM yapacağı için post-op erken dönemde profilaktik uygulanır.',
    nursingInterventions: [
      'Ekstrapiramidal yan etkileri (akut distoni/kasılma) önlemek için İV yoldan yavaş (en az 3 dakikada veya 50 ml SF içinde 15 dk infüzyonla) uygulanır.',
      'Gastrointestinal obstrüksiyon (mekanik ileus), perforasyon veya GİS kanaması olan hastalarda prokinetik etkisi nedeniyle KESİNLİKLE KONTRENDİKEDİR.',
      'Epilepsi ve Parkinson hastalarında nöbetleri ve parkinsonizmi şiddetlendirebileceği için kullanılmaz.'
    ],
    antidoteOrCriticalInteraction:
      'Akut distoni (EPS) gelişirse spesifik antidot olarak BİPERİDEN (Akineton) veya Difenhidramin İV/İM uygulanır.',
    examQuestionTip:
      'Tiroidektomi vakasında "Metpamid neden verildi?" -> Kusma/öğürmenin boyun insizyonunda hematom yapmasını önlemek için. Ortopedi defteri notu: Hızlı İV verilirse akut distoni yapar, antidotu Biperiden (Akineton)!'
  },
  {
    id: 'drug-novalgine',
    code: 'İLAÇ-03',
    tradeName: 'Novalgine / Devalgin 1000 mg/2 ml Ampul',
    activeIngredient: 'Metamizol sodyum (Dipiron)',
    pharmacologicalGroup: 'Pirazolon Türevi Non-Opioid Analjezik, Antipiretik & Spazmolitik',
    routeAndDose: '3x1 Ampul (2 ml = 1000 mg) Yavaş İV İnfüzyon veya Derin İM',
    categoryGroup: 'tiroid_vaka',
    categoryGroupLabel: '1. Tiroidektomi Vakası (Ç.E.)',
    vizeCaseOrSource: 'Tiroidektomi Vize Sunumu (Ç.E.) & DEÜ Ortopedi İlaç Defteri (Bölüm 1)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Post-Op Multimodal Analjezi & Dirençli Ateş',
    indication:
      'Cerrahi sonrası akut şiddetli ağrı, visseral/kolik spazm ağrısı ve parasetamole yanıt vermeyen dirençli yüksek ateş.',
    mechanismOfAction:
      'Santral sinir sisteminde COX-3 enzimini ve prostaglandin sentezini inhibe eder; ayrıca endojen kannabinoid ve opioiderjik sistemi aktive ederek güçlü ağrı kesici, ateş düşürücü ve düz kas gevşetici etki gösterir.',
    sideEffects: [
      'Hızlı İV puşe edildiğinde ANİ VE ŞİDDETLİ HİPOTANSİYON (Kardiyovasküler şok tablosu!)',
      'Agranülositoz (kemik iliği baskılanması sonucu ağır lökopeni/nötrofil düşüklüğü -> yüksek ateş, boğaz ağrısı, ağız içi aft)',
      'Anafilaktik reaksiyon ve idrarın kırmızı-pembe renge boyanması (rubazonik asit metaboliti atılımına bağlı zararsız durum; hematüri ile karıştırılmamalıdır!)'
    ],
    perioperativeRule:
      'Post-op ağrı kontrolünde opioid ihtiyacını azaltmak için kullanılır; hipotansif veya hipovolemik hastalarda çok dikkatli uygulanır.',
    nursingInterventions: [
      'ASLA hızlı İV puşe yapılmaz! Dakikada 1 ml’yi (500 mg) aşmayacak hızda veya 100 ml %0.9 SF içinde 15–20 dakikada yavaş İV infüzyonla verilir.',
      'Uygulama öncesi ve sonrası hastanın kan basıncı ölçülür.',
      'İdrar renginin pembe-kırmızıya dönebileceği, bunun kanama olmadığı hastaya açıklanır; tam kan sayımında WBC/nötrofil izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Siklosporin düzeyini düşürür; klorpromazin ile birlikte verildiğinde ağır hipotermi yapar.',
    examQuestionTip:
      'Novalgine/Devalgin İV uygulanırken hemşirenin en önemli sorumluluğu: "Ani hipotansiyon/şok riski nedeniyle 100 ml SF içinde yavaş infüzyonla vermek ve idrarı kırmızıya boyayabileceğini bilmektir."'
  },
  {
    id: 'drug-nexium',
    code: 'İLAÇ-04',
    tradeName: 'Nexium / Panto / Progas 40 mg İV Flakon & Omesek Kapsül',
    activeIngredient: 'Esomeprazol / Pantoprazol (40 mg) / Omeprazol (20 mg)',
    pharmacologicalGroup: 'Proton Pompası İnhibitörü (PPİ)',
    routeAndDose: '1x40 mg İV İnfüzyon veya Sabah Aç Karnına PO',
    categoryGroup: 'tiroid_vaka',
    categoryGroupLabel: '1. Tiroidektomi Vakası (Ç.E.)',
    vizeCaseOrSource: 'Tüm Vize Sunumları & DEÜ Ortopedi İlaç Defteri (Bölüm 6)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 6 — Gastrointestinal Sistem İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Perioperatif Stres Ülseri & NSAİİ/Steroid Mide Koruması',
    indication:
      'Cerrahi stres ülseri (Curling ülseri) profilaksisi, ortopedide yoğun NSAİİ, kortikosteroid ve antikoagülan kullanımına bağlı GİS kanamasının önlenmesi.',
    mechanismOfAction:
      'Mide paryetal hücrelerindeki H+/K+-ATPaz (proton pompası) enzimini irreversibl bloke ederek bazal ve uyarılmış mide asit sekresyonunu %90’ın üzerinde baskılar.',
    sideEffects: [
      'Baş ağrısı, bulantı, abdominal gaz, diyare veya konstipasyon',
      'İV flakon sulandırıldıktan sonra bekletilirse solüsyon rengi koyulaşır/bozulur',
      'Uzun süreli kullanımda hipomagnezemi, B12/kalsiyum emilim azalması ve C. difficile riski'
    ],
    perioperativeRule:
      'Cerrahi stres ve açlık mide asidini artırdığı için tüm majör cerrahi hastalarında günde 1 kez (1x40 mg) uygulanır.',
    nursingInterventions: [
      'Oral formda veriliyorsa kahvaltıdan 30 dakika önce AÇ KARNINA bütün olarak yutturulur.',
      'İV flakon (Panto/Progas) 10 ml SF ile sulandırıldıktan sonra hemen (veya 100 ml SF içinde 15 dk infüzyonla) uygulanır; rengi kahverengiye dönmüş solüsyonlar asla verilmez.',
      'Klopidogrel (Klogel/Plavix) kullanan hastalarda CYP2C19 enzimini inhibe edip Plavix etkisini düşürdüğü için Omeprazol yerine PANTOPRAZOL tercih edilir!'
    ],
    antidoteOrCriticalInteraction:
      'Omeprazol, Klopidogrel’in (Plavix) antiagregan etkinliğini azaltır! Levotiroksin ve demir emilimini düşürür.',
    examQuestionTip:
      'Plavix/Klogel kullanan kalp ve ortopedi hastalarında mide koruyucu olarak neden Omeprazol değil de Pantoprazol (Panto/Progas) seçilir? -> Omeprazol CYP2C19 enzimini bloke ederek Plavix’in aktifleşmesini engellediği için!'
  },
  {
    id: 'drug-kalsiyum-glukonat',
    code: 'İLAÇ-05',
    tradeName: '%10 Kalsiyum Glukonat (Calcium Ampul) 10 ml İV',
    activeIngredient: 'Kalsiyum glukonat monohidrat (%10 = 1000 mg/10 ml)',
    pharmacologicalGroup: 'Elektrolit Replasmanı & Kardiyoprotektif Ajan',
    routeAndDose: '10–20 ml (%10) 100 ml %5 Dekstroz/SF içinde 10–15 dk Yavaş İV',
    categoryGroup: 'tiroid_vaka',
    categoryGroupLabel: '1. Tiroidektomi Vakası (Ç.E.)',
    vizeCaseOrSource: 'Tiroidektomi Sunumu, Çıkma İhtimali Yüksek (GEN-01) & DEÜ Ortopedi Defteri (Bölüm 4)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 4 — Elektrolitler ve Acil Resüsitasyon İlaçları',
    preOpActionTag: 'antidot',
    preOpActionLabel: 'Yatak Başı Acil İlaç (Tetani, Masif Transfüzyon & Hiperkalemi)',
    indication:
      '1) Tiroidektomi sonrası Akut Hipokalsemi ve Tetani (Chvostek/Trousseau pozitifliği, laringospazm). 2) Ortopedi/travmada MASİF KAN TRANSFÜZYONU sonrası kan torbalarındaki sitratın kalsiyumu bağlamasına (Sitrat Toksisitesi) bağlı hipokalsemi. 3) Ağır Hiperkalemide kalp kasını aritmiden korumak ve Magnezyum sülfat toksisitesi antidotu.',
    mechanismOfAction:
      'Serum iyonize kalsiyum düzeyini hızla yükselterek sinir ve kas hücre membranlarının eşik potansiyelini stabilize eder; tetani, laringospazm ve hiperkalemi kaynaklı VF/asistoliyi önler.',
    sideEffects: [
      'Hızlı İV puşe edilirse: Şiddetli BRADİKARDİ, koroner vazospazm, senkop ve KARDİYAK ARREST (Sistolde kalp durması!)',
      'Damar dışına kaçarsa (ekstravazasyon): Şiddetli doku nekrozu, ülserasyon ve kalsifikasyon!',
      'Yüzde sıcaklık hissi (flushing), ağızda tebeşir/metalik tat, hipotansiyon'
    ],
    perioperativeRule:
      'Tiroidektomi sonrası ilk 48–72 saat trakeostomi setiyle birlikte hastanın YATAK BAŞINDA hazır bulundurulur; çoklu kırık/travmada masif eritrosit transfüzyonu yapılan hastalarda iyonize Ca++ izlenir.',
    nursingInterventions: [
      'Kesinlikle hızlı İV puşe yapılmaz! EKG monitörizasyonu altında en az 10–15 dakikada yavaş İV verilir; bradikardi gelişirse infüzyon durdurulur.',
      'Ekstravazasyon doku nekrozu yaptığı için geniş ve sağlam bir ven kullanılır; İM veya SC ASLA yapılmaz!',
      'Sodyum bikarbonat (NaHCO3), fosfat veya Seftriakson ile aynı damar yolundan/setten verilmez (Kalsiyum çökeltisi/kristali oluşturur!).',
      'Digoksin kullanan hastalarda dijitallerin toksisitesini artırıp ölümcül aritmi yapabileceği için çok dikkatli verilir.'
    ],
    antidoteOrCriticalInteraction:
      'Magnezyum Sülfat (MgSO4) ve Kalsiyum Kanal Blokörü zehirlenmesinin spesifik antidotudur. Sodyum bikarbonat ve Seftriakson ile çöker!',
    examQuestionTip:
      'Tiroidektomi sonrası tetanide ve Ortopedide masif kan transfüzyonuna bağlı sitrat toksisitesinde "%10 Kalsiyum Glukonat, EKG izlemiyle yavaş İV, damar dışına kaçırmadan" uygulanır.'
  },
  {
    id: 'drug-ptu-propranolol',
    code: 'İLAÇ-06',
    tradeName: 'Propiltiyourasil (PTU) / Metimazol & Propranolol (Dideral)',
    activeIngredient: 'Propiltiyourasil + Propranolol HCl + Lugol İyot Solüsyonu',
    pharmacologicalGroup: 'Antitiroid (Tiyoamid) + Non-Selektif Beta Blokör',
    routeAndDose: 'Tiroid Krizinde Oral/NG Yükleme + İV/PO Beta Blokör',
    categoryGroup: 'tiroid_vaka',
    categoryGroupLabel: '1. Tiroidektomi Vakası (Ç.E.)',
    vizeCaseOrSource: 'Tiroidektomi Vize Sunumu (Tiroid Fırtınası Yönetimi)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan İlaç (Tiroidektomi)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Pre-Op Ötiroid Hazırlık & Tiroid Fırtınası Acili',
    indication:
      'Hipertiroidili hastanın ameliyat öncesi ötiroid hale getirilmesi ve postoperatif Tiroid Fırtınası (Tirotoksik Kriz) acil tedavisi.',
    mechanismOfAction:
      'PTU hem tiroid bezinde yeni hormon sentezini inhibe eder hem de periferde T4’ün aktif T3’e dönüşümünü bloke eder. Propranolol adrenerjik fırtınayı (taşikardi, tremor, ajitasyon) ve T4->T3 dönüşümünü baskılar. Lugol solüsyonu tiroidin vaskülaritesini (kanlanmasını) ve hormon salınımını azaltır.',
    sideEffects: [
      'PTU/Metimazol: Agranülositoz (boğaz ağrısı ve ateş!), hepatotoksisite, cilt döküntüsü',
      'Propranolol: Bronkospazm (astım/KOAH hastalarında kontrendike!), bradikardi, hipotansiyon',
      'Lugol (İyot): Ağızda metalik tat, dişlerde boyanma (pipetle içilir!)'
    ],
    perioperativeRule:
      'Hipertiroidili hasta ötiroid hale getirilmeden ameliyata alınırsa ilk 6–18 saatte ölümcül Tiroid Fırtınası (>40°C ateş, >140/dk taşikardi) gelişir.',
    nursingInterventions: [
      'Tiroid krizinde yüksek ateşi (>38.5–41°C) düşürmek için soğutucu battaniye ve PARASETAMOL kullanılır; ASPİRİN (Salisilat) proteine bağlı T3/T4’ü serbestleştirip krizi ağırlaştırdığı için KESİNLİKLE VERİLMEZ!',
      'Lugol solüsyonu dişleri boyamaması için meyve suyu/süt ile seyreltilerek PİPETLE içirilir.',
      'PTU kullanan hastada boğaz ağrısı veya ateş gelişirse agranülositoz şüphesiyle hemen WBC sayımı yapılır.'
    ],
    antidoteOrCriticalInteraction:
      'Tiroid krizinde Aspirin (Asetilsalisilik asit) kesinlikle KONTRENDİKEDİR!',
    examQuestionTip:
      'Sınavda çok sık sorulan tuzak: "Tiroid fırtınasında ateş düşürücü olarak neden Aspirin verilmez?" -> Kandaki taşıyıcı proteinlerden T3 ve T4’ü ayırıp serbest hormon düzeyini artırdığı için!'
  },

  // ============================================================================
  // 2. GÖĞÜS CERRAHİSİ VİZE SUNUMU İLAÇLARI (HASTA A.G.S. VAKASI - VATS)
  // ============================================================================
  {
    id: 'drug-diaformin',
    code: 'İLAÇ-07',
    tradeName: 'Diaformin / Glukofen 1000 mg & Janumet Tablet',
    activeIngredient: 'Metformin HCl (Diaformin) & Sitagliptin + Metformin (Janumet)',
    pharmacologicalGroup: 'Biguanid Grubu Oral Antidiyabetik & DPP-4 İnhibitörü Kombinasyonu',
    routeAndDose: '2x1000 mg PO (Tok Karnına)',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 5)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 5 — Endokrin Sistem ve Oral Antidiyabetikler',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'KESİLİR · Ameliyattan 24–48 Saat Önce Kesilir!',
    indication:
      'Tip 2 Diabetes Mellitus tedavisi (özellikle obez ve insülin direnci olan hastalarda birinci basamak ilaç).',
    mechanismOfAction:
      'Metformin karaciğerde glukoz üretimini (glukoneogenez) baskılar ve periferik insülin duyarlılığını artırır. Janumet içindeki Sitagliptin ise inkretin (GLP-1) yıkımını önleyerek glukoza bağımlı insülin salınımını artırır.',
    sideEffects: [
      'En tehlikeli ve ölümcül yan etkisi: LAKTİK ASİDOZ (Özellikle hipoksi, dehidrasyon, genel anestezi, iyotlu kontrast madde ve böbrek yetmezliğinde!)',
      'Ağızda metalik tat, bulantı, abdominal kramp, diyare ve uzun kullanımda B12 eksikliği',
      'Janumet (Sitagliptin): Nadir akut pankreatit riski (şiddetli kuşak tarzı karın ağrısı)'
    ],
    perioperativeRule:
      'Ameliyattan 24–48 SAAT ÖNCE KESİLİR! İyotlu kontrast madde (anjiyo/BT) verilecekse işlemden 48 saat önce kesilir ve böbrek fonksiyonu (eGFR/Kreatinin) normal çıkana kadar 48 saat tekrar başlanmaz.',
    nursingInterventions: [
      'Cerrahi öncesi Metformin/Janumet kesilerek perioperatif kan şekeri takibi kısa etkili kristalize insülin (Actrapid) ile yapılır (Hedef: 108–180 mg/dL).',
      'Hastada derin ve hızlı solunum (Kussmaul solunumu), kas ağrısı, uyku hali ve karın ağrısı gelişirse laktik asidoz açısından arter kan gazı (pH ve Laktat) kontrol edilir.',
      'Post-op dönemde hasta tam oral beslenmeye geçip böbrek fonksiyonları (idrar çıkışı >=30 ml/saat, kreatinin normal) doğrulandıktan sonra tekrar başlanır.'
    ],
    antidoteOrCriticalInteraction:
      'İyotlu radyokontrast maddeler ve genel anestezi ile birlikte akut böbrek hasarı ve ölümcül laktik asidoz yapar.',
    examQuestionTip:
      'Vize klasik sorusu: "Diyabetik cerrahi hastasında Metformin (Diaformin/Glukofen/Janumet) neden ameliyattan 24–48 saat önce kesilir?" -> Anestezi, cerrahi stres ve doku hipoksisi altında ölümcül Laktik Asidoz riskini önlemek için!'
  },
  {
    id: 'drug-tensart',
    code: 'İLAÇ-08',
    tradeName: 'Tensart / Diovan / Micardis Tablet',
    activeIngredient: 'Kandesartan (Tensart) / Valsartan (Diovan) / Telmisartan (Micardis)',
    pharmacologicalGroup: 'Anjiyotensin II Reseptör Blokörü (ARB - Sartan)',
    routeAndDose: '1x16 mg / 1x80–160 mg PO',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 7)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'Ameliyat Sabahı Refrakter Hipotansiyon Riski Nedeniyle Atlanabilir',
    indication:
      'Esansiyel hipertansiyon ve kalp yetmezliği tedavisi.',
    mechanismOfAction:
      'Renin-Anjiyotensin-Aldosteron Sisteminde (RAAS) Anjiyotensin II’nin damar düz kası ve böbrek üstü bezindeki AT1 reseptörlerine bağlanmasını seçici olarak bloke eder; vazokonstriksiyonu ve aldosteron salgısını önleyerek kan basıncını düşürür (ACE inhibitörleri gibi kuru öksürük yapmaz).',
    sideEffects: [
      'Hipotansiyon ve baş dönmesi (özellikle genel/spinal anestezi indüksiyonunda efedrine dirençli refrakter hipotansiyon!)',
      'HİPERKALEMİ (Aldosteron baskılandığı için potasyum tutulumu yapar!)',
      'Böbrek fonksiyonlarında (Üre/Kreatinin) yükselme; gebelikte kontrendikedir'
    ],
    perioperativeRule:
      'Genel ve spinal anestezi indüksiyonunda derin, dirençli hipotansiyon yapabileceği için majör cerrahilerde ameliyat sabahı dozu hekim/anestezi istemiyle genellikle atlanır.',
    nursingInterventions: [
      'İlaç verilmeden önce ve sonra kan basıncı ölçülür.',
      'Serum potasyum (K+) düzeyi (Hiperkalemi >5.0 mEq/L riski!) ve kreatinin değerleri izlenir.',
      'Potasyum tutucu diüretikler (Aldactone), KCL veya NSAİİ’ler ile birlikte verilirken hiperkalemi ve akut böbrek hasarı açısından dikkatli olunur.'
    ],
    antidoteOrCriticalInteraction:
      'NSAİİ’ler antihipertansif etkisini azaltır ve böbrek hasarı riskini artırır.',
    affectsPotassium: 'rises',
    examQuestionTip:
      'ARB grubu ilaçların (Tensart, Diovan, Micardis) 2 önemli izlem parametresi: Kan basıncı (anestezide dirençli hipotansiyon) ve Serum Potasyumu (hiperkalemi).'
  },
  {
    id: 'drug-norvasc',
    code: 'İLAÇ-09',
    tradeName: 'Norvasc / Plasorin / Norlopin 5–10 mg Tablet',
    activeIngredient: 'Amlodipin besilat',
    pharmacologicalGroup: 'Dihidropiridin Grubu Kalsiyum Kanal Blokörü (KKB)',
    routeAndDose: '1x5–10 mg PO',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 7)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'KESİLMEZ · Perioperatif Devam Edilir',
    indication:
      'Esansiyel hipertansiyon ve kronik stabil / vazospastik anjina pektoris.',
    mechanismOfAction:
      'Vasküler düz kas ve miyokard hücrelerine L-tipi kanallardan kalsiyum iyonu girişini inhibe eder; periferik arteriyolleri ve koroner arterleri genişleterek afterload’u ve kan basıncını düşürür.',
    sideEffects: [
      'En tipik yan etkisi: Ayak bileği ve pretibial ÖDEM (prekapiller vazodilatasyon sonucu; diüretiklere yanıt vermez, Ortopedide DVT ödemi ile ayırt edilmelidir!)',
      'Yüzde kızarma ve sıcaklık hissi (flushing), baş ağrısı',
      'Hipotansiyon ve refleks taşikardi, diş eti hiperplazisi'
    ],
    perioperativeRule:
      'Perioperatif hipertansif atakları ve koroner spazmı önlemek için ameliyat sabahı da dahil devam edilir.',
    nursingInterventions: [
      'Uygulama öncesi kan basıncı ve nabız kontrol edilir.',
      'Ortopedi ve cerrahi hastalarında Amlodipin kaynaklı iki taraflı simetrik ayak bileği ödemi ile tek taraflı, ağrılı, sıcak DVT ödemi birbirinden dikkatle ayırt edilir!',
      'Greyfurt suyu CYP3A4 enzimini inhibe ederek Amlodipin kan düzeyini toksik seviyeye çıkardığı için greyfurt suyu ile içilmemesi öğretilir.'
    ],
    antidoteOrCriticalInteraction:
      'Greyfurt suyu ile etkileşir. Kalsiyum kanal blokörü doz aşımında antidot olarak %10 Kalsiyum Glukonat ve Glukagon İV kullanılır.',
    examQuestionTip:
      'Amlodipin (Norvasc/Plasorin) kullanan ortopedi/cerrahi hastasında ayak bileği şişliği görülmesinin nedeni ilacın karakteristik "pretibial ödem" yan etkisidir; DVT ile karıştırılmamalıdır!'
  },
  {
    id: 'drug-pratin',
    code: 'İLAÇ-10',
    tradeName: 'Pratin 4 mg Tablet (Statin)',
    activeIngredient: 'Pitavastatin kalsiyum (veya Atorvastatin / Rosuvastatin)',
    pharmacologicalGroup: 'HMG-CoA Redüktaz İnhibitörü (Statin - Antihiperlipidemik)',
    routeAndDose: '1x4 mg PO (Akşam)',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.) & CABG (Z.K.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Vize Sunumu (Hasta A.G.S.)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan İlaç (Göğüs Cerrahisi - A.G.S.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'KESİLMEZ · Plak Stabilizasyonu İçin Devam Edilir',
    indication:
      'Hiperkolesterolemi tedavisi, koroner ve vasküler cerrahi hastalarında aterosklerotik plak stabilizasyonu ve perioperatif Mİ/inme profilaksisi.',
    mechanismOfAction:
      'Karaciğerde kolesterol sentezinin hız kısıtlayıcı basamağı olan HMG-CoA redüktaz enzimini inhibe eder; LDL kolesterolü düşürür ve damar endotelinde anti-inflamatuar (pleiotropik) plak stabilize edici etki gösterir.',
    sideEffects: [
      'Kas ağrısı, kas güçsüzlüğü ve hassasiyet (Miyalji / Miyopati)',
      'Nadir ama ölümcül yan etki: RABDOMİYOLİZ (Kas yıkımı -> CK yüksekliği -> Miyoglobinüri / Çay rengi idrar -> Akut Böbrek Yetmezliği)',
      'Karaciğer enzimlerinde (AST, ALT) yükselme'
    ],
    perioperativeRule:
      'KESİLMEZ! Statinlerin perioperatif dönemde aniden kesilmesi endotel disfonksiyonu ve akut koroner sendrom riskini artırır.',
    nursingInterventions: [
      'Kolesterol sentezi gece en yüksek olduğu için genellikle akşam saatlerinde verilir.',
      'Hastada açıklanamayan yaygın kas ağrısı, kramp veya koyu/çay rengi idrar gelişirse rabdomiyoliz açısından derhal CK (Kreatin Kinaz) ve böbrek fonksiyonları kontrol edilir.',
      'Karaciğer fonksiyon testleri (ALT, AST) izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Makrolid antibiyotikler (Klaritromisin), fibratlar ve greyfurt suyu rabdomiyoliz riskini artırır.',
    examQuestionTip:
      'Ameliyat sabahı kesilmeyen kronik ilaçlar listesinde Beta-blokerler ve Levotiron ile birlikte Statinler (Pratin) mutlaka yer alır.'
  },
  {
    id: 'drug-desyrel-zedprex',
    code: 'İLAÇ-11',
    tradeName: 'Desyrel 50 mg Tablet & Zedprex 20 mg Kapsül',
    activeIngredient: 'Trazodon HCl (Desyrel) & Fluoksetin HCl (Zedprex)',
    pharmacologicalGroup: 'SARI (Serotonin Antagonist ve Geri Alım İnhibitörü) & SSRI Antidepresan',
    routeAndDose: 'Zedprex 1x20 mg PO (Sabah) / Desyrel 1x50 mg PO (Gece yatarken)',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 9)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 9 — Santral Sinir Sistemi ve Psikiyatri İlaçları',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'Yoksunluk Önlemek İçin Devam · Düşme & Serotonin Sendromuna Dikkat!',
    indication:
      'Majör depresyon, anksiyete bozukluğu ve hastane/post-op uykusuzluk (insomnia) tedavisi (Desyrel düşük dozda hipnotik olarak kullanılır).',
    mechanismOfAction:
      'Zedprex (Fluoksetin) presinaptik serotonin geri alımını seçici olarak bloke eder. Desyrel (Trazodon) ise serotonin geri alımını baskılarken 5-HT2A, Alfa-1 adrenerjik ve H1 histamin reseptörlerini bloke ederek sedasyon/uyku sağlar.',
    sideEffects: [
      'Desyrel: Belirgin sedasyon/uyku hali, Alfa-1 blokaja bağlı ORTOSTATİK HİPOTANSİYON (gece tuvalete kalkarken baş dönmesi ve DÜŞME / KALÇA KIRIĞI RİSKİ!), ağız kuruluğu, nadir priapizm (ağrılı uzamış ereksiyon - acil ürolojik müdahale gerekir)',
      'Zedprex: Trombosit serotonin içeriğini azalttığı için NSAİİ/antikoagülanlarla birlikte GİS ve cerrahi kanama eğilimi',
      'Tramadol, Petidin (Aldolan) veya Linezolid (Polinoksid) ile birlikte verildiğinde ÖLÜMCÜL SEROTONİN SENDROMU!'
    ],
    perioperativeRule:
      'Aniden kesilmeleri yoksunluk sendromu yapacağı için perioperatif devam edilir; ancak post-op analjezik/antibiyotik seçiminde Tramadol, Aldolan ve Linezolid etkileşimine dikkat edilir.',
    nursingInterventions: [
      'Desyrel sedasyon ve ortostatik hipotansiyon yaptığı için tok karnına gece yatmadan hemen önce verilir; İtaki Düşme Riski Yüksek olduğu için yatak kenarlıkları kaldırılır ve gece tek başına ayağa kalkmaması söylenir.',
      'Post-op Tramadol, Petidin veya Linezolid uygulanıyorsa hasta Serotonin Sendromu belirtileri (ateş, ajitasyon, tremor, hiperrefleksi) yönünden yakından izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'MAO inhibitörleri, Linezolid (Polinoksid), Tramadol, Petidin ve Sarı Kantaron ile birlikte ölümcül Serotonin Sendromu yapar!',
    examQuestionTip:
      'Göğüs cerrahisi (A.G.S.) ve Ortopedi hastalarında Desyrel kullanan hastada hangi hemşirelik tanısı önceliklidir? -> Ortostatik hipotansiyon ve sedasyona bağlı "Düşme Riski"!'
  },
  {
    id: 'drug-mucinac',
    code: 'İLAÇ-12',
    tradeName: 'Asist / Mucinac 300 mg/3 ml İV Ampul & Saşe',
    activeIngredient: 'N-Asetilsistein (NAC)',
    pharmacologicalGroup: 'Mukolitik (Balgam İnceltici) & Antioksidan / Parasetamol Antidotu',
    routeAndDose: '2x300 mg veya 3x300 mg İV / Nebül / PO',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 10)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 10 — Solunum Sistemi ve Kortikosteroid İlaçlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Post-Op Sekresyon Temizliği & Parasetamol Antidotu',
    indication:
      '1) Göğüs cerrahisi (VATS/Torakotomi) ve hareketsiz yatan ortopedi hastalarında yoğun, yapışkan bronşiyal sekresyonların inceltilerek atılması (Atelektazi ve pnömoni profilaksisi). 2) Parasetamol (Asetaminofen) doz aşımı/zehirlenmesinde karaciğer nekrozunu önleyen SPESİFİK ANTİDOT!',
    mechanismOfAction:
      'Yapısındaki serbest sülfidril (-SH) grubu sayesinde mukopolisakkarit liflerinin disülfit (-S-S-) bağlarını kopararak balgamın viskozitesini (yapışkanlığını) düşürür. Karaciğerde glutatyon sentezini sağlayarak toksik NAPQI metabolitini nötralize eder.',
    sideEffects: [
      'Bulantı, kusma, stomatit, çürük yumurta (kükürt) kokusu',
      'İV hızlı uygulamada anafilaktoid reaksiyon (ciltte kızarıklık/flushing, kaşıntı, ürtiker)',
      'Astımlı hastalarda inhalasyon yoluyla verildiğinde refleks BRONKOSPAZM'
    ],
    perioperativeRule:
      'Post-op balgam yumuşatmak için uygulanır; ancak mukolitik ilacın etkili olabilmesi için hastanın yeterli hidrasyonu (günlük 2–2.5 L sıvı) şarttır!',
    nursingInterventions: [
      'İlaç uygulandıktan sonra yumuşayan sekresyonların hava yolunu tıkamaması için hastaya insizyon yeri yastıkla desteklenerek (splinting) etkili öksürme, postural drenaj ve Triflo/Voldyne spirometre egzersizi yaptırılır.',
      'Oral antibiyotiklerle (tetrasiklin, sefalosporin, penisilin) aynı anda içilirse antibiyotiği inaktive edeceği için aralarında en az 2 saat bırakılır.',
      'Öksürük refleksi baskılanmış veya balgam çıkaramayan bilinci kapalı hastada aspirasyon hazırlığı olmadan verilmez.'
    ],
    antidoteOrCriticalInteraction:
      'Parasetamol (Asetaminofen) toksisitesinin spesifik antidotudur. Antitüssif (öksürük kesici) ilaçlarla birlikte verilmez (yumuşayan balgam içeride birikir!).',
    examQuestionTip:
      'Hem Göğüs Cerrahisi/Ortopedi vaka sorusunda (sekresyonları inceltip atelektaziyi önlemek + bol su içirmek) hem de Antidot sorularında (Parasetamol antidotu = N-Asetilsistein) karşınıza çıkar!'
  },
  {
    id: 'drug-tropisal-budenosin',
    code: 'İLAÇ-13',
    tradeName: 'Tropisal / Ventolin / Atrovent Nebül & Budenosin / Budecort Nebül',
    activeIngredient: 'İpratropiyum + Salbutamol (Tropisal) & Budesonid (Budenosin)',
    pharmacologicalGroup: 'Kombine Bronkodilatör (SAMA + SABA) & İnhale Kortikosteroid (İKS)',
    routeAndDose: '4x1 Nebül (İnhalasyon yoluyla)',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 10)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 10 — Solunum Sistemi ve Kortikosteroid İlaçlar',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'Pre-Op ve Post-Op Kesintisiz Uygulanır (Önce Bronkodilatör, Sonra Steroid!)',
    indication:
      'KOAH, astım ve akciğer rezeksiyonu (VATS/Lobektomi) sonrası bronkospazmın çözülmesi, hava yolu ödeminin azaltılması ve dispnenin giderilmesi.',
    mechanismOfAction:
      'Tropisal içindeki Salbutamol Beta-2 reseptörleri uyararak, İpratropiyum ise muskarinik (M3) kolinerjik reseptörleri bloke ederek bronş düz kaslarını çift mekanizmayla genişletir. Budenosin (Budesonid) ise güçlü lokal anti-inflamatuar etkisiyle bronş mukozası ödemini ve mukus salgısını azaltır.',
    sideEffects: [
      'Salbutamol (Beta-2 agonist): Taşikardi, çarpıntı, ellerde ince titreme (tremor) ve HİPOKALEMİ (potasyumu hücre içine sokar!)',
      'İpratropiyum (Antikolinerjik): Ağız kuruluğu, nebül buharı göze kaçarsa midriyazis ve AKUT AÇI KAPANMASI GLOKOMU (göz içi basınç artışı)!',
      'Budenosin (Kortikosteroid): Ağız içinde ve dilde mantar enfeksiyonu (ORAL KANDİDİYAZİS / PAMUKÇUK) ve ses kısıklığı (disfoni)!'
    ],
    perioperativeRule:
      'İnhaler/nebül ilaçlar ameliyat sabahı da dahil asla kesilmez; post-op SpO2 düşüklüğü (%88) ve takipneyi (26/dk) düzeltmek için düzenli uygulanır.',
    nursingInterventions: [
      'ALTIN UYGULAMA SIRASI: Önce bronkodilatör (Tropisal/Ventolin) verilerek bronşlar açılır; 5–15 dakika beklendikten sonra kortikosteroid (Budenosin/Budecort) uygulanır ki steroid akciğerin en uç alveollerine kadar ulaşabilsin!',
      'Budenosin (steroid) nebül uygulamasından hemen sonra ağızda pamukçuk (kandidiyazis) ve ses kısıklığı gelişmemesi için hastanın AĞZINI SU İLE ÇALKALAYIP TÜKÜRMESİ (yutmaması!) sağlanır ve yüzü yıkanır.',
      'Tropisal/Atrovent buharının göze temas etmemesi için nebülizatör maskesi yüze tam oturtulur ve hastaya nebül sırasında gözlerini kapatması söylenir.',
      'Salbutamol taşikardi ve hipokalemi yaptığı için uygulama öncesi/sonrası nabız, SpO2 ve K+ izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Non-selektif beta blokörler (Propranolol) Salbutamolün bronkodilatör etkisini antagonize ederek ağır bronkospazm yapar!',
    affectsPotassium: 'falls',
    examQuestionTip:
      'Vize klasik sınav banko sorusu: "1) Tropisal ve Budenosin hangi sırayla verilir ve neden? 2) Budenosin sonrası hastaya hangi eğitim verilir?" -> Önce Tropisal (bronşları açar), 5–15 dk sonra Budenosin; işlem sonrası ağız suyla çalkalanıp tükürülür (oral kandidiyazisi önlemek için).'
  },
  {
    id: 'drug-glutamin',
    code: 'İLAÇ-14',
    tradeName: 'Resource Glutamin Saşe (5 g) & Resource Energy / Diabet',
    activeIngredient: 'L-Glutamin (5 g Saşe) & Polimerik Enteral Beslenme Solüsyonları',
    pharmacologicalGroup: 'Klinik Enteral İmmünonütrisyon & Doku/Yara Onarım Desteği',
    routeAndDose: 'Glutamin 2x1–3x1 Saşe PO/NG; Resource Energy/Diabet 1–3 Şişe (200 ml) Yudum Yudum',
    categoryGroup: 'gogus_vaka',
    categoryGroupLabel: '2. Göğüs Cerrahisi VATS (A.G.S.)',
    vizeCaseOrSource: 'Göğüs Cerrahisi Sunumu (A.G.S.) & DEÜ Ortopedi Defteri (Bölüm 8)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 8 — Klinik Enteral Nütrisyon Ürünleri',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Perioperatif Yara/Kırık İyileşmesi & Katabolik Destek',
    indication:
      'Majör cerrahi, açık kırık, yaşlı kalça kırığı/protez, bası ülseri ve katabolik stres durumlarında yara/kemik iyileşmesinin hızlandırılması ve malnütrisyonun önlenmesi (Diyabetik hastada düşük glisemik indeksli Resource Diabet tercih edilir).',
    mechanismOfAction:
      'L-Glutamin fibroblastlar (kollajen sentezi), lenfositler ve bağırsak epitel hücreleri (enterositler) için birincil enerji kaynağıdır; bakteriyel translokasyonu önler. Resource Energy (1.5 kcal/ml) ise yüksek protein ve enerji sağlar.',
    sideEffects: [
      'Hızlı içilirse ozmotik diyare (ishal), abdominal kramp, şişkinlik ve bulantı (Dumping benzeri tablo)',
      'Ağır karaciğer ve böbrek yetmezliğinde kan amonyak ve üre düzeyini artırabilir'
    ],
    perioperativeRule:
      'Özellikle obez, diyabetik (A.G.S.) veya yaşlı kaşektik ortopedi hastalarında doku onarımını desteklemek için öğün aralarında verilir.',
    nursingInterventions: [
      'Resource Glutamin saşe 200 ml su veya yoğurt içine karıştırılarak bekletilmeden hemen içirilir (sıcak sıvılarla karıştırılmaz, aminoasit yapısı bozulur!).',
      'Resource Energy ve Diabet şişeleri yemek yerine değil, ÖĞÜN ARALARINDA soğuk/oda ısısında YUDUM YUDUM (30–60 dakikaya yayarak) içirilir (hızlı içilirse ishal yapar!).',
      'Açılmış enteral şişeler oda ısısında en fazla 4 saat, buzdolabında 24 saat saklanabilir; aspirasyonu önlemek için baş en az 30–45° yükseltilir.'
    ],
    antidoteOrCriticalInteraction:
      'Özel bir ilaç etkileşimi yoktur; ağır karaciğer yetmezliğinde kontrendikedir.',
    examQuestionTip:
      'Göğüs cerrahisi ve Ortopedi vakasında "Resource Glutamin ve Enteral ürünler nasıl verilir?" -> Yara iyileşmesini hızlandırmak için öğün aralarında yudum yudum, baş 30–45° yüksekte verilir!'
  },

  // ============================================================================
  // 3. ORTOPEDİ & KIRIK CERRAHİSİ VİZE SUNUMU İLAÇLARI (HASTA S.S. VAKASI)
  // ============================================================================
  {
    id: 'drug-cezol',
    code: 'İLAÇ-15',
    tradeName: 'Cezol / Sefazol 1000 mg İV Flakon',
    activeIngredient: 'Sefazolin sodyum',
    pharmacologicalGroup: '1. Kuşak Sefalosporin Grubu Bakterisidal Antibiyotik',
    routeAndDose: 'Pre-Op 1–2 g İV (>120 kg ise 3 g), Post-Op 3x1000 mg İV',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & Ortopedi Vakası (S.S.)',
    vizeCaseOrSource: 'Kırık Cerrahisi Sunumu (S.S.), ERAS & DEÜ Ortopedi Defteri (Bölüm 2)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Cerrahi Kesiden 30–60 Dk Önce & Turnike Şişirilmeden Önce İV!',
    indication:
      'Ortopedik cerrahi (protez, K-teli, plak-vida, açık kırık), kalp-damar ve genel cerrahide Cerrahi Alan Enfeksiyonu (CAE) ve osteomiyelit profilaksisi.',
    mechanismOfAction:
      'Bakteri hücre duvarındaki penisilin bağlayıcı proteinlere (PBP) bağlanarak peptidoglikan sentezini inhibe eder ve hücre duvarını parçalayarak bakterisidal etki gösterir. Cilt florasındaki Gram (+) koklara (S. aureus, S. epidermidis) karşı en etkili profilaksi ajanıdır.',
    sideEffects: [
      'Alerjik reaksiyonlar: Ürtiker, kaşıntı, ateş ve ANAFİLAKSİ (Penisilin alerjisi olanlarda %5–10 çapraz alerji riski vardır!)',
      'Uygulanan vende flebit / tromboflebit',
      'Uzun süreli kullanımda Clostridium difficile ilişkili psödomembranöz enterokolit (ağır sulu/kanlı ishal)'
    ],
    perioperativeRule:
      '1) İlk doz cerrahi insizyondan (kesiden) 30–60 DAKİKA ÖNCE İV uygulanmalıdır! 2) ORTOPEDİ ALTIN KURALI: Ekstremite cerrahisinde pnömatik TURNİKE ŞİŞİRİLMEDEN EN AZ 10–15 DAKİKA ÖNCE infüzyon tamamlanmış olmalıdır (aksi halde ilaç kansız kalan ameliyat bölgesine ulaşamaz!). 3) Ameliyat >4 saat sürerse veya >1500 ml kan kaybı olursa intraoperatif ek doz yapılır; profilaksi post-op 24 saati geçmemelidir.',
    nursingInterventions: [
      'Uygulamadan önce hastanın PENİSİLİN veya SEFALOSPORİN alerjisi olup olmadığı mutlaka sorgulanır!',
      'Aminoglikozidlerle (Genthaver/Amikasin) aynı enjektörde/sette karıştırılmaz (birbirini inaktive eder) ve birlikte verildiğinde nefrotoksisite izlenir.',
      'İV kateter giriş yeri flebit yönünden her şiftte kontrol edilir.'
    ],
    antidoteOrCriticalInteraction:
      'Anafilaksi gelişirse ilaç derhal durdurulur, hava yolu açılır ve Adrenalin (Epinefrin) 0.5 mg İM (uyluk dış yanına) uygulanır.',
    examQuestionTip:
      'Hem ERAS hem Ortopedi sınav sorusu: "Sefazolin (Cezol) profilaksisi ne zaman yapılır?" -> Kesiden 30–60 dakika önce ve ortopedik turnike şişirilmeden en az 10–15 dk önce infüzyon bitmiş olmalıdır!'
  },
  {
    id: 'drug-petisel',
    code: 'İLAÇ-16',
    tradeName: 'Petisel / Aldolan 100 mg/2 ml Ampul',
    activeIngredient: 'Petidin HCl (Meperidin)',
    pharmacologicalGroup: 'Sentetik Narkotik (Opioid) Analjezik (Kırmızı Reçete)',
    routeAndDose: '50–100 mg İM / SC veya Çok Yavaş İV İnfüzyon',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & Ortopedi Vakası (S.S.)',
    vizeCaseOrSource: 'Kırık Cerrahisi Sunumu (S.S.) & DEÜ Ortopedi Defteri (Bölüm 1)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Şiddetli Akut Ağrı & Post-Op Titreme (Solunum <12/dk İse Verilmez!)',
    indication:
      'Çoklu travma, kırık ve ameliyat sonrası şiddetli akut ağrı; ayrıca PACU’da anestezi sonrası titremenin (shivering) durdurulması.',
    mechanismOfAction:
      'Santral sinir sisteminde mü (µ) ve kappa (κ) opioid reseptörlerine bağlanarak substans P salınımını ve ağrı impuls iletimini baskılar.',
    sideEffects: [
      'SOLUNUM DEPRESYONU (Solunum hızının <12/dk düşmesi, apne) ve sedasyon',
      'Aktif ve nörotoksik metaboliti olan NORMEPERİDİN (Norpetidin) yarı ömrü uzun (15–30 saat) olduğu için özellikle böbrek yetmezliği ve yaşlılarda birikerek santral sinir sistemini uyarır: Tremor, miyoklonus, deliryum ve GRAND MAL NÖBET (KONVÜLSİYON) yapar (Nalokson bu nöbeti durduramaz!)!',
      'Gastrointestinal motiliteyi azaltarak şiddetli KONSTİPASYON (Hasta S.S.’de 5 gün kabızlık!) ve idrar retansiyonu yapar',
      'Hipotansiyon, bulantı-kusma ve vagolitik etkiyle taşikardi'
    ],
    perioperativeRule:
      'Kırmızı reçeteli narkotik ilaçtır; çift kilitli dolapta saklanır ve şift tesliminde sayılarak imza ile devredilir. Tekrarlayan dozlarda ve >48 saatten uzun süre kullanılmaz (Normeperidin nöbet riski!).',
    nursingInterventions: [
      'Uygulamadan önce mutlaka SOLUNUM SAYISI, SpO2, kan basıncı ve bilinç düzeyi kontrol edilir; solunum sayısı <12/dk ise ilaç VERİLMEZ ve hekime bildirilir!',
      'Narkotik analjeziklere (Petisel/Aldolan) rağmen kırık/alçılı ekstremitede ağrı geçmiyorsa ve pasif germeyle artıyorsa KOMPARTMAN SENDROMU düşünülür!',
      'Uygulama sonrası düşme riskine karşı yatak kenarlıkları kaldırılır; konstipasyon ve idrar retansiyonu (glob vezikale) izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Solunum depresyonunda spesifik antidotu NALOKSON İV’dir. MAO inhibitörleri, Linezolid (Polinoksid) ve SSRI’lar ile birlikte verildiğinde ÖLÜMCÜL SEROTONİN SENDROMU yapar!',
    examQuestionTip:
      'Ortopedi sunumunun ve ilaç defterinin en kritik sorusu: "Aldolan/Petisel (Meperidin) tekrarlayan dozlarda veya böbrek yetmezliğinde verildiğinde hangi toksik metaboliti birikir ve neye yol açar?" -> NORMEPERİDİN (Norpetidin) birikir ve NÖBET (Konvülsiyon) yapar!'
  },
  {
    id: 'drug-tramosel',
    code: 'İLAÇ-17',
    tradeName: 'Tramosel / Ramadex / Contramal / Tramadol 100 mg/2 ml Ampul',
    activeIngredient: 'Tramadol HCl',
    pharmacologicalGroup: 'Santral Etkili Atipik Opioid Analjezik (Yeşil Reçete)',
    routeAndDose: '2x100 mg veya 3x100 mg 100 ml SF içinde Yavaş İV İnfüzyon / İM (Maks 400 mg/gün)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & Ortopedi Vakası (S.S.)',
    vizeCaseOrSource: 'Kırık Cerrahisi Sunumu (S.S.) & DEÜ Ortopedi Defteri (Bölüm 1)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Orta ve Şiddetli Postoperatif Ağrı (Yavaş İV İnfüzyon)',
    indication:
      'Ortopedik, torasik ve abdominal cerrahi sonrası orta ve şiddetli akut ağrı yönetimi.',
    mechanismOfAction:
      'Çift etki mekanizmasına sahiptir: 1) Zayıf mü (µ) opioid reseptör agonistidir, 2) Omurilikte inen ağrı baskılayıcı yollarda Serotonin ve Noradrenalin geri alımını inhibe eder.',
    sideEffects: [
      'Hızlı İV verildiğinde çok sık BULANTI, KUSMA, baş dönmesi ve soğuk terleme (diaforez)',
      'Konstipasyon (kabızlık), ağız kuruluğu ve idrar retansiyonu',
      'Nöbet eşiğini düşürür (epilepsi hastalarında konvülsiyon riski!) ve SSRI/SARI/Linezolid ile birlikte Serotonin Sendromu yapar'
    ],
    perioperativeRule:
      'Morfine göre solunum depresyonu yapma riski daha düşüktür ancak hızlı İV verildiğinde şiddetli kusma tetikler; epilepsi hastalarında kullanılmaz.',
    nursingInterventions: [
      'Bulantı-kusma ve hipotansiyonu önlemek için 100 ml SF içinde en az 20–30 dakikada yavaş İV infüzyonla uygulanır; gerekirse öncesinde antiemetik (Granitron/Metpamid) verilir.',
      'Opioid kaynaklı konstipasyon (S.S. vakası) açısından bağırsak sesleri ve defekasyon sıklığı izlenir.',
      'Ağrı şiddeti uygulamadan önce ve 30–60 dk sonra VAS (0–10) skalası ile değerlendirilir.'
    ],
    antidoteOrCriticalInteraction:
      'Solunum depresyonunda Nalokson kısmi antidottur. Linezolid (Polinoksid) ve antidepresanlarla (Lustral, Desyrel) birlikte Serotonin Sendromu yapar!',
    examQuestionTip:
      'Tramadol (Tramosel/Contramal) hızlı İV puşe edilirse hastada ne gelişir? -> Şiddetli bulantı, kusma, baş dönmesi ve terleme! Bu yüzden 100 ml SF içinde 20–30 dk yavaş infüzyonla verilir.'
  },
  {
    id: 'drug-granitron',
    code: 'İLAÇ-18',
    tradeName: 'Granitron / Kytril 3 mg/3 ml İV Ampul',
    activeIngredient: 'Granisetron HCl (veya Ondansetron - Zofran)',
    pharmacologicalGroup: 'Selektif 5-HT3 (Serotonin) Reseptör Antagonisti Antiemetik',
    routeAndDose: '1x3 mg veya 2x3 mg Yavaş İV / 100 ml SF içinde İnfüzyon',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & Ortopedi Vakası (S.S.)',
    vizeCaseOrSource: 'Kırık Cerrahisi (S.S.), Final Skolyoz [Taslak] (S.N.Ö. · 3 mg/3 mL IV 1x1) & DEÜ Ortopedi Defteri (Bölüm 6)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumlarında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 6 — Gastrointestinal Sistem İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Opioid ve Anestezi Kaynaklı PONV Tedavisi (QT Uzaması & Konstipasyon!)',
    indication:
      'Anestezi, cerrahi ve narkotik analjeziklere (Petisel, Tramosel/Ramadex) bağlı postoperatif bulantı ve kusmanın (PONV) önlenmesi ve tedavisi (Hasta S.S. ve Final Skolyoz S.N.Ö.).',
    mechanismOfAction:
      'Gastrointestinal sistemdeki vagal afferent sinir uçlarında ve beyin sapı CTZ bölgesinde bulunan 5-HT3 serotonin reseptörlerini seçici olarak bloke eder (Dopamin reseptörlerini etkilemediği için Metpamid gibi ekstrapiramidal distoni yapmaz!).',
    sideEffects: [
      'En sık yan etkileri: BAŞ AĞRISI ve KONSTİPASYON (bağırsak geçiş süresini yavaşlatır!)',
      'EKG’de QT MESAFESİNDE UZAMA (Torsades de Pointes aritmi riski!)',
      'Geçici transaminaz (ALT/AST) yüksekliği'
    ],
    perioperativeRule:
      'Post-op bulantı-kusmada güçlü etkilidir; ancak bağırsak motilitesini yavaşlattığı için opioidlerle birlikte kabızlığı artırır (S.S. ve Skolyoz S.N.Ö.’de post-op -5. gün konstipasyon!).',
    nursingInterventions: [
      'Ortopedi vakalarında (Hasta S.S. ve Final Skolyoz S.N.Ö.) opioidlerle birlikte Granitron kullanımı 5 günlük KONSTİPASYONA yol açmıştır; bu nedenle AÇT, 2–2,5 L sıvı, lifli beslenme ve bağırsak sesleri yakından izlenir.',
      'Hipokalemisi, hipomagnezemisi veya kalp hastalığı olanlarda QT uzaması açısından EKG izlemi yapılır.'
    ],
    antidoteOrCriticalInteraction:
      'QT mesafesini uzatan antiaritmik ilaçlarla (Cordarone, Siprofloksasin, Haldol) birlikte dikkatli kullanılır.',
    examQuestionTip:
      'Ortopedi S.S. ve Final Skolyoz S.N.Ö. vakalarında "Hastanın konstipasyon hemşirelik tanısının ilaç kaynaklı nedenleri nelerdir?" -> Opioid analjezikler (Petisel, Tramosel/Ramadex) ve 5-HT3 antagonisti antiemetik (Granitron — ayrıca QT uzaması uyarısı!) kullanımı!'
  },

  // ============================================================================
  // 4. CABG KALP CERRAHİSİ VİZE SUNUMU İLAÇLARI (HASTA Z.K. VAKASI)
  // ============================================================================
  {
    id: 'drug-trinity',
    code: 'İLAÇ-19',
    tradeName: 'Trinity / Perlinganit 10 mg/10 ml İV Ampul',
    activeIngredient: 'Gliserol Trinitrat (Nitrogliserin)',
    pharmacologicalGroup: 'Organik Nitrat Grubu Koroner ve Venöz Vazodilatör',
    routeAndDose: 'Sürekli İV İnfüzyon (İnfüzyon pompası ile µg/dk titrasyonu)',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG Kalp Cerrahisi (Z.K.)',
    vizeCaseOrSource: 'CABG Vize Sunumu (Z.K. - 70y E) & DEÜ Ortopedi Defteri (Bölüm 7)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'CABG Post-Op Sürekli İV İnfüzyon (SKB <90 mmHg İse Durdurulur!)',
    indication:
      'CABG ameliyatı sonrası koroner arter ve bypass greftlerinin (LIMA/Safen ven) spazmını önlemek, miyokard iskemisini gidermek, kalbin ön yükünü (preload) düşürmek ve perioperatif hipertansiyonu kontrol etmek.',
    mechanismOfAction:
      'Damar düz kas hücrelerinde serbest Nitrik Oksit (NO) radikaline dönüşerek cGMP sentezini artırır. Düşük dozlarda özellikle venülleri genişleterek kalbe venöz dönüşü (preload) azaltır; koroner arterleri genişleterek miyokardın oksijenlenmesini artırır.',
    sideEffects: [
      'Şiddetli HİPOTANSİYON ve baş dönmesi / senkop',
      'Baroreseptör uyarıya bağlı REFLEKS TAŞİKARDİ ve paradoksal bradikardi',
      'Serebral damar genişlemesine bağlı zonklayıcı BAŞ AĞRISI (en sık yan etki) ve yüzde kızarma (flushing)',
      'Uzun süreli/yüksek doz infüzyonda Methemoglobinemi ve nitrat toleransı'
    ],
    perioperativeRule:
      'KESİN KONTRENDİKASYONLARI: 1) Sistolik Kan Basıncı (SKB) <90 mmHg (veya hipovolemik şok), 2) Kafa İçi Basınç Artışı (KİBAS), 3) Kardiyak Tamponad / Konstriktif Perikardit (preload’a bağımlı tablolar!), 4) Son 24–48 saatte PDE-5 inhibitörü (Sildenafil/Tadalafil) kullanımı!',
    nursingInterventions: [
      '1) Hastada en az 2 damar yolu bulunmalı; Trinity/Perlinganit infüzyonunun gittiği damar yolundan/lümenden ASLA başka bir ilaç puşe edilmemelidir (bolus nitrat giderek ani kardiyovasküler kollaps yapar!).',
      '2) Işıktan korumalı (amber/siyah) enjektör ve PVC içermeyen polietilen set ile infüzyon pompasından uygulanır (standart PVC setler nitrogliserini %40–80 oranında emer!).',
      '3) Diyabetik hastada (Z.K. vakası) %5 Dekstroz içinde hazırlandığı için kan şekeri (hedef 108–180 mg/dL) yakından takip edilir.',
      '4) Rebound koroner arter spazmı ve akut Mİ’yi önlemek için infüzyon ASLA ANİDEN KAPATILMAZ; kan basıncı izlenerek kademeli azaltılır.',
      '5) Doz aşımı / ağır hipotansiyon gelişirse: İnfüzyon derhal durdurulur, hastaya %100 oksijen verilir, venöz dönüşü artırmak için bacaklar yükseltilir (Pasif bacak kaldırma / Trendelenburg) ve gerekirse İV SF verilir.'
    ],
    antidoteOrCriticalInteraction:
      'PDE-5 inhibitörleri (Sildenafil/Viagra, Tadalafil) ile birlikte alındığında geri dönüşsüz, ölümcül hipotansiyon yapar! Heparin ile aynı yoldan verilirse Heparin etkisini azaltabilir.',
    examQuestionTip:
      'CABG sunumunun 1 numaralı klasik sınav sorusudur! Trinity/Perlinganit’in 5 hemşirelik kuralını (SKB <90 mmHg sınırı, tek damar yolu, PVC’siz ışıktan korumalı set, kademeli kesme ve hipotansiyonda bacak yükseltme) mutlaka ezbere bilin.'
  },
  {
    id: 'drug-furoson-lasix',
    code: 'İLAÇ-20',
    tradeName: 'Furoson / Lasix / Desal 20 mg/2 ml İV Ampul',
    activeIngredient: 'Furosemid',
    pharmacologicalGroup: 'Kıvrım (Loop / Henle Kulpu) Diüretiği',
    routeAndDose: '1x20 mg veya 2x20 mg Yavaş İV (dk’da <=20 mg) / PO',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG Kalp Cerrahisi (Z.K.)',
    vizeCaseOrSource: 'CABG Vize Sunumu (Z.K. - +1175 ml Balans) & DEÜ Ortopedi Defteri (Bölüm 7)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Post-Op Sıvı Yükü & Ödem Tedavisi (Potasyum İzlemi Şart!)',
    indication:
      'Kardiyopulmoner Bypass (KPB) sonrası hemodilüsyon ve pozitif sıvı balansının (+1175 ml) giderilmesi, akut pulmoner ödem, kalp yetmezliği ve oligürik böbrek yetmezliği.',
    mechanismOfAction:
      'Böbrek nefronunda Henle kulpunun çıkan kalın kolunda Na+-K+-2Cl- (Sodyum-Potasyum-Klor) kotransport sistemini inhibe ederek su, sodyum, klor, POTASYUM, magnezyum ve kalsiyumun geri emilimini engeller; çok hızlı ve güçlü diürez (idrar söktürme) sağlar.',
    sideEffects: [
      'En kritik yan etkisi: HİPOKALEMİ (Serum K+ <3.5 mEq/L -> Kalp cerrahisi hastasında ölümcül Ventriküler Taşikardi/Fibrilasyon ve Atriyal Fibrilasyon tetikler!)',
      'Hiponatremi, hipomagnezemi, hipokalsemi ve metabolik alkaloz',
      'Hipovolemi, dehidrasyon ve ortostatik hipotansiyon',
      'Yüksek doz ve hızlı İV uygulamada OTOTOKSİSİTE (kalıcı veya geçici işitme kaybı / kulak çınlaması - tinnitus)',
      'Hiperürisemi (gut atağı) ve hiperglisemi'
    ],
    perioperativeRule:
      'Kalp cerrahisi sonrası sıvı fazlalığını atmak için kullanılır; potasyum kaybını dengelemek için sıklıkla potasyum tutucu diüretik (Aldactone) veya KCl replasmanı ile kombine edilir.',
    nursingInterventions: [
      'Saatlik Aldığı-Çıkardığı Takibi (AÇT), saatlik idrar çıkışı (hedef >=0.5 ml/kg/saat veya >=30 ml/saat), CVP (normali 6–12 cmH2O) ve her sabah aç karnına günlük kilo takibi yapılır.',
      'Serum Potasyum (K+) düzeyi yakından izlenir; kalp cerrahisi hastalarında aritmiyi önlemek için hedef K+ düzeyi 4.0–4.5 mEq/L tutulur.',
      'Ototoksisiteyi (işitme kaybını) önlemek için dakikada 20 mg’ı (veya 4 mg/dk) geçmeyecek hızda yavaş İV uygulanır; ışıktan korunur.',
      'Gece uykusunu bölmemesi için tek doz verilecekse sabah saatlerinde uygulanır.'
    ],
    antidoteOrCriticalInteraction:
      'Digoksin kullanan hastada Furosemid’in yaptığı Hipokalemi, DİGOKSİN TOKSİSİTESİNİ ve ölümcül aritmileri tetikler! Aminoglikozid antibiyotiklerle (Genthaver) birlikte ototoksisite ve nefrotoksisite riski katlanır.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'CABG vaka sorusu (KARD-10): "Hasta Z.K.’da Furoson (Lasix) hangi amaçla verildi ve hangi elektrolit bozukluğu / EKG komplikasyonu açısından izlenmelidir?" -> +1175 ml pozitif sıvı balansını azaltmak için; HİPOKALEMİ ve ventriküler aritmi + hızlı İV’de ototoksisite açısından izlenir!'
  },
  {
    id: 'drug-aldactone-codiovan',
    code: 'İLAÇ-21',
    tradeName: 'Aldactone / Spylacton 25–100 mg PO & Co-Diovan PO',
    activeIngredient: 'Spironolakton (Aldactone / Spylacton) & Valsartan + Hidroklorotiyazid (Co-Diovan)',
    pharmacologicalGroup: 'Aldosteron Antagonisti Potasyum Tutucu Diüretik & ARB + Tiyazid',
    routeAndDose: '1x25–100 mg PO',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG & Damar/Anevrizma Cerrahisi (Z.K. & G.Ö.)',
    vizeCaseOrSource: 'CABG Vize Sunumu (Z.K.), Final Anevrizma Sunumu (G.Ö.) & DEÜ Ortopedi Defteri (Bölüm 7)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Lasix İle Kombine Potasyum Dengeleyici Diürez',
    indication:
      'Kalp yetmezliği (düşük EF), siroz/asit, post-op sıvı yükü yönetimi ve kıvrım diüretiklerinin (Furoson/Lasix) neden olduğu potasyum kaybının önlenmesi.',
    mechanismOfAction:
      'Aldactone (Spironolakton) distal tübül ve toplayıcı kanallarda Aldosteron reseptörlerini yarışmalı olarak bloke eder; sodyum ve suyu idrarla atarken POTASYUMU VÜCUTTA TUTAR. Co-Diovan ise ARB (Valsartan) ile tiyazid diüretiği birleştirir.',
    sideEffects: [
      'Aldactone: HİPERKALEMİ (Serum K+ >5.0–5.5 mEq/L -> EKG’de sivri T dalgaları, geniş QRS, asistoli!), erkeklerde jinekomasti (meme büyümesi ve ağrısı), kadınlarda menstrüel düzensizlik',
      'Co-Diovan: Hipotansiyon, baş dönmesi, elektrolit dengesizliği'
    ],
    perioperativeRule:
      'Furosemid (potasyum kaybettiren) ile Aldactone (potasyum tutan) birlikte verilerek hem güçlü diürez sağlanır hem de normokalemi (K+ 4.0–4.5 mEq/L) korunur.',
    nursingInterventions: [
      'Serum K+ ve böbrek fonksiyonları (Kreatinin) düzenli takip edilir; hastaya potasyumdan aşırı zengin tuz ikameleri/takviyeler verilmez.',
      'Hiperkalemi gelişirse (>5.0 mEq/L) potasyum tutucu diüretik ve ARB kesilerek hekime bildirilir.'
    ],
    antidoteOrCriticalInteraction:
      'Aldactone ile ARB/ACE inhibitörleri (Tensart, Co-Diovan, Delix) veya KCL birlikte kullanıldığında ölümcül HİPERKALEMİ riski vardır.',
    affectsPotassium: 'rises',
    examQuestionTip:
      'Klasik sınavda "Hastaya neden hem Furosemid (Lasix) hem Spironolakton (Aldactone) birlikte başlanmıştır?" -> Furosemid potasyum kaybettirirken Aldactone potasyum tutucu olduğu için potasyum dengesini (4.0–4.5 mEq/L) koruyarak diürez sağlamak amacıyla!'
  },
  {
    id: 'drug-saneloc',
    code: 'İLAÇ-22',
    tradeName: 'Saneloc / Beloc ZOK 50 mg Tb & Beloc 5 mg/5 ml İV Ampul',
    activeIngredient: 'Metoprolol süksinat (ZOK) / Metoprolol tartarat (Ampul)',
    pharmacologicalGroup: 'Kardiyoselektif Beta-1 Adrenerjik Reseptör Blokörü',
    routeAndDose: '1x50 mg PO / Akut taşiaritmide 5 mg Yavaş İV',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG Kalp Cerrahisi (Z.K.)',
    vizeCaseOrSource: 'CABG Vize Sunumu (Z.K.) & DEÜ Ortopedi Defteri (Bölüm 7)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'KESİLMEZ · Nabız <50–60/dk İse Hekime Sorulur!',
    indication:
      'Koroner arter hastalığı, hipertansiyon, kalp yetmezliği, taşiaritmiler ve CABG ameliyatı sonrası en sık görülen aritmi olan Atriyal Fibrilasyonun (AF) önlenmesi.',
    mechanismOfAction:
      'Kalp kasındaki Beta-1 reseptörleri seçici olarak bloke eder; sinoatriyal düğüm hızını (negatif kronotrop), AV düğüm iletimini (negatif dromotrop) ve kasılma gücünü azaltarak miyokardın oksijen tüketimini düşürür.',
    sideEffects: [
      'BRADİKARDİ (Kalp hızının <50–60/dk altına düşmesi) ve AV tam blok',
      'Hipotansiyon, baş dönmesi, yorgunluk',
      'DİYABETİK HASTALARDA HİPOGLİSEMİNİN ERKEN BELİRTİSİ OLAN TAŞİKARDİYİ VE TİTREMEYİ MASKELEME! (Sadece soğuk terleme maskelenmez!)',
      'Aniden kesilirse: Rebound taşikardi, hipertansif kriz ve akut Miyokard İnfarktüsü!'
    ],
    perioperativeRule:
      'KESİLMEZ! Beta-blokerler ameliyat sabahı bir yudum suyla devam edilir ve CABG sonrası ilk 24 saatte AF profilaksisi için sürdürülür.',
    nursingInterventions: [
      'İlaç verilmeden önce mutlaka 1 tam dakika APİKAL NABIZ ve kan basıncı ölçülür; nabız <50–60/dk veya SKB <90–100 mmHg ise ilaç verilmez ve hekime haber verilir.',
      'Diyabetik hastada (Z.K. vakası) hipoglisemi belirtisi olan çarpıntıyı maskelediği için kan şekeri takibi aksatılmaz; hastaya soğuk terlemenin hipoglisemi işareti olduğu öğretilir.',
      'Beloc ZOK kontrollü salımlı tablet çentik hattından bölünebilir ancak kesinlikle ezilmez ve çiğnenmez; asla aniden bırakılmaz.'
    ],
    antidoteOrCriticalInteraction:
      'Beta-bloker doz aşımında (ağır bradikardi ve hipotansiyon) spesifik antidot GLUKAGON İV ve Atropin’dir. Verapamil/Diltiazem ile birlikte İV verilirse asistoli yapabilir.',
    examQuestionTip:
      'Saneloc/Beloc (Metoprolol) hemşirelik bakımında 2 altın bilgi: 1) Nabız <50–60/dk ise verilmez, 2) Diyabetik hastada hipoglisemi taşikardisini maskeler (terlemeyi maskelemez).'
  },
  {
    id: 'drug-coraspin-klogel',
    code: 'İLAÇ-23',
    tradeName: 'Coraspin / Ecopirin 100 mg PO, Klogel / Plavix 75 mg PO & Tromboplat',
    activeIngredient: 'Asetilsalisilik asit (Coraspin) & Klopidogrel (Klogel/Plavix)',
    pharmacologicalGroup: 'Antiagregan (Trombosit Agregasyon İnhibitörleri - DAPT)',
    routeAndDose: 'Coraspin 1x100 mg PO + Klogel/Plavix 1x75 mg PO (Tok Karnına)',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG Kalp Cerrahisi (Z.K.)',
    vizeCaseOrSource: 'CABG Sunumu (Z.K.), Tiroidektomi & DEÜ Ortopedi Defteri (Bölüm 3)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 3 — Antikoagülanlar, Trombolitikler ve Antiagreganlar',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'Klogel/Plavix 5–7 Gün Önce Kesilir · Coraspin CABG’de İlk 6–24 Saatte Başlanır',
    indication:
      'Koroner stent, CABG sonrası safen ven / LIMA greftlerinin akut trombozunu (tıkanmasını), Mİ ve inmeyi önlemek (Tromboplat ise ASA + Klopidogrel kombine tablettir).',
    mechanismOfAction:
      'Coraspin trombositlerdeki COX-1 enzimini asetilleyerek Tromboksan A2 sentezini; Klogel/Plavix (Klopidogrel) ise trombosit yüzeyindeki P2Y12 ADP reseptörlerini trombositin ömrü boyunca (7–10 gün) İRREVERSİBL (geri dönüşsüz) bloke eder.',
    sideEffects: [
      'Cerrahi alanda, ortopedik hemovak drenlerinde ve göğüs tüplerinden kanama artışı',
      'Spinal/epidural anestezi yapılacaksa Plavix kesilmemişse SPİNAL HEMATOM riski!',
      'Gastrointestinal mukozal hasar, mide ülseri ve GİS kanaması (melena, hematemez), epistaksis, ekimoz'
    ],
    perioperativeRule:
      '1) Klogel/Plavix (Klopidogrel): Elektif cerrahiden ve spinal anesteziden en az 5–7 GÜN ÖNCE kesilir. 2) Coraspin (Aspirin): Elektif ortopedi/tiroid/nöro cerrahide 5–7 gün önce kesilir; ancak CABG kalp cerrahisinde (ATACAS çalışması) pre-op devam edilebilir ve post-op aktif kanama yoksa greft açıklığı için İLK 6–24 SAATTE mutlaka başlanır!',
    nursingInterventions: [
      'Enterik kaplı Coraspin/Ecopirin mideyi korumak için çiğnenmeden/ezilmeden TOK KARNINA yutturulur.',
      'Plavix kullanan hastada mide koruyucu olarak Omeprazol yerine PANTOPRAZOL (Panto/Progas) tercih edilir.',
      'Hastada melena (siyah-katran rengi dışkı), hematüri, diş eti kanaması ve drenaj miktarı izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Trombositleri geri dönüşsüz bloke ettikleri için spesifik farmakolojik antidotları yoktur; hayatı tehdit eden aktif kanamada TROMBOSİT SÜSPANSİYONU transfüzyonu yapılır.',
    examQuestionTip:
      'CABG sunumu klasik sorusu: "Klogel/Plavix ameliyattan kaç gün önce kesilir ve Coraspin neden post-op ilk 6–24 saatte başlanır?" -> Klogel 5–7 gün önce kesilir; Coraspin ise safen ven greftinin erken trombozla tıkanmasını önlemek için ilk 6–24 saatte başlanır.'
  },
  {
    id: 'drug-actrapid',
    code: 'İLAÇ-24',
    tradeName: 'Actrapid HM Flakon (100 IU/ml)',
    activeIngredient: 'Regüler (Kristalize / Kısa Etkili) İnsan İnsülini',
    pharmacologicalGroup: 'Kısa Etkili Antidiyabetik Hormon (İV Verilebilen Tek İnsülin!)',
    routeAndDose: 'Kan şekeri protokolüne göre SC veya Sürekli İV İnfüzyon',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG Kalp Cerrahisi (Z.K.)',
    vizeCaseOrSource: 'CABG Vize Sunumu (Hasta Z.K. - Glukoz 222–280 mg/dL)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan İlaç (CABG - Z.K.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Perioperatif Glisemik Kontrol (Hedef: 108–180 mg/dL)',
    indication:
      'Perioperatif stres hiperglisemisi, diyabetik ketoasidoz (DKA), oral antidiyabetiği kesilen cerrahi hastalarının kan şekeri yönetimi ve ağır HİPERKALEMİ tedavisi (Tamponize Dekstroz+İnsülin).',
    mechanismOfAction:
      'Hücre zarındaki insülin reseptörlerine bağlanarak GLUT-4 taşıyıcılarını aktive eder ve glukozun kas/yağ hücrelerine girişini sağlar. Aynı zamanda Na+/K+-ATPaz pompasını uyararak POTASYUMUN (K+) kandan hücre içine girmesini sağlar!',
    sideEffects: [
      'HİPOGLİSEMİ (Kan şekeri <70 mg/dL -> Soğuk terleme, titreme, taşikardi, konfüzyon, koma)',
      'HİPOKALEMİ (Potasyumu hücre içine soktuğu için serum K+ düzeyini düşürür!)',
      'Subkutan (SC) uygulamada aynı bölgeye sürekli yapılırsa lipodistrofi'
    ],
    perioperativeRule:
      'ADA (Amerikan Diyabet Birliği) kılavuzuna göre cerrahi hastalarda hedef kan şekeri 108–180 mg/dL (6–10 mmol/L) aralığında tutulmalıdır (>180 mg/dL sternal yara enfeksiyonu/mediastinit yapar; <100 mg/dL ölümcül hipoglisemi yapar).',
    nursingInterventions: [
      'DAMAR YOLUNDAN (İV) UYGULANABİLEN TEK İNSÜLİN TİPİ regüler (kristalize/berrak) insülindir (Actrapid / Humulin R); bulanık (NPH/uzun etkili) insülinler ASLA İV verilmez!',
      'SC uygulandığında etkisi 30 dakikada başlar, 2–3. saatte pik yapar, 6–8 saat sürer; bu nedenle yemekten 30 dakika önce SC yapılır.',
      'Hasta Z.K. vakasında hem Furoson (Lasix) hem de Actrapid İnsülin potasyumu düşürdüğü için serum K+ düzeyi (hedef 4.0–4.5 mEq/L) ve EKG yakından izlenir!'
    ],
    antidoteOrCriticalInteraction:
      'Hipoglisemi gelişirse: Bilinci açıksa 15–20 g basit karbonhidrat (kesme şeker/meyve suyu); bilinci kapalıysa %20–50 Dekstroz İV veya Glukagon 1 mg İM/SC uygulanır.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'Sınavda çok önemli iki bilgi: 1) Cerrahi hastada hedef kan şekeri 108–180 mg/dL’dir. 2) İnsülin (Actrapid) kandan hücre içine glukozla birlikte POTASYUM da soktuğu için HİPOKALEMİ yapar!'
  },
  {
    id: 'drug-vastarel-urorec',
    code: 'İLAÇ-25',
    tradeName: 'Vastarel MR 35 mg PO & Urorec 8 mg Kapsül PO',
    activeIngredient: 'Trimetazidin (Vastarel) & Silodosin (Urorec)',
    pharmacologicalGroup: 'Miyokardiyal Metabolik Anti-İskemik & Selektif Alfa-1A Blokör (BPH)',
    routeAndDose: 'Vastarel 2x35 mg PO / Urorec 1x8 mg PO (Yemekle birlikte)',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG Kalp Cerrahisi (Z.K.)',
    vizeCaseOrSource: 'CABG Vize Sunumu (Z.K.) & DEÜ Ortopedi Defteri (Bölüm 7 - Vastarel)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'Miyokard Enerji Korunması & Post-Op İdrar Retansiyonu Önleme',
    indication:
      'Vastarel: İskemik kalp hastalığında anjina profilaksisi. Urorec: Benign Prostat Hiperplazisi (BPH) olan erkek hastada Foley sonda çekildikten sonra postoperatif idrar retansiyonunu önlemek.',
    mechanismOfAction:
      'Vastarel: Kalp hızını ve tansiyonu değiştirmeden miyokard hücrelerinde yağ asidi oksidasyonunu kısmen baskılayıp daha az oksijen harcayan glukoz oksidasyonunu artırır (hücre içi ATP’yi korur). Urorec: Prostat ve mesane boynundaki Alfa-1A reseptörlerini bloke ederek düz kasları gevşetir ve idrar akışını kolaylaştırır.',
    sideEffects: [
      'Urorec: İLK DOZ ORTOSTATİK HİPOTANSİYON (ayağa kalkınca ani tansiyon düşmesi ve senkop!), retrograd ejakülasyon, katarakt cerrahisinde Gevşek İris Sendromu (IFIS)',
      'Vastarel: Baş dönmesi, ekstrapiramidal/parkinsonizm benzeri hareket bozuklukları (tremor, rijidite, yürüme dengesizliği - PARKİNSON HASTALARINDA KESİNLİKLE KONTRENDİKEDİR!)'
    ],
    perioperativeRule:
      'BPH öyküsü olan yaşlı erkek hastalarda (Z.K. 70y E) post-op glob vezikale (idrar retansiyonu) gelişmemesi için Urorec devam edilir.',
    nursingInterventions: [
      'Urorec kullanan hastada ortostatik hipotansiyon ve düşmeyi önlemek için yataktan aşamalı kalkması öğretilir; nitratlarla (Trinity) birlikte hipotansif etki artabileceği için KB izlenir.',
      'Vastarel kullanan yaşlı hastada el titremesi ve yürüme bozukluğu (ilaca bağlı parkinsonizm) gelişirse düşme riski açısından hekime bildirilir.',
      'Foley sonda çekildikten sonra ilk 6–8 saat içinde hastanın spontan idrar yapıp yapamadığı ve mesane distansiyonu (glob vezikale) kontrol edilir.'
    ],
    antidoteOrCriticalInteraction:
      'Urorec (Silodosin), PDE-5 inhibitörleri ve antihipertansiflerle birlikte şiddetli ortostatik hipotansiyon yapabilir. Vastarel Parkinson hastalığında kontrendikedir.',
    examQuestionTip:
      'CABG vakasında (Z.K.) Urorec ve Vastarel’in rolü: Vastarel hemodinamiyi bozmadan miyokard ATP enerjisini korur (Parkinson’da kontrendikedir); Urorec prostat düz kasını gevşeterek post-op idrar retansiyonunu önler ancak ortostatik hipotansiyon yapar!'
  },

  // ============================================================================
  // 5. ANTİKOAGÜLANLAR VE KÖPRÜLEME (BRIDGING) İLAÇLARI
  // ============================================================================
  {
    id: 'drug-coumadin',
    code: 'İLAÇ-26',
    tradeName: 'Coumadin / Orfarin 5 mg Tablet',
    activeIngredient: 'Varfarin sodyum (Warfarin)',
    pharmacologicalGroup: 'K Vitamini Antagonisti Oral Antikoagülan',
    routeAndDose: 'INR değerine göre günde 1 kez PO (Her gün aynı saatte)',
    categoryGroup: 'antikoagulan_kopruleme',
    categoryGroupLabel: '5. Antikoagülanlar & Köprüleme',
    vizeCaseOrSource: 'Kardiyoloji Çıkma İhtimali Yüksek (KARD-02: Mekanik Kapak) & Pre-Op İlaç Tablosu',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Sunumu & Çıkma İhtimali Yüksek Sorularda Geçen İlaç',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'KESİLİR · Ameliyattan 4–5 Gün Önce Kesilir (Hedef INR <1.5) & DMAH İle Köprülenir',
    indication:
      'Mekanik kalp kapağı protezi (ömür boyu!), Atriyal Fibrilasyon, Derin Ven Trombozu (DVT) ve Pulmoner Emboli (PE) profilaksisi/tedavisi.',
    mechanismOfAction:
      'Karaciğerde K vitaminine bağımlı pıhtılaşma faktörleri olan Faktör II (Protrombin), VII, IX ve X ile Protein C ve S’nin sentezini (epoksit redüktaz enzimini) inhibe eder.',
    sideEffects: [
      'Majör ve minör KANAMA: Epistaksis, diş eti kanaması, hematüri (kırmızı/kola rengi idrar), melena (siyah dışkı), ekimoz, intrakraniyal kanama',
      'Nadir: Varfarin ilişkili deri nekrozu (tedavinin ilk günlerinde Protein C düşüşüne bağlı)',
      'Gebelikte kesinlikle KONTRENDİKEDİR (plasentayı geçer, fetal varfarin sendromu/teratojenite yapar!)'
    ],
    perioperativeRule:
      'Elektif cerrahiden 4–5 GÜN ÖNCE KESİLİR, yerine kısa etkili DMAH (Clexane/Enoksaparin) başlanarak KÖPRÜLEME (Bridging) yapılır; ameliyat için INR <1.5 olmalıdır!',
    nursingInterventions: [
      'Takibi PT ve INR ile yapılır: Normal bireyde INR 0.8–1.2’dir; DVT/AF’de hedef INR 2.0–3.0, MEKANİK KALP KAPAĞINDA hedef INR 2.5–3.5’tir!',
      'BESLENME EĞİTİMİ (Çıkma İhtimali Yüksek Soru!): K vitamini içeren yeşil yapraklı sebzeler (ıspanak, brokoli, lahana, marul, maydanoz) Coumadin etkisini AZALTIR (INR’yi düşürür -> pıhtı riski!). Hasta bu besinleri tamamen yasaklamamalı, ancak her hafta SABİT/DENGELİ miktarda tüketmeli, ani diyet değişikliği yapmamalıdır.',
      'Kanama belirtileri (idrar/dışkı rengi, burun/diş eti kanaması) izlenir; yumuşak diş fırçası ve elektrikli tıraş makinesi kullanması, İM enjeksiyonlardan ve NSAİİ/Aspirin kullanımından kaçınması öğretilir.'
    ],
    antidoteOrCriticalInteraction:
      'Spesifik Antidotu: K VİTAMİNİ (Fitomenadion / Konakion) İV/PO ve acil aktif kanamada Taze Donmuş Plazma (TDP) veya Protrombin Kompleks Konsantresi (PCC)! Metronidazol ve Biteral INR’yi tehlikeli yükseltir.',
    examQuestionTip:
      'Çıkma ihtimali yüksek banko soru (KARD-02): "Mekanik kapak hastasında Coumadin hedef INR kaçtır, yeşil yapraklı sebzelerle ilişkisi nedir ve antidotu nedir?" -> Hedef INR 2.5–3.5, K vitamini içeren yeşillikler sabit miktarda yenmeli (etkisini azaltır), antidotu K vitamini ve TDP’dir.'
  },
  {
    id: 'drug-clexane',
    code: 'İLAÇ-27',
    tradeName: 'Clexane / Oksapar / Enox 4000 anti-Xa IU / 0.4 ml Hazır Enjektör',
    activeIngredient: 'Enoksaparin sodyum',
    pharmacologicalGroup: 'Düşük Molekül Ağırlıklı Heparin (DMAH / LMWH)',
    routeAndDose: '1x0.4 ml (Profilaksi) veya 2x0.6–0.8 ml (Tedavi) Subkutan (SC)',
    categoryGroup: 'antikoagulan_kopruleme',
    categoryGroupLabel: '5. Antikoagülanlar & Köprüleme',
    vizeCaseOrSource: 'Ortopedi Çıkma İhtimali Yüksek (ORTO-04), Vize Sunumları & DEÜ Ortopedi Defteri (Bölüm 3)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 3 — Antikoagülanlar, Trombolitikler ve Antiagreganlar',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'Son Doz Ameliyattan / Spinal Kateterden 12–24 Saat Önce Kesilir!',
    indication:
      'Ortopedik (TKP, TDP, kalça/pelvis kırığı, alçı/atelle immobilizasyon), onkolojik ve majör cerrahi sonrası Derin Ven Trombozu (DVT) ve Pulmoner Emboli profilaksisi; Coumadin/Plavix kesilen hastalarda perioperatif köprüleme (bridging).',
    mechanismOfAction:
      'Antitrombin III’e bağlanarak özellikle Pıhtılaşma Faktör Xa’yı (ve daha az oranda Faktör IIa’yı) seçici olarak inhibe eder; rutin aPTT izlemi gerektirmez.',
    sideEffects: [
      'Enjeksiyon yerinde ekimoz (morarma) ve hematom',
      'Spinal veya epidural anestezi uygulanan hastalarda SPİNAL / EPİDURAL HEMATOM (kalıcı parapleji/felç riski!)',
      'Heparin İlişkili Trombositopeni (HİT - standart heparine göre daha nadir) ve cerrahi hemovak dren kanaması'
    ],
    perioperativeRule:
      'Pre-op son doz ameliyattan (veya spinal/epidural iğne girişinden / kateter çekiminden) profilaksi dozunda en az 12 SAAT, tedavi dozunda 24 SAAT ÖNCE kesilir; kateter çekildikten en az 4–6 saat sonra tekrar başlanır.',
    nursingInterventions: [
      'SC ENJEKSİYON TEKNİĞİ (Çıkma İhtimali Yüksek Soru!): Göbek deliğinin (umbilikus) en az 5 cm dışındaki anterolateral/posterolateral karın duvarı (love-handle bölgesi) veya üst kol/uyluk dış yüzünden, cilt baş ve işaret parmağı arasında sıkıştırılarak 90 DERECE AÇIYLA uygulanır.',
      'Hazır enjektörün içindeki HAVA KABARCIĞI (Hava Kilidi) KESİNLİKLE DIŞARI ATILMAZ! (İlacın tam doz gitmesini ve cilt altına sızıp ekimoz yapmasını önler).',
      'Enjeksiyon öncesi aspirasyon (kan kontrolü) YAPILMAZ ve enjeksiyon sonrası bölge ASLA OVULMAZ (ovmak cilt altı kapillerleri zedeleyerek hematom/ekimoz yapar!).',
      'Tam kan sayımında Trombosit (PLT <100.000/mm³ ise HİT şüphesi!) ve böbrek fonksiyonu (ağır BY’de doz azaltılır) izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Kısmi/Spesifik Antidotu: PROTAMİN SÜLFAT İV (Anti-Xa aktivitesinin yaklaşık %60–70’ini nötralize eder).',
    examQuestionTip:
      'Ortopedi çıkma ihtimali yüksek soru (ORTO-04): "Enoksaparin (Clexane/Oksapar) neden verilir ve SC uygulanırken dikkat edilecek 3 altın kural nedir?" -> DVT profilaksisi için; 1) Hava kabarcığı atılmaz, 2) Göbek çevresi 5 cm dışına 90° açıyla yapılır, 3) Enjeksiyon yeri ovulmaz!'
  },
  {
    id: 'drug-heparin-protamin',
    code: 'İLAÇ-28',
    tradeName: 'Nevparin / Heparin Flakon (25.000 IU/5 ml) İV & Protamin Sülfat İV',
    activeIngredient: 'Anfraksiyone Heparin Sodyum & Protamin Sülfat (Antidot)',
    pharmacologicalGroup: 'Parenteral Antikoagülan & Spesifik Heparin Antidotu',
    routeAndDose: 'KPB’de 300 IU/kg İV Heparin -> Çıkışta 100 IU Heparine 1 mg Protamin Sülfat İV',
    categoryGroup: 'antikoagulan_kopruleme',
    categoryGroupLabel: '5. Antikoagülanlar & Köprüleme',
    vizeCaseOrSource: 'CABG Sunumu (Z.K. - KPB Pompa) & DEÜ Ortopedi Defteri (Bölüm 3)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak İlaç',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 3 — Antikoagülanlar, Trombolitikler ve Antiagreganlar',
    preOpActionTag: 'antidot',
    preOpActionLabel: 'KPB Antikoagülasyonu, Vasküler Cerrahi & Protamin Nötralizasyonu',
    indication:
      'Kardiyopulmoner Bypass (KPB / Kalp-Akciğer Pompası) sırasında kanın pompa hatlarında pıhtılaşmasını önlemek; ortopedide ampute parmak/uzuv replantasyonu ve vasküler yaralanmalarda mikrodolaşımı korumak; DVT ve PE tedavisi.',
    mechanismOfAction:
      'Heparin, Antitrombin III’ü 1000 kat hızlandırarak Trombin (Faktör IIa) ve Faktör Xa’yı anında inaktive eder. Protamin Sülfat ise güçlü bazik (pozitif yüklü) bir protein olup asidik (negatif yüklü) Heparin ile 1:1 bağlanarak inaktif tuz kompleksi oluşturur ve antikoagülan etkiyi saniyeler içinde geri döndürür.',
    sideEffects: [
      'Heparin: Kanama, alçı altındaki ekstremitede gizli hematom ve AKUT KOMPARTMAN SENDROMU (5P bulgusu!), Heparin İlişkili Trombositopeni (HİT - tedavinin 5–10. gününde trombositlerin >%50 düşmesi ve paradoksal tromboz!)',
      'Protamin Sülfat: Hızlı İV verilirse şiddetli HİPOTANSİYON, bradikardi, pulmoner vazokonstriksiyon ve anafilaksi (balık spermi kaynaklı olduğu için balık alerjisi olanlarda risk yüksektir!)'
    ],
    perioperativeRule:
      'KPB sırasında ACT >400–480 saniye tutulur; pompa bitiminde Protamin Sülfat ile nötralize edilir. Cerrahi öncesi İV Heparin infüzyonu ameliyattan 4–6 saat önce kesilir.',
    nursingInterventions: [
      'Standart Heparin infüzyonu aPTT (hedef normalin 1.5–2.5 katı, 60–85 sn) ve ACT ile takip edilir; yüksek riskli ilaç olduğu için çift hemşire kontrolü yapılır.',
      'Ortopedi hastasında Heparin alırken alçı/bandaj altında kanama gelişirse Kompartman Sendromu (5P: Pain, Pallor, Paresthesia, Paralysis, Pulselessness) tetikleneceği için NVT yakından izlenir!',
      'Protamin Sülfat hipotansiyon ve anafilaksi riski nedeniyle 10–15 dakikada ÇOK YAVAŞ İV uygulanır.'
    ],
    antidoteOrCriticalInteraction:
      'Heparin’in spesifik antidotu PROTAMİN SÜLFAT’tır (100 IU Heparin = 1 mg Protamin Sülfat).',
    examQuestionTip:
      'CABG vize sorusu (KARD-09): "Kardiyopulmoner bypass sırasında verilen Heparin’i nötralize etmek için hangi antidot kullanılır?" -> PROTAMİN SÜLFAT! Ortopedi notu: Alçılı hastada Heparin kanaması Kompartman Sendromu yapar!'
  },

  // ============================================================================
  // 6. ANESTEZİ ACİLLERİ VE SPESİFİK ANTİDOTLAR (PANZEHİRLER)
  // ============================================================================
  {
    id: 'drug-dantrolen',
    code: 'İLAÇ-29',
    tradeName: 'Dantrium (Dantrolen Sodyum) 20 mg İV Flakon',
    activeIngredient: 'Dantrolen sodyum',
    pharmacologicalGroup: 'Direkt Etkili İskelet Kası Gevşeticisi (Ryanodin RYR1 Antagonisti)',
    routeAndDose: 'Başlangıç 2.5 mg/kg Hızlı İV Bolus (Maksimum kümülatif doz: 10 mg/kg)',
    categoryGroup: 'anestezi_antidot',
    categoryGroupLabel: '6. Anestezi Acilleri & Antidotlar',
    vizeCaseOrSource: 'Anestezi Komplikasyonları & Çıkma İhtimali Yüksek (GEN-16)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Sunumu & Çıkma İhtimali Yüksek Sorularda Geçen Antidot',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'antidot',
    preOpActionLabel: 'MALİGN HİPERTERMİ’NİN TEK SPESİFİK ANTİDOTU!',
    indication:
      'İnhalasyon anestezikleri (Sevofluran, İzofluran, Desfluran, Halotan) ve Süksinilkolin ile tetiklenen ölümcül MALİGN HİPERTERMİ krizinin acil tedavisi.',
    mechanismOfAction:
      'İskelet kası sarkoplazmik retikulumundaki Ryanodin (RYR1) kalsiyum kanallarını bloke ederek hücre içine kontrolsüz kalsiyum salınımını durdurur; böylece kas rijiditesini, aşırı CO2 üretimini (ETCO2 artışını) ve hipertermiyi (>40–42°C) çözer.',
    sideEffects: [
      'Belirgin kas güçsüzlüğü, solunum kaslarında zayıflık',
      'Flebit (pH’ı 9.5 alkali olduğu için damar dışına kaçarsa doku nekrozu yapar)',
      'Hepatotoksisite ve uyku hali'
    ],
    perioperativeRule:
      'Malign Hipertermi geliştiğinde (ilk belirti: açıklanamayan ETCO2 artışı, masseter kas spazmı ve taşikardi!) tetikleyici anestezik gaz derhal kapatılır, %100 O2 verilir ve vakit kaybetmeden Dantrolen 2.5 mg/kg İV puşe edilir!',
    nursingInterventions: [
      'Dantrolen flakonları Serum Fizyolojik ile çözülmez; sadece koruyucu içermeyen STERİL DİSTİLE SU (her 20 mg flakon 60 ml steril su) ile sulandırılarak hazırlanır!',
      'Kalsiyum kanal blokörleri (Verapamil, Diltiazem, Amlodipin) Dantrolen ile birlikte verildiğinde ölümcül hiperkalemi ve miyokard depresyonu yaptığı için KESİNLİKLE BİRLİKTE VERİLMEZ!',
      'Hastaya soğuk İV SF, buz paketleri uygulanır; rabdomiyoliz ve miyoglobinüriye bağlı akut böbrek yetmezliğini önlemek için saatlik idrar çıkışı >2 ml/kg/saat tutulur.'
    ],
    antidoteOrCriticalInteraction:
      'Malign Hiperterminin tek hayat kurtarıcı antidotudur. Kalsiyum kanal blokörleri ile birlikte kontrendikedir!',
    examQuestionTip:
      'Anestezi sınavlarının en klasik sorusu: "Malign hiperterminin en erken bulgusu nedir ve spesifik antidotu / dozu nedir?" -> En erken bulgu ETCO2 artışı ve masseter spazmı; antidotu DANTROLEN SODYUM 2.5 mg/kg İV!'
  },
  {
    id: 'drug-nalokson',
    code: 'İLAÇ-30',
    tradeName: 'Naloxon / Narkanti 0.4 mg/ml İV Ampul',
    activeIngredient: 'Nalokson HCl',
    pharmacologicalGroup: 'Saf Opioid Reseptör Antagonisti (Antidot)',
    routeAndDose: '0.04–0.4 mg İV (2–3 dakikada bir solunum düzelene kadar titre edilir)',
    categoryGroup: 'anestezi_antidot',
    categoryGroupLabel: '6. Anestezi Acilleri & Antidotlar',
    vizeCaseOrSource: 'Anestezi, Ortopedi Vize Sunumu & DEÜ Ortopedi Defteri (Bölüm 1)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Vakasında Kullanılan + Ortopedi Defteri Ortak Antidot',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar (Opioid Antidotu)',
    preOpActionTag: 'antidot',
    preOpActionLabel: 'Narkotik / Opioid (Morfin, Fentanil, Petidin) Spesifik Antidotu',
    indication:
      'Morfin, Fentanil, Remifentanil, Petidin (Petisel/Aldolan) ve Tramadol doz aşımına bağlı gelişen AKUT SOLUNUM DEPRESYONU (solunum <8–10/dk, apne), Fentanil göğüs duvarı rijiditesi, koma ve toplu iğne başı (pinpoint) miyozisin geri döndürülmesi.',
    mechanismOfAction:
      'Santral sinir sistemindeki mü (µ), kappa (κ) ve delta (δ) opioid reseptörlerine opioidlerden daha yüksek afiniteyle yarışmalı olarak bağlanır ve opioidi reseptörden uzaklaştırarak solunum depresyonunu 1–2 dakika içinde ortadan kaldırır.',
    sideEffects: [
      'Hızlı ve yüksek doz İV puşe edilirse: Analjeziyi aniden sıfırlayarak ŞİDDETLİ CERRAHİ AĞRI, katekolamin deşarjı, TAŞİKARDİ, HİPERTANSİYON, pulmoner ödem ve ventriküler aritmi yapar!',
      'Opioid bağımlılarında akut yoksunluk sendromu'
    ],
    perioperativeRule:
      'PACU ve cerrahi servislerde narkotik analjezik uygulanan her hastanın başında acil tepsisinde bulundurulur.',
    nursingInterventions: [
      'Ağrıyı aniden başlatıp hipertansif kriz yaratmamak için 0.4 mg ampul 10 ml SF ile sulandırılarak (0.04 mg/ml) yavaş yavaş, sadece solunum sayısı >12/dk olana kadar titre edilerek verilir.',
      'RE-NARKOTİZASYON UYARISI (Sınav Tuzak Sorusu!): Naloksonun yarı ömrü (30–60 dk), Morfin veya Petidinin yarı ömründen DAHA KISADIR! Bu nedenle Nalokson etkisi geçince hasta 1 saat sonra tekrar solunum depresyonuna girebilir -> hasta en az 2 saat yakından izlenir!'
    ],
    antidoteOrCriticalInteraction:
      'Opioidlerin (Morfin, Fentanil, Petidin/Aldolan) spesifik antidotudur.',
    examQuestionTip:
      'Sınavda sorulan kritik hemşirelik notu: "Nalokson yapılan hasta solunumu düzelince hemen yalnız bırakılır mı?" -> Hayır! Yarı ömrü opioidlerden kısa olduğu için RE-NARKOTİZASYON (tekrar solunum depresyonuna girme) riski nedeniyle yakından izlenir.'
  },
  {
    id: 'drug-flumazenil',
    code: 'İLAÇ-31',
    tradeName: 'Anexate 0.5 mg/5 ml İV Ampul',
    activeIngredient: 'Flumazenil',
    pharmacologicalGroup: 'Selektif Benzodiazepin Reseptör Antagonisti (Antidot)',
    routeAndDose: '0.2 mg İV (15 saniyede), gerekirse 1 dk arayla maksimum 1–2 mg',
    categoryGroup: 'anestezi_antidot',
    categoryGroupLabel: '6. Anestezi Acilleri & Antidotlar',
    vizeCaseOrSource: 'Anestezi Komplikasyonları & DEÜ Ortopedi Defteri (Bölüm 9)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Sunumu + Ortopedi Defteri Ortak Antidot',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 9 — Santral Sinir Sistemi İlaçları (Diazem/Dormicum Antidotu)',
    preOpActionTag: 'antidot',
    preOpActionLabel: 'Benzodiazepin (Midazolam / Diazepam) Spesifik Antidotu',
    indication:
      'Premedikasyon, endoskopi veya genel anestezide kullanılan Benzodiazepinlerin (Midazolam [Dormicum], Diazepam [Diazem], Lorazepam) neden olduğu aşırı sedasyon, bilinç kapalılığı ve solunum depresyonunun geri döndürülmesi.',
    mechanismOfAction:
      'Santral sinir sisteminde GABA-A reseptör kompleksi üzerindeki benzodiazepin bağlanma bölgesini yarışmalı olarak bloke eder.',
    sideEffects: [
      'Ajitasyon, anksiyete, baş dönmesi, bulantı-kusma',
      'Kronik benzodiazepin kullananlarda veya epilepsi hastalarında KONVÜLSİYON (NÖBET) tetiklenmesi!',
      'Yarı ömrü kısa (~45–60 dk) olduğu için tekrar sedasyon (re-sedasyon) gelişmesi'
    ],
    perioperativeRule:
      'PACU’da Midazolam (Dormicum) veya Diazem sedasyonundan uyanamayan hastalarda Aldrete bilinç skorunu düzeltmek için kullanılır.',
    nursingInterventions: [
      'Epilepsi nedeniyle benzodiazepin kullanan veya trisiklik antidepresan zehirlenmesi olan hastalarda durdurulamayan nöbet (status epileptikus) tetikleyeceği için KONTRENDİKEDİR!',
      'Tıpkı Nalokson gibi yarı ömrü kısa olduğundan hasta re-sedasyon açısından en az 1–2 saat PACU’da izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Benzodiazepinlerin (Midazolam/Dormicum, Diazepam/Diazem) spesifik antidotudur.',
    examQuestionTip:
      'Antidot eşleştirme sorusu: Opioid (Morfin/Petidin) antidotu = NALOKSON; Benzodiazepin (Midazolam/Diazepam) antidotu = FLUMAZENİL!'
  },
  {
    id: 'drug-sugammadeks-neostigmin',
    code: 'İLAÇ-32',
    tradeName: 'Bridion (Sugammadeks) İV & Neostigmin + Atropin Ampul İV',
    activeIngredient: 'Sugammadeks sodyum & Neostigmin metilsülfat + Atropin sülfat (0.5 mg)',
    pharmacologicalGroup: 'Nöromüsküler Blokör Geri Döndürücüler & Antikolinerjik',
    routeAndDose: 'Sugammadeks 2–4 mg/kg İV / Neostigmin 0.04 mg/kg + Atropin >=0.5 mg İV',
    categoryGroup: 'anestezi_antidot',
    categoryGroupLabel: '6. Anestezi Acilleri & Antidotlar',
    vizeCaseOrSource: 'Anestezi Derlenme Rehberi & DEÜ Ortopedi Defteri (Bölüm 4 - Atropin)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vize Sunumu + Ortopedi Defteri Ortak Antidot',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 4 — Elektrolitler ve Acil Resüsitasyon İlaçları (Atropin)',
    preOpActionTag: 'antidot',
    preOpActionLabel: 'Ameliyat Sonu Ekstübasyon, Kas Gücü Geri Döndürme & Bradikardi Acili',
    indication:
      '1) Genel anestezide verilen non-depolarizan kas gevşeticilerin (Roküronyum [Esmeron], Veküronyum) etkisini sonlandırarak ekstübasyonu sağlamak. 2) Atropin: Semptomatik bradikardi (<50/dk), vazovagal senkop ve organofosfat zehirlenmesi tedavisi.',
    mechanismOfAction:
      '1) Sugammadeks (Bridion): Siklodekstrin yapısıyla Roküronyum/Veküronyum moleküllerini kapsül içine hapsederek (enkapsülasyon) 2 dakikada tam kas gücünü geri getirir. 2) Neostigmin: Asetilkolinesterazı inhibe eder. 3) Atropin: Parasempatik muskarinik reseptörleri bloke ederek SA ve AV düğüm hızını artırır.',
    sideEffects: [
      'Neostigmin: Muskarinik kolinerjik uyarı yaptığı için ŞİDDETLİ BRADİKARDİ, bronkospazm ve aşırı tükürük/bronş sekresyonu artışı yapar!',
      'Atropin: Ağız kuruluğu, midriyazis ve AKUT GLOKOM KRİZİ (Kapalı açılı glokomda kontrendike!), taşikardi, idrar retansiyonu, yaşlıda antikolinerjik deliryum ("Kör, Kırmızı, Kuru, Çılgın"). DİKKAT: Atropin erişkinde <0.5 mg altında veya çok yavaş verilirse santral vagal uyarıyla PARADOKSAL BRADİKARDİ yapar!'
    ],
    perioperativeRule:
      'ALTIN KURAL: Neostigmin tek başına verilirse şiddetli bradikardi ve bronkospazm yapacağı için daima antikolinerjik olan ATROPİN SÜLFAT ile birlikte uygulanır!',
    nursingInterventions: [
      'PACU’da kas gevşetici etkisinin tam geçmemesi ("Rezidüel Kürarizasyon") solunum yetmezliğine yol açar; hemşire hastanın başını yataktan 5 SANİYE boyunca kaldırıp tutabildiğini (Head-lift testi), dilini dışarı çıkarabildiğini ve el sıkma gücünü değerlendirir.',
      'Atropin uygulanırken paradoksal bradikardi gelişmemesi için erişkinde en az 0.5 mg dozda hızlı İV puşe edilir; glokom ve BPH hastalarında dikkatli olunur.'
    ],
    antidoteOrCriticalInteraction:
      'Roküronyum/Veküronyum spesifik antidotu = SUGAMMADEKS; Genel kas gevşetici antidotu = NEOSTİGMİN + ATROPİN; Lokal anestezik (Bupivakain) kardiyak toksisitesi antidotu = %20 İNTRALİPİD.',
    examQuestionTip:
      'Sınav sorusu: "1) Neostigmin neden Atropin ile birlikte verilir? -> Bradikardi ve sekresyon artışını önlemek için! 2) Ortopedi defteri Atropin kuralı: Erişkinde <0.5 mg altında verilirse ne olur? -> Paradoksal bradikardi yapar!"'
  },

  // ============================================================================
  // 7. DEÜ ORTOPEDİ SERVİSİ İLAÇ DEFTERİ — VAKALARDA KULLANILMAYAN EK İLAÇLAR
  //    BÖLÜM 7A: ANTİBİYOTİKLER, ANTİFUNGALLER VE ANTİMİKROBİYALLER (11 İLAÇ)
  // ============================================================================
  {
    id: 'drug-orto-vancotek',
    code: 'ORTO-33',
    tradeName: 'Vancotek 1000 mg İV Flakon',
    activeIngredient: 'Vankomisin HCl',
    pharmacologicalGroup: 'Glikopeptid Grubu Dar Spektrumlu Bakterisidal Antibiyotik',
    routeAndDose: '2x1000 mg (veya 15–20 mg/kg) En Az 60–120 Dk Yavaş İV İnfüzyon',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 7) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'MRSA / Protez Enfeksiyonu (En Az 60 Dk İnfüzyon · Kırmızı Adam Sendromu!)',
    indication:
      'Metisiline Dirençli Staphylococcus aureus (MRSA) kaynaklı ortopedik eklem protezi enfeksiyonları, kronik osteomiyelit ve ciddi Beta-laktam alerjisi olan hastalarda cerrahi profilaksi.',
    mechanismOfAction:
      'Bakteri hücre duvarı öncüllerinin D-alanil-D-alanin uçlarına yüksek afiniteyle bağlanarak peptidoglikan zincir uzamasını ve çapraz bağlanmasını engeller (Gram-pozitif bakterisidal).',
    sideEffects: [
      'Hızlı İV infüzyonda (<60 dk): KIRMIZI ADAM SENDROMU (Red Man Syndrome) — İmmünolojik alerji değil, direkt mast hücrelerinden HİSTAMİN DEŞARJIDIR! Yüz, boyun ve gövde üst kısmında ateş basması, parlak kırmızı döküntü, kaşıntı, taşikardi ve ŞİDDETLİ HİPOTANSİYON!',
      'NEFROTOKSİSİTE (Akut tübüler nekroz / böbrek hasarı) ve OTOTOKSİSİTE (VIII. kraniyal sinir hasarı -> kalıcı sağırlık)',
      'Damar duvarını tahriş ettiği için şiddetli tromboflebit ve ekstravazasyonda doku nekrozu'
    ],
    perioperativeRule:
      'Cerrahi profilaksi amacıyla Vankomisin verilecekse infüzyon süresi uzun (60–120 dk) olduğu için kesiden 60–120 DAKİKA ÖNCE serviste başlanmalı ve turnike şişirilmeden önce tamamlanmalıdır!',
    nursingInterventions: [
      'KESİNLİKLE İM VEYA İV BOLUS VERİLMEZ! 500 mg en az 100 ml, 1000 mg en az 200–250 ml SF veya %5 Dekstroz içinde, dakikada <=10 mg hızda (1 gram EN AZ 60 DAKİKADA, 1.5–2 gram 90–120 dakikada) infüze edilir.',
      'Kırmızı Adam Sendromu gelişirse: İnfüzyon hemen durdurulur, kan basıncı ölçülür, hekime bildirilir; antihistaminik (Avil) uygulanıp belirtiler geçince infüzyon yarı hızda (2 saatte) tekrar başlatılabilir.',
      'Aminoglikozidler (Genthaver) veya Piperasilin-Tazobaktam (Tipraxin) ile birlikte verildiğinde nefrotoksisite riski katlandığı için günlük Kreatinin, AÇT ve Vankomisin çukur (trough) kan düzeyi izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Piperasilin-Tazobaktam (Tipraxin), Aminoglikozidler, Furosemid ve NSAİİ’lerle birlikte akut böbrek hasarı ve ototoksisite riski çok yüksektir!',
    examQuestionTip:
      'DEÜ Ortopedi Defteri klasik sorusu: "Vankomisin hızlı verilirse gelişen Kırmızı Adam Sendromunun mekanizması nedir ve nasıl önlenir?" -> Gerçek IgE alerjisi değil histamin deşarjıdır; 1 gram ilacın en az 60 dakikada yavaş infüze edilmesiyle önlenir!'
  },
  {
    id: 'drug-orto-tekosit',
    code: 'ORTO-34',
    tradeName: 'Tekosit / Targocid 200 mg – 400 mg Flakon',
    activeIngredient: 'Teikoplanin',
    pharmacologicalGroup: 'Glikopeptid Grubu Uzun Yarı Ömürlü MRSA Antibiyotiği',
    routeAndDose: 'İlk 3–5 Doz 12 Saatte Bir 400–800 mg Yükleme -> Sonra 1x400 mg İV/İM İdame',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 7) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'MRSA Kemik/Protez Enfeksiyonu (Çalkalanmaz! Köpük 15 Dk Bekletilir!)',
    indication:
      'Ortopedide MRSA kaynaklı kemik, eklem, protez ve yumuşak doku enfeksiyonları (Kemik dokusuna geçişi mükemmeldir ve Vankomisine göre nefrotoksisitesi/Kırmızı Adam Sendromu riski daha düşüktür).',
    mechanismOfAction:
      'Glikopeptid yapısıyla Gram (+) bakterilerin hücre duvarı peptidoglikan sentezini bloke eder; plazma proteinlerine %90+ bağlandığı için yarı ömrü çok uzundur (100–170 saat).',
    sideEffects: [
      'Cilt döküntüsü, kaşıntı, ilaç ateşi',
      'Nefrotoksisite, ototoksisite ve uzun süreli kullanımda trombositopeni / nötropeni'
    ],
    perioperativeRule:
      'Kemik ve protez enfeksiyonlarında terapötik düzeye hızla ulaşmak için ilk 3–5 doz mutlaka 12 SAATTE BİR (Yükleme dozu) verilmeli, ardından günde 1 kez (24 saatte bir) idameye geçilmelidir!',
    nursingInterventions: [
      'HAZIRLAMA ALTIN KURALI: Çözücü su toz flakona duvarından yavaşça verilir ve flakon KESİNLİKLE ŞİDDETLİ ÇALKALANMAZ! İki avuç arasında nazikçe yuvarlanarak çözülür.',
      'Eğer hazırlarken KÖPÜK OLUŞURSA flakon köpük tamamen sönene kadar yaklaşık 15 DAKİKA DİK OLARAK BEKLETİLİR (köpükle çekilirse hastaya eksik doz ilaç gider!).',
      '30 dakikalık İV infüzyon veya derin İM enjeksiyonla uygulanabilir; uzun süreli tedavide böbrek fonksiyonları, tam kan sayımı ve işitme izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Aminoglikozidler ve kıvrım diüretikleri ile birlikte nefrotoksisite/ototoksisite açısından dikkatli kullanılır.',
    examQuestionTip:
      'Ortopedi servisinde çok sık kullanılan Tekosit (Teikoplanin) hazırlanırken neden çalkalanmaz ve köpürürse ne yapılır? -> Çok kolay köpürür; avuç içinde yuvarlanır, köpük oluşursa tam doz çekebilmek için 15 dakika beklenir!'
  },
  {
    id: 'drug-orto-polinoksid',
    code: 'ORTO-35',
    tradeName: 'Polinoksid / Zyvoxid 600 mg / 300 ml İV İnfüzyon Solüsyonu',
    activeIngredient: 'Linezolid',
    pharmacologicalGroup: 'Oksazolidinon Grubu Sentetik Antibiyotik (MRSA & VRE)',
    routeAndDose: '2x600 mg (12 saatte bir 300 ml hazır torba, 30–120 dk İV İnfüzyon)',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 6) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Dirençli MRSA & VRE Osteomiyeliti (Trombositopeni & Serotonin Sendromu!)',
    indication:
      'Vankomisine Dirençli Enterokok (VRE) ve dirençli MRSA kaynaklı ortopedik protez/kemik enfeksiyonları ve hastane kökenli pnömoni.',
    mechanismOfAction:
      'Bakteri ribozomunun 50S alt birimine (23S rRNA) bağlanarak 70S başlangıç kompleksinin oluşumunu ve protein sentezini erken aşamada bloke eder. Aynı zamanda ZAYIF, REVERSİBL NON-SELEKTİF MAO (Monoamin Oksidaz) İNHİBİTÖRÜDÜR!',
    sideEffects: [
      '14 günden uzun kullanımda KEMİK İLİĞİ BASKILANMASI (MİYELOSUPRESYON): Özellikle TROMBOSİTOPENİ (PLT düşüklüğü -> kanama!), anemi ve lökopeni',
      'Laktik asidoz ve 28 günü aşan kullanımda optik/periferik nöropati (görme kaybı)',
      'Zayıf MAO inhibitörü olduğu için serotonerjik ilaçlarla birlikte ÖLÜMCÜL SEROTONİN SENDROMU!'
    ],
    perioperativeRule:
      'Hazır 300 ml infüzyon torbası kullanılana kadar ışık koruyucu dış folyo ambalajında saklanır; başka ilaçlarla aynı sette karıştırılmaz.',
    nursingInterventions: [
      'KRİTİK İLAÇ ETKİLEŞİMİ: Linezolid (Polinoksid) alan hastaya eşzamanlı olarak Tramadol (Contramal), Petidin (Aldolan) veya SSRI/SARI antidepresanlar (Lustral, Seropram, Desyrel) verilirse yüksek ateş, deliryum, tremor ve klonus ile seyreden SEROTONİN SENDROMU gelişir!',
      'Tiramin açısından zengin gıdalarla (eski kaşar/tulum peyniri, salamura, fermente ürünler) aşırı tüketimde hipertansif kriz yapabileceği için hasta bilgilendirilir.',
      'Tedavi süresince haftalık Tam Kan Sayımı (özellikle Trombosit/PLT ve Hemoglobin) takip edilir.'
    ],
    antidoteOrCriticalInteraction:
      'SSRI antidepresanlar, Tramadol, Petidin (Aldolan) ve sempatomimetiklerle (Adrenalin/Dopamin) ciddi etkileşime girer!',
    examQuestionTip:
      'Ortopedi defterinin en önemli etkileşim uyarısı: "Polinoksid (Linezolid) kullanan hastada neden Tramadol, Aldolan veya SSRI antidepresan verilmez ve hangi kan değeri izlenir?" -> MAO inhibitörü özelliği nedeniyle Serotonin Sendromu yapar; >14 günde Trombositopeni yaptığı için PLT izlenir!'
  },
  {
    id: 'drug-orto-klindaver',
    code: 'ORTO-36',
    tradeName: 'Klindaver / Clin / Cleocin 300 mg – 600 mg Ampul',
    activeIngredient: 'Klindamisin fosfat',
    pharmacologicalGroup: 'Linkozamid Grubu Kemik Dokuya Yüksek Geçişli Antibiyotik',
    routeAndDose: '3x600 mg veya 4x600 mg Seyreltilerek Yavaş İV İnfüzyon (20–40 dk)',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 5) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Osteomiyelit & Penisilin Alerjisi Profilaksisi (ASLA İV PUŞE YAPILMAZ!)',
    indication:
      'Kemik ve eklem dokusuna çok yüksek oranda geçtiği için Stafilokokal osteomiyelit, septik artrit, diyabetik ayak/anaerobik nekrotizan enfeksiyonlar ve Beta-laktam (Penisilin/Sefazolin) alerjisi olanlarda cerrahi profilaksi (900 mg İV).',
    mechanismOfAction:
      'Bakteri ribozomunun 50S alt birimine bağlanarak protein sentezini inhibe eder; ayrıca bakteri toksin üretimini ve biyofilm oluşumunu baskılar.',
    sideEffects: [
      'En önemli yan etkisi: CLOSTRIDIOIDES DIFFICILE İLİŞKİLİ PSÖDOMEMBRANÖZ ENTEROKOLİT (Ateş, karın krampı, kötü kokulu sulu/mukuslu/kanlı ishal -> toksik megakolon!)',
      'Seyreltilmeden direkt İV bolus (puşe) yapılırsa: ŞİDDETLİ HİPOTANSİYON VE KARDİYAK ARREST!',
      'Nöromüsküler blokörlerin (kas gevşeticilerin) etkisini uzatarak post-op solunum depresyonu yapabilir'
    ],
    perioperativeRule:
      'Penisilin anafilaksisi öyküsü olan ortopedi hastalarında Sefazolin (Cezol) yerine kesiden 30–60 dk önce 600–900 mg İV infüzyonla uygulanır.',
    nursingInterventions: [
      'HAYATİ KURAL: Klindaver KESİNLİKLE SEYRELTİLMEDEN DİREKT İV BOLUS (PUŞE) VERİLMEZ! (Kalp durması yapar). 600 mg doz en az 100 ml SF/%5 Dekstroz içinde 20–30 dakikada yavaş İV infüzyonla verilir.',
      'Tedavi sırasında veya taburculuktan sonraki haftalarda günde >3 kez sulu/kanlı ishal gelişirse C. difficile koliti düşünülür; bağırsak hareketini durduran ilaçlar (Loperamid) ASLA verilmez ve dışkıda toksin bakılır!'
    ],
    antidoteOrCriticalInteraction:
      'C. difficile psödomembranöz koliti gelişirse Klindamisin derhal kesilir ve Oral Vankomisin veya Metronidazol (Biteral) başlanır.',
    examQuestionTip:
      'Klindamisin (Klindaver) ile ilgili 2 altın sınav bilgisi: 1) Kemik dokuya geçişi mükemmeldir ancak C. difficile psödomembranöz kolit riski en yüksek antibiyotiktir. 2) Seyreltilmeden İV puşe edilirse kardiyak arrest yapar!'
  },
  {
    id: 'drug-orto-genthaver',
    code: 'ORTO-37',
    tradeName: 'Genthaver (Gentamisin 80 mg) & Amikaver / Amikasin 500 mg Ampul',
    activeIngredient: 'Gentamisin sülfat / Amikasin sülfat',
    pharmacologicalGroup: 'Aminoglikozid Grubu Gram (-) Bakterisidal Antibiyotik',
    routeAndDose: 'Gentamisin 1x160–240 mg (3–5 mg/kg/gün) / Amikasin 15 mg/kg/gün 30–60 dk İV İnfüzyon',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 5) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Açık Kırık Gram (-) Profilaksisi (Nefrotoksisite & Ototoksisite!)',
    indication:
      'Ortopedide yüksek enerjili Gustilo-Anderson Tip II ve Tip III açık kırıklarda Gram (-) basillere karşı Sefazolin ile kombine profilaksi; ayrıca antibiyotikli kemik çimentosu (spacer) içinde lokal osteomiyelit tedavisi.',
    mechanismOfAction:
      'Bakteri ribozomunun 30S alt birimine irreversibl bağlanarak mRNA okunmasını bozar ve hatalı protein sentezine yol açarak hızlı, konsantrasyona bağımlı bakterisidal etki gösterir.',
    sideEffects: [
      '1) NEFROTOKSİSİTE (Proksimal tübül hücrelerinde birikerek akut böbrek yetmezliği yapar — idrar çıkışında azalma, kreatinin artışı)',
      '2) OTOTOKSİSİTE (VIII. kraniyal sinir vestibüler ve koklear dal hasarı -> kulak çınlaması [tinnitus], baş dönmesi/vertigo ve KALICI İŞİTME KAYBI!)',
      '3) NÖROMÜSKÜLER BLOKAJ (Sinaptik aralıkta asetilkolin salınımını azaltarak kas güçsüzlüğü ve apne yapabilir!)'
    ],
    perioperativeRule:
      'Günde tek yüksek doz (1x/gün) uygulama hem bakterisidal etkiyi artırır hem de böbrek ve iç kulak toksisitesini azaltır; genellikle 3–5 günü geçmemelidir.',
    nursingInterventions: [
      'FİZİKSEL GEÇİMSİZLİK: Aminoglikozidler, Beta-laktam antibiyotiklerle (Sefazolin, Tipraxin, Meropenem) aynı torbada veya aynı İV sette KARIŞTIRILMAZ (kimyasal olarak birbirini inaktive ederler); aralarında damar yolu SF ile yıkanır.',
      'NSAİİ (Arveles/Dikloron), Furosemid (Lasix) ve Vankomisin ile birlikte verildiğinde böbrek ve işitme hasarı riski çok yükselir; günlük Üre/Kreatinin ve AÇT izlenir.',
      'Hastada kulak çınlaması, uğultu veya baş dönmesi gelişirse kalıcı sağırlık öncesi erken uyarı kabul edilip ilaç hemen durdurulur.'
    ],
    antidoteOrCriticalInteraction:
      'Aminoglikozidlere bağlı nöromüsküler blokaj/solunum depresyonu gelişirse antidot olarak %10 KALSİYUM GLUKONAT İV ve Neostigmin uygulanır.',
    examQuestionTip:
      'Açık kırıklarda Cezol’ün yanına neden Genthaver (Gentamisin) eklenir ve 3 büyük toksisitesi nedir? -> Gram (-) bakterileri kapsamak için eklenir; 1) Nefrotoksisite, 2) Kalıcı Ototoksisite, 3) Nöromüsküler blokaj yapar!'
  },
  {
    id: 'drug-orto-biteral-metronidazol',
    code: 'ORTO-38',
    tradeName: 'Biteral Ampul (Ornidazol 500 mg) & Metronidazol 500 mg/100 ml Flakon',
    activeIngredient: 'Ornidazol (Biteral) & Metronidazol',
    pharmacologicalGroup: 'Nitroimidazol Grubu Anaerobik Bakteri ve Protozoon Antibiyotiği',
    routeAndDose: 'Biteral 2x500 mg (100 ml SF içinde 15–30 dk) / Metronidazol 3x500 mg İV İnfüzyon',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 4 & 6) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Toprak/Gübre Kirli Açık Kırık & Diyabetik Ayak Anaerop Tedavisi',
    indication:
      'Ortopedide toprak/tarım yaralanmalı Gustilo Tip III açık kırıklar (Clostridium gazlı gangren profilaksisi), derin diyabetik ayak ülserleri, nekrotizan fasiit ve C. difficile koliti.',
    mechanismOfAction:
      'Anaerobik bakterilerin içinde indirgenerek reaktif nitro radikalleri oluşturur; bakteri DNA sarmalını kırarak nükleik asit sentezini durdurur (bakterisidal).',
    sideEffects: [
      'Ağızda belirgin METALİK / ACI TAT, paslı dil, bulantı ve epigastrik ağrı',
      'Santral ve periferik nörotoksisite: Baş dönmesi, dengesizlik (ataksi -> düşme riski!), el-ayaklarda uyuşma (periferik nöropati) ve konvülsiyon',
      'İdrar renginin koyu kırmızı-kahverengiye dönmesi (ilacın pigment metabolitine bağlıdır)'
    ],
    perioperativeRule:
      'SAKLAMA KURALI: Hazır 100 ml Metronidazol infüzyon şişeleri ASLA BUZDOLABINA KONMAZ! (Soğukta kristalleşir/çöker; oda ısısında <25°C ve ışıktan koruyarak saklanır). Biteral ampul ise doğrudan puşe edilmez, en az 100 ml SF/%5 Dekstroz ile seyreltilerek verilir.',
    nursingInterventions: [
      'DİSÜLFİRAM BENZERİ REAKSİYON: Tedavi süresince ve ilaç bittikten sonra en az 3 GÜN boyunca ALKOL (veya alkol içeren gargara/şurup/kolonya) kesinlikle alınmamalıdır (şiddetli kusma, kızarma, taşikardi ve hipotansiyon yapar!).',
      'Varfarin (Coumadin) metabolizmasını inhibe ederek INR’yi tehlikeli yükseltir ve kanama yapar; Biteral ayrıca Veküronyum kas gevşetici blokajını uzatır.'
    ],
    antidoteOrCriticalInteraction:
      'Alkol ile Disülfiram reaksiyonu yapar; Varfarin (Coumadin) ile birlikte ciddi kanama riski oluşturur.',
    examQuestionTip:
      'DEÜ Ortopedi Defteri özel notu: 1) Metronidazol flakon neden buzdolabına konmaz? -> Soğukta kristalleşir! 2) Biteral/Metronidazol alan hastada alkol alınırsa ne gelişir? -> Disülfiram benzeri reaksiyon!'
  },
  {
    id: 'drug-orto-cipropol',
    code: 'ORTO-39',
    tradeName: 'Cipropol / Ciflosin / Cipronatin 200–400 mg İV Flakon & 500–750 mg Tablet',
    activeIngredient: 'Siprofloksasin',
    pharmacologicalGroup: 'Florokinolon Grubu Geniş Spektrumlu Bakterisidal Antibiyotik',
    routeAndDose: '2x400 mg İV (En az 60 dk yavaş infüzyon) veya 2x500–750 mg PO (M.A. Post-op 10:00–22:00)',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 4–5) & Final TKP (Hasta M.A. · Cipronatin 500 mg)',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Pseudomonas Osteomiyeliti (AŞİL TENDON RÜPTÜRÜ RİSKİ!)',
    indication:
      'Pseudomonas aeruginosa ve dirençli Gram (-) bakterilere bağlı kronik osteomiyelit, ortopedik implant enfeksiyonları (kemik dokuya ve oral biyoyararlanıma geçişi çok yüksektir) ve komplike İYE.',
    mechanismOfAction:
      'Bakteriyel DNA giraz (topoizomeraz II) ve topoizomeraz IV enzimlerini inhibe ederek DNA replikasyonunu ve onarımını durdurur.',
    sideEffects: [
      'ORTOPEDİYE ÖZGÜ EN KRİTİK YAN ETKİ: TENDİNİT VE AŞİL TENDON RÜPTÜRÜ (KOPMASI)! (Özellikle >60 yaş, kortikosteroid [Prednol] kullanan ve böbrek yetmezliği olan hastalarda tedavinin ilk 48 saatinde bile gelişebilir!)',
      'EKG’de QT mesafesinde uzama, fotosensitivite (güneş yanığı), kıkırdak hasarı (18 yaş altında kullanılmaz)',
      'NSAİİ’lerle birlikte verildiğinde GABA inhibisyonu yaparak KONVÜLSİYON (NÖBET) ve yaşlıda deliryum tetikleyebilir!'
    ],
    perioperativeRule:
      'İV Siprofloksasin flakonları ışığa duyarlıdır ve venöz irritasyon/flebit yapmaması için geniş venden EN AZ 60 DAKİKADA yavaş infüze edilir.',
    nursingInterventions: [
      'Hastada topuk arkasında veya baldırda ani ağrı, şişlik veya hassasiyet gelişirse AŞİL TENDON RÜPTÜRÜ şüphesiyle ilaç derhal kesilir, ekstremite istirahate alınır ve hekime bildirilir!',
      'ŞELASYON UYARISI: Oral Siprofloksasin tablet; süt, yoğurt, peynir, Kalsiyum, Demir, Çinko ve Magnezyum/Alüminyumlu antiasitlerle birlikte içilirse şelasyon (bağlanma) yaparak emilimi %90 düşer! Bu ürünlerden en az 2 SAAT ÖNCE veya 4–6 SAAT SONRA sadece su ile alınmalıdır.',
      'Kas gevşetici TİZANİDİN (Sirdalud) ile birlikte kullanımı KESİNLİKLE KONTRENDİKEDİR (Tizanidin kan düzeyini 10 kat artırıp ağır hipotansiyon ve koma yapar!).'
    ],
    antidoteOrCriticalInteraction:
      'Tizanidin (Sirdalud) ile kesinlikle kontrendikedir! Kortikosteroidlerle birlikte Aşil tendon kopması riskini, NSAİİ’lerle birlikte nöbet riskini artırır; Kalsiyum/Demir/Süt ile şelasyon yapar.',
    examQuestionTip:
      'Ortopedi defteri yıldızlı soru: "Siprofloksasin (Cipropol) kullanan ortopedi hastasında kortikosteroidle birlikte hangi spesifik kas-iskelet komplikasyonu gelişir ve oral tablet ne ile içilmez?" -> AŞİL TENDON RÜPTÜRÜ gelişir; süt/kalsiyum/demir ile şelasyon yaptığı için birlikte içilmez!'
  },
  {
    id: 'drug-orto-merosid-tipraxin-roxipime',
    code: 'ORTO-40',
    tradeName: 'Merosid (Meropenem 1g), Tipraxin (Piperasilin+Tazobaktam 4.5g) & Roxipime (Sefepim 1g)',
    activeIngredient: 'Meropenem / Piperasilin+Tazobaktam / Sefepim',
    pharmacologicalGroup: 'Karbapenem, Antipsödomonal Penisilin & 4. Kuşak Sefalosporin',
    routeAndDose: 'Merosid 3x1 g İV / Tipraxin 3x4.5 g veya 4x4.5 g İV / Roxipime 2x1–2 g İV',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 6–7) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Polimikrobiyal Diyabetik Ayak & Dirençli Gram (-) Enfeksiyonlar',
    indication:
      'Dirençli hastane enfeksiyonları, ağır polimikrobiyal diyabetik ayak osteomiyeliti, nekrotizan fasiit ve febril nötropeni.',
    mechanismOfAction:
      'Bakteri hücre duvarı peptidoglikan sentezini PBP’lere bağlanarak inhibe eden en geniş spektrumlu bakterisidal Beta-laktam antibiyotiklerdir.',
    sideEffects: [
      'Merosid (Meropenem): SODYUM VALPROAT (Epilem/Depakine) kan düzeyini 24–72 saat içinde %60–100 oranında sıfırlayarak DURDURULAMAYAN EPİLEPSİ NÖBETİ tetikler!',
      'Tipraxin (Piperasilin-Tazobaktam): Yüksek sodyum yükü (kalp yetmezliğinde ödem!), HİPOKALEMİ, trombosit fonksiyon bozukluğu ve Vankomisin ile birlikte AKUT BÖBREK HASARI!',
      'Roxipime (Sefepim): Böbrek fonksiyonu azalmış yaşlı kalça kırığı hastalarında kan-beyin bariyerini geçerek SEFEPİM NÖROTOKSİSİTESİ / ENSEFALOPATİSİ (konfüzyon, afazi, miyoklonus -> sıklıkla "yaşlılık deliryumu" sanılarak atlanır!) yapar!'
    ],
    perioperativeRule:
      'Her üç ilaç da böbrek yoluyla atıldığı için yaşlı ortopedi hastalarında Kreatinin Klerensine (eGFR) göre doz ayarı yapılması zorunludur.',
    nursingInterventions: [
      'Meropenem (Merosid) başlanan hastanın kullandığı antiepileptik ilaçlar kontrol edilir; Sodyum Valproat (Epilem) kullanıyorsa kesinlikle birlikte verilmez, hekime bildirilir!',
      'Tipraxin toz flakonları tam çözünmesi için 20 ml SF/steril su ile sulandırılıp 5 dk dinlendirilir ve 30 dk (veya 3–4 saat uzatılmış) infüzyonla verilir; Vankomisin ve Aminoglikozidlerle aynı sette karıştırılmaz.',
      'Roxipime (Sefepim) alan yaşlı hastada ani bilinç bulanıklığı veya kas seğirmesi gelişirse "yaşlılık deliryumu" deyip geçilmez; Sefepim ensefalopatisi açısından hekim uyarılır!'
    ],
    antidoteOrCriticalInteraction:
      'Meropenem + Sodyum Valproat (Epilem) birlikte kullanılmaz! Tipraxin + Vankomisin birlikte akut böbrek hasarı riskini 3 kat artırır.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'DEÜ Ortopedi Defteri 3 kritik klinik tuzak: 1) Meropenem, Sodyum Valproat düzeyini sıfırlayıp nöbet yapar. 2) Sefepim yaşlıda ensefalopati yapar (deliryum sanılır). 3) Tipraxin + Vankomisin böbrek hasarını katlar!'
  },
  {
    id: 'drug-orto-fungidas',
    code: 'ORTO-41',
    tradeName: 'Fungidas / Cancidas 50 mg – 70 mg İV Liyofilize Flakon',
    activeIngredient: 'Kaspofungin asetat',
    pharmacologicalGroup: 'Ekinokandin Grubu Sistemik Antifungal (Mantar İlacı)',
    routeAndDose: '1. Gün 70 mg Yükleme -> Sonra 1x50 mg İV (Yaklaşık 1 Saatte Yavaş İnfüzyon)',
    categoryGroup: 'ortopedi_antibiyotik',
    categoryGroupLabel: '7. Ortopedi Defteri: Antibiyotik & Antifungal (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 2, s. 5) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 2 — Antibiyotikler, Antifungaller ve Antimikrobiyaller',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'İnvaziv Candida & Fungal Protez Enfeksiyonu (DEKSTROZDA ÇÖKER!)',
    indication:
      'Uzun süreli geniş spektrumlu antibiyotik alan, yoğun bakım veya revizyon protez cerrahisi geçiren hastalarda gelişen İnvaziv Kandidiyazis (Candida kan/eklem enfeksiyonları) ve Aspergillozis.',
    mechanismOfAction:
      'Mantar hücre duvarının temel bileşeni olan Beta-(1,3)-D-glukan sentezini inhibe ederek mantar hücresinin ozmotik bütünlüğünü bozar ve parçalar.',
    sideEffects: [
      'Ateş, üşüme-titreme, infüzyon yerinde flebit',
      'Histamin salınımına bağlı yüzde kızarma, döküntü, kaşıntı ve bronkospazm',
      'HİPOKALEMİ ve karaciğer enzimlerinde (ALT, AST, ALP) yükselme'
    ],
    perioperativeRule:
      'SOĞUK ZİNCİR İLACIDIR (+2°C ile +8°C arasında buzdolabında saklanır). Sulandırılmadan önce oda ısısına gelmesi için buzdolabından çıkarılıp 15–20 dk beklenir.',
    nursingInterventions: [
      'HAYATİ GEÇİMSİZLİK KURALI: Fungidas (Kaspofungin) glukoz/dekstroz içeren solüsyonlarda stabil değildir ve bozulur! KESİNLİKLE %5 DEKSTROZ VEYA KARIŞIK MAYİLER İLE SULANDIRILMAZ! Sadece %0.9 Serum Fizyolojik (SF) veya Ringer Laktat (RL) içinde hazırlanır!',
      'Toz flakon çalkalanmaz (köpürür), avuç içinde yavaşça döndürülerek berraklaştırılır ve yaklaşık 1 saatte yavaş İV infüze edilir.',
      'Serum potasyum (K+) düzeyi ve karaciğer fonksiyon testleri (KCFT) takip edilir.'
    ],
    antidoteOrCriticalInteraction:
      'Dekstroz içeren tüm İV sıvılarla geçimsizdir! Rifampisin ve Fenitoin ile etkileşir.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'DEÜ Ortopedi Defteri sıvı geçimsizliği sorusu: "Kaspofungin (Fungidas) ve Fenitoin (Epilepton) neden %5 Dekstroz içinde hazırlanmaz?" -> Dekstroz içinde stabiliteleri bozulup çöktükleri için SADECE %0.9 SF ile hazırlanırlar!'
  },

  // ============================================================================
  // 8. DEÜ ORTOPEDİ SERVİSİ İLAÇ DEFTERİ — BÖLÜM 8: ANALJEZİK, NSAİİ, KAS & SPAZM (6 İLAÇ)
  // ============================================================================
  {
    id: 'drug-orto-partemol-parol',
    code: 'ORTO-42',
    tradeName: 'Partemol / Perfalgan 1000 mg/100 ml İV Flakon & Parol 500 mg Tablet',
    activeIngredient: 'Parasetamol (Asetaminofen)',
    pharmacologicalGroup: 'Santral Etkili Non-Opioid Analjezik ve Antipiretik',
    routeAndDose: '3x1000 mg veya 4x1000 mg (15 dk İV İnfüzyon) / Maksimum Doz: 4000 mg (4 g)/gün',
    categoryGroup: 'ortopedi_analjezik_kas',
    categoryGroupLabel: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 1, s. 3) — Multimodal Analjezi Temeli',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Multimodal Analjezi Bazı)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Post-Op Ağrı & Ateş (Kemik Kaynamasını ve TrombositiBozmaz!)',
    indication:
      'Ortopedi ve tüm cerrahi kliniklerinde hafif-orta şiddetli ağrı, yüksek ateş ve opioid ihtiyacını %30–40 azaltan multimodal analjezinin birinci basamak temel ilacı.',
    mechanismOfAction:
      'Santral sinir sisteminde COX enzimini ve hipotalamus ısı düzenleme merkezinde prostaglandin sentezini inhibe eder. Periferik antiinflamatuar etkisi yoktur; bu sayede mide mukozasını tahriş etmez, trombosit agregasyonunu bozmaz ve NSAİİ’ler gibi kemik/kırık kaynamasını geciktirmez!',
    sideEffects: [
      'Günlük 4 gramın (4000 mg; yaşlı/alkolik/malnütrisyonlu hastada 2000–3000 mg) üzerindeki dozlarda: AKUT KARACİĞER NEKROZU (HEPATOTOKSİSİTE)!',
      'Hızlı İV infüzyonda geçici hipotansiyon',
      'Açık bırakılan cam/plastik şişede hava ile temas ederse oksitlenerek pembe-kahverengiye döner'
    ],
    perioperativeRule:
      '100 ml kullanıma hazır flakon kapağı açıldıktan sonra hemen, TEK BAŞINA AYRI LÜMENDEN 15 DAKİKADA İV infüze edilir (başka ilaç katılmaz). İki doz arasında en az 4–6 saat (böbrek yetmezliğinde 6–8 saat) ara olmalıdır.',
    nursingInterventions: [
      'DEÜ ORTOPEDİ DEFTERİ PROTOKOLÜ: Ateş veya ağrı nedeniyle İV Partemol uygulandıktan 35–40 DAKİKA SONRA mutlaka kontrol yaşam bulgusu (ANTA / Ateş) ve VAS ağrı değerlendirmesi yapılarak kaydedilir!',
      'Düşük kilolu (<50 kg) erişkinlerde doz 15 mg/kg olarak hesaplanır; karaciğer enzimleri (AST, ALT) izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Parasetamol (Partemol/Parol) doz aşımı ve hepatotoksisitesinin spesifik antidotu: N-ASETİLSİSTEİN (Asist / Mucinac) İV/PO!',
    examQuestionTip:
      'Ortopedi defteri protokol sorusu: "1) Partemol İV kaç dakikada verilir ve kaç dakika sonra kontrol ateş/ağrı bakılır? -> 15 dk infüzyonla verilir, 35–40 dk sonra kontrol ANTA/VAS bakılır! 2) Antidotu nedir? -> N-Asetilsistein!"'
  },
  {
    id: 'drug-orto-arveles-dikloron',
    code: 'ORTO-43',
    tradeName: 'Arveles 50 mg/2 ml Ampul & Dikloron / Rodinac 75 mg/3 ml Ampul',
    activeIngredient: 'Deksketoprofen trometamol (Arveles) & Diklofenak sodyum (Dikloron)',
    pharmacologicalGroup: 'Non-Selektif NSAİİ (Non-Steroid Antiinflamatuar İlaçlar)',
    routeAndDose: 'Arveles 2x50 mg veya 3x50 mg İV/İM (Maks 2–3 gün) / Dikloron 1–2x75 mg SADECE DERİN İM!',
    categoryGroup: 'ortopedi_analjezik_kas',
    categoryGroupLabel: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 1, s. 1–2) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Akut Kas-İskelet Ağrısı (Dikloron Sadece Derin İM! KABG’de Kontrendike!)',
    indication:
      'Ortopedik travma, burkulma, post-op akut kas-iskelet ağrısı ve inflamasyonun giderilmesi.',
    mechanismOfAction:
      'Periferik ve santral COX-1 ve COX-2 enzimlerini inhibe ederek araşidonik asitten prostaglandin sentezini durdurur; güçlü analjezik ve antiinflamatuar etki sağlar.',
    sideEffects: [
      'GİS mukoza hasarı, peptik ülser, mide delinmesi ve GİS KANAMASI (melena, hematemez)',
      'Renal aferent arteriyolü daraltarak AKUT BÖBREK HASARI (özellikle yaşlı, dehidrate ve ACEİ/ARB/Diüretik kullanan hastalarda!)',
      'Trombosit agregasyonunu geçici baskılayarak cerrahi kanama artışı; uzun süreli kullanımda osteoblastları baskılayarak KIRIK KAYNAMASINI (KALLUS OLUŞUMUNU) GECİKTİRİR!',
      'Dikloron İM enjeksiyon yerinde steril apse ve doku nekrozu (Nicolau sendromu)'
    ],
    perioperativeRule:
      'KESİN KONTRENDİKASYON: Koroner Arter Bypass Greft (KABG) cerrahisinde perioperatif ağrı tedavisinde Arveles, Dikloron ve tüm NSAİİ’ler miyokard infarktüsü ve inme riskini artırdığı için KESİNLİKLE KONTRENDİKEDİR!',
    nursingInterventions: [
      'DİKLORON UYGULAMA KURALI: Dikloron/Rodinac 75 mg/3 ml ampul KESİNLİKLE İV BOLUS (PUŞE) VERİLMEZ! Sadece gluteal bölgenin üst-dış kadranına DERİN İNTRAMÜSKÜLER (İM) olarak uygulanır.',
      'Arveles ampul ise 30–100 ml SF/%5 Dekstroz içinde 15–30 dk yavaş İV infüzyonla veya derin İM verilir; parenteral kullanım 2–3 günü aşmamalıdır.',
      'Mutlaka mide koruyucu PPİ (Panto/Progas) ile birlikte verilir; hastanın idrar çıkışı, kreatinin değeri ve siyah dışkı (melena) varlığı izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Antikoagülanlar (Clexane, Rivoksar, Coumadin) ve SSRI’larla birlikte kanama riskini; Aminoglikozid ve diüretiklerle birlikte akut böbrek yetmezliği riskini çok artırır.',
    examQuestionTip:
      'Ortopedi defteri & Final Skolyoz (S.N.Ö.) 3 altın kural: 1) Dikloron/Rodinac ampul İV puşe yapılmaz, sadece derin İM yapılır! 2) NSAİİ’ler osteoblastları baskılayarak kırık kaynamasını ve SPİNAL FÜZYONU BOZAR -> skolyoz taburculuğunda cerrah onayı olmadan NSAİİ YASAKTIR! 3) KABG kalp cerrahisinde tüm NSAİİ’ler kesinlikle kontrendikedir!'
  },
  {
    id: 'drug-orto-epoxx',
    code: 'ORTO-44',
    tradeName: 'Epoxx / Celebrex 200 mg Kapsül',
    activeIngredient: 'Selekoksib (Celecoxib)',
    pharmacologicalGroup: 'Selektif COX-2 İnhibitörü (Koksib Grubu Antiinflamatuar)',
    routeAndDose: '1x200 mg veya 2x200 mg PO',
    categoryGroup: 'ortopedi_analjezik_kas',
    categoryGroupLabel: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 1, s. 2) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Mide ve Trombosit Dostu COX-2 İnhibitörü (Sülfonamid Alerjisinde Kontrendike!)',
    indication:
      'Osteoartrit, romatoid artrit, ankilozan spondilit ve ortopedik artroplasti (TKP/TDP) sonrası multimodal ağrı yönetimi.',
    mechanismOfAction:
      'Mide mukozasını koruyan ve trombositlerde bulunan COX-1 enzimine dokunmadan, sadece inflamasyon bölgesinde indüklenen COX-2 enzimini seçici olarak bloke eder. Bu sayede klasik NSAİİ’lere göre mide ülseri yapma riski düşüktür ve trombosit fonksiyonunu bozmadığı için cerrahi kanamayı artırmaz!',
    sideEffects: [
      'Endotel prostasiklin (PGI2) sentezini azaltıp Tromboksan A2’ye dokunmadığı için: KARDİYOVASKÜLER TROMBOZ RİSKİ (Miyokard İnfarktüsü, İnme, DVT!)',
      'Sıvı tutulumu, ödem, kan basıncında yükselme ve böbrek fonksiyon bozukluğu',
      'Sülfonamid grubu içerdiği için ağır cilt reaksiyonları (Stevens-Johnson sendromu)'
    ],
    perioperativeRule:
      'KABG cerrahisinde, iskemik kalp hastalığında, inme öyküsünde ve SÜLFONAMİD (Bactrim vb.) ALERJİSİ olanlarda KESİNLİKLE KONTRENDİKEDİR!',
    nursingInterventions: [
      'Uygulamadan önce hastanın Sülfonamid (Sülfa) grubu antibiyotiklere alerjisi olup olmadığı sorgulanır.',
      'Hastada göğüs ağrısı, nefes darlığı, tek bacakta şişlik (DVT) ve hipertansiyon gelişimi yakından izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Sülfonamid alerjisinde kontrendikedir. Varfarin ile birlikte INR’yi yükseltebilir.',
    examQuestionTip:
      'Ortopedi defteri sorusu: "Epoxx (Selekoksib) neden ortopedik cerrahide klasik NSAİİ’lere göre avantajlıdır ve kimlerde kontrendikedir?" -> Sadece COX-2’yi bloke ettiği için trombositleri bozmaz (kanama yapmaz) ve mideye daha az zarar verir; ancak Sülfonamid alerjisinde ve kalp-damar hastalarında kontrendikedir!'
  },
  {
    id: 'drug-orto-fentanil',
    code: 'ORTO-45',
    tradeName: 'Fentanil 0.1 mg/2 ml (100 mcg) Ampul & Durogesic Transdermal Bant',
    activeIngredient: 'Fentanil sitrat',
    pharmacologicalGroup: 'Morfinden 100 Kat Güçlü Sentetik Mü (µ) Opioid Agonisti (Kırmızı Reçete)',
    routeAndDose: '50–100 mcg Yavaş İV / Epidural HKA (PCA) / Transdermal Bant (72 saatte bir)',
    categoryGroup: 'ortopedi_analjezik_kas',
    categoryGroupLabel: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 1, s. 2) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Anestezi İndüksiyonu & HKA/PCA (GÖĞÜS DUVARI RİJİDİTESİ RİSKİ!)',
    indication:
      'Genel anestezi indüksiyonu, PACU ve yoğun bakımda çok şiddetli akut ağrı, ortopedik majör cerrahi sonrası Hasta Kontrollü Analjezi (HKA/PCA) ve kronik kanser ağrısı.',
    mechanismOfAction:
      'Yüksek lipofilik (yağda çözünen) yapısıyla kan-beyin bariyerini saniyeler içinde geçer ve mü (µ) opioid reseptörlerine bağlanarak Morfinden 80–100 kat daha güçlü analjezi sağlar; histamin salınımı yapmadığı için Morfin kadar hipotansiyon yapmaz.',
    sideEffects: [
      'Ağır SOLUNUM DEPRESYONU ve APNE',
      'FENTANİLE ÖZGÜ HAYATİ KOMPLİKASYON: Hızlı İV bolus verildiğinde GÖĞÜS DUVARI RİJİDİTESİ ("Tahta Göğüs" / Chest Wall Rigidity) — Göğüs ve karın kasları taş gibi kasılır, hastaya balon-maske (Ambu) ile bile nefes verilemez!',
      'Vagal uyarıya bağlı belirgin BRADİKARDİ, bulantı-kusma, kaşıntı ve idrar retansiyonu'
    ],
    perioperativeRule:
      'Kırmızı reçeteli yüksek riskli narkotik ilaçtır; sadece solunum ve monitör desteği olan birimlerde çok yavaş İV titre edilerek verilir.',
    nursingInterventions: [
      'Hızlı İV puşe edilirse Göğüs Duvarı Rijiditesi gelişip ventilasyon imkansız hale geleceği için yavaş uygulanır; rijidite gelişirse derhal Nalokson veya kısa etkili kas gevşetici (Roküronyum) hazırlanır.',
      'Transdermal Fentanil bant kullanan hastanın bant üzerine sıcak uygulama / ısıtıcı battaniye KOYULMAZ (ısı vazodilatasyon yaparak Fentanil emilimini 3–4 kat artırır ve ölümcül aşırı doz/apne yapar!).'
    ],
    antidoteOrCriticalInteraction:
      'Spesifik Antidotu: NALOKSON (0.04–0.4 mg İV). Göğüs duvarı rijiditesinde Nalokson + Nöromüsküler blokör kullanılır.',
    examQuestionTip:
      'Ortopedi ve Anestezi sınav sorusu: "Fentanil hızlı İV puşe edildiğinde hastanın Ambu ile bile havalandırılamamasına yol açan komplikasyon nedir?" -> GÖĞÜS DUVARI RİJİDİTESİ (Tahta Göğüs / Chest Wall Rigidity)!'
  },
  {
    id: 'drug-orto-buscopan',
    code: 'ORTO-46',
    tradeName: 'Buscopan 20 mg/1 ml Ampul & 10 mg Kaplı Tablet',
    activeIngredient: 'Hiyosin-N-butilbromür (Skopolamin butilbromür)',
    pharmacologicalGroup: 'Antikolinerjik / Antimuskarinik Antispazmodik (Spazm Çözücü)',
    routeAndDose: '20 mg Yavaş İV / İM veya 3x10–20 mg PO',
    categoryGroup: 'ortopedi_analjezik_kas',
    categoryGroupLabel: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 1, s. 1) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Foley Sonda Mesane Spazmı & GİS/Safra Kolik Spazmı',
    indication:
      'Gastrointestinal ve biliyer/renal kolik spazmları ile ortopedi/cerrahi hastalarında kalıcı Foley üretral katetere bağlı gelişen ağrılı MESANE SPAZMLARININ giderilmesi.',
    mechanismOfAction:
      'Gastrointestinal, safra yolları ve üriner sistem düz kaslarındaki parasempatik muskarinik reseptörleri ve visseral gangliyonları bloke ederek düz kas spazmını çözer (kuaterner amonyum yapısında olduğu için kan-beyin bariyerini geçmez).',
    sideEffects: [
      'Antikolinerjik yan etkiler: TAŞİKARDİ (kalp hızında artış), ağız kuruluğu, görme bulanıklığı (akomodasyon bozukluğu)',
      'Mesane düz kasını gevşettiği için sondasız hastada İDRAR RETANSİYONU (Glob Vezikale) ve bağırsak hareketlerini yavaşlatarak konstipasyon / paralitik ileus!'
    ],
    perioperativeRule:
      'Dar açılı GLOKOM, Benign Prostat Hiperplazisi (BPH - sondasız hasta), paralitik ileus, megakolon, Myasthenia Gravis ve taşiaritmisi olan hastalarda KONTRENDİKEDİR!',
    nursingInterventions: [
      'Uygulama öncesi hastanın nabzı kontrol edilir (taşikardisi veya atriyal fibrilasyonu olan hastada kalp hızını tehlikeli artırır!).',
      'İV yoldan yavaş (en az 1–2 dakikada) uygulanır; hastaya geçici görme bulanıklığı ve ağız kuruluğu yapabileceği, ayağa kalkarken dikkatli olması söylenir.'
    ],
    antidoteOrCriticalInteraction:
      'Metoklopramid (Metpamid) ile zıt mekanizmaya sahiptir: Buscopan bağırsak hareketini yavaşlatırken Metpamid hızlandırır; ikisi birlikte verilirse birbirinin etkisini yok eder!',
    examQuestionTip:
      'Ortopedi defteri ilaç etkileşimi sorusu: "Buscopan ile Metpamid neden aynı anda verilmez ve Buscopan kimlerde kontrendikedir?" -> Birbirinin GİS motilite etkisini antagonize ederler; Glokom, BPH, taşiaritmi ve paralitik ileusta kontrendikedir!'
  },
  {
    id: 'drug-orto-topikal-jeller',
    code: 'ORTO-47',
    tradeName: 'Hirelix Forte Jel (Etofenamat %10) & Naprosyn Plus Jel (Naproksen + Lidokain)',
    activeIngredient: 'Etofenamat %10 (Hirelix) / Naproksen %10 + Lidokain %5 (Naprosyn Plus)',
    pharmacologicalGroup: 'Topikal NSAİİ & Lokal Anestezik Kombinasyonu',
    routeAndDose: 'Günde 3–4 kez sağlam deri üzerine haricen sürülür',
    categoryGroup: 'ortopedi_analjezik_kas',
    categoryGroupLabel: '8. Ortopedi Defteri: Analjezik & Antiinflamatuar (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 1, s. 2–3) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 1 — Analjezik, Antipiretik ve Antienflamatuarlar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Burkulma, Kontüzyon & Yumuşak Doku Travması (Açık Yaraya Sürülmez!)',
    indication:
      'Künt yumuşak doku travmaları, burkulma (sprain), zorlanma, tendinit, bursit ve osteoartritte lokal ağrı ve ödemin giderilmesi.',
    mechanismOfAction:
      'Cilt üzerinden emilerek lokal dokuda COX enzimini ve prostaglandin sentezini inhibe eder; Naprosyn Plus içindeki %5 Lidokain ise sinir uçlarındaki Na+ kanallarını bloke ederek hızlı lokal uyuşma/analjezi sağlar.',
    sideEffects: [
      'Lokal kontakt dermatit, kızarıklık, kaşıntı ve fotosensitivite (güneş ışığında lekelenme)',
      'Açık yaraya veya geniş yüzeye sürülürse sistemik Lidokain/NSAİİ emilimi'
    ],
    perioperativeRule:
      'SADECE SAĞLAM DERİ ÜZERİNE UYGULANIR! Cerrahi kesi (insizyon) hattına, açık yaraya, eksternal fiksatör pin dibine veya mukozalara KESİNLİKLE SÜRÜLMEZ!',
    nursingInterventions: [
      'Jel sürüldükten sonra üzerine hava almayan tıkayıcı (oklüzif) bandaj kapatılmaz ve eller yıkanır.',
      'Fotosensitivite riski nedeniyle jel sürülen bölgenin doğrudan güneş ışığına maruz bırakılmaması öğretilir.'
    ],
    antidoteOrCriticalInteraction:
      'Açık yaraya sürülürse doku iyileşmesini bozar ve sistemik toksisite yapar.',
    examQuestionTip:
      'Ortopedi servisinde topikal NSAİİ jeller (Hirelix, Naprosyn Plus) uygulanırken temel kural: Asla cerrahi dikiş hattına veya açık yaraya sürülmez, sadece sağlam deriye uygulanır.'
  },

  // ============================================================================
  // 9. DEÜ ORTOPEDİ SERVİSİ İLAÇ DEFTERİ — BÖLÜM 3: EK ANTİKOAGÜLAN & ANTİAGREGAN (2 İLAÇ)
  // ============================================================================
  {
    id: 'drug-orto-rivoksar',
    code: 'ORTO-48',
    tradeName: 'Rivoksar / Xarelto 10 mg – 15 mg – 20 mg Film Tablet',
    activeIngredient: 'Rivaroksaban (DOAK / YOAK)',
    pharmacologicalGroup: 'Direkt Faktör Xa İnhibitörü Yeni Nesil Oral Antikoagülan (DOAK)',
    routeAndDose: 'TKP/TDP Profilaksisi: 1x10 mg PO / DVT ve AF Tedavisi: 1x20 mg PO (Yemekle)',
    categoryGroup: 'antikoagulan_kopruleme',
    categoryGroupLabel: '5. Antikoagülanlar & Köprüleme',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 3, s. 9) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 3 — Antikoagülanlar, Trombolitikler ve Antiagreganlar',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'TKP/TDP DVT Profilaksisi (Ameliyattan 24–48 Saat Önce Kesilir!)',
    indication:
      'Ortopedide elektif Total Kalça Protezi (TKP - 35 gün) ve Total Diz Protezi (TDP - 14 gün) ameliyatları sonrası venöz tromboemboli (DVT/PE) profilaksisi; non-valvüler Atriyal Fibrilasyon.',
    mechanismOfAction:
      'Antitrombin III’e ihtiyaç duymadan doğrudan serbest ve pıhtıya bağlı Faktör Xa’yı seçici olarak inhibe eder; trombin oluşumunu durdurur. Coumadin’den farklı olarak rutin INR izlemi gerektirmez ve gıdalarla (yeşil yapraklılarla) etkileşmez!',
    sideEffects: [
      'Cerrahi kesi yerinden sızıntı ve EKLEM İÇİ KANAMA (HEMARTROZ -> protez enfeksiyonu ve revizyon riskini artırır!)',
      'Spinal/epidural kateterli hastada SPİNAL EPİDURAL HEMATOM (felç riski!)',
      'GİS kanaması (melena), hematüri, epistaksis'
    ],
    perioperativeRule:
      '1) Elektif cerrahiden en az 24–48 SAAT ÖNCE kesilir. 2) Post-op ilk doz cerrahi hemostaz sağlandıktan 6–10 saat sonra başlanır. 3) Epidural/spinal kateter çekilmeden önce son dozun üzerinden EN AZ 18–24 SAAT geçmiş olmalı; kateter çekildikten sonra yeni doz için EN AZ 6 SAAT beklenmelidir!',
    nursingInterventions: [
      '15 mg ve 20 mg tabletlerin biyoyararlanımı aç karnına %66’ya düştüğü için mutlaka YEMEKLE BİRLİKTE (TOK KARNINA) verilmelidir (10 mg tablet aç veya tok alınabilir).',
      'Diz/kalça protezi hastasında eklemde ani şişlik, gerginlik, ısı artışı ve pansumanın kanla ıslanması (hemartroz) izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Rivaroksaban (ve Apiksaban) hayatı tehdit eden kanamalarında SPESİFİK ANTİDOT: ANDEXANET ALFA (Ondexxya) veya 4-Faktör PCC! (Not: Dabigatran [Pradaxa] spesifik antidotu ise İDARUSİZUMAB [Praxbind]’dır!).',
    examQuestionTip:
      'Ortopedi defteri güncel sınav sorusu: "TKP/TDP sonrası kullanılan oral Direkt Faktör Xa inhibitörü Rivaroksaban’ın (Rivoksar) epidural kateter çekim kuralı ve spesifik antidotu nedir?" -> Kateter çekiminden 18–24 saat önce kesilir, çekimden 6 saat sonra verilir; spesifik antidotu ANDEXANET ALFA’dır!'
  },
  {
    id: 'drug-orto-pletal-tromboflat',
    code: 'ORTO-49',
    tradeName: 'Pletal 100 mg Tablet (Silostazol) & Tromboflat / Hirudoid Jel',
    activeIngredient: 'Silostazol (Pletal) & Kondroitin Polisülfat / Heparinoid (Tromboflat Jel)',
    pharmacologicalGroup: 'Fosfodiesteraz-3 (PDE-3) İnhibitörü Vazodilatör & Topikal Heparinoid',
    routeAndDose: 'Pletal 2x100 mg PO (Aç Karnına) / Tromboflat Jel 2–3x Haricen Sağlam Deriye',
    categoryGroup: 'antikoagulan_kopruleme',
    categoryGroupLabel: '5. Antikoagülanlar & Köprüleme',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 3, s. 9–10) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 3 — Antikoagülanlar, Trombolitikler ve Antiagreganlar',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'Periferik Arter / Diyabetik Ayak (Pletal Kalp Yetmezliğinde KONTRENDİKE!)',
    indication:
      'Pletal: Periferik Arter Hastalığı (PAH), aralıklı topallama (intermittan klodikasyon - yürümekle gelen baldır ağrısı) ve diyabetik ayak iskemisi. Tromboflat Jel: Yüzeysel tromboflebit (damar yolu flebiti), lokal hematom ve travmatik ekimozların (morlukların) dağıtılması.',
    mechanismOfAction:
      'Pletal (Silostazol): Trombositlerde ve damar düz kasında PDE-3 enzimini inhibe ederek hücre içi cAMP’yi artırır; hem trombosit kümeleşmesini önler hem de alt ekstremite arterlerini genişletir. Tromboflat Jel: Cilt altı dokuda lokal fibrinolizi hızlandırarak hematom ve ödemin emilimini sağlar.',
    sideEffects: [
      'Pletal: Çok sık BAŞ AĞRISI, TAŞİKARDİ, çarpıntı, ventriküler ektopi ve ishal',
      'Tromboflat Jel: Açık yaraya sürülürse lokal kanama ve yanma'
    ],
    perioperativeRule:
      '1) Pletal (Silostazol): Her türlü KONJESTİF KALP YETMEZLİĞİNDE (EF düşüklüğünde mortaliteyi artırdığı için) KESİNLİKLE KONTRENDİKEDİR! Elektif cerrahiden 3–5 gün önce kesilir. 2) Tromboflat Jel: Açık cerrahi kesiye ve enfekte yaraya asla sürülmez!',
    nursingInterventions: [
      'Pletal yağlı yemeklerle alındığında emilimi aşırı artıp yan etki (taşikardi/baş ağrısı) yaptığı için yemeklerden EN AZ 30 DAKİKA ÖNCE veya 2 SAAT SONRA (AÇ KARNINA) verilmelidir!',
      'Periferik arter hastasında yürüyüş mesafesi, dorsalis pedis/tibialis posterior nabızları ve kapiller dolum izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Pletal; Konjestif Kalp Yetmezliğinde kontrendikedir! Omeprazol, Eritromisin ve greyfurt suyu Pletal düzeyini toksik seviyeye çıkarır.',
    examQuestionTip:
      'DEÜ Ortopedi Defteri sorusu: "Periferik arter ve diyabetik ayak hastasında kullanılan Pletal (Silostazol) hangi hastalarda kesinlikle kontrendikedir ve aç mı tok mu verilir?" -> Konjestif Kalp Yetmezliğinde kontrendikedir; yemekten 30 dk önce veya 2 saat sonra AÇ KARNINA verilir!'
  },

  // ============================================================================
  // 10. DEÜ ORTOPEDİ SERVİSİ İLAÇ DEFTERİ — BÖLÜM 4 & 7: ACİL ELEKTROLİT & KARDİYOVASKÜLER (7 İLAÇ)
  // ============================================================================
  {
    id: 'drug-orto-kcl-potk',
    code: 'ORTO-50',
    tradeName: 'KCL %7.5 (10 mEq/10 ml) – %22.5 (30 mEq/10 ml) Ampul & Pot-K Efervesan Tb',
    activeIngredient: 'Potasyum Klorür (KCl) / Potasyum Sitrat + Bikarbonat (Pot-K)',
    pharmacologicalGroup: 'Yüksek Riskli Elektrolit Replasmanı (Konsantre Potasyum)',
    routeAndDose: 'En az 500–1000 ml SF içinde İV İnfüzyon (Periferik hız <=10 mEq/saat!) / Pot-K PO',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 4, s. 11–12) — Yüksek Riskli İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Yüksek Riskli Elektrolit)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 4 — Elektrolitler ve Acil Resüsitasyon İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Hipokalemi Tedavisi (KESİNLİKLE DİREKT İV PUŞE EDİLMEZ · ÖLÜMCÜLDÜR!)',
    indication:
      'Diüretik (Lasix), kusma, NG drenaj, ishal veya insülin kullanımına bağlı gelişen Hipokalemi (Serum K+ <3.5 mEq/L) tedavisi ve kardiyak aritmilerin önlenmesi.',
    mechanismOfAction:
      'Hücre içi ana katyon olan potasyum iyonunu yerine koyarak miyokard, iskelet ve düz kas hücrelerinin istirahat membran potansiyelini ve sinir iletimini normale döndürür.',
    sideEffects: [
      'SEYRELTİLMEDEN DİREKT İV PUŞE (BOLUS) EDİLİRSE: Kalp kasını diyastolde durdurarak SANİYELER İÇİNDE ÖLÜMCÜL VENTRİKÜLER FİBRİLASYON VE KARDİYAK ARREST YAPAR!',
      'Periferik damarda şiddetli yanma, ağrı, kimyasal flebit ve ekstravazasyonda doku nekrozu',
      'Aşırı/hızlı replasmanda Hiperkalemi (EKG’de sivri T dalgaları, PR uzaması, geniş QRS)'
    ],
    perioperativeRule:
      'YÜKSEK RİSKLİ İLAÇ (High-Alert Medication): Serviste kırmızı uyarı etiketiyle ayrı kilitli alanda saklanır ve hazırlama/uygulama aşamasında ÇİFT HEMŞİRE KONTROLÜ (Double-Check) zorunludur!',
    nursingInterventions: [
      '1) ASLA DİREKT İV PUŞE YAPILMAZ! Mutlaka 500 ml veya 1000 ml %0.9 SF içine katılarak ve torba en az 5–10 kez alt-üst edilerek (potasyum dibe çökmesin diye!) infüzyon pompasıyla verilir.',
      '2) Periferik damar yolundan konsantrasyon <=40 mEq/Litre ve infüzyon hızı SAATTE EN FAZLA 10 mEq (<=10 mEq/saat) olmalıdır (>10–20 mEq/saat hızlar sadece santral venöz kateterden ve sürekli EKG monitörizasyonu ile verilir!).',
      '3) İDRAR ÇIKIŞI KURALI ("İdrar Yoksa Potasyum Yoktur!"): Hastanın saatlik idrar çıkışı >=30 ml/saat olduğu doğrulanmadan KCL infüzyonu başlanmaz (anürik hastada ölümcül hiperkalemi yapar!).',
      '4) Pot-K Efervesan tablet asla doğrudan yutulmaz; 1 tam bardak suda tamamen eritilerek mideyi tahriş etmemesi için TOK KARNINA yudum yudum içirilir.'
    ],
    antidoteOrCriticalInteraction:
      'Potasyum fazlalığı (Hiperkalemi) gelişirse acil kalp koruyucu antidot: %10 KALSİYUM GLUKONAT İV + Potasyumu hücre içine sokmak için Regüler İnsülin (Actrapid) + Dekstroz İV!',
    affectsPotassium: 'rises',
    examQuestionTip:
      'Hemşirelik sınavlarının 1 numaralı hasta güvenliği sorusu: "KCL ampul uygulanırken uyulması gereken 4 altın kural nedir?" -> 1) Asla direkt İV puşe edilmez (arrest yapar), 2) Periferik hız <=10 mEq/saat ve konsantrasyon <=40 mEq/L olmalıdır, 3) İdrar çıkışı >=30 ml/saat olmadan verilmez, 4) Çift hemşire kontrolü ve infüzyon pompası ile verilir!'
  },
  {
    id: 'drug-orto-magnezyum',
    code: 'ORTO-51',
    tradeName: 'Magnezyum Sülfat %15 Ampul (1.5 g / 10 ml)',
    activeIngredient: 'Magnezyum sülfat heptahidrat (MgSO4)',
    pharmacologicalGroup: 'Elektrolit, Antiaritmik (Torsades de Pointes) & Antikonvülsan',
    routeAndDose: '1–2 g MgSO4 100 ml SF/%5 Dekstroz içinde 15–60 dk Yavaş İV İnfüzyon',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 4, s. 11) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 4 — Elektrolitler ve Acil Resüsitasyon İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Hipomagnezemi & Torsades de Pointes (Patella Refleksi İzlemi!)',
    indication:
      '1) Hipomagnezemi (özellikle dirençli hipokalemi ve hipokalsemiye eşlik eden durumlar: Magnezyum düzeltilmeden Potasyum ve Kalsiyum yükselmez!). 2) QT uzamasına bağlı ölümcül TORSADES DE POINTES ventriküler taşikardisinin ilk tercih ilacı. 3) Kadın doğumda Preeklampsi/Eklampsi nöbet profilaksisi.',
    mechanismOfAction:
      'Na+/K+-ATPaz pompasının kofaktörüdür; kalsiyum kanallarını fizyolojik olarak antagonize ederek nöromüsküler kavşakta asetilkolin salınımını azaltır ve miyokard uyarılabilirliğini stabilize eder.',
    sideEffects: [
      'Hızlı İV uygulamada: Yüzde şiddetli ateş basması (flushing), terleme, hipotansiyon ve bradikardi',
      'MAGNEZYUM TOKSİSİTESİ (Hipermagnezemi): İlk belirtisi DERİN TENDON REFLEKSLERİNİN (PATELLA REFLEKSİ) KAYBOLMASIDIR! Ardından solunum depresyonu (<12/dk) ve diyastolik kardiyak arrest gelişir!'
    ],
    perioperativeRule:
      'Non-depolarizan kas gevşeticilerin (Roküronyum) etkisini güçlendirip uzattığı için perioperatif dönemde kas gücü ve solunum yakından izlenir.',
    nursingInterventions: [
      'Magnezyum Sülfat infüzyonu alan hastada toksisiteyi erken yakalamak için 3 parametre izlenir: 1) Patella (diz kapağı) derin tendon refleksi varlığı, 2) Solunum sayısı (>=12–16/dk olmalı), 3) Saatlik idrar çıkışı (>=30 ml/saat olmalı, çünkü böbrekle atılır!).',
      'Patella refleksi kaybolursa veya solunum <12/dk düşerse infüzyon derhal durdurulur ve yatak başında hazır tutulan antidotu (%10 Kalsiyum Glukonat) uygulanır!'
    ],
    antidoteOrCriticalInteraction:
      'Magnezyum Sülfat (MgSO4) toksisitesinin spesifik antidotu: %10 KALSİYUM GLUKONAT (10 ml yavaş İV)!',
    examQuestionTip:
      'Hem Ortopedi hem Kadın Doğum klasik sınav sorusu: "Magnezyum Sülfat toksisitesinin en erken bulgusu nedir, hangi 3 parametre izlenir ve spesifik antidotu nedir?" -> İlk bulgu Patella refleksi kaybıdır; Patella refleksi, Solunum sayısı (>=12/dk) ve İdrar çıkışı (>=30 ml/saat) izlenir; antidotu %10 Kalsiyum Glukonat’tır!'
  },
  {
    id: 'drug-orto-adrenalin',
    code: 'ORTO-52',
    tradeName: 'Adrenalin 0.5 mg/1 ml – 1 mg/1 ml Ampul',
    activeIngredient: 'Epinefrin (Adrenalin)',
    pharmacologicalGroup: 'Endojen Katekolamin (Alfa-1, Beta-1 ve Beta-2 Adrenerjik Agonist)',
    routeAndDose: 'Kardiyak Arrest (Mavi Kod): 1 mg İV Puşe (3–5 dk’da bir) / Anafilaksi: 0.3–0.5 mg İM (Uyluk Dış Yanı)',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 4, s. 10) — Acil Resüsitasyon',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Mavi Kod & Anafilaksi Acili)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 4 — Elektrolitler ve Acil Resüsitasyon İlaçları',
    preOpActionTag: 'antidot',
    preOpActionLabel: 'Kardiyak Arrestte 1 mg İV Puşe · Anafilakside 0.5 mg Uyluk Dış Yanına İM!',
    indication:
      '1) Kardiyopulmoner arrest (VF, nabızsız VT, asistoli, NEA - Mavi Kod). 2) Antibiyotik, kan ürünü, lateks veya kemik çimentosuna bağlı ANAFİLAKTİK ŞOK. 3) Lokal anesteziklere (Lidokain) katılarak kanamayı azaltmak ve etki süresini uzatmak.',
    mechanismOfAction:
      'Alfa-1 reseptörlerle güçlü vazokonstriksiyon (kan basıncını yükseltir, mukoza ödemini çözer), Beta-1 reseptörlerle pozitif inotrop/kronotrop etki (kalbi çalıştırır), Beta-2 reseptörlerle bronkodilatasyon ve mast hücre stabilizasyonu sağlar.',
    sideEffects: [
      'Şiddetli taşikardi, ventriküler fibrilasyon, hipertansif kriz ve beyin kanaması',
      'Miyokard oksijen tüketiminde aşırı artış (anjina / Mİ)',
      'Periferik damar dışına kaçarsa (ekstravazasyon) şiddetli vazokonstriksiyona bağlı doku nekrozu; uç organlara (parmak, burun, kulak, penis) lokal anestezikle birlikte yapılırsa GANGREN!'
    ],
    perioperativeRule:
      'Işığa ve havaya maruz kaldığında oksitlenerek pembe-kahverengiye döner; rengi değişmiş veya çökelti içeren ampuller asla kullanılmaz.',
    nursingInterventions: [
      'HAYAT KURTARICI YOL AYRIMI (Sınav Tuzak Sorusu!): 1) Kalp durmasında (Kardiyak Arrest): 1 mg Adrenalin DİREKT İV PUŞE yapılır ve arkasından 20 ml SF ile yıkanıp kol 10–20 sn havaya kaldırılır. 2) Nabzı olan ANAFİLAKSİ hastasında ise 1 mg İV puşe ASLA YAPILMAZ (ölümcül VF/beyin kanaması yapar!); Anafilakside 0.3–0.5 mg Adrenalin UYLUK ÖN-DIŞ YANINA (Vastus lateralis kasına) İNTRAMÜSKÜLER (İM) olarak uygulanır!',
      'Ortopedide el/ayak parmak cerrahisinde (dijital blok) uç arter nekrozu/gangren yapmaması için Adrenalinli lokal anestezik kullanılmaz!'
    ],
    antidoteOrCriticalInteraction:
      'Adrenalin/Noradrenalin damar dışına (ekstravazasyon) kaçarsa doku nekrozunu önleyen spesifik lokal antidot: FENTOLAMİN (Alfa blokör) cilt altına enjekte edilir!',
    examQuestionTip:
      'DEÜ Ortopedi Defteri en kritik acil sorusu: "Adrenalin Kardiyak Arrestte ve Anafilakside hangi dozda ve hangi yoldan uygulanır?" -> Kardiyak arrestte 1 mg İV puşe (+20 ml SF yıkama); Anafilakside ise 0.3–0.5 mg Uyluk dış yanına (Vastus lateralis) İM uygulanır (Anafilakside İV puşe yapılmaz)!'
  },
  {
    id: 'drug-orto-aritmal',
    code: 'ORTO-53',
    tradeName: 'Aritmal %2 Ampul (Lidokain HCl 100 mg/5 ml)',
    activeIngredient: 'Lidokain HCl (%2 = 20 mg/ml)',
    pharmacologicalGroup: 'Sınıf Ib Antiaritmik (Na+ Kanal Blokörü) & Amid Tipi Lokal Anestezik',
    routeAndDose: 'VT/VF Arrestte 1–1.5 mg/kg İV Bolus / Lokal İnfiltrasyon Anestezisi',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 4, s. 10) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 4 — Elektrolitler ve Acil Resüsitasyon İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Ventriküler Taşikardi/VF & Lokal Anestezi (Dilde Uyuşma = Toksisite!)',
    indication:
      '1) Ventriküler Taşikardi (VT) ve Ventriküler Fibrilasyon (VF) acil tedavisi. 2) Ortopedide kırık redüksiyonu, sütür atılması ve eklem ponksiyonunda lokal/bölgesel anestezi.',
    mechanismOfAction:
      'Sinir liflerinde ve iskemik ventrikül miyokardında voltaj kapılı Sodyum (Na+) kanallarını bloke ederek aksiyon potansiyeli süresini kısaltır ve ektopik odakları susturur.',
    sideEffects: [
      'LOKAL ANESTEZİK SİSTEMİK TOKSİSİTESİ (LAST) ERKEN BULGULARI: Ağız çevresi ve DİLDE UYUŞMA, AĞIZDA METALİK TAT, kulak çınlaması (tinnitus), görme bozukluğu ve konuşma peltekleşmesi!',
      'İleri toksisitede: Kas seğirmeleri, GRAND MAL NÖBET (Konvülsiyon), koma, AV tam blok ve kardiyak arrest!'
    ],
    perioperativeRule:
      'İV antiaritmik amaçla SADECE koruyucu ve Adrenalin içermeyen saf %2 Aritmal ampuller kullanılır! AV tam blok ve ağır bradikardide kontrendikedir.',
    nursingInterventions: [
      'Lokal anestezi yapılırken yanlışlıkla damar içine verilmemesi için enjeksiyon öncesi mutlaka ASPİRASYON (negatif basınçla kan kontrolü) yapılır.',
      'Hastada dilde uyuşma, metalik tat veya kulak çınlaması başlarsa LAST toksisitesi erken bulgusu olarak işlem derhal durdurulur, %100 oksijen verilir ve %20 İntralipid hazırlanır.'
    ],
    antidoteOrCriticalInteraction:
      'Lokal Anestezik Sistemik Toksisitesinin (LAST) spesifik hayat kurtarıcı antidotu: %20 İNTRALİPİD (Lipid Emülsiyonu) 1.5 ml/kg İV Bolus!',
    examQuestionTip:
      'Ortopedi ve Anestezi sınav sorusu: "Lidokain (Aritmal) uygulanan hastada sistemik toksisitenin (LAST) en erken belirtisi nedir ve spesifik antidotu nedir?" -> En erken belirti dilde/dudakta uyuşma, metalik tat ve kulak çınlamasıdır; spesifik antidotu %20 İNTRALİPİD’dir!'
  },
  {
    id: 'drug-orto-cordarone',
    code: 'ORTO-54',
    tradeName: 'Cordarone 150 mg/3 ml İV Ampul & 200 mg Tablet',
    activeIngredient: 'Amiodaron HCl',
    pharmacologicalGroup: 'Sınıf III Geniş Spektrumlu Antiaritmik (K+, Na+, Ca++ ve Beta Blokör)',
    routeAndDose: 'Yükleme: 300 mg (100–250 ml %5 Dekstroz içinde 20–30 dk) -> İdame: 900 mg/24 saat İV',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 7, s. 13–14) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'VT/VF Arrest & Post-Op Atriyal Fibrilasyon (SADECE %5 DEKSTROZ İLE HAZIRLANIR!)',
    indication:
      'Şoka dirençli Ventriküler Fibrilasyon (VF) / Nabızsız VT ve kalp/göğüs/ortopedi cerrahisi sonrası gelişen hızlı ventrikül yanıtlı Atriyal Fibrilasyon (AF) tedavisi.',
    mechanismOfAction:
      'Miyokard hücrelerinde Potasyum (K+) dışa akım kanallarını bloke ederek repolarizasyonu ve refrakter periyodu uzatır; ayrıca Na+ kanallarını, Ca++ kanallarını ve adrenerjik reseptörleri inhibe eder.',
    sideEffects: [
      'Hızlı İV infüzyonda: Şiddetli HİPOTANSİYON, ağır BRADİKARDİ ve AV tam blok',
      'Periferik damardan verildiğinde çok yüksek oranda KİMYASAL FLEBİT (tercihen santral kateterden verilir!)',
      'Yapısında %37 İYOT bulunduğu için HİPOTİROİDİ veya HİPERTİROİDİ, pulmoner fibrozis, kornea mikrodepozitleri ve mavi-gri cilt renk değişimi yapar!'
    ],
    perioperativeRule:
      'Sinüs bradikardisi, AV blok ve İYOT ALERJİSİ / tiroid fonksiyon bozukluğu olan hastalarda kontrendikedir.',
    nursingInterventions: [
      'HAYATİ SEYRELTME KURALI (Sınav Sorusu!): Cordarone (Amiodaron) KESİNLİKLE %0.9 SERUM FİZYOLOJİK (SF) İLE SULANDIRILMAZ (SF içinde bulanıklaşır ve çöker)! SADECE %5 DEKSTROZ (D5W) içinde hazırlanır!',
      'Ampul çalkalanmaz (köpürür); sürekli EKG ve kan basıncı monitörizasyonu altında infüzyon pompasıyla verilir.',
      'Varfarin (Coumadin) ve Digoksin kan düzeylerini 2 katına çıkardığı için INR ve Digoksin toksisitesi yakından izlenir.'
    ],
    antidoteOrCriticalInteraction:
      '%0.9 SF ile geçimsizdir (Sadece %5 Dekstroz ile hazırlanır!). Varfarin ve Digoksin toksisitesini artırır.',
    examQuestionTip:
      'DEÜ Ortopedi Defteri en meşhur sıvı geçimsizliği karşılaştırması: "Cordarone (Amiodaron) sadece hangi sıvıyla hazırlanır vs Fenitoin (Epilepton) sadece hangi sıvıyla hazırlanır?" -> Cordarone SADECE %5 DEKSTROZ ile hazırlanır (SF’de çöker); Fenitoin ise SADECE %0.9 SF ile hazırlanır (Dekstrozda çöker)!'
  },
  {
    id: 'drug-orto-delix-kaptoril',
    code: 'ORTO-55',
    tradeName: 'Delix (Ramipril), Kaptoril (Kaptopril 25 mg) & Zestril / Zoprotec Tablet',
    activeIngredient: 'Ramipril (Delix) / Kaptopril (Kaptoril) / Lisinopril (Zestril) / Zofenopril',
    pharmacologicalGroup: 'ADE (Anjiyotensin Dönüştürücü Enzim / ACE) İnhibitörleri',
    routeAndDose: 'Kaptoril: Akut HT atağında 25 mg PO/Dil altı; Delix/Zestril: 1x2.5–10 mg PO',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 7, s. 14–15) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'Hipertansiyon & Akut HT Krizi (Kuru Öksürük, Anjiyoödem & Hiperkalemi!)',
    indication:
      'Hipertansiyon, kalp yetmezliği, diyabetik nefropati; Kaptoril 25 mg ise serviste gelişen akut hipertansif ataklarda hızlı kan basıncı düşürmek için kullanılır.',
    mechanismOfAction:
      'Anjiyotensin I’in güçlü vazokonstriktör Anjiyotensin II’ye dönüşümünü (ACE enzimini) inhibe eder ve aldosteron salınımını azaltır. Aynı zamanda akciğerde BRADİKİNİN yıkımını engeller.',
    sideEffects: [
      'Bradikinin birikimine bağlı: İNATÇI KURU ÖKSÜRÜK (%10–20 hastada) ve dudak, dil, larinkste ölümcül ANJİYOÖDEM (hava yolu tıkanıklığı!)',
      'Aldosteron baskılanmasına bağlı HİPERKALEMİ (Serum K+ artışı!)',
      'İlk doz hipotansiyonu ve anestezi indüksiyonunda dirençli hipotansiyon'
    ],
    perioperativeRule:
      'Genel ve spinal anestezide derin hipotansiyon yapabileceği için ameliyat sabahı dozu genellikle atlanır.',
    nursingInterventions: [
      'Serviste hastanın tansiyonu aniden yükseldiğinde (örn. >180/110 mmHg) hekim istemiyle verilen Kaptoril 25 mg sonrası 15–30. dakikada kontrol tansiyon ölçülür; ani düşüşe bağlı senkop/düşme açısından hasta yatakta tutulur.',
      'Hastada dudaklarda, dilde şişme veya ses kısıklığı/stridor (Anjiyoödem!) gelişirse ilaç derhal kesilir ve acil hava yolu desteği sağlanır.'
    ],
    antidoteOrCriticalInteraction:
      'Potasyum tutucu diüretikler (Aldactone), KCL ve NSAİİ’lerle birlikte ağır HİPERKALEMİ ve akut böbrek yetmezliği yapar!',
    affectsPotassium: 'rises',
    examQuestionTip:
      'ACE inhibitörlerinin (Delix, Kaptoril, Zestril) bradikinin birikimine bağlı 2 karakteristik yan etkisi nedir? -> 1) İnatçı kuru öksürük, 2) Dudak/dil/larinkste Anjiyoödem!'
  },
  {
    id: 'drug-orto-adalat-dilatrend-lamelat',
    code: 'ORTO-56',
    tradeName: 'Adalat Crono 30–60 mg Tb (Nifedipin), Dilatrend / Arlec 12.5 mg Tb (Karvedilol) & Lamelat Amp',
    activeIngredient: 'Nifedipin (Adalat Crono) / Karvedilol (Dilatrend / Arlec) / Bametan sülfat (Lamelat)',
    pharmacologicalGroup: 'Ozmotik Kontrollü Salım KKB, Alfa+Beta Blokör & Periferik Vazodilatör',
    routeAndDose: 'Adalat Crono 1x30–60 mg PO (Bölünmez!) / Dilatrend-Arlec 2x6.25–25 mg PO (Tok) / Lamelat İV/İM',
    categoryGroup: 'ortopedi_kardiyo_elektrolit',
    categoryGroupLabel: '9. Ortopedi Defteri: Acil Elektrolit & Kardiyovasküler (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 7, s. 13–14) & Final Anevrizma Vakası (G.Ö. — Arlec 12.5 mg)',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan · Arlec Final Anevrizma Vakasında Geçer)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 7 — Kardiyovasküler Sistem İlaçları ve Diüretikler',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'Adalat Crono BÖLÜNMEZ! · Arlec/Dilatrend ASLA ANİDEN KESİLMEZ (Rebound Kriz!)',
    indication:
      'Adalat Crono: Hipertansiyon ve anjina. Dilatrend / Arlec (Karvedilol): Kronik kalp yetmezliği, esansiyel/malign hipertansiyon (Anevrizma hastası G.Ö.) ve duvar gerilimini (dP/dt) düşürme. Lamelat: Ortopedide mikrodolaşımı artırmak.',
    mechanismOfAction:
      'Adalat Crono lazerle delinmiş özel ozmotik membranlı tablettir, 24 saat boyunca sabit hızda Nifedipin salar. Dilatrend/Arlec (Karvedilol) hem Beta-1/Beta-2 hem de Alfa-1 reseptörleri bloke ederek hem kalp hızını hem periferik direnci düşürür. Lamelat Beta-2 agonistik vazodilatördür.',
    sideEffects: [
      'Adalat Crono: Bölünür veya ezilirse 24 saatlik doz bir anda kana karışarak ÖLÜMCÜL HİPOTANSİYON, refleks taşikardi ve Mİ/inme yapar! Ayrıca ayak bileği ödemi ve dışkıda boş tablet kabuğunun ("hayalet tablet") görülmesi.',
      'Dilatrend / Arlec (Karvedilol): Bradikardi (<50–60/dk), ortostatik hipotansiyon, astım/KOAH hastalarında BRONKOSPAZM (non-selektif!), ANİDEN KESİLİRSE REBOUND TAŞİKARDİ, ŞİDDETLİ HİPERTANSİYON, ANJİNA PEKTORİS VE Mİ!'
    ],
    perioperativeRule:
      'Kronik antihipertansif ve Arlec/Karvedilol tedavisi rebound taşikardi ve anevrizma rüptürü riskini önlemek için ASLA aniden kesilmez; ameliyat sabahı bir yudum suyla devam edilir.',
    nursingInterventions: [
      'ADALAT CRONO ALTIN KURALI: Ozmotik kontrollü salım sistemi olduğu için tablet KESİNLİKLE BÖLÜNMEZ, EZİLMEZ, ÇİĞNENMEZ ve NG sondadan ezilerek verilmez! Dışkıda çözünmeyen dış tablet kabuğunun çıkmasının normal olduğu hastaya açıklanır.',
      'Dilatrend / Arlec ortostatik hipotansiyonu yavaşlatmak için YEMEKLE BİRLİKTE (TOK KARNINA) verilir; uygulama öncesi nabız (<50–60/dk ise verilmez) ve KB ölçülür. Hastaya ilacı aniden kesmemesi gerektiği öğretilir.'
    ],
    antidoteOrCriticalInteraction:
      'Adalat Crono greyfurt suyu ile kesinlikle içilmez! Dilatrend/Arlec astım/KOAH hastalarında bronkospazm tetikler ve diyabetiklerde hipoglisemi taşikardisini maskeler.',
    examQuestionTip:
      'DEÜ Ortopedi Defteri & Final Anevrizma sorusu: "Adalat Crono neden bölünmez?" (Ozmotik salım bozulur -> ani şok) ve "Arlec (Karvedilol) neden aniden kesilmez?" -> Rebound taşikardi, hipertansif kriz, anjina pektoris ve Mİ riski!'
  },

  // ============================================================================
  // 11. DEÜ ORTOPEDİ SERVİSİ İLAÇ DEFTERİ — BÖLÜM 5, 9, 10 & 11: ENDOKRİN, NÖROPSİKİYATRİ, STEROİD & YARA (4 İLAÇ)
  // ============================================================================
  {
    id: 'drug-orto-jardiance',
    code: 'ORTO-57',
    tradeName: 'Jardiance 10 mg – 25 mg Film Tablet (veya Forziga)',
    activeIngredient: 'Empagliflozin (Jardiance) / Dapagliflozin (Forziga)',
    pharmacologicalGroup: 'SGLT-2 İnhibitörü (Gliflozin Grubu Yeni Nesil Antidiyabetik)',
    routeAndDose: '1x10–25 mg PO',
    categoryGroup: 'ortopedi_sss_endokrin_diger',
    categoryGroupLabel: '10. Ortopedi Defteri: Nöropsikiyatri, Steroid, SGLT2 & Yara (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 5, s. 12) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 5 — Endokrin Sistem ve Oral Antidiyabetikler',
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'KESİLİR · Majör Cerrahiden EN AZ 3 GÜN (72 Saat) ÖNCE Kesilir!',
    indication:
      'Tip 2 Diabetes Mellitus, kronik kalp yetmezliği ve kronik böbrek hastalığı tedavisi.',
    mechanismOfAction:
      'Böbrek proksimal tübüllerindeki Sodyum-Glukoz Kotransportör-2 (SGLT-2) proteinini inhibe ederek glukozun geri emilimini engeller ve fazla şekerin idrarla atılmasını (glukozüri ve ozmotik diürez) sağlar.',
    sideEffects: [
      'CERRAHİ HASTADA EN TEHLİKELİ KOMPLİKASYON: ÖGLİSEMİK DİYABETİK KETOASİDOZ (eDKA) — Hastanın parmak ucu kan şekeri normal/hafif yüksek (<200–250 mg/dL) olmasına rağmen kanda ve idrarda ağır ketonemi ve metabolik asidoz gelişir (kan şekeri normal olduğu için tanı kolayca atlanır!)!',
      'İdrarla şeker atıldığı için sık genital mantar enfeksiyonları, İYE ve Fournier gangreni',
      'Ozmotik diüreze bağlı hipovolemi, dehidrasyon ve ortostatik hipotansiyon'
    ],
    perioperativeRule:
      'GÜNCEL KILAVUZ & ORTOPEDİ DEFTERİ KURALI: Jardiance (Empagliflozin) ve diğer SGLT-2 inhibitörleri, cerrahi açlık ve stres altında Öglisemik Diyabetik Ketoasidoz (eDKA) yaptığı için elektif majör cerrahiden EN AZ 3 GÜN (72 SAAT) ÖNCE KESİLMELİDİR!',
    nursingInterventions: [
      'Ameliyat öncesi anamnezde hastanın Jardiance/Forziga kullanıp kullanmadığı mutlaka sorgulanır ve ameliyattan 3 gün önce kesildiği doğrulanır.',
      'Post-op dönemde hastanın kan şekeri normal (örn. 150 mg/dL) olsa bile bulantı, kusma, karın ağrısı, takipne (Kussmaul solunumu) ve halsizlik varsa Öglisemik DKA şüphesiyle hemen kan gazı (pH, HCO3) ve kan/idrar ketonu bakılır!'
    ],
    antidoteOrCriticalInteraction:
      'Diüretiklerle (Lasix) birlikte şiddetli dehidrasyon ve hipotansiyon yapar.',
    examQuestionTip:
      'DEÜ Ortopedi Defteri en güncel endokrin sorusu: "Jardiance (Empagliflozin - SGLT2 inhibitörü) ameliyattan kaç gün önce kesilmelidir ve kesilmezse kan şekeri normalken bile hangi ölümcül tablo gelişir?" -> Ameliyattan EN AZ 3 GÜN ÖNCE kesilmelidir; kesilmezse ÖGLİSEMİK DİYABETİK KETOASİDOZ (eDKA) gelişir!'
  },
  {
    id: 'drug-orto-epilepton-epilem',
    code: 'ORTO-58',
    tradeName: 'Epilepton / Epanutin Ampul (Fenitoin 250 mg) & Epilem Flakon (Valproat 400 mg)',
    activeIngredient: 'Fenitoin sodyum (Epilepton) & Sodyum Valproat (Epilem) & Karbamazepin (Tegretol)',
    pharmacologicalGroup: 'Antiepileptik (Antikonvülsan) İlaçlar',
    routeAndDose: 'Epilepton: Sadece SF içinde <=50 mg/dk hızda İV / Epilem: 2x400–500 mg İV/PO',
    categoryGroup: 'ortopedi_sss_endokrin_diger',
    categoryGroupLabel: '10. Ortopedi Defteri: Nöropsikiyatri, Steroid, SGLT2 & Yara (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 9, s. 16) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Vize Vakalarında Kullanılmayan)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 9 — Santral Sinir Sistemi ve Psikiyatri İlaçları',
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'KESİLMEZ · Fenitoin SADECE SF İle Hazırlanır (Dekstrozda Çöker! Mor Eldiven!)',
    indication:
      'Çoklu travma + kafa travması geçiren ortopedi hastalarında erken post-travmatik nöbet profilaksisi ve epilepsi hastalarında perioperatif nöbet kontrolü.',
    mechanismOfAction:
      'Fenitoin ve Karbamazepin nöronlarda voltaj kapılı Na+ kanallarını bloke ederek nöbet deşarjının yayılmasını durdurur; Sodyum Valproat ise ek olarak beyinde inhibitör GABA düzeyini artırır.',
    sideEffects: [
      'Epilepton (Fenitoin): Hızlı İV (>50 mg/dk) verilirse ŞİDDETLİ HİPOTANSİYON, BRADİKARDİ ve KARDİYAK ARREST! Damar dışına kaçarsa veya el sırtı küçük venden verilirse MOR ELDİVEN SENDROMU (Purple Glove Syndrome - el/önkolda morarma, ödem, kompartman sendromu ve amputasyona giden nekroz!). Uzun kullanımda DİŞ ETİ HİPERPLAZİSİ, nistagmus ve ataksi.',
      'Epilem (Valproat): Trombositopeni (cerrahi kanama riski!) ve hepatotoksisite.'
    ],
    perioperativeRule:
      'Antiepileptik ilaçlar ameliyat sabahı ASLA KESİLMEZ! Hasta oral alamıyorsa İV forma (Epilepton / Epilem flakon) geçilir.',
    nursingInterventions: [
      'FENİTOİN (EPİLEPTON) 3 ALTIN KURALI: 1) SADECE %0.9 SERUM FİZYOLOJİK (SF) İLE HAZIRLANIR! (%5 Dekstroz veya başka sıvılarla temas ettiği anda beyaz kristaller halinde ÇÖKER!). 2) Hızı erişkinde dakikada 50 mg’ı (yaşlı/kalp hastasında 25 mg/dk) ASLA GEÇMEMELİDİR (EKG ve KB izlemi şart!). 3) pH’ı 12 (çok bazik) olduğu için el sırtı küçük venlerden verilmez, geniş antekubital venden verilir ve öncesinde/sonrasında damar yolu 20 ml SF ile yıkanır (Mor Eldiven Sendromunu önlemek için!).',
      'Epilem (Sodyum Valproat) alan hastaya Meropenem (Merosid) antibiyotiği KESİNLİKLE VERİLMEZ (Valproat kan düzeyini sıfırlayıp status epileptikus nöbeti başlatır!).'
    ],
    antidoteOrCriticalInteraction:
      'Fenitoin %5 Dekstroz ile geçimsizdir (çöker)! Sodyum Valproat ise Meropenem (Merosid) ile geçimsizdir (etkisini sıfırlar)!',
    examQuestionTip:
      'DEÜ Ortopedi Defteri banko sorusu: "Fenitoin (Epilepton) İV uygulanırken neden sadece %0.9 SF kullanılır, maksimum hızı kaçtır ve el sırtı damardan verilirse hangi sendrom gelişir?" -> Dekstrozda kristalleşip çöktüğü için sadece SF kullanılır; hızı <=50 mg/dk olmalıdır (hızlı verilirse arrest yapar); ekstravazasyonda MOR ELDİVEN SENDROMU gelişir!'
  },
  {
    id: 'drug-orto-haldol-quelept-diazem',
    code: 'ORTO-59',
    tradeName: 'Haldol / Norodol Amp (Haloperidol 5 mg), Quelept / Seroquel Tb & Diazem / Dormicum',
    activeIngredient: 'Haloperidol (Haldol), Ketiapin (Quelept) & Diazepam (Diazem) / Midazolam (Dormicum)',
    pharmacologicalGroup: 'Tipik/Atipik Antipsikotikler (Deliryum) & Benzodiazepinler (Anksiyoliz/Nöbet)',
    routeAndDose: 'Haldol 2.5–5 mg İM / Quelept 25 mg PO (Gece) / Diazem 5–10 mg Yavaş İV/İM',
    categoryGroup: 'ortopedi_sss_endokrin_diger',
    categoryGroupLabel: '10. Ortopedi Defteri: Nöropsikiyatri, Steroid, SGLT2 & Yara (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 9, s. 16–17) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Geriatrik Kalça Kırığı Deliryumu)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 9 — Santral Sinir Sistemi ve Psikiyatri İlaçları',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Yaşlı Kalça Kırığı Post-Op Deliryumu & Akut Konvülsiyon/Anksiyete',
    indication:
      'Haldol & Quelept: Yaşlı kalça kırığı ve protez cerrahisi hastalarında gece gelişen POSTOPERATİF DELİRYUM, akut ajitasyon ve kateter/dren çekme davranışının kontrolü. Diazem & Dormicum: Akut epilepsi nöbeti (status epileptikus), şiddetli kas spazmı ve cerrahi premedikasyon.',
    mechanismOfAction:
      'Haldol ve Quelept beyinde Dopamin (D2) ve Serotonin reseptörlerini bloke ederek deliryum ve halüsinasyonları yatıştırır. Diazem ve Dormicum ise GABA-A reseptörlerini güçlendirerek sedasyon, amnezi ve antikonvülsan etki sağlar.',
    sideEffects: [
      'Haldol (Haloperidol): EKG’de QT UZAMASI (Torsades de Pointes riski!), Ekstrapiramidal Semptomlar (akut distoni, rijidite) ve nadir ama ölümcül NÖROLEPTİK MALİGN SENDROM (Yüksek ateş >40°C, kurşun boru kas rijiditesi, otonomik instabilite, CK yüksekliği)!',
      'Diazem / Dormicum: SOLUNUM DEPRESYONU / APNE ve yaşlı hastalarda PARADOKSAL AJİTASYON / DELİRYUMU ŞİDDETLENDİRME!'
    ],
    perioperativeRule:
      '1) Haldol (Haloperidol) PARKİNSON HASTALARINDA dopamini tamamen bloke edip hastayı hareketsiz (akinetik kriz) bıraktığı için KESİNLİKLE KONTRENDİKEDİR (Parkinsonlu deliryum hastasında düşük doz Ketiapin [Quelept] tercih edilir!). 2) Haldol İV verilirse aritmi riski yüksek olduğu için serviste İM uygulama tercih edilir.',
    nursingInterventions: [
      'Yaşlı kalça kırığı hastasında ajitasyon/konfüzyon başladığında hemen Haldol vermeden önce DELİRYUMUN ALTTA YATAN FİZYOLOJİK NEDENLERİ kontrol edilir: 1) Hipoksi (SpO2 düşüklüğü / yağ embolisi), 2) Ağrı, 3) Glob vezikale (idrar retansiyonu) veya fekal impaksiyon, 4) Elektrolit/Sefepim toksisitesi!',
      'Diazem ampul propilen glikol içerdiği için başka sıvılarla sulandırılmaz (bulanıklaşır) ve ince venlerden hızlı verilmez (solunum depresyonu ve tromboflebit yapar).'
    ],
    antidoteOrCriticalInteraction:
      'Diazem / Dormicum (Benzodiazepin) solunum depresyonu spesifik antidotu: FLUMAZENİL (Anexate) İV! Haldol akut distonisi antidotu: BİPERİDEN (Akineton) İM/İV!',
    examQuestionTip:
      'DEÜ Ortopedi Defteri geriatrik bakım sorusu: "Yaşlı kalça kırığı hastasında post-op deliryum tedavisinde kullanılan Haldol (Haloperidol) hangi nörolojik hastalıkta kesinlikle kontrendikedir ve hangi EKG/sendrom riski vardır?" -> PARKİNSON hastalığında kesinlikle kontrendikedir; QT uzaması ve Nöroleptik Malign Sendrom (ateş + kas sertliği) yapar!'
  },
  {
    id: 'drug-orto-prednol-balaban-fito',
    code: 'ORTO-60',
    tradeName: 'Prednol / Cortipol / Pronizol (Metilprednizolon) & Balaban Pomad / Fito Krem',
    activeIngredient: 'Metilprednizolon (20–40–500 mg) & Mupirosin %2 (Balaban) + Triticum vulgare (Fito)',
    pharmacologicalGroup: 'Sistemik Glukokortikoid (Puls Steroid) & Topikal Antibakteriyel / Epitelizan',
    routeAndDose: 'Prednol 20–40 mg İV / Akut Kord Basısında Pronizol 500–1000 mg İV Puls / Balaban & Fito 2x Haricen',
    categoryGroup: 'ortopedi_sss_endokrin_diger',
    categoryGroupLabel: '10. Ortopedi Defteri: Nöropsikiyatri, Steroid, SGLT2 & Yara (Vaka Dışı)',
    vizeCaseOrSource: 'DEÜ Ortopedi Kliniği İlaç Defteri (Bölüm 10 & 11, s. 17–18) — Vaka Dışı Ek İlaç',
    usageScope: 'ortopedi_defteri_ek',
    usageScopeLabel: 'Ortopedi Defteri Ek İlacı (Spinal Travma & Pin Dibi Bakımı)',
    inOrthopedicsHandbook: true,
    orthopedicsSection: 'Bölüm 10 & 11 — Kortikosteroidler ve Topikal Doku Onarıcılar',
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Spinal Kord Ödemi (Kademeli Kesilir, Kan Şekeri İzlenir!) & Fiksatör Pin Dibi',
    indication:
      'Prednol / Pronizol: Ortopedi ve omurga cerrahisinde akut SPİNAL KORD TRAVMASI / KORD BASISI ödeminin çözülmesi, anafilaksi, bronkospazm. Balaban Pomad (Mupirosin %2): Eksternal fiksatör/İlizator PİN DİBİ MRSA enfeksiyonları ve burun içi MRSA taşıyıcılığı. Fito Krem: Kesi çevresi maserasyon, greft donör alanı ve bası yarası epitelizasyonu.',
    mechanismOfAction:
      'Metilprednizolon fosfolipaz A2’yi ve sitokinleri baskılayarak güçlü anti-ödem/antiinflamatuar etki gösterir. Balaban (Mupirosin) bakteriyel izolösin tRNA sentetazı bloke ederek MRSA dahil Gram (+) kokları yok eder. Fito Krem ise fibroblast sentezini uyararak granülasyon ve epitelizasyonu hızlandırır.',
    sideEffects: [
      'Prednol / Pronizol: Diyabetik olmayan hastada bile belirgin HİPERGLİSEMİ (kan şekerini hızla yükseltir!), GİS ülser/kanama (NSAİİ ile birlikte!), sodyum/su tutulumu (hipertansiyon) ve HİPOKALEMİ',
      'Cerrahi yara ve kırık iyileşmesinde gecikme, enfeksiyon belirtilerini (ateşi) maskeleme ve uzun kullanımda AVASKÜLER FEMUR BAŞI NEKROZU!',
      'Uzun süreli kullanımdan sonra ANİDEN KESİLİRSE: AKUT ADRENAL KRİZ (Addison krizi -> şok, hipoglisemi, ölüm)!'
    ],
    perioperativeRule:
      'Sistemik kortikosteroidler fizyolojik kortizol ritmine uyması için SABAH TOK KARNINA ve mutlaka mide koruyucu PPİ (Panto) ile birlikte verilir; >7–10 gün kullanıldıysa ASLA ANİDEN KESİLMEZ, doz azaltılarak (tapering) kesilir!',
    nursingInterventions: [
      'Yüksek doz (Puls) Pronizol/Prednol alan omurga travması hastasında 4–6 saatte bir kapiller KAN ŞEKERİ, kan basıncı, serum Potasyumu (K+) ve melena izlenir.',
      'Pronizol 500 mg yüksek doz hızlı İV puşe edilirse kardiyak aritmi ve arrest yapabileceği için en az 30–60 dakikada SF/%5 Dekstroz içinde yavaş İV infüze edilir.',
      'Eksternal fiksatör pin dibi bakımında kabuklar steril SF ile temizlendikten sonra hekim istemine göre Balaban Pomad ve Fito Krem aseptik teknikle uygulanır.'
    ],
    antidoteOrCriticalInteraction:
      'NSAİİ’lerle (Arveles/Dikloron) birlikte mide delinmesi/kanaması riskini; Florokinolonlarla (Cipropol) birlikte Aşil tendon rüptürü riskini; Diüretiklerle birlikte Hipokalemiyi artırır.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'DEÜ Ortopedi Defteri 3 önemli steroid/topikal kuralı: 1) Spinal kord travmasında verilen Prednol/Pronizol kan şekerini yükseltir, K+ düşürür ve asla aniden kesilmez (Adrenal kriz!). 2) Uzun süreli steroid ortopedide Femur Başı Avasküler Nekrozu yapar. 3) Eksternal fiksatör pin dibi MRSA enfeksiyonunda Balaban Pomad (Mupirosin) kullanılır!'
  },
  {
    id: 'drug-amp-stafine',
    code: 'AMP-61',
    tradeName: 'Stafine %2 Krem (Fusidik Asit %2)',
    activeIngredient: 'Fusidik Asit %2',
    pharmacologicalGroup: 'Topikal Anti-Stafilokokal Antibakteriyel (MRSA Dahil)',
    routeAndDose: '1x1 – 2x1 Haricen İnce Tabaka (LH — Lüzum Hali)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & Amputasyon Ortopedi Vakaları (S.S. & O.K.)',
    vizeCaseOrSource: 'Final Amputasyon Vaka Sunumu (Hasta O.K., 23/E · Sol Diz Altı Amputasyon · s. 83)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final Amputasyon — Hasta O.K.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'Post-Op Lokal Anti-Stafilokokal (7–14 Günden Uzun Kontrolsüz Kullanılmaz!)',
    indication:
      'Amputasyon güdüğü çevresi veya ortopedik cerrahi cilt bölgesinde lokalize Gram (+) stafilokokal (S. aureus ve MRSA dahil) cilt enfeksiyonlarının lüzum halinde (LH) tedavisi ve profilaksisi.',
    mechanismOfAction:
      'Bakteriyel ribozomda elongasyon faktör G’yi (EF-G) bloke ederek protein sentezini durdurur; sağlam ve hasarlı deriden yüksek penetrasyon sağlar.',
    sideEffects: [
      'Uygulama bölgesinde hafif yanma, kaşıntı veya eritem',
      '7–14 günden uzun ve kontrolsüz kullanımda hızlı BAKTERİYEL DİRENÇ (Fusidik asit dirençli S. aureus) gelişimi!'
    ],
    perioperativeRule:
      'Göz çevresi ve mukozalara KESİNLİKLE sürülmez! Antibiyotik direncini önlemek için hekim önerisi olmadan 7–14 günden uzun süre kontrolsüz kullanılmaz.',
    nursingInterventions: [
      'Çapraz kontaminasyonu önlemek için tüp ucu yaraya değdirilmeden steril eldiven, steril spatül veya steril gazlı bez ile aseptik teknikle ince tabaka uygulanır.',
      'Güdük insizyon çevresi kızarıklık, pürülan akıntı, ısı artışı ve alerjik kontakt dermatit belirtileri yönünden günlük izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Sistemik emilimi minimaldir ancak geniş açık yaralara aşırı miktarda uygulanmamalı; aynı bölgeye başka topikal ajan (Fito Krem) sürülecekse hekim istemine göre aralıklı ve temiz cilt üzerine uygulanmalıdır.',
    affectsPotassium: 'none',
    examQuestionTip:
      'Final Amputasyon Vakası (O.K.) topikal bakım sorusu: "Stafine %2 Krem’in etken maddesi nedir ve neden 7–14 günden uzun kontrolsüz kullanılmaz?" -> Fusidik asit %2 (anti-stafilokokal/MRSA etkili); uzun kontrolsüz kullanımda bakteriyel direnç gelişir ve göz/mukozaya sürülmez!'
  },
  // ============================================================================
  // 13. FİNAL ANEVRİZMA VAKA SUNUMU (HASTA G.Ö. · TASLAK) ÖZEL İLAÇLARI (2 İLAÇ)
  // ============================================================================
  {
    id: 'drug-anv-fludex',
    code: 'ANV-62',
    tradeName: 'Flubest / Fludex SR 1.5 mg Uzatılmış Salımlı Tablet',
    activeIngredient: 'İndapamid (1.5 mg SR)',
    pharmacologicalGroup: 'Tiyazid Benzeri Diüretik & Antihipertansif',
    routeAndDose: '1x1.5 mg PO (Sabahları · SR Tablet Bütün Yutulur!)',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG & Damar/Anevrizma Cerrahisi (Z.K. & G.Ö.)',
    vizeCaseOrSource: 'Final Anevrizma Vaka Sunumu [Taslak] (Hasta G.Ö., 44/K · Renal Arter Anevrizması & Malign HT · s. 90)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final Anevrizma — Hasta G.Ö. [Taslak])',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'SR Tablet KIRILMAZ/EZİLMEZ · Hipokalemi & Dehidrasyon İzlenir',
    indication:
      'Esansiyel hipertansiyon ve renovasküler/malign hipertansiyon hastalarında (Hasta G.Ö.) volüm yükünü ve arteriyel duvar basıncını azaltmak amacıyla kan basıncı kontrolü.',
    mechanismOfAction:
      'Böbrekte distal tübülün başlangıç kısmında Na+/Cl- geri emilimini inhibe ederek sodyum ve su atılımını artırır; ayrıca damar düz kasında doğrudan hafif vazodilatasyon sağlayarak periferik vasküler direnci düşürür.',
    sideEffects: [
      'HİPOKALEMİ (Serum K+ <3.5 mEq/L -> kas krampı, halsizlik, ventriküler aritmiler ve EKG’de U dalgası!)',
      'Hiponatremi, hipomagnezemi ve dehidrasyon / ortostatik hipotansiyon',
      'Hiperürisemi (gut atağı tetiklenmesi) ve hafif hiperglisemi'
    ],
    perioperativeRule:
      'Uzatılmış salımlı (SR) tablet olduğu için KESİNLİKLE kırılmaz, ezilmez, çiğnenmez! Noktüriyi önlemek için sabahları tek doz verilir; ameliyat öncesi elektrolit (K+, Na+) ve böbrek fonksiyonları mutlaka kontrol edilir.',
    nursingInterventions: [
      'Uygulama öncesi kan basıncı ölçülür ve hastaya SR tabletin su ile bütün olarak yutulması gerektiği açıklanır.',
      'Serum potasyum (K+), sodyum (Na+), üre/kreatinin ve günlük aldığı-çıkardığı sıvı (AÇT) takibi yapılır; hipokalemi bulguları (kas güçsüzlüğü, kramp, çarpıntı) izlenir.',
      'Sülfonamid alerjisi sorgulanır ve hasta sabah saatlerinde ilacını alması konusunda eğitilir.'
    ],
    antidoteOrCriticalInteraction:
      'Digoksin kullananlarda indapamid kaynaklı hipokalemi dijital toksisitesini tetikler! Lityum düzeyini toksik seviyelere çıkarabilir; NSAİİ’ler antihipertansif etkisini azaltır.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'Final Anevrizma Vakası (G.Ö.) ilaç sorusu: "Fludex/Flubest SR 1.5 mg (İndapamid) kullanan hastada hemşire hangi uygulama kuralına ve elektrolit riskine dikkat etmelidir?" -> Uzatılmış salımlı (SR) olduğu için kırılmaz/ezilmez, sabah verilir; HİPOKALEMİ ve hiponatremi yönünden serum K+/Na+ ve EKG izlenir!'
  },
  {
    id: 'drug-anv-kardozin',
    code: 'ANV-63',
    tradeName: 'Kardozin 2 mg Tablet',
    activeIngredient: 'Doksazosin mesilat',
    pharmacologicalGroup: 'Selektif Alfa-1 Adrenerjik Reseptör Blokörü (Periferik Vazodilatör)',
    routeAndDose: '1x2 mg – 1x4 mg PO (İlk Doz / Doz Artışları Gece Yatarken!)',
    categoryGroup: 'cabg_kardiyoloji',
    categoryGroupLabel: '4. CABG & Damar/Anevrizma Cerrahisi (Z.K. & G.Ö.)',
    vizeCaseOrSource: 'Final Anevrizma Vaka Sunumu [Taslak] (Hasta G.Ö., 44/K · Renal Arter Anevrizması & Malign HT · s. 91)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final Anevrizma — Hasta G.Ö. [Taslak])',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'İLK DOZ SENKOPU & ORTOSTATİK HİPOTANSİYON! Yataktan Yavaş Kalkma Eğitimi',
    indication:
      'Dirençli/malign hipertansiyon (Renal arter anevrizmalı Hasta G.Ö.) kombinasyon tedavisi ve benign prostat hiperplazisinde (BPH) idrar akımını kolaylaştırma.',
    mechanismOfAction:
      'Damar düz kaslarındaki postsinaptik Alfa-1 adrenerjik reseptörleri seçici olarak bloke ederek arteriyol ve venüllerde vazodilatasyon sağlar; periferik vasküler direnci ve sistemik kan basıncını düşürür.',
    sideEffects: [
      'İLK DOZ SENKOPU ve ŞİDDETLİ ORTOSTATİK HİPOTANSİYON (ayağa kalkınca göz kararması, baş dönmesi, bayılma ve düşme riski!)',
      'Refleks taşikardi, baş ağrısı, halsizlik, periferik ödem ve nazal konjesyon'
    ],
    perioperativeRule:
      'İlk doz ve doz artışları ortostatik senkopu önlemek için GECE YATARKEN verilir; dirençli hipertansiyonlu anevrizma hastasında ani tansiyon yükselmesini önlemek için hekim kontrolünde sürdürülür.',
    nursingInterventions: [
      'Düşme önlemleri alınır: Hastaya yataktan/oturduğu yerden ASLA aniden kalkmaması, önce yatak kenarında bacaklarını sarkıtarak 1–2 dakika beklemesi ve baş dönmesi yoksa destekle kalkması öğretilir.',
      'İlaç sonrası özellikle ilk 2–6 saatte yatarak ve ayakta (ortostatik) kan basıncı ile nabız takibi yapılır.',
      'Baş dönmesi veya bayılma hissi olursa hastanın hemen sırtüstü yatırılıp bacaklarının yükseltilmesi (Trendelenburg/bacak elevasyonu) gerekir.'
    ],
    antidoteOrCriticalInteraction:
      'Diğer antihipertansifler (Arlec, Norvasc, Fludex) ve PDE-5 inhibitörleri (sildenafil) ile birlikte şiddetli hipotansiyon riski katlanır; katarakt cerrahisi geçirecek hastalarda İntraoperatif Gevşek İris Sendromu (IFIS) açısından göz hekimine bildirilmelidir.',
    affectsPotassium: 'none',
    examQuestionTip:
      'Final Anevrizma Vakası (G.Ö.) ilaç sorusu: "Kardozin (Doksazosin) alan hastada en önemli hemşirelik güvenlik uyarısı nedir?" -> İlk doz senkopu ve ortostatik hipotansiyon nedeniyle ilk doz gece yatarken verilir, hasta yataktan yavaş kademeli kalkması konusunda eğitilir ve düşme önlemleri alınır!'
  },

  // ============================================================================
  // 12. FİNAL TKP VAKASI (HASTA M.A. · 113 SLAYT) EK VAKA İLAÇLARI (4 İLAÇ)
  // ============================================================================
  {
    id: 'drug-tkp-avodart',
    code: 'TKP-64',
    tradeName: 'Avodart 0.5 mg Yumuşak Kapsül PO',
    activeIngredient: 'Dutasterid',
    pharmacologicalGroup: '5-Alfa Redüktaz (Tip 1 ve Tip 2) İnhibitörü — BPH İlacı',
    routeAndDose: '1x0.5 mg PO (Bütün yutulur, aç veya tok)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & TKP Ortopedi Vakaları (S.S. & M.A.)',
    vizeCaseOrSource: 'Final TKP Vaka Sunumu (Hasta M.A., 79/E · BPH Düzenli İlacı · s. 8)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TKP — Hasta M.A.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'Rutin Pre-Op Kesme Süresi Yok · Genellikle Kesilmeden Sürdürülür!',
    indication:
      'Orta-ağır Benign Prostat Hiperplazisi (BPH) tedavisinde prostat hacmini küçültmek, idrar akımını iyileştirmek ve akut idrar retansiyonu/cerrahi riskini azaltmak (Hasta M.A.’da Urorec 8 mg ile kombine düzenli kullanım).',
    mechanismOfAction:
      'Testosteronun prostat büyümesinden sorumlu aktif androjen olan dihidrotestosterona (DHT) dönüşümünü sağlayan Tip 1 ve Tip 2 5-alfa redüktaz enzimlerini inhibe ederek serum DHT düzeyini >%90 azaltır ve prostat bezini küçültür.',
    sideEffects: [
      'Libido azalması, erektil disfonksiyon (ED), ejakülasyon bozukluğu',
      'Jinekomasti (meme büyümesi/hassasiyet) ve nadiren baş dönmesi'
    ],
    perioperativeRule:
      'Rutin ameliyat öncesi kesme süresi yoktur; post-op idrar retansiyonunu önlemeye yardımcı olduğu için genellikle hekim onayıyla kesilmeden devam edilir.',
    nursingInterventions: [
      'TERATOJENİK TEMAS UYARISI: Yumuşak kapsül KESİNLİKLE ÇİĞNENMEZ, AÇILMAZ VEYA EZİLMEZ (orofaringeal mukoza tahrişi ve cilt emilimi riski!). Gebe veya gebe kalma olasılığı bulunan hemşireler/kadınlar sızdıran kapsüle çıplak elle DOKUNMAMALIDIR (erkek fetüste dış genitalya anomalisi riski!).',
      'Dutasterid serum PSA değerini yaklaşık %50 düşürdüğü için prostat kanseri taramasında hekimin bu ilaç kullanımını bilmesi sağlanır.',
      'BPH’lı ortopedi hastasında post-op spinal/genel anestezi ve opioidlere (Petisel) bağlı akut idrar retansiyonu ve mesane globu yakından izlenir.'
    ],
    antidoteOrCriticalInteraction:
      'Dutasterid kullanan hastalar son dozdan itibaren 6 AY boyunca kan bağışı yapmamalıdır (gebe alıcıya transfüzyon riski).',
    affectsPotassium: 'none',
    examQuestionTip:
      'Final TKP (Hasta M.A.) BPH ilacı notu: Avodart (Dutasterid) Tip 1/2 5-alfa redüktaz inhibitörüdür; kapsül açılmaz/çiğnenmez, gebe hemşireler sızdıran kapsüle dokunmaz ve rutin pre-op kesilmesine gerek yoktur!'
  },
  {
    id: 'drug-tkp-zyzapin',
    code: 'TKP-65',
    tradeName: 'Zyzapin 10 mg Film Tablet PO',
    activeIngredient: 'Olanzapin',
    pharmacologicalGroup: 'İkinci Kuşak (Atipik) Antipsikotik (D2 / 5-HT2A Antagonisti)',
    routeAndDose: '1x10 mg PO (Gece düzenli kullanım)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & TKP Ortopedi Vakaları (S.S. & M.A.)',
    vizeCaseOrSource: 'Final TKP Vaka Sunumu (Hasta M.A., 79/E · Şizofreni Düzenli İlacı · s. 8)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TKP — Hasta M.A.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'ASLA ANİ KESİLMEZ! Psikiyatri & Anestezi Onayıyla Devam (Sedasyon / Ortostatik HT / QT)',
    indication:
      'Şizofreni ve bipolar bozuklukta psikotik semptomların (halüsinasyon, sanrı, ajitasyon) uzun dönem kontrolü (Hasta M.A.’nın düzenli psikiyatri tedavisi).',
    mechanismOfAction:
      'Santral sinir sisteminde dopamin D2 ve serotonin 5-HT2A reseptörlerini antagonize eder; ayrıca H1 (sedasyon/kilo artışı), alfa-1 (ortostatik hipotansiyon) ve muskarinik (antikolinerjik) reseptörler üzerinde etkilidir.',
    sideEffects: [
      'Belirgin sedasyon/uyku hali ve ORTOSTATİK HİPOTANSİYON -> 79 yaşındaki hastada YÜKSEK DÜŞME RİSKİ (İtaki 16!)',
      'Kilo artışı, metabolik değişiklikler ve HİPERGLİSEMİ (Hasta M.A. pre-op BKİ 33.3 obez ve Glukoz 166 mg/dL ↑!)',
      'QT aralığında uzama, antikolinerjik etkiler (konstipasyon, idrar retansiyonu) ve nadiren Nöroleptik Malign Sendrom (NMS)'
    ],
    perioperativeRule:
      'ATİPİK ANTİPSİKOTİKLER AMELİYAT ÖNCESİ ASLA ANİDEN KESİLMEZ! Ani kesilmesi akut psikotik relaps, şiddetli ajitasyon, deliryum ve yoksunluğa yol açar; psikiyatri, cerrahi ve anestezi ekibi kararıyla perioperatif dönemde sürdürülür.',
    nursingInterventions: [
      'Hasta M.A.’nın post-op İtaki skoru 16 (Yüksek Düşme Riski) olup Zyzapin + Urorec + opioid (Petisel/Contramal) kombinasyonu sedasyon ve ortostatik hipotansiyonu katlar -> kademeli mobilizasyon ve sıkı düşme önlemleri uygulanır!',
      'Metabolik yan etki nedeniyle kan şekeri (M.A. pre-op glukoz 166 mg/dL ↑) ve QT uzatan diğer ilaçlarla (Cipronatin/Siprofloksasin!) birlikte EKG izlemi yapılır.',
      'Antikolinerjik etki konstipasyonu (M.A. 6 gün defekasyon yok!) ve BPH’lı hastada idrar retansiyonunu şiddetlendirdiği için bağırsak ve mesane takibi sık yapılır.'
    ],
    antidoteOrCriticalInteraction:
      'Opioidler (Petisel, Contramal) ve benzodiazepinlerle SSS/solunum depresyonu artar; Siprofloksasin (Cipronatin) ile birlikte QT uzaması riski yükselir!',
    affectsPotassium: 'none',
    examQuestionTip:
      'Final TKP (Hasta M.A.) psikiyatri ilaç kuralı: Şizofreni nedeniyle kullanılan Zyzapin (Olanzapin) pre-op dönemde ANİDEN KESİLİR Mİ? -> ASLA ANİ KESİLMEZ! Sedasyon, hiperglisemi, ortostatik hipotansiyon ve QT uzaması açısından izlenir.'
  },
  {
    id: 'drug-tkp-abilify',
    code: 'TKP-66',
    tradeName: 'Abilify 10 mg Tablet PO',
    activeIngredient: 'Aripiprazol',
    pharmacologicalGroup: 'Üçüncü Kuşak Atipik Antipsikotik (D2 / 5-HT1A Kısmi Agonist)',
    routeAndDose: '1x10 mg PO (Düzenli günlük kullanım)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & TKP Ortopedi Vakaları (S.S. & M.A.)',
    vizeCaseOrSource: 'Final TKP Vaka Sunumu (Hasta M.A., 79/E · Şizofreni Düzenli İlacı · s. 8)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TKP — Hasta M.A.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'ASLA ANİ KESİLMEZ! Akatizi, Baş Dönmesi & Ortostatik Hipotansiyon İzlemi',
    indication:
      'Şizofreni idame tedavisi ve bipolar manik/karma epizodların kontrolü (Hasta M.A.’da Zyzapin ile birlikte düzenli kullanım).',
    mechanismOfAction:
      'Dopamin D2 ve serotonin 5-HT1A reseptörlerinde KISMİ AGONİST, serotonin 5-HT2A reseptörlerinde ANTAGONİST etki göstererek dopamin aktivitesini dengeler ("dopamin sistem stabilizatörü").',
    sideEffects: [
      'AKATİZİ (yerinde duramama, motor huzursuzluk — kalça protezli hastada uygunsuz hareket/dislokasyon riskini artırabilir!)',
      'Uykusuzluk, anksiyete, bulantı, baş dönmesi, sedasyon ve ortostatik hipotansiyon'
    ],
    perioperativeRule:
      'Aniden kesilmesi psikotik relaps ve post-op deliryum riskini artırdığı için ASLA ANİ KESİLMEZ; psikiyatri ve anestezi uzmanı onayıyla ameliyat sabahı küçük yudum suyla veya hekim planına göre sürdürülür.',
    nursingInterventions: [
      'Kalça protezi sonrası gelişebilecek akatizi (bacakları sürekli hareket ettirme / huzursuzluk) protez dislokasyonu ve düşme riskini artırabileceği için motor huzursuzluk yakından gözlenir.',
      'Sedasyon, baş dönmesi ve ortostatik hipotansiyon nedeniyle mobilizasyonda çift destek/yürüteç güvenliği sağlanır.',
      'Yarı ömrü uzun (~75 saat) olduğu için post-op NPO döneminde oral alınamadığında psikiyatri konsültasyonu ile tedavi planı güncellenir.'
    ],
    antidoteOrCriticalInteraction:
      'Diğer antipsikotikler (Zyzapin), opioidler ve alfa-blokerler (Urorec) ile birlikte ortostatik hipotansiyon ve düşme riski artar.',
    affectsPotassium: 'none',
    examQuestionTip:
      'Final TKP (Hasta M.A.): Abilify (Aripiprazol) D2/5-HT1A kısmi agonistidir; aniden kesilmez ve en karakteristik yan etkilerinden biri olan AKATİZİ (motor huzursuzluk) ortopedik hastada düşme ve protez çıkığı açısından dikkatle izlenir!'
  },
  {
    id: 'drug-tkp-duphalac',
    code: 'TKP-67',
    tradeName: 'Duphalac 667 mg/mL Oral Solüsyon (Şurup)',
    activeIngredient: 'Laktüloz',
    pharmacologicalGroup: 'Ozmotik Laksatif (Sentetik Disakkarit)',
    routeAndDose: 'Başlangıç 15–45 mL/gün PO, idame 15–30 mL/gün PO (Bol su ile)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık & TKP Ortopedi Vakaları (S.S. & M.A.)',
    vizeCaseOrSource: 'Final TKP Vaka Sunumu (Hasta M.A., 79/E · 6 Günlük Konstipasyon Bakım Planı · s. 46)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TKP — Hasta M.A.)',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'İmmobilite & Opioid Konstipasyonu Tedavisi (Etki 24–48 Saatte Başlar)',
    indication:
      'Ortopedik immobilite, ileri yaş ve opioid analjezik (Petisel, Contramal) kullanımına bağlı konstipasyon tedavisi (Hasta M.A.’da 6 gündür defekasyon olmaması ve hipoaktif bağırsak sesleri 4/3/4/4 üzerine uygulandı) ve hepatik ensefalopatide amonyak düşürme.',
    mechanismOfAction:
      'İnce bağırsaktan emilmeden kolona ulaşır; kolon bakterileri tarafından organik asitlere (laktik/asetik asit) parçalanarak kolon lümen pH’ını düşürür ve ozmotik basınçla lümene su çekip dışkıyı yumuşatarak peristaltizmi artırır.',
    sideEffects: [
      'İlk günlerde şişkinlik, gaz (flatulans) ve hafif karın krampı',
      'Yüksek dozda diyare, sıvı kaybı ve elektrolit dengesizliği (hipokalemi, hipernatremi)'
    ],
    perioperativeRule:
      'Etki başlangıcı 24–48 saat sürer; ameliyat öncesi mekanik bağırsak temizliği veya NPO protokolüne göre cerrah istemiyle düzenlenir.',
    nursingInterventions: [
      'Hasta M.A.’da 6 günlük konstipasyonda Duphalac uygulandıktan sonra defekasyon sağlandı; ilaç sonrası 4 kadrandan bağırsak sesleri, distansiyon ve dışkı kıvamı (Bristol dışkı skalası) izlenir.',
      'Ozmotik etkinin güvenli işlemesi ve dehidrasyonu önlemek için oral alım açıksa günlük 2–2.5 L sıvı alımı desteklenir.',
      'Kalça protezli hastada ıkınmayı (Valsalva manevrası) ve tuvalet zorlanmasını önleyerek hem kardiyovasküler yükü hem de düşme/dislokasyon riskini azaltır.'
    ],
    antidoteOrCriticalInteraction:
      'Yüksek doz diyarede potasyum (K+) düşebilir; diyabetik hastalarda şurup içindeki küçük miktardaki laktoz/galaktoz yüksek dozlarda izlenir.',
    affectsPotassium: 'falls',
    examQuestionTip:
      'Final TKP (Hasta M.A.) bakım planı: İmmobilite ve opioid kullanan ortopedi hastasında 6 günlük konstipasyonda kullanılan ozmotik laksatif nedir ve etkisi ne zaman başlar? -> Duphalac (Laktüloz), 24–48 saatte etki eder ve su ile desteklenir!'
  },

  // ============================================================================
  // 13. FİNAL TDP VAKASI [TASLAK] (HASTA M.Y. · 124 SLAYT) EK VAKA İLAÇLARI (3 İLAÇ)
  // ============================================================================
  {
    id: 'drug-tdp-triplixam',
    code: 'TDP-68',
    tradeName: 'Triplixam 10 mg / 2.5 mg / 10 mg Film Tablet PO',
    activeIngredient: 'Perindopril Arjinin + İndapamid + Amlodipin',
    pharmacologicalGroup: 'Üçlü Sabit Doz Antihipertansif (ACEi + Tiyazid Benzeri Diüretik + KKB)',
    routeAndDose: '1x1 Tablet PO (Sabah yemekten önce; Not: TDP taslak s. 24’te 2x10 mg / Aritmi yazılmış olup standart antihipertansif dozu günde 1x1’dir)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık, TKP & TDP Ortopedi Vakaları (S.S., M.A. & M.Y.)',
    vizeCaseOrSource: 'Final TDP Vaka Sunumu [Taslak] (Hasta M.Y., 59/K · HT Düzenli İlacı · s. 24)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TDP — Hasta M.Y. [Taslak])',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilir',
    preOpActionLabel: 'ACE İnhibitörü İçerir -> Anestezi Kararıyla Ameliyat Sabahı Atlanabilir (Hipotansiyon Riski!)',
    indication:
      'Üçlü kombinasyon gerektiren esansiyel hipertansiyonun kontrolü (Hasta M.Y.’nin düzenli antihipertansif tedavisi).',
    mechanismOfAction:
      'Perindopril (ACE inhibisyonu ile Anjiyotensin II ve aldosteronu azaltır), İndapamid (distal tübülde sodyum/su atılımı sağlar) ve Amlodipin (kalsiyum kanal blokajı ile arteriyoler vazodilatasyon yapar) üçlü sinerjik etkiyle kan basıncını düşürür.',
    sideEffects: [
      'Hipotansiyon, baş dönmesi, düşme riski (M.Y. post-op İTAKİ II: 19!)',
      'İndapamid kaynaklı HİPOKALEMİ / hiponatremi veya Perindopril kaynaklı kreatinin artışı (M.Y. Kreatinin 1.17 ↑!) ve kuru öksürük / anjiyoödem',
      'Amlodipin kaynaklı periferik ayak bileği ödemi (ortopedik NVT ödemi ile karıştırılmamalıdır!)'
    ],
    perioperativeRule:
      'ACE inhibitörü (Perindopril) ve diüretik (İndapamid) içerdiği için anestezi indüksiyonunda dirençli hipotansiyon ve böbrek perfüzyonu düşüşünü önlemek amacıyla ameliyat sabahı anestezi hekimi kararıyla genellikle atlanır; post-op hemodinami stabil olunca yeniden başlanır.',
    nursingInterventions: [
      'Uygulama öncesi KB ve nabız ölçülür; post-op 186/108 mmHg hipertansif ataklarda ağrı kontrolü + antihipertansif yanıtı yakından izlenir.',
      'Serum Potasyum (K+), Sodyum (Na+) ve Kreatinin (M.Y. pre-op 1.17 ↑) değerleri düzenli takip edilir.',
      'Amlodipin kaynaklı bilateral ayak bileği ödemi ile TDP sonrası tek taraflı DVT/cerrahi ödem ayırt edilir.'
    ],
    antidoteOrCriticalInteraction:
      'NSAİİ’ler (Arveles/Dikloron) ile birlikte verildiğinde "üçlü darbe (triple whammy)" mekanizmasıyla akut böbrek hasarı riski belirgin artar; greyfurt suyu Amlodipin düzeyini yükseltir!',
    affectsPotassium: 'falls',
    examQuestionTip:
      'Final TDP (Hasta M.Y.) farmakoloji notu: Triplixam hangi 3 etken maddeyi içerir ve neden ameliyat sabahı anestezi değerlendirmesi gerekir? -> Perindopril (ACEi) + İndapamid (diüretik) + Amlodipin (KKB); ACE inhibitörü indüksiyonda dirençli hipotansiyon yapabileceği için ameliyat sabahı hekim onayıyla atlanabilir!'
  },
  {
    id: 'drug-tdp-vasoserc',
    code: 'TDP-69',
    tradeName: 'Vasoserc 24 mg Tablet PO',
    activeIngredient: 'Betahistin Dihidroklorür',
    pharmacologicalGroup: 'Histamin Analoğu (H1 Reseptör Agonisti / H3 Reseptör Antagonisti)',
    routeAndDose: '1x24 mg veya 2x24 mg PO (GİS tahrişini azaltmak için tok karnına)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık, TKP & TDP Ortopedi Vakaları (S.S., M.A. & M.Y.)',
    vizeCaseOrSource: 'Final TDP Vaka Sunumu [Taslak] (Hasta M.Y., 59/K · Vertigo Düzenli İlacı · s. 25)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TDP — Hasta M.Y. [Taslak])',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'kesilmez_devam',
    preOpActionLabel: 'Rutin Pre-Op Kesme Süresi Yok · Tok Karnına Alınır · Vertigo / Düşme Riski İzlenir',
    indication:
      'Vertigo, kulak çınlaması (tinnitus) ve Ménière sendromuna bağlı baş dönmesi ataklarının profilaksisi ve tedavisi (Hasta M.Y.’nin düzenli vertigo tedavisi).',
    mechanismOfAction:
      'İç kulak vasküler yatağındaki H1 reseptörlerini uyararak ve santral H3 reseptörlerini bloke ederek koklear/vestibüler mikrodolaşımı artırır, endolenfatik basıncı düşürür ve vestibüler çekirdeklerde denge kompansasyonunu hızlandırır.',
    sideEffects: [
      'Bulantı, dispepsi, mide yanması ve hafif baş ağrısı',
      'Peptik ülser öyküsünde mide şikayetlerinde artış ve astımda nadir bronkospazm'
    ],
    perioperativeRule:
      'Rutin ameliyat öncesi kesme süresi yoktur; NPO açlık dönemi bittikten ve oral beslenme (R1->R3) açıldıktan sonra yemekle birlikte sürdürülür.',
    nursingInterventions: [
      'GİS rahatsızlığını önlemek için yemekle/tok karnına verilir (Hasta M.Y.’de ayrıca Omesek 20 mg PPİ koruması mevcuttur).',
      'Vertigo öyküsü + spinal anestezi + opioidler (Contramal/Petisel) post-op İTAKİ II düşme skorunu 19’a (Yüksek Risk!) çıkardığı için hasta yataktan kademeli oturtulup Walker ve hemşire desteğiyle kaldırılır.',
      'Feokromositoma tanısında kesinlikle kontrendikedir; bronşiyal astım ve peptik ülser öyküsü sorgulanır.'
    ],
    antidoteOrCriticalInteraction:
      'Antihistaminiklerle (Avil, Feniramin vb.) teorik antagonizma göstererek etkisini azaltabilir; MAO inhibitörleri betahistin metabolizmasını yavaşlatır.',
    affectsPotassium: 'none',
    examQuestionTip:
      'Final TDP (Hasta M.Y.): Vertigo için kullanılan Vasoserc (Betahistin) nasıl uygulanır ve hangi durumda kontrendikedir? -> Mide tahrişini önlemek için tok karnına alınır, feokromositomada kontrendikedir ve vertigo nedeniyle post-op düşme önlemleri sıkı uygulanır!'
  },
  {
    id: 'drug-tdp-transamin',
    code: 'TDP-70',
    tradeName: 'Transamin %10 500 mg/5 mL Ampul İV / Eklem İçi (Hemovac Dren)',
    activeIngredient: 'Traneksamik Asit',
    pharmacologicalGroup: 'Antifibrinolitik Ajan (Sentetik Lizin Analoğu)',
    routeAndDose: 'İntra-Op 10–15 mg/kg (veya 1 g) İV yavaş infüzyon ya da 500 mg–3 g eklem/Hemovac dren içi topikal uygulama (M.Y.: 500 mg dren içi)',
    categoryGroup: 'ortopedi_vaka',
    categoryGroupLabel: '3. Kırık, TKP & TDP Ortopedi Vakaları (S.S., M.A. & M.Y.)',
    vizeCaseOrSource: 'Final TDP Vaka Sunumu [Taslak] (Hasta M.Y., 59/K · İntra-Op Hemovac Dren İçi 500 mg · s. 67)',
    usageScope: 'vize_vakasi',
    usageScopeLabel: 'Vaka Sunumu İlacı (Final TDP — Hasta M.Y. [Taslak])',
    inOrthopedicsHandbook: false,
    preOpActionTag: 'postop_veya_acil',
    preOpActionLabel: 'İntra-Op Kanama Azaltıcı (Antifibrinolitik) · Transfüzyon İhtiyacını Düşürür!',
    indication:
      'Total Diz Protezi (TDP) ve Total Kalça Protezi (TKP) gibi yüksek kanamalı ortopedik cerrahilerde intraoperatif/postoperatif kan kaybını ve kan transfüzyonu gereksinimini azaltmak (Hasta M.Y.’de Hemovac dren içine 500 mg uygulandı ve kan transfüzyonu gerekmedi).',
    mechanismOfAction:
      'Plazminojen ve plazmin üzerindeki lizin bağlanma bölgelerine geri dönüşümlü bağlanarak plazminin fibrine tutunmasını engeller; böylece oluşan cerrahi pıhtının parçalanmasını (fibrinoliz) önleyerek kanamayı durdurur.',
    sideEffects: [
      'Hızlı İV enjeksiyonda HİPOTANSİYON ve baş dönmesi (İV en fazla 1 mL/dk yavaş uygulanır!)',
      'Bulantı, kusma, diyare ve nadiren renkli görme bozukluğu',
      'Aktif venöz/arteriyel tromboembolizm öyküsünde tromboz riski ve çok yüksek dozlarda nöbet'
    ],
    perioperativeRule:
      'TDP’de pnömatik turnike indirilmeden hemen önce İV veya yara/Hemovac dren içine topikal uygulanır; aktif tromboembolizm, subaraknoid kanama ve renkli görme bozukluğunda kontrendikedir; böbrek yetmezliğinde (M.Y. Kreatinin 1.17 ↑) doz ayarlanır.',
    nursingInterventions: [
      'Post-op Hemovac dren miktarı, rengi (M.Y.’de koyu kırmızı geldi, PO 1 çekildi) ve Hgb/Hct değerleri yakından izlenir.',
      'Antifibrinolitik kullanımına rağmen DVT/PE profilaksisi (Enox SC, ayak bileği pompalama, erken mobilizasyon) aksatılmaz; tek taraflı baldır şişliği/ağrısı ve dispne yönünden takip yapılır.',
      'İV formu uygulanıyorsa 100 mL SF içinde en az 10–15 dakikada yavaş infüze edilir.'
    ],
    antidoteOrCriticalInteraction:
      'Aktif DVT/PE’de ve faktör IX kompleks konsantreleri ile eşzamanlı kullanımı tromboz riskini ciddi artırır.',
    affectsPotassium: 'none',
    examQuestionTip:
      'Ortopedi Artroplasti Yıldızlı Soru (Final TDP — M.Y.): Total diz protezinde ameliyat sırasında İV veya Hemovac dren içine uygulanan Transamin (Traneksamik Asit) hangi gruptur ve temel amacı nedir? -> Antifibrinolitiktir; fibrin pıhtısının yıkımını engelleyerek cerrahi kan kaybını ve kan transfüzyonu ihtiyacını anlamlı azaltır!'
  }
];

export interface DrugFilterCriteria {
  categoryGroup?: DrugCategoryGroup;
  usageScope?: DrugUsageScopeFilter;
  preOpActionTag?: DrugPreOpActionTag | 'all';
  potassiumOnly?: boolean;
  searchQuery?: string;
}

export function filterSurgicalDrugs(
  drugs: SurgicalDrugItem[],
  criteria: DrugFilterCriteria
): SurgicalDrugItem[] {
  const query = criteria.searchQuery
    ? normalizeTurkish(criteria.searchQuery.trim())
    : '';

  return drugs.filter((drug) => {
    if (criteria.usageScope && criteria.usageScope !== 'all') {
      if (criteria.usageScope === 'vize_vakasi' && drug.usageScope !== 'vize_vakasi') {
        return false;
      }
      if (
        criteria.usageScope === 'ortopedi_defteri_ek' &&
        drug.usageScope !== 'ortopedi_defteri_ek'
      ) {
        return false;
      }
      if (
        criteria.usageScope === 'ortopedi_defteri_tumu' &&
        !drug.inOrthopedicsHandbook
      ) {
        return false;
      }
    }

    if (
      criteria.categoryGroup &&
      criteria.categoryGroup !== 'all' &&
      drug.categoryGroup !== criteria.categoryGroup
    ) {
      return false;
    }

    if (
      criteria.preOpActionTag &&
      criteria.preOpActionTag !== 'all' &&
      drug.preOpActionTag !== criteria.preOpActionTag
    ) {
      return false;
    }

    if (criteria.potassiumOnly && (!drug.affectsPotassium || drug.affectsPotassium === 'none')) {
      return false;
    }

    if (query.length > 0) {
      const hay = normalizeTurkish(
        [
          drug.code,
          drug.tradeName,
          drug.activeIngredient,
          drug.pharmacologicalGroup,
          drug.vizeCaseOrSource,
          drug.usageScopeLabel,
          drug.orthopedicsSection ?? '',
          drug.indication,
          drug.mechanismOfAction,
          drug.perioperativeRule,
          drug.antidoteOrCriticalInteraction,
          drug.examQuestionTip,
          ...drug.sideEffects,
          ...drug.nursingInterventions
        ].join(' ')
      );
      const tokens = query.split(/\s+/).filter(Boolean);
      if (!tokens.every((t) => hay.includes(t))) {
        return false;
      }
    }

    return true;
  });
}
