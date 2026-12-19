import { PresentationModule } from '../types/exam';

export interface PreOpDrugRuleRow {
  categoryOrAgent: string;
  examples: string;
  stopTimingOrRule: string;
  clinicalReason: string;
}

export const PREOP_DRUG_STOPPING_TABLE: PreOpDrugRuleRow[] = [
  {
    categoryOrAgent: 'Sarımsak (Garlic - Bitkisel)',
    examples: 'Sarımsak ekstresi / kapsülü',
    stopTimingOrRule: 'Ameliyattan 7 GÜN önce kesilir',
    clinicalReason: 'Trombosit agregasyonunu inhibe eder, intraoperatif/postoperatif kanama riskini artırır.'
  },
  {
    categoryOrAgent: 'St. John’s Wort (Sarı Kantaron)',
    examples: 'Hypericum perforatum',
    stopTimingOrRule: 'Ameliyattan 5 GÜN önce kesilir',
    clinicalReason: 'Sitokrom P450 enzimlerini indükleyerek anestezik ve diğer ilaçların metabolizmasını hızlandırır.'
  },
  {
    categoryOrAgent: 'Gingko Biloba (Bitkisel)',
    examples: 'Gingko yaprak ekstresi',
    stopTimingOrRule: 'Ameliyattan 36 SAAT önce kesilir',
    clinicalReason: 'PAF (trombosit aktive edici faktör) inhibisyonu ile kanama riskini artırır.'
  },
  {
    categoryOrAgent: 'Ginseng (Bitkisel)',
    examples: 'Panax ginseng',
    stopTimingOrRule: 'Ameliyattan 24 SAAT önce kesilir',
    clinicalReason: 'Hipoglisemi ve pıhtılaşma bozukluğu / kanama riskine yol açar.'
  },
  {
    categoryOrAgent: 'NSAİİ (Non-Steroid Antiinflamatuarlar)',
    examples: 'İbuprofen, Deksketoprofen, Naproksen',
    stopTimingOrRule: 'Ameliyattan 48 SAAT (2 gün) önce kesilir',
    clinicalReason: 'COX-1 inhibisyonu ile geçici trombosit fonksiyon bozukluğu ve kanama riski.'
  },
  {
    categoryOrAgent: 'Antiagreganlar (ADP Reseptör Blokörleri)',
    examples: 'Klopidogrel (Plavix/Klogel), Tikagrelor',
    stopTimingOrRule: 'Ameliyattan 5 GÜN önce kesilir (Prasugrel 7 GÜN önce)',
    clinicalReason: 'Trombositleri irreversibl bloke eder; gerekirse DMAH (Clexane) ile köprüleme yapılır.'
  },
  {
    categoryOrAgent: 'Asetilsalisilik Asit (Aspirin / Coraspin)',
    examples: 'Coraspin 100 mg, Ecopirin',
    stopTimingOrRule: 'Genel cerrahide 5–7 GÜN önce kesilir (CABG’de ATACAS çalışmasına göre devam edilebilir / post-op ilk 6–24 saatte başlanır)',
    clinicalReason: 'Trombosit ömrü 8–10 gündür; COX-1 inhibisyonu yapar.'
  },
  {
    categoryOrAgent: 'Oral Antikoagülan (Varfarin / Coumadin)',
    examples: 'Varfarin sodyum',
    stopTimingOrRule: 'Ameliyattan 4–5 GÜN önce kesilir (Hedef INR < 1.5)',
    clinicalReason: 'K vitamini bağımlı pıhtılaşma faktörlerini (II, VII, IX, X) baskılar; DMAH ile köprülenir.'
  },
  {
    categoryOrAgent: 'DMAH (Düşük Molekül Ağırlıklı Heparin)',
    examples: 'Enoksaparin (Clexane / Oksapar)',
    stopTimingOrRule: 'Son doz ameliyattan 12–24 SAAT önce kesilir',
    clinicalReason: 'Faktör Xa inhibisyonu; spinal/epidural hematom ve cerrahi kanama riskini önlemek için.'
  },
  {
    categoryOrAgent: 'MAO İnhibitörleri (Antidepresan)',
    examples: 'Moklobemid, Fenelzin',
    stopTimingOrRule: 'Ameliyattan 2–3 HAFTA önce kesilir',
    clinicalReason: 'Sempatomimetikler ve opioidlerle (özellikle Meperidin/Petidin) ölümcül hipertansif kriz ve serotonin sendromu yapar!'
  },
  {
    categoryOrAgent: 'Lityum (Duygudurum Dengeleyici)',
    examples: 'Lithuril',
    stopTimingOrRule: 'Ameliyattan 1 HAFTA önce kesilir',
    clinicalReason: 'Kas gevşeticilerin etkisini uzatır, sıvı-elektrolit dengesizliği ve nefrotoksisite riski taşır.'
  },
  {
    categoryOrAgent: 'PDE-5 İnhibitörleri',
    examples: 'Sildenafil, Tadalafil',
    stopTimingOrRule: 'Ameliyattan 24 SAAT önce kesilir',
    clinicalReason: 'Nitratlar (Trinity/Nitrogliserin) ve anesteziklerle birleştiğinde yaşamı tehdit eden dirençli hipotansiyon yapar.'
  },
  {
    categoryOrAgent: 'Oral Antidiyabetikler (Özellikle Metformin)',
    examples: 'Diaformin (Metformin)',
    stopTimingOrRule: 'Metformin ameliyattan 24–48 SAAT önce kesilir; diğer OAD’ler ameliyat sabahı kesilir',
    clinicalReason: 'Anestezi ve doku hipoksisi altında ölümcül Laktik Asidoz riski; kan şekeri kristalize insülin (Actrapid) ile (108–180 mg/dL) yönetilir.'
  },
  {
    categoryOrAgent: 'KESİLMEYEN (Ameliyat Sabahı Devam Eden) İlaçlar',
    examples: 'Levotiron (Tiroid), Beta-bloker (Saneloc), Statin (Pratin), Astım İnhalerleri, Antikonvülsanlar (Epilepsi)',
    stopTimingOrRule: 'KESİLMEZ! Ameliyat sabahı az miktar (1 yudum) su ile içilir',
    clinicalReason: 'Kesilmeleri rebound taşikardi, tiroid dengesizliği, bronkospazm veya nöbet tetikleyebilir.'
  }
];

export interface OrthopedicNvtRow {
  parameter: string;
  assessmentMethod: string;
  normalFinding: string;
  abnormalInterpretation: string;
}

export const ORTHOPEDIC_NVT_PARAMETERS_TABLE: OrthopedicNvtRow[] = [
  {
    parameter: '1. Cilt Rengi',
    assessmentMethod: 'Her iki ekstremite parmak uçları ve tırnak yatakları karşılaştırmalı gözlenir.',
    normalFinding: 'Pembe / doğal cilt rengi',
    abnormalInterpretation: 'Soluk, beyaz veya kül rengi = ARTERİYEL YETERSİZLİK; Kırmızı, mor veya siyanotik = VENÖZ DÖNÜŞ BOZUKLUĞU (Venöz staz).'
  },
  {
    parameter: '2. Cilt Isısı',
    assessmentMethod: 'Hemşire elinin DORSAL (sırt) yüzü ile simetrik olarak her iki ekstremiteyi kontrol eder.',
    normalFinding: 'Sıcak ve iki ekstremite eşit',
    abnormalInterpretation: 'Soğuk ekstremite = ARTERİYEL TIKANIKLIK; Aşırı sıcak ekstremite = VENÖZ GÖLLENME veya ENFEKSİYON / DVT.'
  },
  {
    parameter: '3. Kapiller Dolum Süresi',
    assessmentMethod: 'El veya ayak tırnak yatağına 5 sn basılıp bırakılır, rengin pembeleşmesi saniye olarak sayılır.',
    normalFinding: '3–5 saniye içinde (gençlerde <2–3 sn) normale döner',
    abnormalInterpretation: '>5 saniye uzamış kapiller dolum = ARTERİYEL PERFÜZYON BOZUKLUĞU / Kompartman Sendromu.'
  },
  {
    parameter: '4. Periferik Nabızlar',
    assessmentMethod: 'Üstte radial/ulnar, altta dorsalis pedis ve tibialis posterior nabızları simetrik palpe edilir.',
    normalFinding: 'Dolgun, düzenli ve iki taraflı eşit (+2/+3)',
    abnormalInterpretation: 'Zayıflamış veya alınamayan nabız (Pulselessness) = ARTERİYEL OKLÜZYON veya Kompartman Sendromu GEÇ BULGUSU!'
  },
  {
    parameter: '5. Ödem',
    assessmentMethod: 'Ekstremite çevresi mezura ile ölçülür, alçı/bandaj kenarlarının cildi sıkıştırması (+1 / +4) değerlendirilir.',
    normalFinding: 'Minimal veya ödem yok, alçı kenarından 1 parmak rahat geçer',
    abnormalInterpretation: 'Artan gergin/sert ödem = VENÖZ STAZ ve KOMPARTMAN İÇİ BASINÇ ARTIŞI.'
  },
  {
    parameter: '6. Ağrı (Pain)',
    assessmentMethod: 'VAS (0–10) ile değerlendirilir; özellikle parmakların PASİF GERİLMESİ sırasında ağrı sorulur.',
    normalFinding: 'Analjezik ve elevasyonla azalan beklenen cerrahi ağrı',
    abnormalInterpretation: 'Pasif germe ile şiddetlenen ve narkotik analjeziklere (Petidin/Tramadol) yanıt vermeyen ağrı = KOMPARTMAN SENDROMUNUN EN ERKEN BELİRTİSİ!'
  },
  {
    parameter: '7. Duyu / His (Sensation)',
    assessmentMethod: 'Parmak aralarına ve dermatom alanlarına hafif dokunularak uyuşma/karıncalanma sorgulanır.',
    normalFinding: 'Tam duyu, uyuşma/karıncalanma yok',
    abnormalInterpretation: 'Parestezi (yanma, iğnelenme, karıncalanma) = SİNİR BASISI ve Kompartman Sendromu ERKEN BULGUSU (Peroneal sinir: 1-2. ayak parmağı arası).'
  },
  {
    parameter: '8. Motor Fonksiyon / Hareket',
    assessmentMethod: 'Hastadan el/ayak parmaklarını aktif olarak fleksiyona ve ekstansiyona getirmesi istenir.',
    normalFinding: 'Tam aktif hareket açıklığı',
    abnormalInterpretation: 'Paralizi (hareket kaybı) = İleri sinir hasarı. Peroneal sinir basısı -> DÜŞÜK AYak (Foot drop); Radial sinir -> DÜŞÜK EL; Ulnar sinir -> PENÇE EL; Median sinir -> EBE ELİ.'
  }
];

export const PRESENTATION_MODULES: PresentationModule[] = [
  // ============================================================================
  // SUNUM 1: TİROİDEKTOMİ VAKA SUNUMU (Ç.E. VAKASI)
  // ============================================================================
  {
    id: 'sunum-tiroid',
    title: '1. Tiroid Ameliyatı Geçiren Hastanın Hemşirelik Bakımı (Total Tiroidektomi & MNG)',
    courseCode: 'HEF 4119 Hemşirelikte Bakım Yönetimi',
    instructor: 'Cerrahi Hastalıkları Hemşireliği A.D.',
    categoryId: 'genel_cerrahi',
    examPeriod: 'vize',
    patientCase:
      'Hasta Ç.E. (58 yaş, Kadın, Evli, İlkokul mezunu, Boy: 160 cm, Kilo: 80 kg, BKİ: 31.2 Obez): 15 yıldır Hipotiroidizm (Levotiron 100 mcg 1x1/2 PO) ve Multinodüler Guatr (MNG) tanısı mevcut. Son 2 aydır katı gıdaları yutmada güçlük, nefes darlığı, boyunda şişlik ve İİAB (İnce İğne Aspirasyon Biyopsisi) sonucunda malignite şüphesi nedeniyle Total Tiroidektomi + 1 adet Hemovac dren uygulandı. Pre-op KB: 120/70 mmHg, Nabız: 78/dk, Ateş: 36.5°C, SpO2: %98. Post-op 1. gün Hemovac drenaj: 75 ml hemorajik; 2. gün: 40 ml seröz gelmesi üzerine dren çekildi.',
    keyHighlights: [
      'Tiroid Anatomisi & Fizyolojisi: Boynun ön tarafında 5–6. trakeal halka üzerinde kelebek şeklinde (sağ-sol lob ve isthmus) yer alır; arka yüzünde kalsiyum dengesini sağlayan 4 adet Paratiroid bezi ve ses tellerini uyaran Rekürren Laringeal Sinir (RLS) bulunur. Foliküler hücreler T3 (DIT+MIT) ve T4 (DIT+DIT) salgılar; Parafoliküler (C) hücreler Kalsitonin salgılar (kandan kemiğe kalsiyum geçişini artırarak kan kalsiyumunu düşürür).',
      'Multinodüler Guatr (MNG) & Endikasyonlar: Yetersiz iyot alımı veya hipotiroidizm sonucu aşırı TSH uyarısıyla tiroid bezinin büyümesi ve çok sayıda nodül oluşmasıdır. Trakea/özofagus basısı (dispne, disfaji), hipertiroidi, kozmetik nedenler ve malignite şüphesinde Total/Subtotal Tiroidektomi uygulanır.',
      'Pre-op Açlık Kuralı (ESA Kılavuzu - Kanıt 1++ A): Yetişkin ve çocuklar elektif cerrahiden 2 saat öncesine kadar berrak sıvı (su, posasız meyve suyu, açık çay), 6 saat öncesine kadar hafif katı gıda alabilir. Pre-op karbonhidrattan zengin sıvı alımı post-op insülin direncini, açlık/susuzluk hissini ve anksiyeteyi azaltır.',
      'Hemovac Dren Takibi: Negatif basınçlı (akordeon hazneli) kapalı drenaj sistemidir. İlk 2 saatlik drenaj 100–300 cc’den, ilk 24 saatte 500 cc’den fazla olmamalıdır. 24 saatlik gelen miktar 30 cc’nin altına düştüğünde çekilmesi önerilir.',
      'Hipokalsemi ve Tetani Tanılama: Paratiroid bezlerinin travması/ödemi veya çıkarılması sonucu serum Ca <8.5 mg/dL düşer (en sık post-op 24–72. saatte). İlk belirti: Ağız çevresi (perioral), el ve ayak parmak uçlarında uyuşma/karıncalanma (parestezi). Chvostek Bulgusu (fasiyal sinire vurmakla yüz kaslarında seğirme; sağlıklı bireylerin %10–25’inde pozitif olabildiği için pre-op dönemde de değerlendirilip bazal kayıt alınmalıdır!) ve Trousseau Bulgusu (tansiyon manşonu >200 mmHg veya SKB üstünde 3 dk şişirildiğinde karpal/ebe eli spazmı). EKG’de QT uzaması ve ventriküler fibrilasyon riski vardır. Pre-op D vitamini <30 ng/dl olanlarda hipokalsemi riski yüksektir.',
      'Tiroid Krizi (Fırtınası / Tirotoksik Kriz): Ötiroid hale getirilmeden ameliyata alınan hipertiroidili hastalarda cerrahi stresle kana aşırı T3/T4 salınması sonucu post-op ilk 6–18 saatte gelişir. İlk ve en önemli bulgusu YÜKSEK ATEŞ (>38.5–41°C), şiddetli taşikardi (>130–140/dk), ajitasyon, deliryum ve kalp yetmezliğidir. Tedavide: Oksijen, soğutucu battaniye, Asetaminofen/Parasetamol (Aspirin serbest T3/T4’ü artırdığı için KESİNLİKLE KONTRENDİKEDİR!), Beta-bloker (Propranolol), Antitiroid ilaçlar (PTU/Metimazol), İyot solüsyonu ve Deksametazon verilir.',
      'Evde Bakım & Taburculuk Beslenme Kuralları: Öğünlerde kalsiyumdan zengin (yoğurt, peynir, süt, fındık, ceviz) gıdalar yer almalı; DEMİR (kuru üzüm, yumurta, kırmızı et) ve FOSFAT (et, muz, gazlı içecekler) kalsiyum emilimini azalttığı için kalsiyumlu besinlerle aynı öğünde/anda tüketilmemelidir. TSH düzeyi stabil olana kadar 1–2 ayda bir, sonra yıllık kontrol edilir.'
    ],
    criticalExamPearls: [
      'Sık sık yutkunma hissi + boyunda gerginlik + stridor = Tiroidektomi sonrası iç kanama / hematom belirtisidir! Pansumanın üstü temiz görünse bile kan yerçekimiyle boyun yanlarından ENSEYE ve YASTIĞA sızabileceği için hemşire elini hastanın ensesine/boyun arkasına koyarak kontrol etmelidir.',
      'Yatak başında ilk 48 saat mutlaka steril TRAKEOSTOMİ SETİ, oksijen, aspiratör ve %10 KALSİYUM GLUKONAT ampul bulundurulmalıdır.',
      'Laringeal sinir hasarı / Larenks ödemi kontrolü: İlk 6 saatte 2 saatte bir hasta konuşturularak seste kabalaşma, boğukluk ve özellikle tiz ses olan "i" harfinin çıkarılıp çıkarılamadığı değerlendirilir (Bilateral rekürren sinir hasarında vokal kordlar orta hatta kapanır -> akut asfiksi -> acil trakeostomi!).'
    ],
    nursingDiagnoses: [
      'Yapılacak Ameliyata İlişkin Bilgi Eksikliği ve Anksiyete',
      'Ameliyat Olmasına Bağlı Kanama ve Boyun Hematomu Riski',
      'Akut Solunum Yolu Tıkanıklığına Bağlı Solunum Güçlüğü Riski (Larenks Ödemi / Hematom)',
      'Ameliyatta Rekürren / Süperior Laringeal Sinir Hasarı Nedeniyle Ses Kısıklığı Riski',
      'Paratiroid Hasarına Bağlı Akut Hipokalsemi (Tetani) Gelişme Riski',
      'İnsizyona Bağlı Boyun Bölgesinde Gerginlik ve Akut Ağrı',
      'Tiroid Krizi (Fırtınası) Gelişme Riski'
    ],
    drugs: [
      {
        name: 'Levotiron 100 mcg PO',
        activeIngredient: 'Levotiroksin sodyum',
        group: 'Tiroid Hormonu (Sentetik T4)',
        indication: 'Hipotiroidizm ve Total Tiroidektomi sonrası ömür boyu hormon replasmanı',
        mechanism: 'Dışarıdan sentetik T4 hormonu sağlayarak dokularda T3’e dönüşür ve TSH düzeyini dengeler.',
        sideEffects: 'Aşırı dozda taşikardi, çarpıntı, titreme, kilo kaybı, uykusuzluk, anjina (iyatrojenik hipertiroidi)',
        perioperativeRule: 'Kesilmez! Ameliyat sabahı da az su ile içilir. Taburculukta her sabah kahvaltıdan 30–60 dk önce aç karnına alınır; kalsiyum ve demir ilaçlarıyla arasında en az 4 saat bırakılır.'
      },
      {
        name: 'Metpamit 3x10 mg IV',
        activeIngredient: 'Metoklopramid HCl',
        group: 'Antiemetik / Prokinetik (Dopamin D2 Antagonisti)',
        indication: 'Postoperatif bulantı ve kusmanın (PONV) önlenmesi ve tedavisi',
        mechanism: 'Kemoreseptör tetikleyici zondaki (CTZ) dopamin reseptörlerini baskılar, alt özofagus sfinkter tonusunu artırır ve mide boşalmasını hızlandırır.',
        sideEffects: 'Uyuşukluk, baş ağrısı, ağız kuruluğu; yüksek doz/hızlı IV uygulamada ekstrapiramidal semptomlar (akut distoni, tortikolis, okulogirik kriz)',
        perioperativeRule: 'Tiroidektomi sonrası öğürme ve kusma dikiş hattında kanamayı tetikleyeceği için PONV profilaksisinde yavaş IV uygulanır.'
      },
      {
        name: 'Novalgine 3x1 Amp (2 cc / 1000 mg) IV',
        activeIngredient: 'Metamizol sodyum (Dipiron)',
        group: 'Pirazolon Türevi Non-Opioid Analjezik & Antipiretik',
        indication: 'Cerrahi sonrası akut şiddetli ağrı ve yüksek ateş',
        mechanism: 'Santral (omurilik ve periakuaduktal gri madde) ve periferik prostaglandin sentezini inhibe ederek güçlü analjezik, antipiretik ve spazmolitik etki gösterir.',
        sideEffects: 'Hızlı IV uygulamada ani ve şiddetli hipotansiyon, agranülositoz (lökopeni), trombositopeni, anafilaksi',
        perioperativeRule: 'Yavaş IV infüzyonla (100 ml SF içinde) uygulanır, uygulama öncesi ve sonrası kan basıncı izlenir.'
      },
      {
        name: 'Nexium 1x40 mg IV Flakon',
        activeIngredient: 'Esomeprazol sodyum',
        group: 'Proton Pompası İnhibitörü (PPİ)',
        indication: 'Cerrahi stres ülseri profilaksisi, GÖRH ve NSAİİ ilişkili gastrik mukoza korunması',
        mechanism: 'Mide paryetal hücrelerinde H+/K+-ATPaz enzimini (proton pompasını) irreversibl inhibe ederek mide asit salgısını baskılar.',
        sideEffects: 'Baş ağrısı, diyare/konstipasyon, abdominal gaz, uzun kullanımda B12 ve kalsiyum/magnezyum emilim azalması',
        perioperativeRule: 'Perioperatif dönemde günde 1 kez IV uygulanır.'
      }
    ],
    detailedSections: [
      {
        heading: 'A. Tiroid ve Paratiroid Anatomisi, Fizyolojisi ve Cerrahi Tipleri',
        bullets: [
          'Tiroid bezi boynun ön-alt kısmında, 5. ve 6. trakeal halkaların önünde yer alır, yaklaşık 15–25 gram ağırlığındadır ve vücutta kanlanması en yüksek organlardan biridir (bu nedenle tiroidektominin en tehlikeli erken komplikasyonu kanama ve boyun hematomudur).',
          'Tiroid hormonu sentezi için İYOT ve TİROZİN aminoasidi gerekir: MIT + DIT = T3 (Triiyodotironin - dokularda daha aktif), DIT + DIT = T4 (Tiroksin - kanda daha fazla bulunur). Parafoliküler C hücreleri ise Kalsitonin salgılayarak osteoklastları baskılar ve kan kalsiyumunu düşürür.',
          'Paratiroid bezleri (4 adet) tiroidin arka kapsülüne yapışıktır ve Parathormon (PTH) salgılar. PTH; kemikten kana Ca++ geçişini, böbreklerden Ca++ geri emilimini (fosfat atılımını) ve D vitamini aracılığıyla bağırsaklardan Ca++ emilimini artırarak serum kalsiyumunu (8.5–10.5 mg/dL) yükseltir.',
          'Sinir Komşulukları: 1) Rekürren Laringeal Sinir (RLS): Vokal kordların abduksiyon ve adduksiyonunu sağlar. Tek taraflı hasarında ses kısıklığı/boğuk ses; çift taraflı (bilateral) hasarında ise vokal kordlar orta hatta kapanarak AKUT SOLUNUM YOLU OBSTRÜKSİYONU (stridor, asfiksi) gelişir! 2) Süperior Laringeal Sinir (Dış Dalı): Krikotiroid kası uyarır; hasarında hasta tiz sesleri ("i" sesini) çıkaramaz, konuşurken çabuk yorulur.'
        ]
      },
      {
        heading: 'B. Hasta Ç.E. Vakası Pre-Op Hazırlık, ESA Açlık Kılavuzu ve İlaç Yönetimi',
        bullets: [
          'Hasta Ç.E. (58 yaş, Kadın, BKİ: 31.2 kg/m² Obez): 15 yıldır Hipotiroidizm ve MNG tanılı. Ameliyat öncesi tiroid fonksiyon testleri (TSH, sT3, sT4) kontrol edilerek hastanın ÖTİROİD durumda olması sağlanır (hipertiroidik hasta ötiroid olmadan ameliyata alınırsa Tiroid Fırtınası gelişir!).',
          'Pre-op değerlendirmede Chvostek bulgusu, ses kalitesi ve kalsiyum/D vitamini düzeyleri ameliyat öncesinde bakılarak bazal değer olarak kaydedilir (Sağlıklı insanların %10–25’inde Chvostek zaten pozitif olabildiği için post-op farkı anlamak adına pre-op kayıt şarttır).',
          'Avrupa Anesteziyoloji Derneği (ESA) Pre-Op Açlık Kılavuzu (Kanıt Düzeyi 1++ A): Gece yarısından itibaren aç bırakma uygulaması terk edilmiştir! Elektif cerrahiden 2 saat öncesine kadar berrak sıvılar (su, posasız elma suyu, açık çay) ve 6 saat öncesine kadar hafif katı gıdalar verilebilir.',
          'Derin Ven Trombozu (DVT) Profilaksisi: Hasta Ç.E. 58 yaşında ve obez (BKİ: 31.2) olduğu için ameliyat sabahı diz altı/kasık boyu anti-embolik çorap giydirilir ve yatak içi aktif/pasif ayak bileği (dorsifleksiyon-plantar fleksiyon) egzersizleri öğretilir.'
        ]
      },
      {
        heading: 'C. Post-Op İlk 24 Saat İzlem Sıklığı, Pozisyon ve Hemovac Dren Yönetimi',
        bullets: [
          'Yaşam Bulguları İzlem Sıklığı: Hasta servise geldiğinde ilk 1 saat 15 dakikada bir, ikinci 1 saat 30 dakikada bir, sonraki 4 saat saatte bir, ardından 4 saatte bir yaşam bulguları (KB, Nabız, Solunum, SpO2, Ateş) izlenir.',
          'Pozisyon ve Boyun Desteği: Venöz dönüşü kolaylaştırarak larenks/boyun ödemini azaltmak için bilinci açılır açılmaz SEMİ-FOWLER (30–45°) pozisyonu verilir. İnsizyon hattında gerginliği önlemek için baş-boyun yanlardan yastık veya kum torbasıyla desteklenir; boynun HİPEREKSTANSİYONUNDAN (arkaya bükülmesinden) ve ani rotasyonundan kaçınılır. Hasta yataktan kalkarken elleriyle ensesini destekleyerek kalkmalıdır.',
          'Kanama ve Hematom Kontrolü: İlk 24 saat kanama açısından en kritik dönemdir. Pansumanın üst yüzeyi, boyun çevresi ve özellikle ENSE / YASTIK bölgesi sızıntı açısından kontrol edilir. Hastada sık yutkunma, boğulma hissi, boyunda şişlik ve stridor gelişirse hematom trakeaya bası yapıyor demektir -> acil hekime bildirilir.',
          'Hemovac Dren Bakımı: Drenin akordeon haznesi sıkıştırılarak negatif basınçta tutulur, boyun seviyesinin altında tespit edilir. İlk 2 saatte >100–300 cc veya 24 saatte >500 cc parlak kırmızı drenaj aktif kanama göstergesidir. Günlük drenaj <30 cc seröz olduğunda hekim istemiyle çekilir.',
          'Ağrı, Bulantı ve İlk Beslenme: Boğaz ağrısı ve yutma güçlüğü için soğuk buhar/nemlendirilmiş O2 uygulanır; oral alım başladığında önce soğuk sıvılar ve yumuşak gıdalar tercih edilir (boğaz ödemini azaltır).'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '1. Akut Solunum Yolu Tıkanıklığına Bağlı Solunum Güçlüğü Riski',
        causeAndSigns: 'Entübasyon travması, larenks ödemi, boyun hematomu veya bilateral rekürren laringeal sinir hasarı.',
        targetOutcome: 'Hastanın solunum hızının 12–20/dk, SpO2 >%95 olması, stridor ve dispne gelişmemesi.',
        interventions: [
          'Hastaya Semi-Fowler (30–45°) pozisyon verilir, baş-boyun nötral hizada desteklenir.',
          'Yatak başında steril trakeostomi tepsisi, entübasyon seti, çalışır durumda aspiratör ve oksijen sistemi hazır bulundurulur.',
          'Solunum sayısı, derinliği, SpO2 ve stridor (ıslık sesi) varlığı yakından izlenir; soğuk buhar / nemlendirilmiş oksijen uygulanır.',
          'Hematom basısına bağlı akut asfiksi gelişirse hekimle birlikte dikiş/klipslerin yatak başında açılması ve acil hava yolu açılması sağlanır.'
        ]
      },
      {
        diagnosis: '2. Ameliyat Olmasına Bağlı Kanama Riski',
        causeAndSigns: 'Tiroid bezinin yoğun vasküler yapısı, ligatürlerin açılması veya post-op öğürme/ıkınma ile venöz basınç artışı.',
        targetOutcome: 'Vital bulguların stabil kalması (KB 120/70 mmHg, Nabız <100/dk), Hemovac drenajın normal sınırlarda olması.',
        interventions: [
          'İlk 2 saat 15 dk’da bir yaşam bulguları (taşikardi ve hipotansiyon) ve boyun çevresi şişlik kontrol edilir.',
          'Pansumanın sadece ön yüzüne değil, kanın arkaya sızabileceği düşünülerek ense altına ve yastığa el ile bakılır.',
          'Hastada sık yutkunma, boğazda dolgunluk ve pansumanda parlak kırmızı kanama izlenir.',
          'Hemovac drenin negatif basıncı korunur; ilk 2 saatte >100–300 ml drenaj olursa derhal cerraha haber verilir.',
          'Kanamayı tetikleyebilecek kusma/öğürmeyi önlemek için istemlenen antiemetik (Metpamit 3x10 mg IV) zamanında uygulanır.'
        ]
      },
      {
        diagnosis: '3. Paratiroid Bezlerinin Etkilenmesine Bağlı Hipokalsemi Gelişme Riski',
        causeAndSigns: 'Cerrahi sırasında paratiroid bezlerinin ödemi, kanlanmasının bozulması veya yanlışlıkla çıkarılması.',
        targetOutcome: 'Serum Ca++ düzeyinin 8.5–10.5 mg/dL arasında olması, parestezi ve tetani gelişmemesi.',
        interventions: [
          'Ağız çevresinde (perioral), el ve ayak parmak uçlarında uyuşma, karıncalanma ve kas krampları sorgulanır.',
          'Chvostek (fasiyal sinir perküsyonu) ve Trousseau (manşon testi) bulguları her şiftte değerlendirilir.',
          'Yatak başında acil kullanım için %10 Kalsiyum Glukonat ampul hazır bulundurulur; tetani gelişirse EKG monitörizasyonu altında yavaş IV uygulanır.',
          'Serum kalsiyum, fosfor, magnezyum ve PTH düzeyleri takip edilir.'
        ]
      },
      {
        diagnosis: '4. Laringeal Sinir Hasarı Nedeniyle Ses Kısıklığı / Sözel İletişimde Bozulma Riski',
        causeAndSigns: 'Rekürren veya süperior laringeal sinirin cerrahi sırasında gerilmesi, ödemi veya hasarı.',
        targetOutcome: 'Hastanın ses tonunun korunması, "i" harfini rahat çıkarabilmesi ve aspirasyon gelişmemesi.',
        interventions: [
          'Ameliyat sonrası ilk 6 saatte 2 saatte bir hasta kısa cümlelerle konuşturularak ses tonu, kabalaşma ve "i" sesi kontrol edilir.',
          'Hastaya ameliyat sonrası ilk günlerde sesini dinlendirmesi, fısıltıyla veya bağırarak konuşmaması açıklanır.',
          'Cerrahi ödem kaynaklı geçici ses kısıklığının birkaç gün - hafta içinde düzeleceği konusunda hasta rahatlatılır.'
        ]
      }
    ],
    dischargeEducation: [
      'İlaç Eğitimi (Levotiron): Total tiroidektomi sonrası ömür boyu her sabah kahvaltıdan 30–60 dakika önce AÇ KARNINA su ile alınmalıdır. Kalsiyum, demir ve mide koruyucu ilaçlarla arasında en az 4 saat bırakılmalıdır.',
      'Beslenme Eğitimi (Kalsiyum - Demir/Fosfat Kuralı): Diyette süt, yoğurt, peynir, fındık, ceviz gibi kalsiyumdan zengin besinler yer almalıdır. Ancak DEMİR (kuru üzüm, yumurta, kırmızı et) ve FOSFAT (et, muz) içeren besinler bağırsaktan kalsiyum emilimini azalttığı için kalsiyumlu gıdalarla aynı öğünde alınmamalıdır.',
      'Boyun Egzersizleri ve Yara Bakımı: Post-op 1. günden itibaren başın aşırı hiperekstansiyonundan kaçınarak hafif boyun ROM egzersizleri (sağa-sola bakma, başı hafif öne eğme) yapılır. İnsizyon hattı güneş ışığından (hiperpigmentasyon olmaması için en az 6 ay) korunmalıdır.',
      'Acil Başvuru Belirtileri: Ağız çevresi ve parmaklarda uyuşma/kasılma (hipokalsemi), boyunda ani şişlik/nefes darlığı, yara yerinde kızarıklık/pürülan akıntı ve >38°C ateş olduğunda derhal hastaneye başvurulmalıdır.'
    ]
  },

  // ============================================================================
  // SUNUM 2: GÖĞÜS CERRAHİSİ VAKA SUNUMU (A.G.S. VAKASI - VATS WEDGE REZEKSİYON)
  // ============================================================================
  {
    id: 'sunum-gogus',
    title: '2. Göğüs Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (VATS, Wedge Rezeksiyon & Göğüs Tüpü)',
    courseCode: 'HEF 4090 / Göğüs Kalp Damar Cerrahisi Servisi',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer (Hazırlayan: Mukaddes Güngör)',
    categoryId: 'genel_cerrahi',
    examPeriod: 'vize',
    patientCase:
      'Hasta A.G.S. (59 yaş, Kadın, Ev hanımı, Boy: 158 cm, Kilo: 89.7 kg, BKİ: 35.9 Obez, 40 paket/yıl sigara öyküsü - 1.5 ay önce bırakmış): Kronik hastalıkları: Tip 2 DM (Diaformin 1000 mg), Hipertansiyon (Tensart 16 mg, Norvasc 10 mg), Hiperlipidemi (Pratin 4 mg), Depresyon (Desyrel 50 mg, Zedprex 20 mg). Sağ akciğer alt lob süperiorda 13x10 mm ve üst lob posteriorda 9 mm nodül saptanması üzerine VATS (Video Yardımlı Torakoskopik Cerrahi) ile Sağ Wedge Rezeksiyon + 1 adet 32F Toraks Dreni (Göğüs Tüpü) uygulandı. Post-op 1. gün SpO2: %88 (oda havasında), Solunum: 21–26/dk (takipneik), Nabız: 88/dk, KB: 140/80 mmHg, Kan Şekeri: 188 mg/dL, Göğüs tüpü drenajı: 125 cc seröhemorajik, VAS Ağrı: 5.',
    keyHighlights: [
      'Torakotomi vs. VATS Karşılaştırması: Torakotomi kaburgaların ekartörle açıldığı büyük kesi iken, VATS 1–3 cm’lik 1–3 port kesisinden kamera ile yapılan minimal invaziv cerrahidir. VATS’ta kaburga ekartörü kullanılmadığı için interkostal sinir hasarı ve post-op ağrı çok daha azdır, solunum fonksiyonları korunur ve hastanede kalış süresi kısadır.',
      'Akciğer Rezeksiyon Tipleri: 1) Wedge (Kama) Rezeksiyon: Akciğer periferindeki küçük bir lezyonun kama şeklinde anatomik olmayan çıkarılması. 2) Segmentektomi: Bir bronkopulmoner segmentin çıkarılması. 3) Lobektomi: Bir akciğer lobunun tamamının çıkarılması (Erken evre KHDAK cerrahisinde altın standarttır). 4) Pnömonektomi: Bir akciğerin tamamının çıkarılması (Pnömonektomide genellikle göğüs tüpü takılmaz veya klempli tutulur; hasta sağlam akciğer üzerine yatırılmaz, opere taraf üzerine veya sırtüstü yatırılır!).',
      'Akciğer Cerrahisi ERAS Kılavuzu Önerileri (Batchelor ve ark. 2019): 1) Sigara ameliyattan en az 4 hafta önce bırakılmalıdır (Kanıt: Yüksek / Öneri: Güçlü). 2) Pre-op açlık: 2 saat berrak sıvı, 6 saat katı gıda; karbonhidrat yüklemesi yapılmalıdır (Güçlü). 3) Tüy temizliğinde elektrikli tıraş makinesi ve cilt antisepsisinde Klorheksidin-Alkol povidon-iyota tercih edilir (Yüksek/Güçlü). 4) IV antibiyotik profilaksisi kesiden <=60 dk önce yapılır (Yüksek/Güçlü).',
      'Post-Op ERAS Göğüs Tüpü ve Mobilizasyon Kuralları: 1) İlk 24 saat içinde erken mobilizasyon sağlanmalıdır (Güçlü). 2) Göğüs tüpüne rutin harici (dış) negatif suksiyon uygulanmasından kaçınılmalıdır (Güçlü). 3) Karar vermedeki değişkenliği azalttığı ve mobilizasyonu kolaylaştırdığı için dijital drenaj sistemleri ve çift tüp yerine TEK GÖĞÜS TÜPÜ kullanılmalıdır (Güçlü). 4) Torasik epidural analjezi bulunmayan hastalarda sadece idrar izlemi için rutin transüretral Foley sonda takılmamalıdır (Güçlü).',
      'Voldyne (Teşvik / İnsentif Spirometre) Kanıtı (Liang ve ark. 2024 RKÇ Meta-analizi): Ameliyattan 3–7 gün önce başlanıp post-op 5 gün – 1 ay boyunca saatte 5–10 kez uygulandığında postoperatif pulmoner komplikasyonları (atelektazi, pnömoni) ve yatış süresini anlamlı derecede azaltır.',
      'Göğüs Tüpü Takip Sıklığı ve Aktif Kanama Sınırı: Drenaj miktarı ve niteliği ilk 2 saat 15 dakikada bir, sonraki 2 saat 30 dakikada bir, ilk 24 saat saatlik izlenir. Saatte >100–200 ml parlak kırmızı drenaj aktif kanama (hemotoraks) uyarısıdır.',
      'Taburculukta Akciğer Cerrahisine Özel Diyet Kuralı: Doku iyileşmesi için 1–1.5 g/kg/gün yüksek protein, ödemi önlemek için tuzdan fakir ve KARBONHİDRATTAN FAKİR, YAĞDAN ZENGİN (enerjinin yarısı yağdan) diyet verilir! Çünkü karbonhidrat metabolizması (solunum katsayısı RQ=1.0) fazla CO2 üretimine yol açarak akciğerlerin ventilasyon yükünü artırır. Ayrıca diyaframa bası yapmaması için gaz yapıcı besinlerden kaçınılır ve az az, sık sık beslenilir.'
    ],
    criticalExamPearls: [
      'Sınav Sorusu İpucu: Göğüs cerrahisi hastasında neden karbonhidrat kısıtlanır? Cevap: Karbonhidratların yıkımı sonucunda yüksek miktarda karbondioksit (CO2) açığa çıkar ve bu durum solunum iş yükünü / dispneyi artırır.',
      'Su altı drenaj şişesinde su sütununun nefes alıp verirken inip çıkması (Tidaling / Salınım) normaldir; suyun altında SÜREKLİ FOKURDAMA (Bubbling) olması ise plevradan veya bağlantı yerlerinden HAVA KAÇAĞI olduğunu gösterir.',
      'Ameliyat tarafındaki omuzda "Donuk Omuz (Frozen Shoulder)" ve skolyoz gelişimini önlemek için post-op 1. günden itibaren ameliyat tarafı kol ve omuz ROM egzersizleri (saç tarama, elini başın arkasına götürme, duvara parmak tırmandırma) yaptırılır.'
    ],
    nursingDiagnoses: [
      'Etkisiz Solunum Örüntüsü (SpO2: %88, Solunum: 26/dk takipne, plevral kesi ağrısı)',
      'Kanama Riski ve Hemotoraks / Pnömotoraks / Hava Kaçağı / Cilt Altı Amfizem Riski',
      'Akut Ağrı (VAS: 5) ve Uyku Örüntüsünde Bozulma',
      'Enfeksiyon Riski, Atelektazi ve Pnömoni Riski',
      'Hiperglisemi Riski (Post-op Glukoz: 188 mg/dL, Tip 2 DM) ve Kan Basıncında Değişkenlik Riski',
      'Düşme Riski (İtaki: 11 Yüksek Risk), Anksiyete ve Taburculuk Bilgi Eksikliği'
    ],
    drugs: [
      {
        name: 'Tensart 16 mg PO',
        activeIngredient: 'Kandesartan sileksetil',
        group: 'Anjiyotensin II Reseptör Blokörü (ARB)',
        indication: 'Esansiyel hipertansiyon ve kalp yetmezliği',
        mechanism: 'AT1 reseptörlerini seçici bloke ederek vazokonstriksiyonu ve aldosteron salınımını engeller.',
        sideEffects: 'Hipotansiyon, baş dönmesi, hiperkalemi, böbrek fonksiyonlarında değişim',
        perioperativeRule: 'Kan basıncı kontrolü için hekim istemine göre değerlendirilir; potasyum ve KB izlenir.'
      },
      {
        name: 'Norvasc / Norlopin 10 mg PO',
        activeIngredient: 'Amlodipin besilat',
        group: 'Dihidropiridin Kalsiyum Kanal Blokörü',
        indication: 'Hipertansiyon ve koroner arter hastalığı',
        mechanism: 'Damar düz kas hücrelerine kalsiyum girişini engelleyerek periferik arteriyel vazodilatasyon yapar.',
        sideEffects: 'Pretibial / ayak bileği ödemi, baş ağrısı, flushing (yüzde kızarma), çarpıntı',
        perioperativeRule: 'Perioperatif hipertansiyonu önlemek için devam edilir.'
      },
      {
        name: 'Diaformin 1000 mg PO',
        activeIngredient: 'Metformin HCl',
        group: 'Biguanid Grubu Oral Antidiyabetik',
        indication: 'Tip 2 Diabetes Mellitus (özellikle obez hastalarda ilk tercih)',
        mechanism: 'Hepatik glukoz üretimini (glukoneogenez) azaltır ve kaslarda insülin duyarlılığını artırır.',
        sideEffects: 'Metalik tat, bulantı, diyare, B12 eksikliği; en tehlikelisi: LAKTİK ASİDOZ!',
        perioperativeRule: 'Doku hipoksisi ve böbrek perfüzyon azalmasıyla laktik asidoz yapabileceği için ameliyattan 24–48 saat önce KESİLİR; perioperatif dönemde insülin kullanılır.'
      },
      {
        name: 'Pratin 4 mg PO',
        activeIngredient: 'Pitavastatin kalsiyum',
        group: 'Statin (HMG-CoA Redüktaz İnhibitörü)',
        indication: 'Hiperlipidemi ve aterosklerotik plak stabilizasyonu',
        mechanism: 'Karaciğerde kolesterol biyosentezinin hız kısıtlayıcı enzimi olan HMG-CoA redüktazı inhibe eder.',
        sideEffects: 'Kas ağrısı (miyalji), karaciğer enzim (ALT/AST) yüksekliği, nadiren rabdomiyoliz',
        perioperativeRule: 'Perioperatif dönemde kesilmez, devam edilir.'
      },
      {
        name: 'Desyrel 50 mg PO & Zedprex 20 mg PO',
        activeIngredient: 'Trazodon HCl (Desyrel) / Fluoksetin HCl (Zedprex)',
        group: 'SARI / SSRI Antidepresan',
        indication: 'Majör depresyon, anksiyete ve uyku bozukluğu',
        mechanism: 'Santral sinir sisteminde serotonin geri alımını inhibe eder; Desyrel ayrıca H1 ve Alfa-1 blokajıyla uyku sağlar.',
        sideEffects: 'Sedasyon, ortostatik hipotansiyon, ağız kuruluğu, Tramadol/Meperidin ile birlikte serotonin sendromu riski',
        perioperativeRule: 'Yoksunluk gelişmemesi için devam edilir; ilk ayağa kalkışta ortostatik hipotansiyona dikkat edilir.'
      },
      {
        name: 'Mucinac 300 mg IV / Muconex PO',
        activeIngredient: 'N-Asetilsistein (NAC)',
        group: 'Mukolitik & Antioksidan (Parasetamol Antidotu)',
        indication: 'Akciğer cerrahisi sonrası koyu bronşiyal sekresyonların inceltilmesi ve atılımı',
        mechanism: 'Balgamdaki mukoproteinlerin disülfit (-S-S-) bağlarını kopararak viskozitesini düşürür; glutatyon sentezini artırır.',
        sideEffects: 'Bulantı, kusma, IV uygulamada kızarıklık/kaşıntı, astımlılarda nadiren bronkospazm',
        perioperativeRule: 'Sekresyon retansiyonu ve atelektaziyi önlemek için bol hidrasyon ve solunum egzersiziyle birlikte uygulanır.'
      },
      {
        name: 'Tropisal İnhalasyon & Budenosin Nebül',
        activeIngredient: 'İpratropiyum bromür + Salbutamol (Tropisal) / Budesonid (Budenosin)',
        group: 'Antikolinerjik + Beta-2 Agonist Bronkodilatör / İnhale Kortikosteroid',
        indication: 'KOAH, bronkospazm ve post-op hava yolu inflamasyonunun giderilmesi',
        mechanism: 'Tropisal çift mekanizmayla bronş düz kaslarını gevşetir; Budesonid mukozal ödemi azaltır.',
        sideEffects: 'Tropisal: Taşikardi, el titremesi (tremor), hipokalemi. Budenosin: Oral kandidiyazis (pamukçuk) ve ses kısıklığı.',
        perioperativeRule: 'Önce bronkodilatör (Tropisal), 5–10 dk sonra steroid (Budenosin) uygulanır; Budenosin sonrası ağız mutlaka suyla çalkalanıp tükürülür!'
      },
      {
        name: 'Resource Glutamin Saşe (Enteral)',
        activeIngredient: 'L-Glutamin aminoasidi',
        group: 'İmmünonütrisyon / Doku Onarım Desteği',
        indication: 'Cerrahi katabolik stres, yara iyileşmesi ve bağırsak mukoza bütünlüğünün korunması',
        mechanism: 'Hızla bölünen immün hücreler (lenfosit, makrofaj) ve enterositler için birincil yakıt kaynağıdır.',
        sideEffects: 'Nadir gastrointestinal şişkinlik',
        perioperativeRule: 'Su veya sıvı gıdalara karıştırılarak oral yoldan verilir.'
      }
    ],
    detailedSections: [
      {
        heading: 'A. Hasta A.G.S. Vakası Klinik Değerlendirme ve Solunum Parametreleri',
        bullets: [
          'Hasta A.G.S. (59 yaş, Kadın, BKİ: 35.9 Obez, 40 yıl sigara öyküsü): Sağ akciğerde nodül nedeniyle VATS Wedge Rezeksiyon + 32F Toraks Dreni uygulandı.',
          'Post-op 1. gün bulguları: Oda havasında SpO2: %88 (Hipoksemi!), Solunum hızı: 21–26/dk (Takipne), Kan Şekeri: 188 mg/dL (Stres hiperglisemisi + DM), Göğüs tüpü drenajı: 125 cc seröhemorajik, VAS Ağrı: 5/10.',
          'Fizik Muayene ve İzlem: Toraks ekspansiyonunun simetrisi, solunum sesleri (bazallerde raller/azalmış ses), göğüs tüpü giriş çevresinde palpasyonla çıtırtı/krepitasyon (CİLT ALTI AMFİZEM) varlığı her şiftte kontrol edilir. Cilt altı amfizem saptanırsa sınırları kalemle çizilerek ilerleyip ilerlemediği takip edilir.'
        ]
      },
      {
        heading: 'B. Kapalı Su Altı Göğüs Drenaj Sistemi Bakımının 10 Altın Kuralı',
        bullets: [
          '1) Drenaj şişesi daima hastanın göğüs (toraks) seviyesinin ALTINDA (en az 60–90 cm aşağıda) ve devrilmeyecek şekilde dik konumda tutulur (Şişe göğüs seviyesine kaldırılırsa sıvı plevraya geri kaçarak pnömotoraks/ampiyem yapar).',
          '2) Uzun bağlantı hortumunun uç uca gelen kısmı steril su/SF altında yaklaşık 2 cm derinlikte olmalıdır.',
          '3) Hortumlarda kıvrılma, bükülme veya yatak kenarında sarkarak sıvı birikmesi (loop oluşumu) önlenmelidir; biriken sıvı drenajı durduracak geri basınç oluşturur.',
          '4) TIDALING (Salınım): Su sütununun inspiryumda yükselip ekspiryumda alçalması normaldir ve tüpün açık olduğunu gösterir. Tidaling’in durması ya akciğerin tam ekspanse olduğunu ya da tüpün pıhtıyla tıkandığını/kıvrıldığını gösterir.',
          '5) SÜREKLİ FOKURDAMA (Bubbling): Su altında sürekli hava kabarcığı çıkması plevradan veya bağlantı yerlerinden HAVA KAÇAĞI olduğunu gösterir.',
          '6) Göğüs tüpü hasta transferi veya mobilizasyon sırasında ASLA KLEMPLENMEZ! (Hava kaçağı olan hastada tüpün klemplenmesi TANSİYON PNÖMOTORAKS gelişimine yol açar).',
          '7) Tüp içinde pıhtı olsa dahi yüksek negatif basınçla plevra dokusuna zarar vereceği için SAĞMA (Milking / Stripping) İŞLEMİ YAPILMAZ.',
          '8) Tüp hastadan kazara çıkarsa: Çıkış yeri derhal 3 kenarı flasterlenmiş (1 kenarı açık - tek yönlü valf) vazelinli steril gazlı bezle kapatılır. Şişe kırılırsa: Tüpün ucu derhal steril suya daldırılır.',
          '9) Tüp Çekilme Kriterleri: 24 saatlik drenajın <50–100 ml seröz olması, en az 24 saattir hava kaçağı olmaması, solunum seslerinin eşit duyulması ve PA akciğer grafisinde akciğerin tam ekspanse olması.',
          '10) Tüp Çekim Tekniği: Çekimden 30 dk önce analjezik verilir; tüp çekildiği anda hastaya DERİN NEFES ALIP TUTMASI veya IKINMASI (Valsalva manevrası) söylenerek vazelinli oklüzif pansumanla kapatılır.'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '1. Etkisiz Solunum Örüntüsü',
        causeAndSigns: 'VATS insizyonu, 32F göğüs tüpü varlığı, plevral ağrı (VAS 5), obezite (BKİ 35.9) ve 40 yıllık sigara öyküsü; SpO2 %88, solunum 26/dk.',
        targetOutcome: 'Hastanın SpO2 değerinin >%92–95 olması, solunum hızının 12–20/dk aralığına inmesi ve akciğerin tam ekspanse olması.',
        interventions: [
          'Hastaya diyaframın aşağı inmesini kolaylaştırmak için Yüksek Fowler (45–60°) veya Ortopne pozisyonu verilir.',
          'SpO2 >%92–95 olacak şekilde hekim istemiyle nemlendirilmiş oksijen ve bronkodilatör/kortikosteroid nebül (Tropisal + Budenosin) uygulanır.',
          'Ağrı kontrolü sağlandıktan sonra göğüs insizyonu küçük bir yastıkla desteklenerek (splinting) derin solunum ve etkili öksürme egzersizleri yaptırılır.',
          'Uyanık olduğu her saat başı 5–10 kez Voldyne (teşvik spirometresi) kullandırılır (yavaş ve derin nefes alıp 3–5 sn tutma).',
          'Sekresyonları yumuşatmak için Mucinac 300 mg IV uygulanır ve kontrendikasyon yoksa günlük 2–2.5 L sıvı alımı desteklenir.'
        ]
      },
      {
        diagnosis: '2. Kanama, Hemotoraks, Pnömotoraks ve Cilt Altı Amfizem Riski',
        causeAndSigns: 'Akciğer parankiminden (Wedge rezeksiyon hattı) veya interkostal damarlardan sızıntı ve hava kaçağı riski.',
        targetOutcome: 'Drenajın saatte <100 ml olması, sürekli hava kaçağı ve cilt altı amfizem gelişmemesi.',
        interventions: [
          'Göğüs tüpü drenajı ilk 2 saat 15 dk’da bir, ilk 24 saat saatlik olarak miktar, renk ve kıvam yönünden izlenir (Saatte >100 ml parlak kırmızı drenaj hekime bildirilir).',
          'Su altı drenaj sisteminde tidaling ve hava kaçağı (sürekli fokurdama) kontrol edilir.',
          'Tüp giriş yeri ve boyun/göğüs duvarı cilt altı amfizem (palpasyonla krepitasyon) yönünden değerlendirilir.'
        ]
      }
    ],
    dischargeEducation: [
      'Solunum Egzersizleri: Voldyne teşvik spirometresi ve derin solunum egzersizlerine taburculuk sonrası evde en az 4–6 hafta devam edilmelidir.',
      'Kol ve Omuz Egzersizleri: Ameliyat tarafındaki omuzda hareket kısıtlılığı (Donuk Omuz) gelişmemesi için günde 3–4 kez saç tarama, elini başın arkasına koyma ve duvara parmak tırmandırma egzersizleri yapılmalıdır.',
      'Beslenme Kuralı: Yüksek proteinli (1–1.5 g/kg/gün), tuzdan fakir ve KARBONHİDRATTAN FAKİR (CO2 üretimini azaltmak için!) diyet uygulanmalı; gaz yapıcı gıdalardan (baklagiller, lahana, gazlı içecekler) kaçınılmalıdır.',
      'Kaçınılacak Durumlar: Sigara dumanı, tozlu/kirli ortamlar ve üst solunum yolu enfeksiyonu olan kişilerden uzak durulmalı; doktor izin verene kadar ağır kaldırılmamalı ve uçak yolculuğu yapılmamalıdır.'
    ]
  },

  // ============================================================================
  // SUNUM 3: KIRIK CERRAHİSİ, ALÇI VE ÇOKLU TRAVMA VAKA SUNUMU (S.S. VAKASI)
  // ============================================================================
  {
    id: 'sunum-ortopedi',
    title: '3. Kırık Cerrahisi Geçirmiş, Alçılı ve Çoklu Travmalı Hastanın Hemşirelik Bakımı',
    courseCode: 'Ortopedi ve Travmatoloji Hemşireliği',
    instructor: 'Prof. Dr. Özlem Bilik (Hazırlayanlar: Yağmur Özçelik, Jennet Akmuradova)',
    categoryId: 'ortopedi',
    examPeriod: 'vize',
    patientCase:
      'Hasta S.S. (19 yaş, Erkek, Bekar): Motorlu trafik kazası sonrası acil servise getirildi. Tanılar: Sağ kalça çıkığı (kapalı redüksiyon), symphysis pubis ayrışması (pubik diastaz - pelvik bandaj), bilateral pubik ramus ve sol asetabulum/sakrum kırığı, skrotal hematom (üroloji tarafından bilateral testiküler fiksasyon + 1 adet Hemovac dren + Foley sonda) ve sağ el 4–5. metakarp bazis kırıklı çıkığı (Skopi eşliğinde kapalı redüksiyon + 2 adet K-Teli [Kirschner teli] fiksasyonu + yarım alçı/atel). Hgb: 9.7 g/dL, Hct: %29.4, WBC: 13.800, CRP: yüksek. Hasta 5 gündür defekasyona çıkmamış (konstipasyon).',
    keyHighlights: [
      'Kırık Tanımı ve Sınıflandırması: Kemik bütünlüğünün bozulmasıdır. 1) Deri bütünlüğüne göre: Kapalı (basit) ve Açık (komplike - kemik uçları deriden dışarı çıkar, osteomiyelit ve tetanoz riski çok yüksektir). 2) Kemik bütünlüğüne göre: Tam (komplet) ve Tam olmayan (inkomplet / çocuklarda Yeşil Ağaç - Greenstick kırığı). 3) Kırık hattının yönüne göre: Transvers, Oblik, Spiral (bükülme travması), Parçalı (Kominütif - >=3 parça), İmpakte (içe geçmiş), Avülsiyon (kopma). 4) Nedenine göre: Travmatik, Patolojik (osteoporoz, kemik metastazı), Stres/Yorgunluk kırığı.',
      'Kırık İyileşmesinin 3 Fizyolojik Evresi: 1) İnflamasyon / Hematom Evresi (İlk 3–4 gün): Periost ve kan damarları yırtılır, kırık uçları arasında hematom oluşur; inflamatuar hücreler nekrotik dokuyu temizler (bu evrede NSAİİ kullanımı inflamasyonu baskılayarak kaynamayı geciktirebilir!). 2) Tamir / Kallus Evresi (4. günden 3–6 haftaya): Fibroblastlar ve kondroblastlar önce "Yumuşak (Fibröz) Kallus" oluşturur, ardından osteoblastların kalsiyum çökeltmesiyle radyolojide görülen "Sert (Kemik) Kallus" gelişir. 3) Remodelizasyon Evresi (En uzun evre: 4–16 haftadan aylara/yıllara): Sert kallus Wolff yasasına (mekanik yüke) göre osteoklast ve osteoblastlar tarafından yeniden şekillendirilerek normal lameller kemiğe dönüşür.',
      'Erken Dönem Kırık Komplikasyonları (6 Kritik Tablo): 1) Akut Kompartman Sendromu (Kapalı фаsya içinde basınç artışı -> 6P bulgusu -> Fasyotomi), 2) Yağ Embolisi Sendromu - FES (Uzun kemik/pelvis kırıklarında ilk 24–72 saatte dispne + konfüzyon + göğüs/aksilla/boyunda PETEŞİ), 3) Hipovolemik Şok (Pelvis kırığında 1.5–3 L, femur kırığında 1–1.5 L iç kanama olabilir!), 4) Venöz Tromboemboli (DVT & Pulmoner Emboli), 5) Enfeksiyon / Gazlı Gangren / Tetanoz, 6) Crush (Ezilme) Sendromu / Rabdomiyoliz (Kas yıkımıyla açığa çıkan miyoglobinin böbrek tübüllerini tıkaması -> Akut Böbrek Yetmezliği, hiperkalemi ve çay rengi idrar).',
      'Geç Dönem Kırık Komplikasyonları (6 Tablo): 1) Avasküler Nekroz - AVN (Kanlanması bozulan kemik başının ölümü; en sık Femur boynu, Skafoid ve Talus kırıklarında), 2) Gecikmiş Kaynama (Delayed Union), 3) Kaynamama (Non-union -> Psödoartroz / Yalancı eklem), 4) Hatalı/Açılı Kaynama (Malunion -> Deformite/Kısalık), 5) Kompleks Bölgesel Ağrı Sendromu (CRPS / Sudeck Atrofisi -> Otonomik bozukluk, yanıcı ağrı, ödem, osteoporoz), 6) Heterotopik Ossifikasyon (Yumuşak doku/kas içinde kemikleşme).',
      'DEÜ Kanıta Dayalı Nörovasküler Takip (NVT) Sıklığı (Önal, Bilik ve ark. 2015): Ortopedik cerrahi ve alçı/atel uygulamasından sonraki İLK 24 SAATTE: İlk 4 saat SAATTE BİR (1 saatte bir), sonraki 4 saat 2 SAATTE BİR, geriye kalan 16 saat 4 SAATTE BİR; ilk 24 saat tamamlandıktan sonra taburculuğa kadar 12 SAATTE BİR (günde 2 kez) yapılır!',
      'NVT 8 Parametresi (Bilik, 2012): Cilt rengi, Cilt ısısı (elin dorsal yüzü ile), Kapiller dolum (3–5 sn), Periferik nabızlar, Ödem, Ağrı (pasif germe ile), Duyu (parestezi) ve Hareket (motor paralizi).',
      'K-Teli (Kirschner Teli) ve Pin Dibi Bakımı (Cochrane Kanıtı): K-teli yivsiz (düz) olduğu için kemik içinden kayarak (tel migrasyonu) akciğer veya kalbe gidebilir; bu nedenle röntgen takibi ve tel uçlarının korunması şarttır. Pin dibi bakımında %2 alkollü klorheksidin solüsyonu kullanılır; enfeksiyon bulgusu yoksa haftalık pansuman yeterlidir, kabuklar zorla koparılmaz.'
    ],
    criticalExamPearls: [
      'ALTIN KURAL (Kompartman Sendromu vs. Normal Alçı): Normal alçılı ekstremitede ödemi önlemek için ilk 24–48 saat kalp seviyesinin üzerinde ELEVASYON yapılır. Ancak KOMPARTMAN SENDROMU geliştiğinde ekstremite asla kalp seviyesinin üzerine kaldırılmaz ve soğuk/buz uygulanmaz (arteriyel basıncı düşürüp iskemiyi ağırlaştırır); ekstremite KALP SEVİYESİNDE tutulur, alçı gevşetilir ve acil FASYOTOMİ yapılır!',
      'Petisel (Meperidin / Petidin) Sınav Sorusu: Aktif metaboliti olan NORPETİDİN santral sinir sisteminde birikerek nörotoksisite (tremor, miyoklonus, grand mal NÖBET/KONVÜLSİYON) yaptığı için tekrarlayan dozlarda ve böbrek yetmezliğinde kullanılmaz!',
      'Pelvik kırıklı hastada (S.S. vakası) pelvik bandaj iç kanamayı tamponize ettiği için izinsiz açılmaz; hasta yatak içinde en az 3–4 kişiyle kütük (log-roll) tekniğiyle döndürülür ve üretra/mesane rüptürü açısından idrarda kan (hematüri) izlenir.'
    ],
    nursingDiagnoses: [
      'Periferik Doku Perfüzyonunda Bozulma Riski (Kompartman Sendromu, Alçı Basısı ve VTE Riski)',
      'Akut Ağrı (Cerrahi girişim, pelvik kırık, metakarp K-teli ve skrotal insizyona bağlı)',
      'Fiziksel Hareketlilikte (Mobilitede) Bozulma',
      'Deri ve Doku Bütünlüğünde Bozulma (Cerrahi kesiler, K-teli giriş yeri, hareketsizlik)',
      'Enfeksiyon Riski (K-teli pin dibi, skrotal Hemovac dren, Foley sonda, IV kateter)',
      'Konstipasyon (5 gündür defekasyon olmaması, yatak istirahati ve opioid analjezik kullanımı)',
      'Öz Bakım Eksikliği (Banyo/Hijyen, Giyinme, Tuvalet) ve Beden İmgesinde Bozulma'
    ],
    drugs: [
      {
        name: 'Cezol 1000 mg IV Flakon',
        activeIngredient: 'Sefazolin sodyum',
        group: '1. Kuşak Sefalosporin Antibiyotik',
        indication: 'Ortopedik cerrahi (protez, K-teli, açık kırık) profilaksisi ve yumuşak doku enfeksiyonu',
        mechanism: 'Bakteri hücre duvarında peptidoglikan sentezini inhibe ederek bakterisidal etki gösterir (Stafilokok ve Streptokoklara etkili).',
        sideEffects: 'Alerjik döküntü, anafilaksi (penisilin alerjisi olanlarda %5–10 çapraz reaksiyon!), flebit, C. difficile diyaresi',
        perioperativeRule: 'İlk doz cerrahi insizyondan 30–60 dakika önce IV uygulanır; ameliyat >4 saat sürerse veya >1500 ml kanama olursa ek doz yapılır.'
      },
      {
        name: 'Petisel 100 mg IM Ampul',
        activeIngredient: 'Petidin HCl (Meperidin)',
        group: 'Sentetik Opioid (Narkotik) Analjezik',
        indication: 'Şiddetli akut travma ve postoperatif ağrı',
        mechanism: 'Santral sinir sisteminde mü (µ) opioid reseptörlerine bağlanarak ağrı algısını baskılar.',
        sideEffects: 'Solunum depresyonu (<12/dk), hipotansiyon, konstipasyon, idrar retansiyonu; metaboliti NORPETİDİN birikerek konvülsiyon (nöbet) yapar!',
        perioperativeRule: 'Uygulama öncesi solunum sayısı (<12/dk ise verilmez!) kontrol edilir; antidotu NALOKSON’dur. MAO inhibitörleriyle birlikte verildiğinde ölümcül serotonin sendromu yapar.'
      },
      {
        name: 'Tramosel / Ramadex 100 mg IV Ampul',
        activeIngredient: 'Tramadol HCl',
        group: 'Atipik Santral Etkili Opioid Analjezik',
        indication: 'Orta ve şiddetli akut kas-iskelet ve cerrahi ağrısı',
        mechanism: 'Zayıf mü-opioid agonisti + nöronal serotonin ve noradrenalin geri alım inhibitörüdür.',
        sideEffects: 'Bulantı-kusma (hızlı IV verilirse çok sık!), baş dönmesi, terleme, kabızlık, nöbet eşiğini düşürme',
        perioperativeRule: '100 ml SF içinde yavaş IV infüzyonla verilir; SSRI/SARI antidepresanlarla etkileşimine ve kabızlığa dikkat edilir.'
      },
      {
        name: 'Granitron 3 mg/3 ml IV Ampul',
        activeIngredient: 'Granisetron HCl',
        group: 'Selektif 5-HT3 Serotonin Reseptör Antagonisti',
        indication: 'Opioid ve anestezi kaynaklı postoperatif bulantı ve kusma (PONV) tedavisi',
        mechanism: 'Periferde vagus sinir uçlarındaki ve santralde CTZ’deki 5-HT3 reseptörlerini bloke eder.',
        sideEffects: 'Baş ağrısı, konstipasyon (bağırsak geçişini yavaşlatır!), geçici transaminaz artışı, QT uzaması',
        perioperativeRule: 'Yavaş IV uygulanır; S.S. vakasında zaten kabızlık olduğu için bağırsak sesleri izlenir.'
      }
    ],
    detailedSections: [
      {
        heading: 'A. Kırık İyileşmesini Olumsuz Etkileyen Sistemik ve Lokal Faktörler',
        bullets: [
          'Sistemik Faktörler: İleri yaş, malnütrisyon (protein, C vitamini, D vitamini ve kalsiyum eksikliği), Sigara/Nikotin (mikrovasküler vazokonstriksiyon yaparak osteoblastları baskılar ve kaynamama riskini 2–3 kat artırır), Diabetes Mellitus, Kortikosteroidler ve yüksek doz NSAİİ kullanımı.',
          'Lokal Faktörler: Kırık uçları arasında yumuşak doku (kas/fasya) sıkışması, kırık bölgesinin kanlanmasının bozulması (femur boynu, skafoid, tibia alt 1/3), açık ve çok parçalı kırıklar, enfeksiyon (osteomiyelit), yetersiz immobilizasyon veya aşırı distraksiyon (kırık uçlarının birbirinden uzak kalması).'
        ]
      },
      {
        heading: 'B. Hasta S.S. Vakasında Çoklu Travma (Pelvis + Metakarp K-Teli + Skrotal Hematom) Yönetimi',
        bullets: [
          'Pelvis ve Asetabulum Kırığı Bakımı: Pelvis zengin venöz pleksuslara sahip olduğu için 1.5–3 litreye varan retroperitoneal kanama gelişebilir (Hasta S.S.’de Hgb 9.7 g/dL’ye düşmüştür). Pelvik hacmi küçülterek tamponad sağlayan pelvik bandaj (kemer) hekim izni olmadan gevşetilmez; trokanterler üzerindeki cilt bası yarası yönünden kontrol edilir.',
          'Sağ El Metakarp K-Teli ve Yarım Alçı (Atel) Bakımı: Sağ üst ekstremite ödemi azaltmak için yastıkla kalp seviyesinin üzerinde desteklenir; DEÜ protokolüne göre 8 parametreli Nörovasküler Takip (NVT) yapılır. K-teli giriş yerleri kızarıklık, ısı artışı, pürülan akıntı ve tel kayması açısından gözlenir.',
          'Skrotal Hematom ve Testiküler Fiksasyon Bakımı: Skrotal ödemi azaltmak için skrotum rulo havlu/ped ile eleve edilir, ilk 24–48 saat aralıklı soğuk uygulama yapılır, Hemovac drenaj miktarı ve Foley sondadan gelen idrarın rengi/miktarı izlenir.'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '1. Periferik Doku Perfüzyonunda Bozulma Riski (Kompartman Sendromu ve VTE)',
        causeAndSigns: 'Metakarp kırığı, K-teli ve alçı/atel uygulaması; pelvik kırık nedeniyle tam yatak istirahati.',
        targetOutcome: 'Kapiller dolumun <3 sn olması, parmakların sıcak/pembe olması, 6P ve DVT bulgularının gelişmemesi.',
        interventions: [
          'DEÜ protokolüne göre ilk 4 saat saatte bir, sonraki 4 saat 2 saatte bir, kalan 16 saat 4 saatte bir 8 parametreli Nörovasküler Takip (NVT) yapılır.',
          'Pasif germe ile artan dirençli ağrı veya parestezi gelişirse ekstremite kalp seviyesine indirilir, sargı gevşetilir ve derhal hekime bildirilir.',
          'VTE profilaksisi için DMAH (Enoksaparin) uygulanır, sağlam ekstremiteye aktif ROM ve izometrik kuadriseps/gluteal kasma egzersizleri yaptırılır.'
        ]
      },
      {
        diagnosis: '2. Konstipasyon (5 Gündür Defekasyon Olmaması)',
        causeAndSigns: 'Pelvik kırık nedeniyle hareketsizlik, opioid analjezikler (Petisel, Tramosel), antiemetik (Granitron) kullanımı ve sürgü üzerinde ıkınma güçlüğü.',
        targetOutcome: 'Hastanın yumuşak kıvamda, ıkınmadan defekasyona çıkması ve bağırsak seslerinin 5–30/dk olması.',
        interventions: [
          'Bağırsak sesleri 4 kadrandan dinlenir, batın distansiyonu değerlendirilir.',
          'Günlük sıvı alımı 2.5–3 litreye çıkarılır; diyete lifli/posalı gıdalar, kayısı/erik kompostosu ve sabah aç karnına ılık su eklenir.',
          'Defekasyon sırasında mahremiyet sağlanır; hasta yakını dışarı çıkarılıp paravan çekilir ve hekim istemiyle laksatif/osmotik lavman uygulanır.'
        ]
      }
    ],
    dischargeEducation: [
      'Alçı ve Atel Bakımı: Alçı kesinlikle ıslatılmamalı, banyo sırasında su geçirmez kılıfla kapatılmalıdır. Alçı içine şiş, kalem gibi cisimler sokulmamalı; kaşıntı olursa saç kurutma makinesinin SOĞUK ayarıyla hava üflenmelidir.',
      'K-Teli (Pin Dibi) Bakımı: Pin uçlarına dokunulmamalı, giysilere takılmaması için korunmalı, kızarıklık/kötü kokulu akıntı veya telin yerinden oynaması durumunda hemen hastaneye başvurulmalıdır.',
      'Kırık İyileşmesi İçin Beslenme ve Yaşam Tarzı: Kalsiyum, D vitamini, C vitamini ve proteinden zengin beslenilmeli; kemik kaynamasını geciktirdiği için SİGARA kesinlikle içilmemelidir.'
    ]
  },

  // ============================================================================
  // SUNUM 4: CABG KALP CERRAHİSİ VAKA SUNUMU (Z.K. VAKASI)
  // ============================================================================
  {
    id: 'sunum-kardiyoloji',
    title: '4. Koroner Arter Bypass Greft (CABG) Cerrahisi Yapılan Hastanın Hemşirelik Bakımı',
    courseCode: 'Göğüs Kalp Damar Cerrahisi Servisi',
    instructor: 'Doç. Dr. Eda Ayten Kankaya (Hazırlayan: Sude Sapmaz)',
    categoryId: 'kardiyoloji',
    examPeriod: 'vize',
    patientCase:
      'Hasta Z.K. (70 yaş, Erkek, Emekli, Boy: 172 cm, Kilo: 78 kg): Kronik hastalıkları: Koroner Arter Hastalığı (KAH), Tip 2 DM, Hiperlipidemi, Vertigo, Benign Prostat Hiperplazisi (BPH). Koroner anjiyografide: RCA (Sağ Koroner Arter) %100 total oklüde, CX (Sirkumfleks) %99 darlık, LAD (Sol Ön İnen) diagonal %80 darlık saptanarak Kardiyopulmoner Bypass (KPB / Ekstrakorporeal dolaşım, 32°C orta hipotermi, 300 IU/kg İV Heparin -> işlem sonunda Protamin Sülfat ile nötralizasyon) altında CABG (Sağ bacaktan alınan Vena Safena Magna grefti ile) uygulandı. Post-op 2 adet 36F mediasten göğüs tüpü ve sağ internal juguler santral venöz kateter mevcut. Post-op 1. gün pozitif sıvı balansı: +1175 ml, Albümin: 3.18 g/dL, Kan Şekeri: 222–280 mg/dL. Tedavisinde: Trinity (Nitrogliserin) İV infüzyon, Furoson (Lasix) İV, Co-Diovan PO, Saneloc 50 mg PO, Coraspin 100 mg PO, Klogel 75 mg PO, Vastarel MR, Urorec 8 mg ve Actrapid HM İnsülin yer alıyor.',
    keyHighlights: [
      'CABG Endikasyonları (ACC/AHA/ESC Kılavuzları): 1) Sol Ana Koroner Arterde (Left Main) >%50 darlık, 2) Üç damar hastalığı (LAD, CX, RCA’da >%70 darlık), 3) Diyabetik hastalarda çoklu damar hastalığı, 4) Sol ventrikül sistolik disfonksiyonu (LVEF <%35) ile birlikte proksimal LAD darlığı, 5) Maksimum medikal tedaviye dirençli unstabil anjina.',
      'CABG’de Kullanılan Greftlerin Özellikleri: 1) İnternal Mammarian Arter (LIMA / RIMA): 10 yıllık açıklık oranı >%90 ile en yüksek olan altın standart grefttir (genellikle LAD’ye anastomoz edilir). 2) Vena Safena Magna (Bacak Veni): Çıkarılması kolay ve uzundur ancak ven duvarı yüksek arteriyel basınca maruz kaldığı için 10 yılda %40–50 intimal hiperplazi ve greft tıkanması riski taşır. 3) Radial Arter (Ön koldan alınır; alınmadan önce ulnar arter kollateral dolaşımını doğrulamak için ALLEN TESTİ yapılır!).',
      'Kardiyopulmoner Bypass (KPB) Fizyolojisi ve Komplikasyonları: Kalp ve akciğerin görevini geçici olarak kalp-akciğer pompası üstlenir; kanın pıhtılaşmaması için 300 IU/kg İV Heparin verilir, pompa çıkışında PROTAMİN SÜLFAT ile nötralize edilir. KPB’nin olumsuz etkileri: Sistemik inflamatuar yanıt (SIRS), trombosit yıkımı ve koagülopati (post-op kanama), hemodilüsyon (ödem ve düşük albümin -> pozitif sıvı balansı), böbrek hipoperfüzyonu (ABY) ve serebral mikroemboli / deliryum.',
      'CABG ve Antiagregan Yönetimi (ATACAS Çalışması & Kılavuzlar): Klopidogrel (Klogel/Plavix) majör kanama riskini artırdığı için ameliyattan en az 5 gün önce kesilir. Aspirin (Coraspin) ise ATACAS çalışmasına göre pre-op devam edildiğinde majör kanama/mortaliteyi artırmaz; post-op dönemde ise safen ven greftinin akut trombozunu önlemek için aktif kanama yoksa İLK 6–24 SAAT İÇİNDE mutlaka başlanmalıdır!',
      'CABG Sonrası Aktif Kanama ve Kardiyak Tamponad: İlk 24 saatte mediasten tüplerinden aralıksız olarak >=1.5 ml/kg/saat (veya saatte >100–200 ml) drenaj gelmesi aktif kanama kabul edilir. Tüpten gelen drenaj aniden kesilir ve hastada Hipotansiyon + Boyun Ven Dolgunluğu (CVP artışı) + Kalp Seslerinin Derinden Gelmesi (BECK TRİADI) gelişirse KARDİYAK TAMPONAD düşünülerek acil re-sternotomi yapılır.',
      'Perioperatif Glisemik Kontrol (ADA 2024 Kılavuzu): Diyabetik kalp cerrahisi hastalarında hiperglisemi (>180 mg/dL) derin sternal yara enfeksiyonu (mediastinit) ve mortaliteyi artırır; sıkı kontrol (<110 mg/dL) ise ölümcül hipoglisemi yapar. Bu nedenle hedef kan şekeri 108–180 mg/dL (6–10 mmol/L) aralığında tutulmalıdır.',
      'Böbrek Perfüzyonu ve Potasyum İzlemi: KPB sonrası kardiyak debi ve renal perfüzyonun en güvenilir göstergesi saatlik idrar çıkışıdır (>=0.5 ml/kg/saat veya >=30 ml/saat). Furoson (Furosemid) ve insülin tedavisi potasyumu düşürdüğü için hipokalemi kaynaklı ölümcül ventriküler aritmilere karşı serum K+ düzeyi 4.0–4.5 mEq/L aralığında tutulur.'
    ],
    criticalExamPearls: [
      'TRINITY (Nitrogliserin / Gliserol Trinitrat IV) 5 Altın Hemşirelik Kuralı: 1) Sistolik KB <90 mmHg, KİBAS, Kardiyak Tamponad ve son 24 saatte Sildenafil (PDE-5 inhibitörü) kullanımında KESİNLİKLE KONTRENDİKEDİR! 2) Hastada en az 2 damar yolu bulunmalı ve Trinity’nin gittiği lümen/damar yolundan başka hiçbir ilaç puşe edilmemelidir. 3) İnsülin kullanan diyabetik hastada %5 Dekstroz içinde hazırlanırken kan şekeri yakından izlenir. 4) Rebound koroner spazmı önlemek için infüzyon aniden kapatılmaz, kademeli azaltılır. 5) Doz aşımı / şiddetli hipotansiyonda infüzyon derhal kapatılır, %100 O2 verilir ve venöz dönüşü artırmak için bacaklar yükseltilir / Trendelenburg pozisyonu verilir.',
      'Post-op Atriyal Fibrilasyon (AF) Tespiti: CABG sonrası 2–4. günlerde en sık görülen aritmidir; bir hemşire stetoskopla APİKAL nabzı, diğer hemşire RADİAL nabzı aynı anda 1 tam dakika sayarak "Nabız Defisiti" (Apikal > Radial) olup olmadığını değerlendirir.',
      'Safen Ven Çıkarılan Bacak Bakımı: Ödemi önlemek için bacak otururken kalp seviyesinde eleve edilir, bacak bacak üstüne atılmaz, dikiş hattı enfeksiyon yönünden izlenir ve 6–8 hafta anti-embolik / varis çorabı giyilir.'
    ],
    nursingDiagnoses: [
      'Kardiyak Outputta Azalma Riski, Aritmi Riski ve Kardiyak Doku Perfüzyonunda Bozulma Riski',
      'Sıvı Volüm Fazlalığı (KPB hemodilüsyonu, +1175 ml pozitif balans, Albümin: 3.18 g/dL)',
      'Hipokalemi Riski (Furoson [Lasix], Co-Diovan ve Actrapid insülin kullanımına bağlı)',
      'Renal Doku Perfüzyonunda Bozulma Riski (KPB ve hipotansiyon ataklarına bağlı)',
      'Kanama ve Kardiyak Tamponad Riski (KPB koagülopatisi, antiagregan kullanımı, 2 adet 36F mediasten tüpü)',
      'Kan Glikozunda Değişkenlik Riski (Post-op Glukoz: 222–280 mg/dL) ve Sternum Açılması / Enfeksiyon Riski'
    ],
    drugs: [
      {
        name: 'Trinity 10 mg/10 ml IV Ampul',
        activeIngredient: 'Gliserol Trinitrat (Nitrogliserin)',
        group: 'Organik Nitrat Vazodilatör',
        indication: 'CABG sonrası koroner greft spazmının önlenmesi, miyokard iskemisi ve perioperatif hipertansiyon kontrolü',
        mechanism: 'Damar düz kasında nitrik oksit (NO) açığa çıkararak venöz kapasitansı artırır (preload’u düşürür) ve koroner arterleri genişletir.',
        sideEffects: 'Şiddetli zonklayıcı baş ağrısı, hipotansiyon, refleks taşikardi, yüz kızarması (flushing)',
        perioperativeRule: 'Işıktan korumalı setle, tek damar yolundan infüzyon pompasıyla verilir; SKB <90 mmHg ise durdurulur.'
      },
      {
        name: 'Furoson 20 mg/2 ml IV & Co-Diovan PO',
        activeIngredient: 'Furosemid (Furoson) / Valsartan + Hidroklorotiyazid (Co-Diovan)',
        group: 'Kıvrım (Loop) Diüretiği / ARB + Tiyazid Diüretik',
        indication: 'KPB sonrası pozitif sıvı balansının (+1175 ml) ve pulmoner/periferik ödemin giderilmesi',
        mechanism: 'Furosemid Henle kulpunun çıkan kolunda Na-K-2Cl kotransportunu inhibe ederek güçlü diürez sağlar.',
        sideEffects: 'Hipokalemi (EKG’de T düzleşmesi, U dalgası, ventriküler aritmi!), hiponatremi, hipovolemi, ototoksisite',
        perioperativeRule: 'Saatlik idrar çıkışı, CVP, günlük kilo ve serum potasyum düzeyi (hedef 4.0–4.5 mEq/L) izlenir.'
      },
      {
        name: 'Saneloc 50 mg PO',
        activeIngredient: 'Metoprolol süksinat',
        group: 'Kardiyoselektif Beta-1 Blokör',
        indication: 'CABG sonrası taşikardi, hipertansiyon ve postoperatif Atriyal Fibrilasyon (AF) profilaksisi',
        mechanism: 'Miyokarddaki Beta-1 reseptörleri bloke ederek kalp hızını, kontraktiliteyi ve oksijen tüketimini azaltır.',
        sideEffects: 'Bradikardi (<60/dk), hipotansiyon, AV blok, yorgunluk, diyabetiklerde hipoglisemi belirtilerini (taşikardiyi) maskeleme!',
        perioperativeRule: 'Uygulamadan önce apikal nabız (<60/dk ise verilmez) ve kan basıncı kontrol edilir.'
      },
      {
        name: 'Coraspin 100 mg PO & Klogel 75 mg PO',
        activeIngredient: 'Asetilsalisilik asit (Coraspin) / Klopidogrel (Klogel)',
        group: 'İkili Antiagregan (DAPT)',
        indication: 'Safen ven bypass greftlerinin trombozunu ve tıkanmasını önlemek',
        mechanism: 'Coraspin COX-1’i, Klogel ise trombosit P2Y12 ADP reseptörlerini irreversibl bloke eder.',
        sideEffects: 'Gastrointestinal kanama, epistaksis, ekimoz, cerrahi drenaj artışı',
        perioperativeRule: 'Tok karnına mide koruyucu (PPİ) ile verilir; melena ve hematüri yönünden hasta izlenir.'
      },
      {
        name: 'Vastarel MR PO, Urorec 8 mg PO, Actrapid HM İnsülin',
        activeIngredient: 'Trimetazidin / Silodosin / Regüler (Kristalize) İnsan İnsülini',
        group: 'Metabolik Anti-iskemik / Alfa-1A Blokör / Kısa Etkili İnsülin',
        indication: 'Miyokard hücre enerji korunması / BPH idrar retansiyonu / Akut hiperglisemi (222–280 mg/dL) yönetimi',
        mechanism: 'Vastarel hücre içi ATP’yi korur; Urorec prostat düz kasını gevşetir; Actrapid glukozun hücre içine girişini (ve potasyumun hücre içine geçişini!) sağlar.',
        sideEffects: 'Urorec: İlk doz ortostatik hipotansiyon. Actrapid: Hipoglisemi ve Hipokalemi!',
        perioperativeRule: 'Actrapid IV/SC uygulandığında kan glukozu (hedef 108–180 mg/dL) ile birlikte serum Potasyum düzeyi de izlenir.'
      }
    ],
    detailedSections: [
      {
        heading: 'A. Hasta Z.K. Vakasında Sıvı-Elektrolit, Hemodinami ve Mediasten Tüpü Yönetimi',
        bullets: [
          'Pozitif Sıvı Balansı (+1175 ml) ve Hipoalbüminemi (3.18 g/dL) Yönetimi: KPB sırasında verilen kristalloid sıvılar ve plazma onkotik basıncının düşmesi (albümin <3.5 g/dL) sıvının damar dışına (interstisyel alana) kaçarak ödeme yol açmasına neden olur. Saatlik Aldığı-Çıkardığı Takibi (AÇT), CVP izlemi, her sabah aynı tartıyla kilo takibi ve Furoson tedavisi uygulanır.',
          '2 Adet 36F Mediasten Tüpü İzlemi: Tüplerin açıklığı, su altı drenaj sistemi ve saatlik gelen miktar izlenir. İlk 24 saatte aralıksız >=1.5 ml/kg/saat drenaj aktif kanamadır. Drenajın aniden durması pıhtı tıkanıklığı ve KARDİYAK TAMPONAD açısından en büyük tehlikedir!'
        ]
      },
      {
        heading: 'B. Sternotomi Kesi Bakımı ve Safen Ven Bacak Bakımı İlkeleri',
        bullets: [
          'Sternumun Korunması (Sternal Önlemler): Median sternotomi kemiğinin tam kaynaması 6–8 hafta sürer. Öksürme ve derin nefes alma sırasında sternum ayrılmasını (dehissens) önlemek için göğüs kafesi mutlaka göğüs yastığı (kalp yastığı) veya sternal korse ile desteklenir (splinting).',
          'Yataktan Kalkış Tekniği: Hasta yataktan kalkarken kollarından güç alarak veya yatak kenarına tutunarak çekilmemeli; önce yan dönüp bacaklarını sarkıtarak ve göğüs yastığına sarılarak kalkmalıdır.',
          'Safen Ven Grefti Alınan Sağ Bacak Bakımı: Bacakta venöz stazı önlemek için otururken bacak tabure/yastıkla kalp seviyesinde yükseltilir, bacak bacak üstüne atılmaz, uzun süre ayakta hareketsiz kalınmaz ve elastik bandaj/varis çorabı giyilir.'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '1. Kardiyak Outputta Azalma ve Aritmi Riski',
        causeAndSigns: 'KPB, miyokardiyal stunning (sersemleme), hipokalemi riski ve 3 damar koroner arter hastalığı.',
        targetOutcome: 'SKB >90–100 mmHg, kalp hızı 60–100/dk sinüs ritminde olması, saatlik idrar çıkışının >=0.5 ml/kg/saat olması.',
        interventions: [
          'Sürekli EKG monitörizasyonu yapılır; apikal ve radial nabız eş zamanlı sayılarak nabız defisiti (AF) kontrol edilir.',
          'Trinity infüzyonu sırasında kan basıncı yakından izlenir; SKB <90 mmHg olursa infüzyon durdurulup hekime bildirilir.',
          'Aritmiyi önlemek için serum K+ düzeyi 4.0–4.5 mEq/L ve Mg++ >2.0 mg/dL düzeyinde tutulur.'
        ]
      },
      {
        diagnosis: '2. Sıvı Volüm Fazlalığı',
        causeAndSigns: 'KPB hemodilüsyonu, +1175 ml pozitif sıvı balansı ve düşük albümin (3.18 g/dL).',
        targetOutcome: 'Akciğer bazallerinde ral olmaması, CVP’nin 6–12 cmH2O (4–8 mmHg) aralığında olması ve ödemin gerilemesi.',
        interventions: [
          'Saatlik AÇT, CVP ve günlük kilo takibi yapılır; sıvı ve sodyum (<2 g/gün) kısıtlaması uygulanır.',
          'İstemlenen Furoson (Lasix) IV uygulanarak diürez cevabı ve elektrolit (K+, Na+) düzeyleri izlenir.',
          'Solunum sesleri (pulmoner ödem / raller) ve pretibial gode bırakan ödem derecesi değerlendirilir.'
        ]
      }
    ],
    dischargeEducation: [
      'Sternum Koruma Kuralları (İlk 6–8 Hafta): 4–5 kg’dan ağır hiçbir eşya kaldırılmamalı, itilmemeli ve çekilmemelidir. İlk 2–3 ay mutlaka SIRTÜSTÜ yatılmalı, yüzüstü veya yan yatılmamalıdır.',
      'Araç Kullanımı ve Cinsel Yaşam: Sternum kaynayana ve hava yastığı darbe riski geçene kadar 6 hafta araç kullanılmamalıdır. 2 kat merdiveni göğüs ağrısı ve nefes darlığı olmadan çıkabildiğinde (genellikle 4–6. hafta) cinsel yaşama dönülebilir.',
      'Solunum ve Yürüyüş: Voldyne teşvik spirometresine evde en az 6 hafta devam edilmeli; kademeli artan düz yürüyüş programları yapılmalıdır.',
      'Banyo ve Yara Bakımı: Göğüs ve bacak kesisi her gün ılık su ve nötr sabunla yıkanıp temiz havluyla tampon yapılarak kurulanmalı; sternumdan "klik" sesi gelmesi, sternumda oynama, pürülan akıntı veya >38°C ateş olursa derhal hastaneye başvurulmalıdır.'
    ]
  },

  // ============================================================================
  // SUNUM 5: AMELİYATHANE HEMŞİRELİĞİ, STERİLİZASYON, PACU VE ÇALIŞAN GÜVENLİĞİ
  // ============================================================================
  {
    id: 'sunum-ameliyathane-kdh',
    title: '5. Ameliyathane Hemşireliği, Sterilizasyon, PACU (Aldrete) ve Çalışan Güvenliği',
    courseCode: 'HEF 4098 Hemşirelikte Bakım Yönetimi',
    instructor: 'Cerrahi Hastalıkları Hemşireliği A.D.',
    categoryId: 'genel_cerrahi',
    examPeriod: 'vize',
    patientCase:
      'Ameliyathanenin mimari ve havalandırma standartları, 3 alan kuralı, steril depo ölçüleri, cerrahi el yıkama (5 dk protokolü), steril gömlek giyme (360° dönüş), Scrub ve Sirküle hemşire görevleri, 4 aşamalı cerrahi sayım, çalışan güvenliği (ergonomi, radyasyon, cerrahi duman, atık gazlar, kesici-delici yaralanma takip takvimi) ve PACU Modifiye Aldrete Skoru.',
    keyHighlights: [
      'Ameliyathane Mimari ve Havalandırma Standartları: Standart ameliyat odası ~37 m², kalp-damar/ortopedi/organ nakli odaları en az 45–60 m² olmalıdır. Kapılar türbülans yapmayan kaydırmalı (fotoselli) olmalı ve işlem sırasında kapalı tutulmalıdır. Oda sıcaklığı 20–24°C (20–23°C), bağıl nem %20–60 (%30–60) olmalıdır. POZİTİF BASINÇLI Laminar Hava Akımı: Temiz hava tavandan (yerden en az 3 m yükseklikten) aşağı doğru verilir, kirli hava 4 alt köşe ve 2 tavan köşesinden emilir. Saatte 20 kez hava değişimi (en az 5 tanesi taze dış hava) ve 3 kademeli HEPA filtre (0.3 mikron partikülleri %99.97 tutar) bulunur.',
      'Ameliyathanenin 3 Bölgesi ve Steril Depo Kuralları: 1) Kısıtlı Olmayan (Kirli/Serbest) Alan: Sivil kıyafetle girilebilen giriş/hasta kabul alanı. 2) Yarı Kısıtlı (Temiz) Alan: Koridorlar ve steril depolar; forma, bone ve galoş zorunludur. 3) Kısıtlı (Steril) Alan: Ameliyat odaları ve steril malzeme hazırlık alanı; forma, bone ve CERRAHİ MASKE zorunludur. STERİL DEPO ÖLÇÜLERİ: Raflar zeminden en az 30 cm yukarıda, tavandan (yangın söndürücülerden) en az 35 cm aşağıda ve dış duvarlardan en az 5 cm uzakta olmalıdır!',
      'Steril Alan İlkeleri: Steril masa sadece masa seviyesinde sterildir; örtüler masa kenarından en az 60 cm aşağı sarkmalıdır (sarkan kısımlar steril değildir). Steril olmayan kişi (sirküle hemşire) steril alana en az 30 cm mesafede durmalı, iki steril masa arasından geçmemeli ve yüzü steril alana dönük olmalıdır. Steril gömleğin sadece önde BELDEN OMUZ/MEME HİZASINA kadar olan kısmı ve kolların dirsekten 5 cm üstünden bileğe kadar olan kısmı sterildir (omuzlar, boyun, koltuk altı, sırt ve bel altı steril değildir!).',
      'Cerrahi El Yıkama (Toplam 5 Dakika) ve Gömlek Giyme: 1) Ön yıkama (1 dk): Parmak uçlarından dirseğin 5–8 cm üzerine kadar sabunla yıkanır. 2) Fırçalanma (2 dk): 15 ml %7.5 povidon-iyotlu (veya %4 klorheksidinli) fırça ile tırnak dipleri ve avuç içi dairesel fırçalanır. 3) Son yıkama (2 dk): Eller daima dirsekten yukarıda tutularak parmak uçlarından dirseğe doğru durulanır. Steril gömlek giyilirken sağ dış bağ eldiven kılıfı içinde sirküle hemşireye verilir ve scrub hemşire SOL TARAFA 360 DERECE DÖNEREK sırtını kapatır.',
      'Çalışan Güvenliği - Ergonomi, Gürültü ve Radyasyon: Steril çalışanlar >30° boyun fleksiyonunda ve aralıksız >1 dk boyun rotasyonunda çalışmamalı; uzun ameliyatlarda yorgunluk giderici (anti-fatigue) paspas kullanılmalı; ağır kurşun önlük en fazla 1 saat giyilmeli, daha uzun işlemlerde taşınabilir kurşun paravan kullanılmalıdır. Skopi kaynağından 1.5 metre uzaklaşıldığında radyasyon dozu %88 azalır! Ortopedik cerrahide gürültü 66–100 dB (zirve 120 dB) düzeyine ulaşır.',
      'Cerrahi Duman (Plume) ve Atık Anestezi Gazları: Elektrokoter ve lazerle oluşan cerrahi duman %95 su buharı + %5 hücresel partikül (Sınıf 2A karsinojenler: benzen, formaldehit, canlı HPV virüsü, HIV/HBV DNA parçaları) içerir. 1 gram dokunun koterize edilmesi 3–6 adet filtresiz sigara dumanına eşdeğerdir! Önlem: 0.1 mikron partikülleri tutan yüksek filtrasyonlu (N95/FFP2) maske ve ön+ULPA+aktif karbon filtreli duman tahliye cihazı (dokuya 1 cm mesafede %98.6, 2 cm mesafede %50 etkin!). Atık anestezi gazları çalışanlarda spontan düşük (abortus), infertilite, konjenital anomali ve karaciğer/böbrek hasarı yapar.',
      'Kesici-Delici Alet Yaralanmaları ve Serolojik Takip Takvimi: Yaralanmalar en sık hemşirelerde (%44) görülür. Önlem: Mayo masasında kesiciler arka tarafta tutulur, elden ele verilmez ("Güvenli/Nötr Alan - Neutral Zone" kullanılır), bistüri ucu elle değil pens/klemple takılıp çıkarılır, iğne kapağı kapatılmaz. Yaralanma sonrası: Bölge sabunlu suyla yıkanır (sıkılmaz, çamaşır suyu sürülmez!), Enfeksiyon Komitesine bildirilir ve HEMEN (0. gün) + 6. HAFTA + 12. HAFTA (3. ay) + 6. AYDA HIV, HBV, HCV ve ALT testleri yapılır.',
      'PACU (Anestezi Sonrası Bakım Ünitesi) ve Modifiye Aldrete Skoru: Yaşam bulguları ilk 1 saat 15 dk’da bir, 2. saat 30 dk’da bir izlenir. Modifiye Aldrete Skoru 5 parametreden (Aktivite, Solunum, Dolaşım, Bilinç, O2 Satürasyonu; her biri 0–2 puan, toplam 10 puan; ek ağrı/bulantı ile 12 puan) oluşur: Skor <6 ise yoğun monitörizasyon sürdürülür, <8 ise tekrar değerlendirilir, >=8–9 olduğunda hasta servise taburcu edilir.'
    ],
    criticalExamPearls: [
      '1 gram koterize doku = 3–6 sigara dumanı! Duman emici uç koter kalemine 1 cm mesafede %98.6 etkindir, 2 cm’ye uzaklaşırsa etkinliği %50’ye düşer.',
      'Radyasyon Kuralı: Skopi cihazından 1.5 metre uzaklaşmak radyasyon maruziyetini %88 düşürür; kurşun önlük (>1 saat giyilmemeli, kas-iskelet ağrısı yapar) katlanmamalı, askıda saklanmalı ve 6 ayda bir röntgenle çatlak kontrolü yapılmalıdır.',
      'Kesici-delici yaralanma sonrası kan tetkiki takvimi: Hemen (0. gün) -> 6. Hafta -> 12. Hafta -> 6. Ay (HIV, HBV, HCV, ALT).'
    ],
    nursingDiagnoses: [
      'Cerrahi Alan Enfeksiyonu Riski (Steril alan ihlali, trafik artışı, normoterminin korunamaması)',
      'Perioperatif Pozisyona Bağlı Yaralanma / Basınç Yarası ve Periferik Sinir Hasarı Riski',
      'İstenmeyen Perioperatif Hipotermi Riski (Ameliyathane sıcaklığı 20–24°C, soğuk İV sıvılar, açık vücut boşlukları)',
      'Lateks Alerjisi Tepkisi Riski ve Elektrik / Koter Yanığı Riski (Plak teması)',
      'PACU Döneminde Hava Yolu Temizliğinde Etkisizlik ve Aspirasyon Riski'
    ],
    drugs: [],
    detailedSections: [
      {
        heading: 'A. Scrub (Steril / Enstrümante) ve Sirküle (Dolaşıcı / Non-Steril) Hemşire Görev Dağılımı',
        bullets: [
          'Scrub Hemşire (Steril Alanda): Cerrahi el yıkama yapar, steril gömlek ve eldiven giyer, Mayo masasını ve cerrahi aletleri hazırlar, cerrahi ekibi giydirir, ameliyat boyunca aletleri güvenli (nötr) alandan verir, kullanılmış gazlı bez ve aletleri sirküle hemşire ile birlikte sesli/görsel olarak 4 kez sayar, doku örneklerini (biyopsi/patoloji) sirküle hemşireye teslim eder.',
          'Sirküle Hemşire (Steril Alan Dışında): Ameliyat odasını hazırlar, hastayı kimlik/taraf/onam ve Güvenli Cerrahi Kontrol Listesi (DSÖ 3 aşama: Anestezi Öncesi, Kesi Öncesi [Time-out], Odadan Çıkmadan Önce) ile teslim alır, hastaya güvenli ameliyat pozisyonu verir, koter plağını kemik çıkıntısı olmayan/tüysüz/kaslı bir bölgeye yapıştırır, steril paketleri steril alana 30 cm mesafeden açar, sayımları kayıt altına alır ve patoloji materyalini etiketler.'
        ]
      },
      {
        heading: 'B. PACU (Derlenme Ünitesi) Modifiye Aldrete Skorlama Kriterleri',
        bullets: [
          '1) Aktivite: 4 ekstremiteyi istemli hareket ettiriyor (2 puan), 2 ekstremiteyi hareket ettiriyor (1 puan), Hiç hareket yok (0 puan).',
          '2) Solunum: Derin nefes alabiliyor ve öksürebiliyor (2 puan), Dispne veya yüzeyel/kısıtlı solunum (1 puan), Apne / mekanik ventilasyon (0 puan).',
          '3) Dolaşım (Kan Basıncı): Pre-op değerin ±%20’si içinde (2 puan), Pre-op değerin ±%20–49’u arasında (1 puan), Pre-op değerden ±%50 farklı (0 puan).',
          '4) Bilinç: Tam uyanık ve oryante (2 puan), Seslenince uyanıyor (1 puan), Yanıt yok (0 puan).',
          '5) O2 Satürasyonu (SpO2): Oda havasında SpO2 >%92 (2 puan), O2 desteğiyle SpO2 >%90 (1 puan), O2 desteğine rağmen SpO2 <%90 (0 puan). (Toplam Skor >=8–9 olmadan hasta servise çıkarılmaz!).'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '1. Perioperatif Pozisyona Bağlı Yaralanma ve Sinir Hasarı Riski',
        causeAndSigns: 'Genel/rejyonel anestezi altında koruyucu reflekslerin kaybı, uzun ameliyat süresi ve cerrahi pozisyonlar (Supin, Prone, Litotomi, Lateral).',
        targetOutcome: 'Hastada basınç yarası, brakiyal pleksus veya peroneal sinir hasarı gelişmemesi.',
        interventions: [
          'Supin pozisyonda brakiyal pleksus gerilmesini önlemek için kollar kol tahtasında <90 derece abduksiyonda ve avuç içleri yukarı (supinasyon) bakacak şekilde desteklenir.',
          'Litotomi pozisyonunda DVT ve kompartman sendromunu önlemek için her iki bacak üzengilere (stirrup) AYNI ANDA kaldırılıp aynı anda indirilir; popliteal çukura ve fibula başına (peroneal sinir -> düşük ayak!) bası olmaması için jel pedler kullanılır.'
        ]
      },
      {
        diagnosis: '2. İstenmeyen Perioperatif Hipotermi Riski (Vücut Sıcaklığı <36.0°C)',
        causeAndSigns: 'Ameliyathane sıcaklığının 20–24°C olması, anesteziklerin termoregülasyonu baskılaması ve soğuk yıkama/İV sıvılar.',
        targetOutcome: 'Hastanın santral vücut sıcaklığının >=36.0°C (normotermi) korunması ve post-op titreme/kanama/yara enfeksiyonunun önlenmesi.',
        interventions: [
          'Hastaya aktif sıcak hava üflemeli battaniye (Forced-air warming) uygulanır, açıkta kalan vücut yüzeyleri örtülür.',
          'İntraoperatif İV sıvılar, kan ürünleri ve batın yıkama (irrigasyon) solüsyonları 37°C’ye ısıtılarak kullanılır.'
        ]
      }
    ],
    dischargeEducation: [
      'Ameliyathane Çalışan Güvenliği Özeti: Cerrahi maske her 2–4 saatte bir (veya nemlendiğinde) değiştirilmeli, boyunda asılı bırakılmamalıdır.',
      'Elektrokoter Güvenliği: Hastanın üzerindeki tüm metal takılar çıkarılmalı; kalp pili (pacemaker) olan hastalarda monopolar koter yerine BİPOLAR koter tercih edilmelidir.'
    ]
  },

  // ============================================================================
  // SUNUM 6: KANİTA DAYALI HEMŞİRELİK (KDH), JBI KANIT DÜZEYLERİ VE PICO
  // ============================================================================
  {
    id: 'sunum-kdh',
    title: '6. Cerrahi Hemşireliğinde Kanıta Dayalı Hemşirelik (KDH), JBI Kanıt Piramidi ve PICO',
    courseCode: 'HEF 4098 Kanıta Dayalı Hemşirelik Sunumu',
    instructor: 'Cerrahi Hastalıkları Hemşireliği A.D.',
    categoryId: 'genel_cerrahi',
    examPeriod: 'vize',
    patientCase:
      'Kanıta Dayalı Tıp (Sackett) ve Kanıta Dayalı Hemşirelik (Cullum / Ingersoll) tanımları, KDH’nin 3 temel bileşeni, 5 basamaklı uygulama süreci, PICO soru formülasyonu, Joanna Briggs Enstitüsü (JBI) Kanıt Düzeyleri (Düzey I–V), uygulama engelleri ve cerrahi hemşireliğinde güncel kanıt örnekleri (Pre-op açlık, tüy temizliği, NG sonda, mekanik bağırsak temizliği, derin ven trombozu profilaksisi).',
    keyHighlights: [
      'Kanıta Dayalı Hemşirelik (KDH) Tanımı ve 3 Temel Bileşeni: "Mevcut en iyi bilimsel araştırma kanıtlarının, hemşirenin klinik uzmanlığı (deneyimi) ve hastanın tercih/değerleri ile birleştirilerek bakım kararlarının alınması sürecidir." (3 Saç Ayağı: 1- En İyi Bilimsel Kanıt, 2- Klinik Uzmanlık, 3- Hasta Tercihleri ve Değerleri).',
      'KDH Uygulama Sürecinin 5 Basamağı: 1) Klinik sorunu belirleme ve cevaplanabilir PICO sorusuna dönüştürme, 2) En iyi bilimsel kanıtlar için literatür/veritabanı (Cochrane, JBI, PubMed) taraması yapma, 3) Bulunan kanıtları geçerlilik, güvenilirlik ve klinik uygulanabilirlik açısından eleştirel değerlendirme (Critical Appraisal), 4) Kanıtı klinik uzmanlık ve hasta tercihleriyle bütünleştirerek bakıma uygulama, 5) Uygulama sonuçlarını ve performansı değerlendirme.',
      'PICO Formülü Bileşenleri: P (Population / Patient - Hasta grubu veya klinik problem), I (Intervention - İncelenen hemşirelik girişimi/uygulama), C (Comparison - Karşılaştırma girişimi veya standart bakım), O (Outcome - Beklenen klinik sonuç).',
      'Joanna Briggs Enstitüsü (JBI) Kanıt Düzeyleri Hiyerarşisi (Kanıt Piramidi): DÜZEY I: Tüm ilgili Randomize Kontrollü Çalışmaların (RKÇ) Sistematik Derleme veya Meta-Analizinden elde edilen kanıtlar (EN GÜÇLÜ KANIT!). DÜZEY II: En az bir iyi tasarlanmış RKÇ’den elde edilen kanıtlar. DÜZEY III: İyi tasarlanmış yarı-deneysel (randomizasyon olmayan kontrollü, kohort veya olgu-kontrol) çalışmalardan elde edilen kanıtlar. DÜZEY IV: Tanımlayıcı / gözlemsel (deneysel olmayan) çalışmalardan elde edilen kanıtlar. DÜZEY V: Otorite görüşleri, uzman komite raporları ve klinik deneyim.',
      'Kanıta Dayalı Uygulama (KDU) Önündeki En Önemli Engeller: 1) Bireysel/Hemşirelik Engelleri: Araştırma sonuçlarını ve İSTATİSTİKSEL ANALİZLERİ anlamada güçlük, makalelerdeki akademik JARGON dili anlamama, yabancı dil engeli, geleneksel alışkanlıklara bağlılık ("biz hep böyle gördük"). 2) Kurumsal Engeller: ZAMAN EKSİKLİĞİ ve aşırı iş yükü (en sık bildirilen engel!), hemşirenin uygulamayı değiştirme OTONOMİSİNİN / YETKİSİNİN yetersizliği, yönetici/hekim desteğinin olmaması ve kütüphane/veritabanı erişim kısıtlılığı.',
      'Cerrahi Hemşireliğinde Geleneksel Uygulama vs. Güncel Kanıtlar (ERAS & JBI): 1) Gece yarısından itibaren aç bırakma -> Kanıt 1++ A: Ameliyattan 2 saat öncesine kadar berrak sıvı, 6 saat öncesine kadar katı gıda ve pre-op karbonhidratlı içecek verilmesi. 2) Jiletle tıraş -> Kanıt 1A: Tüy temizliğinin sadece gerekli ise ameliyat sabahı ELEKTRİKLİ TIRAŞ MAKİNESİ (Clipper) ile yapılması (jilet mikroabrazyon yaparak cerrahi alan enfeksiyonunu artırır!). 3) Rutin Nazogastrik (NG) Sonda ve Mekanik Bağırsak Temizliği -> Kanıt 1A: Kolorektal/abdominal cerrahide rutin NG sonda takılmaması (atelektazi ve farenjit yapar) ve rutin lavman/bağırsak temizliği yapılmaması (dehidrasyon ve elektrolit kaybı yapar).'
    ],
    criticalExamPearls: [
      'Klasik Sınav Sorusu: Kanıta Dayalı Hemşireliğin 3 temel bileşenini yazınız -> 1) En iyi bilimsel araştırma kanıtı, 2) Hemşirenin klinik uzmanlığı/deneyimi, 3) Hastanın tercihleri, değerleri ve koşulları.',
      'Klasik Sınav Sorusu: Kanıt piramidinin en üstünde (Düzey I) ne yer alır? -> Randomize Kontrollü Çalışmaların (RKÇ) Meta-Analizi ve Sistematik Derlemeleri. En altında (Düzey V) ne yer alır? -> Uzman görüşü ve vaka raporları.',
      'Klasik Sınav Sorusu: Hemşirelerin kanıta dayalı uygulamaları kliniğe aktarmasının önündeki en sık 3 engel nedir? -> 1) Zaman eksikliği / aşırı iş yükü, 2) İstatistiksel terimleri ve araştırma jargonunu anlamama, 3) Uygulamayı değiştirme konusunda kurumsal yetki/otonomi ve yönetici desteği yetersizliği.'
    ],
    nursingDiagnoses: [
      'Geleneksel Uygulamalara Bağlı Uzamış Açlık, Dehidrasyon ve Post-Op İnsülin Direnci Riski',
      'Uygun Olmayan Tüy Temizliği Yöntemine (Jilet) Bağlı Cerrahi Alan Enfeksiyonu Riski',
      'Gecikmiş Mobilizasyon ve Rutin Kateter/Dren Kullanımına Bağlı Tromboemboli ve Enfeksiyon Riski'
    ],
    drugs: [],
    detailedSections: [
      {
        heading: 'A. Klasik Sınav İçin 4 Hazır Cerrahi PICO Kurgulama Örneği',
        bullets: [
          'Örnek 1 (Pre-Op Açlık): P: Elektif tiroidektomi/abdominal cerrahi geçirecek yetişkin hastalarda, I: Ameliyattan 2 saat öncesine kadar oral karbonhidratlı berrak sıvı verilmesi, C: Gece yarısından itibaren tam açlık (NPO) uygulanmasına kıyasla, O: Postoperatif insülin direncini, susuzluk hissini ve anksiyeteyi azaltır mı?',
          'Örnek 2 (Tüy Temizliği ve CAE): P: Elektif cerrahi girişim uygulanan hastalarda, I: Ameliyat sabahı elektrikli tıraş makinesi (clipper) ile tüy temizliği yapılması, C: Ameliyattan bir gece önce jilet ile tıraş yapılmasına kıyasla, O: Cerrahi alan enfeksiyonu (CAE) oranını düşürür mü?',
          'Örnek 3 (Göğüs Cerrahisi Spirometre): P: VATS ile akciğer rezeksiyonu yapılan hastalarda, I: Ameliyattan 3–7 gün önce başlanan Voldyne teşvik spirometresi eğitimi, C: Sadece ameliyat sonrası standart bakıma kıyasla, O: Postoperatif atelektazi ve pnömoni gelişimini azaltır mı?',
          'Örnek 4 (Ortopedi Pin Dibi Bakımı): P: Eksternal fiksatör veya K-teli uygulanan kırık hastalarında, I: %2 alkollü klorheksidin solüsyonu ile haftalık pin dibi bakımı, C: %0.9 Serum Fizyolojik veya Povidon-iyot ile günlük bakıma kıyasla, O: Pin dibi enfeksiyon oranını azaltır mı?'
        ]
      },
      {
        heading: 'B. Cerrahi Bakımda Geleneksel (Terk Edilen) Uygulamalar vs. Kanıta Dayalı ERAS Uygulamaları',
        bullets: [
          '1) Pre-Op Açlık: Geleneksel -> Gece 24:00’ten sonra NPO. Kanıta Dayalı -> 2 saat berrak sıvı, 6 saat katı gıda, karbonhidrat yüklemesi (Kanıt 1++ A).',
          '2) Cerrahi Alan Tüy Temizliği: Geleneksel -> Gece önceden jiletle tıraş. Kanıta Dayalı -> Gerekmedikçe dokunulmaması, gerekliyse ameliyat sabahı elektrikli makine (clipper) kullanımı (Kanıt 1A).',
          '3) Cilt Antisepsisi: Geleneksel -> Sulu povidon-iyot. Kanıta Dayalı -> %2 Klorheksidin glukonat + %70 İzopropil alkol solüsyonu (Kanıt 1A).',
          '4) Perioperatif Normotermi: Geleneksel -> Pamuklu battaniye. Kanıta Dayalı -> Aktif sıcak hava üflemeli ısıtma (Forced-air warming) ve ısıtılmış İV sıvılarla sıcaklığın >=36°C tutulması (Kanıt 1A).',
          '5) Post-Op Mobilizasyon ve Beslenme: Geleneksel -> Bağırsak sesleri gelene kadar günlerce aç bırakma ve yatak istirahati. Kanıta Dayalı -> İlk 24 saatte erken mobilizasyon ve erken oral beslenme (Kanıt 1A).'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '1. Kanıta Dayalı ERAS Protokolü ile Perioperatif Komplikasyonların Önlenmesi',
        causeAndSigns: 'Cerrahi stres yanıtı, katabolizma, insülin direnci, hipotermi ve hareketsizlik.',
        targetOutcome: 'Hastanın cerrahi stres yanıtının azaltılması, normoterminin korunması ve ilk 24 saatte mobilize olarak komplikasyonsuz taburcu olması.',
        interventions: [
          'Pre-op dönemde hastaya 2 saat berrak sıvı / 6 saat katı gıda kuralı uygulanır ve karbonhidratlı içecek verilir.',
          'İntraoperatif dönemde aktif ısıtma ile vücut sıcaklığı >=36.0°C tutulur ve sıfır-sıvı dengesi (hedefe yönelik sıvı tedavisi) korunur.',
          'Post-op dönemde opioid tüketimini ve ileusu azaltmak için multimodal analjezi uygulanır, kateter/drenler erken çekilir ve ilk 24 saatte mobilizasyon sağlanır.'
        ]
      }
    ],
    dischargeEducation: [
      'KDH Sınav Özeti: Bir uygulamanın kanıta dayalı sayılabilmesi için sadece araştırma sonucu olması yetmez; hemşirenin klinik deneyimi ve hastanın bireysel tercihiyle birleştirilmesi şarttır.',
      'Kanıt Kalitesi Sıralaması: Meta-Analiz / Sistematik Derleme (Düzey I) > Randomize Kontrollü Çalışma - RKÇ (Düzey II) > Yarı-Deneysel / Kohort / Olgu-Kontrol (Düzey III) > Tanımlayıcı Çalışmalar (Düzey IV) > Uzman Görüşü (Düzey V).'
    ]
  },

  // ============================================================================
  // SUNUM 7 (FİNAL KONUSU): AMPUTASYON GEÇİREN HASTANIN HEMŞİRELİK BAKIMI (O.K.)
  // ============================================================================
  {
    id: 'sunum-amputasyon-final',
    title: '7. [FİNAL KONUSU] Amputasyon Geçiren Hastanın Hemşirelik Bakımı — Sol Diz Altı (Transtibial) Amputasyon Vakası (O.K. · 107 Slayt)',
    courseCode: 'DEÜ Hemşirelik Fakültesi · Cerrahi Hastalıkları Hemşireliği Final Vaka Sunumu (Ortopedi 1 Servisi)',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer · Hazırlayanlar: Merve Sandaloğlu & Mehmet Hüseyin Derdiyok',
    categoryId: 'ortopedi',
    examPeriod: 'final',
    pdfUrl: '/assets/aistudio/Amputasyon_ge_iren_hastan_n_hem_irelik_bak_m__vaka_sunumu_b06c09d0.pdf',
    patientCase:
      'Hasta O.K., 23 yaşında erkek (176 cm, 86 kg, BKİ: 27.8 fazla kilolu, İlkokul mezunu, orman kesim işçisi, Balıkesir/Edremit, B Rh+, alerji yok, sigara 1–1.5 paket/gün, anne Tip-2 DM). 12.09.2026’da Ateşli Silah Yaralanması (ASY — Adli Vaka) ile sol popliteal arter yaralanması ve sağ distal femur parçalı kırığı nedeniyle acil yatırıldı. 14.09’da safen ven grefti ile sol popliteal–anterior tibial arter bypass + 100 IU/kg İV yükleme Heparin + Sağ Juguler SVK; 15.09’da tekrarlayan trombüs nedeniyle Fogarty trombektomi (kurşun/plastik tapa tutanakla polise teslim); 25.09’da sağ distal femur kırığına 4 kurşun çıkarılarak plaklı ORİF + sağ uzun bacak atel (spinal anestezi) uygulandı. Sol ayakta >6 saat iskemi ve geri dönüşümsüz nekroz (MESS = 9 puan) gelişmesi, koagülasyonun aşırı yükselmesi (aPTT >180 sn, PT >120 sn, INR >12.5 -> 5.41) üzerine 01.10’da İV Heparin kesildi. 02.10.2026’da (ameliyat günü) 18. günde Kİ-KDE/tromboz riskini önlemek için Sağ Juguler SVK çekildi ve LMA anestezi altında 90 dk süren Sol Diz Altı (Transtibial) Kapalı (Flep) Amputasyon (diz ekleminden 15 cm distalden balık ağzı kesi + Gigli teli + posterior flep) yapıldı.',
    keyHighlights: [
      'Kritik Sıcak İskemi Süresi ve MESS (Mangled Extremity Severity Score): İskelet kası akut sıcak iskemiyi en fazla 4–6 SAAT tolere edebilir; >6 saatte revaskülarizasyon (bypass) yapılsa bile mikrodolaşım hasarı nedeniyle amputasyon riski çok yüksektir. Hasta O.K.’nin MESS Puanı: Yüksek enerjili ASY + femur kırığı (3) + >6 saat nabızsız/soğuk/nekrotik iskemi (3×2=6) + Şok yok SKB>90 (0) + Yaş <30 (0) = TOPLAM 9 PUAN (3–6: yaşayabilir doku; 7–12: AMPUTASYON CERRAHİSİ GEREKSİNİMİ!).',
      'Akut İskeminin 6P Bulgusu ve Tanısal Kriterler: 1) Pain (dinlenmekle geçmeyen iskemik ağrı, demarkasyon hattında 7–8/10), 2) Pallor (elevasyonda soluk, sarkıtınca koyu kırmızı-mor Rubor), 3) Pulselessness (sol popliteal/posterior tibial/pedal nabız YOK, kapiller dolum >3–5 sn), 4) Paresthesia, 5) Paralysis, 6) Poikilothermia (soğukluk) + siyanoz ve kuru/yaş gangren. ABI (Ankle-Brachial Index) normali 0.91–1.30; ABI < 0.50 ciddi tıkanıklık ve yüksek amputasyon riskidir. Düzey belirleme kriteri: TcPO2 ≥ 40 mmHg, demarkasyon hattı, Doppler/arteriografi, kesilen kasın aktif kanaması ve kasılması, Hgb ve Albümin.',
      'Amputasyon Seviyesi ve Teknikleri (Kapalı Flep vs. Açık Giyotin): Transtibial (diz altı) amputasyon en sık yapılan seviyedir; ideal seviye diz ekleminin ~15 cm distali (gastroknemius muskulotendinöz bileşkesi) olup diz eklemi korunduğu için protez uyumu ve enerji tasarrufu çok yüksektir. Enfeksiyon yoksa Kapalı (Flep) Amputasyon (primer sütür — O.K.’de balık ağzı kesi + Gigli teli + posterior flep); aktif enfeksiyon/kontaminasyon varsa drenaj için Açık (Giyotin) Amputasyon yapılır ve enfeksiyon gerileyince 2. cerrahiyle kapatılır.',
      'Pre-Op Ölçekler & Kritik Güvenlik Kararları: Beck Anksiyete Ölçeği (BAI) = 26 Puan (ŞİDDETLİ ANKSİYETE; 0–7 minimal, 8–15 hafif, 16–25 orta, 26–63 şiddetli) — hasta nekroze ayağına bakmak istemiyor; Braden = 16 (düşük risk-sınırda); İtaki II Düşme Riski Pre-Op 9 (düşük-sınırda) -> Post-Op 12 PUAN (YÜKSEK DÜŞME RİSKİ!). 01.10’da INR 5.41 / aPTT >180 sn nedeniyle İV Heparin kesildi; 02.10’da 18. gündeki Sağ Juguler SVK Kİ-KDE ve tromboz riski nedeniyle çekildi; kesiden önceki 60 dk içinde Cezol 1000 mg IV yapıldı, tıraş yapılmadı, B Rh+ ES hazırlandı. (Pre-op dönemde fantom ağrı YOKTUR!)',
      'Post-Op Altın Kurallar (Turnike, 48 Saat Yastık Kuralı & Prone Pozisyon): Yatak başında acil arteriyel kanamaya karşı mutlaka CERRAHİ TURNİKE bulundurulur! Ödemi azaltmak için güdük yalnızca İLK 24–48 SAAT hafif eleve edilir; 48. SAATTEN SONRA güdük altındaki yastık KESİNLİKLE KALDIRILIR (kalça/diz FLEKSİYON KONTRAKTÜRÜNÜ önlemek için!). Post-op 3–4. günden itibaren günde 2–3 kez 20–30 dk YÜZÜSTÜ (PRONE) pozisyon verilir (kalça ekstansiyonunu korumak için).',
      'DEÜ Post-Op NVT Protokolü (Önal, Bilik vd., 2015) ve 16 İlaç / LH Kararları: İlk 4 saat saatte 1, sonraki 4 saat 2 saatte 1, kalan 16 saat 4 saatte 1, ilk 24 saat sonrası 12 saatte 1 (sorun yoksa 5. gün sonlandırılır). Post-op 16 ilaçta klinik muhakeme: Partemol IV AST/ALT/GGT yüksekliği nedeniyle rutin değil LH; Furoson IV TA 109/60 ve Na 134 ↓ olduğu ve Amikaver ile ototoksisite yaptığı için UYGULANMADI; Trinity IV TA 109/60 ve Hgb 8.4 (ağır anemi) nedeniyle UYGULANMADI; Mucinac 4x1 IV karaciğer enzimlerini (129/209 -> 43/69) geriletti ancak antibiyotiklerle (Cezol/Amikaver) AYNI SETTE KARIŞTIRILMAZ!',
      'Fantom Ağrı, Ayna Terapisi (Mirror Therapy) ve Sekiz (8) Sargı Tekniği: Fantom hissi (uzuv varmış gibi algı) ile Fantom ağrısı (ampute uzuvda yanıcı/batıcı/elektriklenme — O.K.’de post-op 0. gün ağrı 7/10) hastaya "psikolojik değil, gerçek nörolojik bir durumdur" şeklinde açıklanır; farmakolojik (Ramadex/Tramadol, gabapentinoid) + non-farmakolojik (Ayna Terapisi, güdüğe hafif dokunma/desensitizasyon, gevşeme) uygulanır. Güdüğü konik (silindirik) şekillendirmek ve "armut güdük" ile turnike etkisini önlemek için 10 cm elastik bandaj ile SEKİZ (8) SARGI yapılır, 6–8 saatte bir açılıp 15–20 dk havalandırılır.'
    ],
    criticalExamPearls: [
      'FİNAL KLASİK TUZAK 1 (Yastık & Prone Kuralı): Amputasyon sonrası güdük altına yastık neden sadece ilk 24–48 saat konur ve 48. saatte kesinlikle kaldırılır? -> 48 saatten uzun elevasyon kalça ve diz FLEKSİYON KONTRAKTÜRÜ oluşturarak protez kullanımını imkansızlaştırır! Kontraktürü önlemek için 3–4. günden itibaren günde 2–3 kez 20–30 dk YÜZÜSTÜ (PRONE) pozisyon verilir.',
      'FİNAL KLASİK TUZAK 2 (Yatak Başı Turnike & Kanama): Post-op ilk 24–48 saatte güdükte ani fışkırır/masif kanama gelişirse ilk müdahale nedir? -> Yatak başında hazır bulundurulan CERRAHİ TURNİKE proksimale uygulanır (veya doğrudan steril kompresyon), güdük eleve edilir, vital/şok takibi yapılır ve acilen cerraha haber verilir.',
      'FİNAL KLASİK TUZAK 3 (MESS = 9 & ABI < 0.50 & TcPO2 ≥ 40): MESS skoru ≥ 7 (O.K.: 9 puan) amputasyon gereksinimini gösterir; ABI < 0.50 yüksek amputasyon riskidir; amputasyon düzeyinin iyileşebilmesi için TcPO2 ≥ 40 mmHg olmalıdır. İskelet kasının sıcak iskemi toleransı en fazla 4–6 saattir.',
      'FİNAL KLASİK TUZAK 4 (16 İlaç & LH Klinik Kararları): Neden Furoson & Trinity uygulanmadı? -> TA 109/60, Na 134 ↓, Hgb 8.4 ve Furoson+Amikaver ototoksisite riski! Pletal neden aç karnına? -> Yağlı yemek emilimi %90 artırıp şiddetli taşikardi yapar (ve KKY’de kontrendike!). Adalat Crono neden kırılmaz? -> GITS lazer delikli sistem bozulursa ölümcül hipotansiyon yapar! Budenosin öncesi neden Tropisal ve sonrası neden ağız çalkalanır? -> Önce bronkodilatasyon (5–10 dk ara), sonra steroid; ağız çalkalama oral kandidiyazisi (pamukçuk) önler! Mucinac neden Cezol/Amikaver ile aynı sette verilmez? -> Antibiyotiği inaktive eder!',
      'FİNAL KLASİK TUZAK 5 (Koltuk Değneği Merdiven & Protez Takvimi): Koltuk değneği koltuk altından 3–4 cm aşağıda tutulur, yük avuç içine verilir (brakiyal pleksus basısını önlemek için). Merdiven ÇIKARKEN önce SAĞLAM BACAK, İNERKEN önce DEĞNEKLER + AMPUTE BACAK ("İyiler yukarı, kötüler aşağı"). Geçici protez 6–8. haftada, kalıcı protez 10–12. haftada takılır.'
    ],
    nursingDiagnoses: [
      '[Pre-Op] İskemik Doku Hasarına ve Sağ Femur Kırığına Bağlı Akut Ağrı (Demarkasyon hattında 7–8/10, Sağ uyluk 4/10)',
      '[Pre-Op] Cerrahi Girişim, Uzuv Kaybı ve Adli Sürece Bağlı Şiddetli Anksiyete (Beck Anksiyete Ölçeği: 26 Puan)',
      '[Pre-Op] Uzuv Kaybı Beklentisi ve Nekroze Ayağa Bakamama ile Karakterize Beden İmajında Bozulma Riski',
      '[Pre-Op] Yüksek Koagülasyon Değerleri (INR 5.41, aPTT >180 sn) ve Heparin Tedavisine Bağlı Kanama Riski',
      '[Post-Op] Cerrahi İnsizyon ve Sinir Kesisine Bağlı Akut Güdük ve Fantom Ekstremite Ağrısı (Post-op 0. gün VAS 7/10)',
      '[Post-Op] Büyük Damar Ligasyonu ve Üçlü Antitrombotik (Oksapar + Coraspin + Pletal) Tedaviye Bağlı Kanama Riski',
      '[Post-Op] Cerrahi İnsizyon, Anemi (Hgb 7.9–8.4) ve Çoklu İV/Kateter Girişimine Bağlı Enfeksiyon Riski (WBC 13.5, NEU %81)',
      '[Post-Op] Sol Diz Altı Amputasyon, Sağ Uzun Bacak Atel ve İlaçlara Bağlı Yüksek Düşme Riski (İtaki II: 12 Puan) ve Fiziksel Mobilitede Bozulma',
      '[Post-Op] Güdük Pozisyonlama Hatalarına Bağlı Kalça/Diz Fleksiyon Kontraktürü Gelişme Riski',
      '[Post-Op] Uzuv Kaybı ve Orman İşçiliği Mesleğinin Etkilenmesine Bağlı Beden İmajında Bozulma ve Rol Performansında Etkisizlik'
    ],
    drugs: [
      {
        name: 'Amikaver 500 mg IV (2x1)',
        activeIngredient: 'Amikasin Sülfat',
        group: 'Aminoglikozid Antibiyotik (Gram Negatif)',
        indication: 'ASY ve iskemik nekroz sonrası Gram (-) cerrahi enfeksiyon tedavisi',
        mechanism: 'Bakteriyel 30S ribozomal alt birime bağlanarak protein sentezini inhibe eder (bakterisidal).',
        sideEffects: 'Nefrotoksisite, geri dönüşsüz Ototoksisite (işitme/denge kaybı), hızlı puşede nöromüsküler blokaj.',
        perioperativeRule: '100–200 ml SF içinde 30–60 dk YAVAŞ infüzyon! Myasthenia Gravis’te kontrendike. Furoson (Furosemid) ile eşzamanlı uygulamadan kaçınılır (ototoksisite artar), Cezol ve Mucinac ile aynı sette karıştırılmaz; üre/kreatinin (O.K.’de 0.53 korundu) ve işitme izlenir.'
      },
      {
        name: 'Cezol 1000 mg IV (Pre-op 2x1 -> Post-op 3x1)',
        activeIngredient: 'Sefazolin Sodyum',
        group: '1. Kuşak Sefalosporin (Cerrahi Profilaksi)',
        indication: 'Ortopedik amputasyon cerrahisinde Gram (+) cerrahi alan enfeksiyonu profilaksisi',
        mechanism: 'Bakteri hücre duvarı peptidoglikan sentezini inhibe eder.',
        sideEffects: 'Alerjik döküntü, penisilin çapraz reaksiyonu, diyare, flebit.',
        perioperativeRule: 'Kesiden önceki 60 dakika içinde (veya turnike şişmeden önce) uygulanır! Ameliyat >4 saat sürerse veya kan kaybı >1500 ml ise ek doz tekrarlanır. Aminoglikozidlerle (Amikaver) ve Mucinac ile aynı İV sette karıştırılmaz!'
      },
      {
        name: 'Partemol 1000 mg IV (3x1 — LH)',
        activeIngredient: 'Parasetamol',
        group: 'Non-Opioid Analjezik / Antipiretik',
        indication: 'Post-op ağrı ve 37.6°C subfebril ateş kontrolü',
        mechanism: 'Santral sinir sisteminde COX enzimini ve prostaglandin sentezini inhibe eder.',
        sideEffects: 'Yüksek dozda ve karaciğer enzimleri yüksekken HEPATOTOKSİSİTE (antidotu: N-Asetilsistein / Mucinac).',
        perioperativeRule: 'O.K.’de AST/ALT (87/110 -> 129/209) ve GGT yüksek olduğu için karaciğeri korumak adına rutin değil LH (Lüzum Hali) uygulandı! 15 dakikada İV infüze edilir, 35–40 dk sonra kontrol ateş/ağrı değerlendirilir.'
      },
      {
        name: 'Ramadex 100 mg IV (3x1)',
        activeIngredient: 'Tramadol HCl',
        group: 'Santral Etkili Zayıf Opioid Analjezik',
        indication: 'Post-op şiddetli güdük ağrısı ve nöropatik fantom ekstremite ağrısı kontrolü (Post-op 0. gün 7/10 -> 1. gün 0/10)',
        mechanism: 'Mü-opioid reseptör agonisti + serotonin ve noradrenalin geri alım inhibisyonu.',
        sideEffects: 'Bulantı-kusma, baş dönmesi, ortostatik hipotansiyon, sedasyon, konstipasyon, yüksek dozda solunum depresyonu ve nöbet eşiğini düşürme.',
        perioperativeRule: 'ASLA hızlı İV puşe yapılmaz (şiddetli bulantı/hipotansiyon!); 100 ml SF’de 15–20 dk yavaş infüze edilir. Solunum sayısı <12/dk izlemi, İtaki II düşme (12 puan) önlemleri ve mobilizasyon/fizyoterapiden 30 dk önce (Berger vd., 2024) planlama önemlidir.'
      },
      {
        name: 'Adalat Crono 30 mg PO (2x1)',
        activeIngredient: 'Nifedipin (GITS Kontrollü Salım)',
        group: 'Dihidropiridin Kalsiyum Kanal Blokörü (Vazodilatatör)',
        indication: 'Amputasyon sonrası güdük periferik vazospazmını çözme ve kan basıncı kontrolü',
        mechanism: 'Lazerle delinmiş ozmotik membran (GITS) ile 24 saat sabit Nifedipin salarak arteriyoler düz kası gevşetir.',
        sideEffects: 'Refleks taşikardi, hipotansiyon, baş ağrısı, periferik ödem; dışkıda boş kabuk ("hayalet tablet") görülmesi normaldir.',
        perioperativeRule: 'KESİNLİKLE KIRILMAZ, EZİLMEZ, ÇİĞNENMEZ (tüm doz ani salınırsa ölümcül hipotansiyon!). Greyfurt suyu YASAK. SKB <90 mmHg ise verilmez, hekime bildirilir.'
      },
      {
        name: 'Coraspin 100 mg PO (1x1)',
        activeIngredient: 'Asetilsalisilik Asit (ASA)',
        group: 'Antiagregan (Enterik Kaplı)',
        indication: 'Arteriyel tromboz profilaksisi ve güdük mikrodolaşımının korunması',
        mechanism: 'Trombosit COX-1 enzimini geri dönüşsüz inhibe ederek Tromboksan A2 sentezini bloke eder.',
        sideEffects: 'GİS irritasyon/kanama, hematom, ekimoz, uzamış kanama süresi.',
        perioperativeRule: 'Enterik kaplı olduğu için kırılmaz/ezilmez, TOK KARNINA (18:00) verilir. O.K.’de Oksapar + Pletal ile ÜÇLÜ ANTİTROMBOTİK tedavi oluşturduğu için güdük hematomu, melena, hematüri ve Hgb (8.4 -> 7.9) çok yakından izlenir!'
      },
      {
        name: 'Furoson 20 mg IV (3x1 — LH · UYGULANMADI)',
        activeIngredient: 'Furosemid',
        group: 'Loop (Kıvrım) Diüretiği',
        indication: 'Lüzum halinde (LH) hipervolemi / akut ödem kontrolü',
        mechanism: 'Henle kulpunun çıkan kalın kolunda Na-K-2Cl kotransportunu inhibe eder.',
        sideEffects: 'Hipotansiyon, Hipokalemi, Hiponatremi, hızlı İV uygulamada OTOTOKSİSİTE.',
        perioperativeRule: 'Dakikada ≤4 mg yavaş İV verilir (hızlı verilirse Amikaver ile sinerjistik kalıcı ototoksisite!). O.K.’de TA 109/60 mmHg (düşük-sınırda) ve serum Na 134 mEq/L ↓ olduğu için klinik değerlendirmeyle UYGULANMADI!'
      },
      {
        name: 'Oksapar 60 mg/0.6 ml SC (2x1)',
        activeIngredient: 'Enoksaparin Sodyum (DMAH)',
        group: 'Düşük Molekül Ağırlıklı Heparin',
        indication: 'Amputasyon ve immobilizasyona bağlı Derin Ven Trombozu (DVT) ve Pulmoner Emboli (PE) profilaksisi (PLT 462 reaktif trombositoz!)',
        mechanism: 'Antitrombin III üzerinden ağırlıklı olarak Faktör Xa’yı inhibe eder.',
        sideEffects: 'Güdük/insizyon kanaması, hematom, enjeksiyon yeri ekimozu, Heparin İlişkili Trombositopeni (HİT).',
        perioperativeRule: 'Göbek deliğinden ≥5 cm uzağa abdominal SC, HAVA KİLİDİ TEKNİĞİ (kabarcık atılmaz!), 90° dik açı ile yapılır, enjeksiyon sonrası ASLA OVUŞTURULMAZ! PLT ve kanama bulguları izlenir.'
      },
      {
        name: 'Pletal 100 mg PO (2x1)',
        activeIngredient: 'Silostazol',
        group: 'Fosfodiesteraz-III (PDE-III) İnhibitörü (Antiagregan + Vazodilatatör)',
        indication: 'Periferik arter hastalığı ve güdük mikrodolaşımını/yara iyileşmesini artırma',
        mechanism: 'Hücre içi cAMP düzeyini artırarak trombosit agregasyonunu önler ve periferik arterleri genişletir.',
        sideEffects: 'Şiddetli TAŞİKARDİ (O.K.’de nabız 108–114/dk katkısı!), baş ağrısı, çarpıntı, ishal, kanama riski.',
        perioperativeRule: 'KONJESTİF KALP YETMEZLİĞİNDE (KKY) KESİNLİKLE KONTRENDİKEDİR! MUTLAKA AÇ KARNINA (yemekten 30 dk önce veya 2 saat sonra) verilir — yağlı gıdalarla alınırsa plazma düzeyi %90 artarak şiddetli taşikardi ve baş ağrısı yapar!'
      },
      {
        name: 'Trinity 10 mg/10 ml IV (1x1 — LH · UYGULANMADI)',
        activeIngredient: 'Gliseril Trinitrat (Nitrogliserin)',
        group: 'Organik Nitrat (Vazodilatatör)',
        indication: 'Lüzum halinde hipertansif acil veya ciddi vazospazm kontrolü',
        mechanism: 'Nitrik oksit (NO) salımı ile cGMP’yi artırarak venöz ve arteriyel düz kası gevşetir.',
        sideEffects: 'Şiddetli hipotansiyon, refleks taşikardi, zonklayıcı baş ağrısı.',
        perioperativeRule: 'PVC setler ilacı emdiği için POLİETİLEN/CAM SET ile perfüzörde titre edilerek verilir! PDE-5 inhibitörü kullanımı ve ağır anemi (Hgb 8.4) kontrendikedir. O.K.’de TA 109/60 mmHg olduğu için UYGULANMADI!'
      },
      {
        name: 'Budenosin 0.5 mg/ml Nebül (2x1)',
        activeIngredient: 'Budesonid',
        group: 'İnhale Kortikosteroid (Antiinflamatuar)',
        indication: 'Post-op SpO2 %94–95 düşüşü, sigara (1–1.5 paket/gün) ve LMA sonrası hava yolu inflamasyon kontrolü',
        mechanism: 'Bronş mukozasında lokal antiinflamatuar etki ile hava yolu ödemini azaltır.',
        sideEffects: 'Oral kandidiyazis (pamukçuk), ses kısıklığı, faringeal irritasyon, maske çevresi cilt irritasyonu.',
        perioperativeRule: 'ÖNCE bronkodilatatör (Tropisal) uygulanır, 5–10 dk sonra hava yolları açılınca Budenosin verilir! Her nebül sonrası ağız mutlaka suyla çalkalanıp tükürülür (pamukçuk önleme) ve yüz yıkanır!'
      },
      {
        name: 'Mucinac 300 mg/3 ml IV (4x1)',
        activeIngredient: 'N-Asetilsistein (NAC)',
        group: 'Mukolitik & Hepatoprotektif (Glutatyon Öncüsü)',
        indication: 'Koyu bronş sekresyonlarını yumuşatma + O.K.’de yükselen karaciğer enzimlerini (AST/ALT 129/209 -> 43/69) koruma',
        mechanism: 'Mukoproteindeki disülfid bağlarını kırar ve karaciğerde glutatyon depolarını yeniler (parasetamol antidotu).',
        sideEffects: 'Bronkospazm (astımlıda dikkat), bulantı, kızarıklık; kükürt/bozuk yumurta kokusu normaldir.',
        perioperativeRule: 'ANTİBİYOTİKLERİ (Cezol, Amikaver) İNAKTİVE ETTİĞİ İÇİN ASLA AYNI İV SETTE KARIŞTIRILMAZ! İnfüzyon öncesi ve sonrası damar yolu mutlaka %0.9 NaCl (SF) ile yıkanır.'
      },
      {
        name: 'Tropisal 0.5/2.5 mg Nebül (4x1)',
        activeIngredient: 'İpratropium Bromür + Salbutamol Sülfat',
        group: 'Kombine Bronkodilatatör (Antikolinerjik + Beta-2 Agonist)',
        indication: 'Post-op bronkospazm önleme, SpO2 %94–95 -> %98–100 optimizasyonu',
        mechanism: 'Muskarinik blokaj + Beta-2 uyarısı ile bronş düz kasını gevşetir.',
        sideEffects: 'TAŞİKARDİ (O.K.’de 108–114/dk katkısı!), tremor, HİPOKALEMİ (K+ düşüşü), ağız kuruluğu; buhar göze kaçarsa midriyazis ve akut dar açılı GLOKOM krizi!',
        perioperativeRule: 'Fowler/yarı oturur pozisyonda verilir. Antikolinerjik buharın göze kaçmasını önlemek için maske yüze tam oturtulur ve gözler kapatılır! Budenosin’den 5–10 dk ÖNCE uygulanır.'
      },
      {
        name: 'Fito Krem (1x1 — LH)',
        activeIngredient: 'Triticum vulgare (Buğday Ekstresi) + Etilenglikol Monofenil Eter',
        group: 'Topikal Epitelizan / Doku Onarıcı',
        indication: 'Lüzum halinde yara çevresi doku onarımı ve epitelizasyonun hızlandırılması',
        mechanism: 'Fibroblast aktivitesini ve kollajen sentezini uyararak re-epitelizasyonu destekler.',
        sideEffects: 'Nadir lokal alerjik kontakt dermatit.',
        perioperativeRule: 'Çapraz kontaminasyonu önlemek için tüp ucu yaraya kesinlikle değdirilmez; steril spatül veya steril gazlı bez ile aseptik teknikle uygulanır.'
      },
      {
        name: 'Stafine %2 Krem (1x1 — LH)',
        activeIngredient: 'Fusidik Asit %2',
        group: 'Topikal Antibakteriyel (Anti-Stafilokokal / MRSA Etkili)',
        indication: 'Lüzum halinde güdük çevresi veya ciltteki lokalize stafilokokal enfeksiyon profilaksisi/tedavisi',
        mechanism: 'Bakteriyel elongasyon faktör G (EF-G) inhibisyonu ile protein sentezini durdurur (S. aureus / MRSA dahil).',
        sideEffects: 'Lokal yanma/kaşıntı, uzun ve kontrolsüz kullanımda bakteriyel direnç gelişimi.',
        perioperativeRule: 'Göz ve mukozalara kesinlikle sürülmez; antibiyotik direncini önlemek için hekim önerisi olmadan 7–14 günden uzun süre kontrolsüz kullanılmaz.'
      },
      {
        name: 'Panto 40 mg PO (1x1)',
        activeIngredient: 'Pantoprazol Sodyum',
        group: 'Proton Pompa İnhibitörü (PPİ)',
        indication: 'Cerrahi stres (Curling) ülseri ve Oksapar+Coraspin kaynaklı GİS kanama profilaksisi',
        mechanism: 'Mide parietal hücrelerinde H+/K+ ATPaz pompasını inhibe ederek asit salgısını baskılar.',
        sideEffects: 'Baş ağrısı, uzun kullanımda Fe, Ca, B12 ve Mg emiliminde azalma (O.K.’de anemi ve iyonize Ca 1.11 ↓ takibi!).',
        perioperativeRule: 'Sabah AÇ KARNINA (06:00, kahvaltıdan 30–60 dk önce) enterik kaplı tablet kırılmadan/ezilmeden yutturulur.'
      }
    ],
    detailedSections: [
      {
        heading: 'A. Hasta Profili, Adli Travma (ASY) Kronolojisi ve Ameliyat Öncesi Hazırlık (s. 4–23)',
        bullets: [
          'Demografik Profil: Hasta O.K., 23 yaş Erkek, 176 cm, 86 kg (BKİ: 27.8 fazla kilolu), İlkokul mezunu, Orman kesim işçisi, Balıkesir/Edremit, Ortopedi 1 Servisi, Kan Grubu: B Rh+, Alerji: Yok, Soygeçmiş: Anne Tip-2 DM, Sigara: 1–1.5 paket/gün (damar spazmı ve yara iyileşmesinde gecikme riski!), Alkol: Sosyal içici.',
          'Kronolojik Cerrahi Süreç: 12.09.2026 Acil Yatış (ASY — Adli Vaka: Sol popliteal arter yaralanması + Sağ distal femur parçalı kırığı) -> 14.09 Safen ven grefti ile sol popliteal-anterior tibial arter bypass + 100 IU/kg İV Yükleme Heparin + distal yatak heparinli SF yıkama + Sağ Juguler SVK -> 15.09 Tekrarlayan trombüs nedeniyle Fogarty kateteri ile femoropopliteal trombektomi (kurşun ve plastik tapa parçaları tutanakla hastane polisine teslim edildi!) -> 25.09 Sağ distal femur kırığı (4 kurşun çıkarıldı, plaklı ORİF + sağ uzun bacak atel, spinal anestezi).',
          '01.10.2026 Kritik Koagülasyon Müdahalesi: Sol ayakta geri dönüşümsüz iskemik nekroz + aPTT >180 sn, PT >120 sn, INR >12.5 -> 5.41 değerleri nedeniyle masif kanama riskini önlemek için İV Heparin tedavisi kesildi.',
          '02.10.2026 Ameliyat Sabahı Hazırlığı: 18 gündür takılı olan Sağ Juguler SVK; kalış süresi uzaması, hemodinamik stabilite ve Kİ-KDE (Kateter İlişkili Kan Dolaşımı Enfeksiyonu) ile santral venöz tromboz riskini önlemek için çekildi; sağ kola 18G geniş lümenli periferik İV açıldı (post-op 1–4. gün sol ön kol 20G İV, Flebit skoru: 0). Sabah 06:00’da 1000 ml %0.9 NaCl IV + kesiden önceki 60 dk içinde Cezol 1000 mg IV yapıldı; ameliyat bölgesi tıraşı yapılmadı; B Rh+ eritrosit süspansiyonu hazırlığı doğrulandı.',
          'Pre-Op Ölçekler & Nabızlar: TA 146/76, Nabız 85/dk, SS 19–22/dk, SpO2 %98–100, Ateş 36.5°C. Beck Anksiyete Ölçeği (BAI) = 26 Puan (Şiddetli Anksiyete — ajite, nekroze ayağa bakamıyor, uyuyamıyor); Braden = 16 (Düşük-sınırda); İtaki II = 9 (Düşük-sınırda). Ağrı: Nekrotik uçta tam his/motor kayıp, demarkasyon hattında 7–8/10 iskemik ağrı, sağ uyluk ORİF 4/10 (Pre-op fantom ağrı YOK!). Nabızlar: Sol popliteal, posterior tibial ve pedal nabız YOK; sağ pedal 83/dk (sağ popliteal & posterior tibial atel nedeniyle kapalı).'
        ]
      },
      {
        heading: 'B. İskemik Nekrozun 5 Aşamalı Patofizyolojisi, MESS Skoru (9 Puan) ve Epidemiyoloji (s. 26–32)',
        bullets: [
          'Kritik Sıcak İskemi Süresi: İskelet kası akut sıcak iskemiyi en fazla 4–6 SAAT tolere edebilir. 6 saatin üzerindeki gecikmelerde revaskülarizasyon (bypass) sağlansa dahi mikrodolaşım hasarı nedeniyle amputasyon riski dramatik artar.',
          'MESS (Mangled Extremity Severity Score — Ekstremite Ezilmesi Şiddet Puanı): 1) İskelet/Yumuşak Doku Yaralanması (Yüksek enerjili ASY + parçalı femur kırığı) = 3 puan; 2) Ekstremite İskemisi (nabızsız, soğuk, nekroz = 3 puan, iskemi >6 saat olduğu için ×2) = 6 puan; 3) Şok (SKB >90 mmHg) = 0 puan; 4) Yaş (<30 yaş, 23 yaş) = 0 puan. TOPLAM = 9 PUAN! (Yorum: 3–6 puan = yaşayabilecek doku; 7–12 puan = AMPUTASYON CERRAHİSİ GEREKSİNİMİ!).',
          '5 Aşamalı İskemik Nekroz Patofizyolojisi: 1) Arteriyel akımın durması ve doku hipoksisi -> 2) Anaerobik glikoliz, ATP tüketimi, laktik asit birikimi ve hücre içi pH düşüşü -> 3) Na+/K+ ATPaz pompa yetmezliği (hücre içine Na+, Ca2+ ve su girişiyle hücresel şişme; hücre dışına K+ ve miyoglobin çıkışı -> rabdomiyoliz/sistemik toksisite) -> 4) Endotel hasarı ve kompartman basıncı artışı -> 5) Enzimatik otoliz ile geri dönüşümsüz İskemik Nekroz (Gangren).',
          'Epidemiyoloji: Alt ekstremite amputasyonlarının %75–80’i Periferik Arter Hastalığı (PAH) ve diyabetik ayak kaynaklıdır; %10–15’i akut travmaya bağlıdır ve 20–40 yaş genç erkeklerde travma 1. sıradadır. Türkiye verisi (Erşen vd., 2020, 558 vaka): Travmatik amputasyonların %94.4’ü erkek ve en sık seviye DİZ ALTI (TRANSTİBİAL) amputasyondur.',
          'Akut İskeminin 6P Bulgusu: Pain (dinlenmekle geçmeyen şiddetli ağrı), Pallor (elevasyonda solukluk, sarkıtınca koyu kırmızı-mor Rubor), Pulselessness (nabızsızlık, kapiller dolum >3–5 sn), Paresthesia (uyuşma/karıncalanma), Paralysis (motor kayıp), Poikilothermia (ekstremite soğukluğu) + Siyanoz ve Gangren.'
        ]
      },
      {
        heading: 'C. Tanı Yöntemleri (ABI, TcPO2), Amputasyon Seviyeleri ve Ameliyat Notu (s. 40–49)',
        bullets: [
          'ABI (Ankle-Brachial Index — Ayak Bileği-Kol İndeksi): Normal aralık 0.91–1.30; ABI < 0.50 ciddi arteriyel tıkanıklık ve YÜKSEK AMPUTASYON RİSKİ anlamına gelir.',
          'Amputasyon Düzeyi Belirleme Kriterleri: 1) Transkütanöz Oksijen Basıncı (TcPO2 ≥ 40 mmHg yara iyileşmesi için kritik eşik!), 2) Demarkasyon (canlı-ölü doku sınır) hattı, 3) Renkli Doppler USG / Arteriografi, 4) Ameliyatta kesilen kasın aktif kanaması ve kasılma yanıtı, 5) Hgb ve Serum Albümin (beslenme/iyileşme kapasitesi).',
          'Alt Ekstremite Amputasyon Seviyeleri: Parsiyel ayak (Parmak, Transmetatarsal, Lisfranc, Chopart, Boyd, Pirogoff) -> Syme (tibio-talar ayak bileği dezartikülasyonu) -> Transtibial / Diz Altı (en sık, ideal seviye diz ekleminin ~15 cm distali, gastroknemius muskulotendinöz bileşkesi; diz eklemi korunduğu için protez uyumu çok yüksek) -> Diz Dezartikülasyonu (patella çıkarılmaz) -> Transfemoral / Diz Üstü (femur kondilinin 10 cm yukarısı – trokanter minörün 5 cm distali) -> Kalça Dezartikülasyonu & Hemipelvektomi.',
          'Üst Ekstremite Seviyeleri: Dijital/Parsiyel el -> El bileği dezartikülasyonu -> Transradial (dirsek altı) -> Dirsek dezartikülasyonu -> Transhumeral (dirsek üstü) -> Omuz dezartikülasyonu & Forequarter.',
          'Kapalı (Flep) vs. Açık (Giyotin) Amputasyon: Enfeksiyon yoksa güdük cilt flebi ile primer sütürlenerek kapatılır (Kapalı/Flep Amputasyon). Aktif enfeksiyon/gazlı gangren/ağır kontaminasyon varsa drenaj sağlamak için yara açık bırakılır (Açık/Giyotin Amputasyon), enfeksiyon kontrol altına alınınca 2. cerrahi ile kapatılır.',
          'Hasta O.K. Ameliyat Notu (02.10.2026): Süre 90 dk, Anestezi: LMA, kan ürünü/implant kullanılmadı. Diz ekleminden 15 cm distalden sirküler balık ağzı cilt kesisi yapıldı, tibia/fibula Gigli teli ile kesildi, posterior flep tibia üzerine dikilerek primer kapatıldı (Kapalı Amputasyon), steril batikonlu pansuman ve elastik bandaj uygulandı.'
        ]
      },
      {
        heading: 'D. Post-Op Gün Gün Klinik Seyir, Laboratuvar Trendleri ve DEÜ NVT Protokolü (s. 51–65)',
        bullets: [
          'DEÜ Hastanesi Post-Op NVT Sıklığı Protokolü (Önal, Bilik vd., 2015): Ameliyat sonrası İlk 4 saat SAATTE 1 -> Sonraki 4 saat 2 SAATTE 1 -> Geriye kalan 16 saat 4 SAATTE 1 -> İlk 24 saat sonrası 12 SAATTE 1 -> Sorun gelişmezse 5. GÜNDE SONLANDIRILIR.',
          'Post-Op 0. Gün (02.10): Şiddetli güdük + fantom ağrısı (7/10), yatak başında acil CERRAHİ TURNİKE hazır bulunduruldu, güdük ilk 24–48 saat ödem kontrolü için hafif eleve edildi, NPO -> R1 geçişi.',
          'Post-Op 1. Gün (03.10): Ateş 37.6°C -> Partemol IV (LH) ile 37.0°C’ye düştü; TA 114/49 -> 109/60 mmHg, Nabız 108–114/dk (taşikardi nedenleri: Pletal + Tropisal + Adalat refleks taşikardi + anemi); SpO2 %94–95 -> Tropisal + Budenosin nebül + Mucinac IV ile düzeldi; WBC 12.5 ↑, Hgb 8.5 ↓, AST/ALT 87/110 ↑; Ramadex + Partemol sonrası Ağrı 0/10.',
          'Post-Op 2. Gün (04.10): 48. SAAT DOLDUĞU İÇİN GÜDÜK ALTINDAKİ YASTIK KESİNLİKLE KALDIRILDI! WBC 13.5 ↑ (NEU %81), Hgb 8.4 ↓ (takip 7.9 ↓), cerrahi stres hiperglisemisi (Glukoz 120–153 mg/dL) nedeniyle R3 Tuzsuz Diyabetik Diyet düzenlendi; Ayna Terapisi (Mirror Therapy) eğitimi verildi.',
          'Post-Op 3–4. Gün (05–06.10): Kalça fleksiyon kontraktürünü önlemek için günde 2–3 kez 20–30 dk yüzüstü (prone) pozisyonlama, ROM/izometrik egzersizler ve 10 cm elastik bandaj ile sekiz (8) sargı eğitimi başlatıldı. İtaki II Düşme Riski: 12 Puan (Yüksek Risk).',
          'Takip Laboratuvar Trendleri (08–12.10): CK 366 U/L ↑ (iskemik kas yıkımı); AST/ALT 129/209 -> Mucinac 4x1 IV sonrası 43/69’a geriledi; GGT/ALP 476/378 ↑; Albümin 3.12 g/dL ↓ (yara iyileşmesi için protein desteği gerekli!); Na 134 ↓; İyonize Ca 1.11 ↓; Kreatinin 0.53 ↓ (kas kütlesi/uzuv kaybı; Amikaver’e rağmen böbrek fonksiyonu korundu!); PLT 462 ↑ (reaktif trombositoz -> DVT riski!); Glukoz 78 regüle; Kan Gazı: pH 7.445 / pCO2 33.8 ↓ / HCO3 24.6 / sO2 %100.'
        ]
      },
      {
        heading: 'E. Sunumdaki 4 Güncel Kanıta Dayalı Çalışma (2024–2026) ve Klinik Yansımaları (s. 36, 39, 58, 65)',
        bullets: [
          'Cici vd. (2025) — 175 Cerrahi Hasta: Pre-op dönemde psikososyal ve spiritüel destek alan hastalarda post-op ağrı düzeyleri anlamlı derecede düşük ve yaşam bulguları daha stabildir (O.K.’nin BAI 26 şiddetli anksiyete yönetiminde temel kanıt!).',
          'Durmaz Edeer vd. (2026) — 65 Ortopedi Bakım Vereni: Ortopedi ameliyatı gününde aile/bakım verenlerin %27.7’si belirgin stres yaşamaktadır; ailenin süreç hakkında düzenli bilgilendirilmesi hemşirelik bakımının ayrılmaz parçasıdır.',
          'Berger vd. (2024) — 60 Cerrahi Hasta: İlk 3 günde erken mobilizasyonu engelleyen en sık 3 faktör: 1) Yorgunluk (%44), 2) Düşme/hareket korkusu (%33), 3) Güdük/cerrahi ağrısı (%24). Klinik Kanıt Önerisi: Mobilizasyon veya fizyoterapiden 30 DAKİKA ÖNCE analjezik uygulanmalıdır!',
          'Kurt & Yazıcı (2025): Çoklu İV infüzyon alan hastalarda her şiftte şeffaf pansuman üzerinden flebit skoru değerlendirilmeli ve uyumsuz ilaç infüzyonları arasında damar yolu mutlaka %0.9 NaCl (SF) ile yıkanmalıdır (O.K.’de sol ön kol 20G İV Flebit Skoru: 0 olarak korundu!).'
        ]
      },
      {
        heading: 'F. Post-Op Komplikasyon Yönetimi: Kanama, Enfeksiyon, Kontraktür ve Fantom Ağrı (s. 87–96)',
        bullets: [
          '1) Kanama ve Hematom: Büyük damar (popliteal/tibial) ligasyonu + Oksapar + Coraspin + Pletal nedeniyle ilk 24–48 saat en kritik dönemdir. Pansuman saatlik kontrol edilir, yatak başında cerrahi turnike hazır tutulur, Hgb/Hct (8.4 -> 7.9) ve şok belirtileri izlenir.',
          '2) Enfeksiyon ve Yara Ayrılması: Post-op 2. gün WBC 13.5 ↑ (NEU %81), Albümin 3.12 ↓ ve sigara öyküsü riski artırır. Aseptik pansuman, Cezol + Amikaver (ve gerekirse Stafine %2 Krem), kan şekeri regülasyonu ve yüksek proteinli beslenme sağlanır.',
          '3) Fleksiyon Kontraktürü: 48. saatten sonra güdük altına yastık konması, güdüğün yatak/sandalye kenarından sarkıtılması veya uzun süre oturma diz ve kalçada fleksiyon kontraktürü geliştirir. Çözüm: 48. saatte yastığı kaldırma + günde 2–3 kez 20–30 dk yüzüstü (prone) yatma + ROM/izometrik egzersizler.',
          '4) Fantom Ekstremite Hissi ve Fantom Ağrısı: Kesilen uzuvdaki sinir uçlarının kortikal temsili nedeniyle oluşan GERÇEK nörolojik bir durumdur (pre-op dönemde görülmez!). Farmakolojik (Ramadex/Tramadol, gabapentinoid) + Non-farmakolojik (Ayna Terapisi [Mirror Therapy], güdük masajı/desensitizasyon, gevşeme, dikkat dağıtma) birlikte uygulanır.'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '[Pre-Op 1] İskemik Doku Hasarı ve Sağ Femur Kırığına Bağlı Akut Ağrı',
        causeAndSigns: 'Sol ayakta demarkasyon hattında dinlenmekle geçmeyen 7–8/10 şiddetinde iskemik ağrı, sağ uyluk ORİF hattında VAS 4/10 ağrı, huzursuzluk.',
        targetOutcome: 'Ameliyat öncesi dönemde hastanın ağrı şiddetinin VAS ≤3/10 düzeyine inmesi ve konforunun artması.',
        interventions: [
          'Ağrının yeri, niteliği, şiddeti (VAS) ve iskemik ağrı ile sağ femur ağrısının ayrımı düzenli değerlendirilir.',
          'Hekim istemindeki analjezikler zamanında uygulanır, uygulamadan 30–40 dk sonra yanıt kaydedilir.',
          'Sağ uzun bacak atelindeki ekstremite nörovasküler (NVT) açıdan izlenir, sol iskemik ayağa travma/bası önlenir ve non-farmakolojik gevşeme/nefes teknikleri öğretilir.'
        ]
      },
      {
        diagnosis: '[Pre-Op 2] Uzuv Kaybı, Cerrahi Girişim ve Adli Sürece Bağlı Şiddetli Anksiyete',
        causeAndSigns: 'Beck Anksiyete Ölçeği (BAI) = 26 Puan (Şiddetli Anksiyete), ajitasyon, uykusuzluk, nekroze ayağa bakmaktan kaçınma.',
        targetOutcome: 'Hastanın anksiyete belirtilerinin azalması, ameliyat ve protez süreci hakkında gerçekçi beklenti geliştirmesi.',
        interventions: [
          'Terapötik iletişimle hastanın korkularını ve öfkesini ifade etmesine olanak tanınır; Cici vd. (2025) kanıtına göre psikososyal/spiritüel destek sağlanır.',
          'Durmaz Edeer vd. (2026) kanıtına göre ameliyat günü yüksek stres yaşayan aile/bakım verenler süreç hakkında bilgilendirilerek bakıma dahil edilir.',
          'Ameliyat öncesi protez ve rehabilitasyon aşamaları (6–8. hf geçici, 10–12. hf kalıcı protez) hakkında umut verici ama gerçekçi bilgi verilir.'
        ]
      },
      {
        diagnosis: '[Pre-Op 3] Yüksek Koagülasyon Parametrelerine (INR 5.41, aPTT >180 sn) Bağlı Kanama Riski',
        causeAndSigns: 'Heparin infüzyonuna bağlı PT >120 sn, aPTT >180 sn, INR >12.5 -> 5.41, Hgb 9.0 ↓.',
        targetOutcome: 'Ameliyat öncesi dönemde aktif kanama gelişmemesi ve koagülasyonun güvenli sınıra dönmesi.',
        interventions: [
          '01.10.2026’da hekim istemiyle İV Heparin kesilir; kontrol INR/aPTT ve Hgb/Hct izlenir.',
          'Diş eti, burun, kateter giriş yeri (sağ juguler SVK) ve idrar/dışkı kanama açısından gözlenir; ameliyat öncesi B Rh+ eritrosit süspansiyonu hazırlığı teyit edilir.'
        ]
      },
      {
        diagnosis: '[Post-Op 1] Cerrahi İnsizyon ve Sinir Kesisine Bağlı Akut Güdük ve Fantom Ekstremite Ağrısı',
        causeAndSigns: 'Post-op 0. gün VAS 7/10 güdük ve fantom ağrısı, sinir uçlarının kesilmesi.',
        targetOutcome: 'Hastanın güdük ve fantom ağrısının VAS ≤2/10 düzeyinde tutulması ve Ayna Terapisini bağımsız uygulayabilmesi.',
        interventions: [
          'Güdük ağrısı (insizyon/ödem) ile fantom ağrısı (yanma/batma/elektriklenme) ayırt edilir; fantom ağrının psikolojik değil gerçek nörolojik bir durum olduğu açıklanır.',
          'Ramadex 100 mg IV (15–20 dk yavaş infüzyon) ve gerekirse LH Partemol IV uygulanır; Berger vd. (2024) kanıtına göre mobilizasyondan 30 dk önce analjezik planlanır.',
          'Post-op 2. günden itibaren Ayna Terapisi (Mirror Therapy) eğitimi verilir ve güdüğe nazik desensitizasyon/gevşeme teknikleri uygulanır.'
        ]
      },
      {
        diagnosis: '[Post-Op 2] Büyük Damar Ligasyonu ve Üçlü Antitrombotik Tedaviye (Oksapar + Coraspin + Pletal) Bağlı Kanama Riski',
        causeAndSigns: 'Transtibial cerrahi kesi, Hgb 8.5 -> 8.4 -> 7.9 ↓, üçlü antitrombotik tedavi.',
        targetOutcome: 'Aktif güdük kanaması veya hematom gelişmemesi, yaşam bulgularının stabil kalması.',
        interventions: [
          'Yatak başında acil arteriyel kanamaya karşı CERRAHİ TURNİKE hazır bulundurulur.',
          'Güdük pansumanı kanama/sızıntı açısından saatlik izlenir; DEÜ NVT protokolüne (4×1s, 2×2s, 4×4s, sonra 12s) uyulur.',
          'TA 109/60 mmHg ve Hgb 8.4 olduğu için LH Furoson ve Trinity uygulanmaz; Hgb/Hct, nabız (108–114/dk) ve kanama bulguları yakından izlenir.'
        ]
      },
      {
        diagnosis: '[Post-Op 3] Yanlış Pozisyonlamaya Bağlı Kalça ve Diz Fleksiyon Kontraktürü Gelişme Riski',
        causeAndSigns: 'Transtibial amputasyon sonrası koruyucu fleksiyon eğilimi ve immobilizasyon.',
        targetOutcome: 'Hastada kalça veya diz fleksiyon kontraktürü gelişmeden proteze uygun silindirik güdük şeklinin kazanılması.',
        interventions: [
          'Güdük ödemini azaltmak için yalnızca ilk 24–48 saat hafif eleve edilir; 48. SAATTE güdük altındaki yastık KESİNLİKLE KALDIRILIR!',
          'Post-op 3–4. günden itibaren günde 2–3 kez 20–30 dakika yüzüstü (prone) pozisyon verilir; uyluklar arasına/sırt altına yastık konmaz ve bacak bacak üstüne atılmaz.',
          'Güdük yatak veya sandalye kenarından sarkıtılmaz (tekerlekli sandalyede düz destek tahtası kullanılır); 10 cm elastik bandaj ile sekiz (8) sargı ve 5 temel izometrik/ROM egzersiz uygulanır.'
        ]
      },
      {
        diagnosis: '[Post-Op 4] Sol Diz Altı Amputasyon, Sağ Uzun Bacak Atel ve İlaçlara Bağlı Yüksek Düşme Riski ve Mobilitede Bozulma',
        causeAndSigns: 'İtaki II Düşme Riski Skoru = 12 Puan (Yüksek Risk), sol transtibial amputasyon + sağ uzun bacak atel, Ramadex/Adalat kullanımı, gece fantom hissiyle ayağa kalkma riski.',
        targetOutcome: 'Hastanın düşme yaşamadan güvenli transfer ve koltuk değneği kullanım becerisi kazanması.',
        interventions: [
          'Yatak en alçak seviyede ve kenarlıklar kaldırılmış tutulur; gece fantom hissine bağlı "ayağım varmış gibi" yataktan kalkmaması için sık hatırlatma yapılır ve çağrı zili erişilebilir tutulur.',
          'Berger vd. (2024) doğrultusunda fizyoterapi/mobilizasyondan 30 dk önce analjezi sağlanır; koltuk değneği (koltuk altından 3–4 cm aşağıda, yük avuç içinde) ve merdiven kuralı öğretilir.'
        ]
      },
      {
        diagnosis: '[Post-Op 5] Cerrahi İnsizyon, Anemi ve Çoklu İV İnfüzyonlara Bağlı Enfeksiyon Riski',
        causeAndSigns: 'Post-op 2. gün WBC 13.5 ↑ (NEU %81), Albümin 3.12 ↓, 1. gün ateş 37.6°C, sigara öyküsü.',
        targetOutcome: 'Güdük insizyonunda cerrahi alan enfeksiyonu ve İV kateter flebiti gelişmemesi (Flebit skoru: 0).',
        interventions: [
          'Ameliyat günü 18. gündeki Sağ Juguler SVK çekilerek Kİ-KDE önlenir; Kurt & Yazıcı (2025) kanıtına göre her şiftte şeffaf pansumanla flebit izlemi ve infüzyonlar arası SF yıkama (özellikle Mucinac ile Cezol/Amikaver arasında!) yapılır.',
          'Aseptik pansuman, Cezol + Amikaver (ve gerekirse Stafine %2 Krem), kan şekeri regülasyonu (R3 tuzsuz diyabetik diyet) ve yüksek proteinli/C vit/çinko beslenme sağlanır.'
        ]
      }
    ],
    dischargeEducation: [
      '1) Güdük Bakımı ve 10 cm Elastik Bandaj ile Sekiz (8) Sargı Tekniği: Dikişler alındıktan sonra güdük her gün ılık sabunlu suyla yıkanıp tampon hareketlerle kurulanır, alkol/tahriş edici maddeler sürülmez ve her gün ayna ile kızarıklık/açılma/bası açısından kontrol edilir. Güdüğü proteze hazırlamak ve "armut güdük" ile turnike etkisini önlemek için 10 cm elastik bandaj ile SEKİZ (8) şeklinde sarılır; bandaj her 6–8 SAATTE BİR açılıp 15–20 dk havalandırılır ve yeniden sarılır.',
      '2) Pozisyonlama ve Kontraktür Önleme Kuralları: İlk 24–48 saatten sonra güdük altına KESİNLİKLE YASTIK KONMAZ; güdük yatak veya sandalye kenarından sarkıtılmaz (tekerlekli sandalyede düz destek tahtası kullanılır). Kalça fleksiyon kontraktürünü önlemek için her gün 2–3 kez 20–30 dk YÜZÜSTÜ (PRONE) yatılır; uyluklar arasına/sırt altına yastık konmaz, bacak bacak üstüne atılmaz ve 5 temel izometrik/ROM egzersiz düzenli yapılır.',
      '3) Koltuk Değneği, Güvenli Mobilizasyon ve Protez Takvimi: Koltuk değneği koltuk altından 3–4 cm aşağıda olmalı ve vücut ağırlığı koltuk altına değil AVUÇ İÇLERİNE verilmelidir. MERDİVEN KURALI: Çıkarken önce SAĞLAM BACAK, inerken önce DEĞNEKLER ve AMPUTE BACAK! Gece uyanınca fantom hissine bağlı düşme riskine karşı hemen ayağa kalkılmamalıdır. Protez Takvimi: 6–8. haftada GEÇİCİ PROTEZ, 10–12. haftada KALICI PROTEZ!',
      '4) Beslenme ve Sigarayı Bırakma (ALO 171): Yara iyileşmesi ve düşük Albümin (3.12) / anemi (Hgb 7.9) toparlanması için yüksek protein, C vitamini, demir, çinko, kalsiyum, D vitamini ve günde 2.5–3 L su tüketilmelidir. Pletal ve Coraspin etkinliğini korumak ve SAĞLAM BACAĞI damar tıkanıklığından korumak için sigaranın tamamen bırakılması (ALO 171 Sigara Bırakma Danışma Hattı) hayati önem taşır.',
      '5) Psikososyal Destek ve İşe Dönüş (Gündüz vd., 2024): Orman kesim işçiliği gibi ağır fiziksel meslek sonrası mesleki rehabilitasyon, psikolojik destek, akran/hasta dernekleriyle iletişim ve aile katılımı ile beden imajına uyum desteklenir.'
    ]
  },

  // ============================================================================
  // SUNUM 8 (FİNAL KONUSU — TASLAK SÜRÜM): ANEVRİZMA CERRAHİSİ VAKA SUNUMU (HASTA G.Ö. · 99 SLAYT)
  // ============================================================================
  {
    id: 'sunum-anevrizma-final',
    title:
      '8. [FİNAL · TASLAK] Anevrizma Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (Renal Arter Anevrizması & FMD — Hasta G.Ö.)',
    courseCode: 'Cerrahi Hastalıkları Hemşireliği A.D. · Göğüs Kalp Damar Cerrahisi Servisi (10. Hafta)',
    instructor: 'Prof. Dr. Aylin Durmaz Edeer · Hazırlayan: Eyüphan Ercan (99 Slayt · Taslak)',
    categoryId: 'kardiyoloji',
    examPeriod: 'final',
    isDraft: true,
    draftNotice:
      'Bu sunum henüz taslak/tamamlanmamış sürüm olarak yüklendi (s. 96–99: post-op 2. bakım planı, taburculuk eğitimi ve oyun slaytları boş şablon halinde). Revize edilmiş final sunumu yüklendiğinde bu modül ve PDF otomatik olarak güncellenecektir.',
    pdfUrl: '/assets/aistudio/Sunum_S_ablon_u_b014ed72.pdf',
    patientCase:
      'Hasta G.Ö. (44 yaş, Kadın, Ön Lisans, Kat Servis Personeli, Karabağlar/İzmir, Oda 3206-4, Boy: 160 cm, Kilo: 60 kg, BKİ: 23.44 kg/m², Kan Grubu: B Rh+, Alerji: LATEKS, Soygeçmiş: Anne Meme Ca, Sigara: 25 yıl günde 1 paket — 1 aydır bırakmış, Alkol: Yılda 1–2): 13 yıl önce vokal polip eksizyonu pre-op değerlendirmesinde hipertansiyon fark edilerek Malign Hipertansiyon ve Fibromüsküler Displazi (FMD) tanısı almış, 13 yıldır yıllık BT ile izlenmiştir. 15 gün önceki rutin BT kontrolünde sağ renal arterde 18 mm ve komşuluğunda 15 mm iki anevrizmatik genişleme + renal arter darlığı (renal kan akımı 320 cm/sn) saptanması üzerine bilateral/aortorenal bypass planıyla 11.11.2026’da yatırıldı. Ameliyatta (ITGA + median laparotomi + eşzamanlı femoral insizyon) vena safena magna (VSM) greft için hazırlandı ancak kullanılmadı; sağ renal arterdeki 2 anevrizma nativ arter proksimalinden bağlanıp transfiksiyon dikişiyle eksize edildi ve batına 28F batın dreni yerleştirildi. Post-op 1–2. günde (14–15.11.2026) juguler SVK, sol el üstü 16G İV, NG sonda (post-op 5 oral kapalı), Foley sonda (AÇT +790/+30), 28F batın dreni mevcuttu; ağrı Post-op 1: 10/10 -> Post-op 2: 8/10, İtaki Düşme Riski 4 -> 12 (Yüksek Risk), Braden 23 -> 16 (Düşük Risk), bağırsak sesleri hipoaktif (0/0/0/0, defekasyon -7).',
    keyHighlights: [
      'Anevrizma Tanımı (ESC 2024): Arter duvarının yapısal bütünlüğünün bozulması sonucu damar çapının normal genişliğinin EN AZ %50 (1.5 KATI) kadar kalıcı ve anormal genişlemesidir. SINAV TUZAĞI: Varis bir anevrizma DEĞİLDİR! Varis, toplardamarların genişleyip kıvrımlı hale geldiği venöz bir dolaşım bozukluğudur.',
      '4 Temel Anevrizma Türü: 1) Mikotik (Enfeksiyöz) Anevrizma (bakteriyel/fungal enfeksiyon, enfektif endokardit, septik emboli; yüksek rüptür riski), 2) Sakküler Anevrizma (damarın bir yanında dar boyunlu kese şeklinde çıkıntı; en sık beyin Willis poligonu -> SAK), 3) Füziform Anevrizma (damarın tüm çevresini saran iğ şeklinde uzun genişleme, boyun yok; en sık aort, karotis, popliteal), 4) Psödoanevrizma (tam kat duvar yırtığı sonrası kanın çevre doku kesesinde toplanması, gerçek arter duvarı yok; travma/girişimsel işlem sonrası).',
      'Anevrizma Patofizyolojisi (Costa vd., 2023): Başlatıcı risk etkenleri (HT, sigara, genetik, inflamasyon, FMD) -> Damar düz kas hücresi kaybı -> Elastin liflerinin parçalanması ve kollajen değişikliği -> Matriks Metalloproteinaz (MMP) enzim aktivasyonuyla hücre dışı matriks yıkımı -> Damar duvarının mekanik dayanıklılığının azalması -> Kan basıncı etkisiyle ilerleyici çap genişlemesi -> Komplikasyonlar (Tromboz/distal emboli, Rüptür ve kanama, Organ perfüzyon bozukluğu).',
      'Fibromüsküler Displazi (FMD) & Renal Arter Anevrizması (Tournebize 2024, Østergaard 2024, Sanidas 2016): Orta büyüklükteki arterleri (özellikle renal ve karotis) tutan, ATEROSKLEROTİK VE İNFLAMATUVAR OLMAYAN nadir damar duvarı hastalığıdır. Görüntülemede tipik "BONCUK DİZİSİ" (string-of-beads) görünümü + stenoz + anevrizma birlikte görülür. FMD hastalarında anevrizma sıklığı %21.6–30.6 olup çoklu damar tutulumu nedeniyle beyinden pelvise (brain-to-pelvis) kapsamlı görüntüleme önerilir.',
      'Epidemiyoloji & Cinsiyet Farkı: Genel aort anevrizmaları (ESC 2024) toplumda %1–3 sıklıkta olup ERKEKLERDE kadınlara göre ~4 kat daha sıktır (65 yaş üstü erkek AAA %1.3–3.3). Buna karşın RENAL ARTER ANEVRİZMASI (Leone 2025) KADIN hastalarda ve 50–60 yaş sonrasında daha sık görülür (FMD, bağ dokusu hastalığı, malign HT)!',
      'Tanı Yöntemleri: Bilgisayarlı Tomografi Anjiyografi (BTA — kontrastlı 3D damar anatomisi, çap/şekil ve dallarla ilişkiyi gösterdiği için cerrahi planlamada ALTIN STANDART!), Doppler USG (ses dalgalarıyla akım yönü/hızı takibi), MRA (manyetik alan/radyo dalgası), DSA (kateterle arter içi kontrastlı görüntüleme) ve Ekokardiyografi (eşlik eden kalp hastalığı taraması).',
      'Klinik Bulgular (Klausner vd., 2015 — 760 Hasta): %75 ASEMPTOMATİK (başka incelemede tesadüfen saptanır!), %10 Dirençli Hipertansiyon, %6 Böğür/Yan Ağrısı, %4 Hematüri, %2 Karın Ağrısı, %3 Diğer (sırt ağrısı, nadiren abdominal kitle ve renal arter üfürümü). RÜPTÜR ACİLİ: Ani ve şiddetli yan/karın ağrısı + hematüri + hipotansiyon + taşikardi + soğuk-soluk-nemli cilt + hemorajik şok + bilinç değişikliği!',
      'Cerrahi Sonuçlar Meta-Analizi (Choksi vd., 2023 — 38 çalışma, 4.026 hasta): Akut Böbrek Yetmezliği (ABY) oranı Açık Cerrahide %7, Endovasküler Tedavide %4.9 bulunmuştur; toplam komplikasyon ve mortalitede iki yöntem arasında anlamlı fark saptanmamıştır.'
    ],
    criticalExamPearls: [
      'Anevrizma = Damar çapının normalin en az %50 (1.5 katı) kalıcı artışı! Varis bir anevrizma DEĞİLDİR (venöz genişlemedir). FMD ise aterosklerotik ve inflamatuvar OLMAYAN damar hastalığıdır ("boncuk dizisi" görünümü)!',
      'Klinik İlaç Tuzakları (Hasta G.Ö.): 1) Adalat Crono (Nifedipin) ve Flubest/Fludex SR (İndapamid) uzatılmış salımlı tabletlerdir -> ASLA KIRILMAZ, EZİLMEZ, ÇİĞNENMEZ! 2) Arlec (Karvedilol — non-selektif beta+alfa1 bloker) ASLA ANİDEN KESİLMEZ (rebound taşikardi, hipertansiyon, anjina pektoris ve Mİ yapar!). 3) Kardozin (Doksazosin — alfa1 bloker) belirgin ORTOSTATİK HİPOTANSİYON yapar! 4) Spylacton (Spironolakton) en önemli yan etkisi HİPERKALEMİ (K+ yüksekliği)dir!',
      'Hasta G.Ö. Güvenlik & Post-Op Alarmları: LATEKS ALERJİSİ (ameliyathane ve serviste latekssiz eldiven/sonda şart!), pre-op sigara 25 paket-yıl (1 aydır bırakmış), post-op 1. gün şiddetli ağrı (10/10 -> 8/10), İtaki 4 -> 12 (YÜKSEK DÜŞME RİSKİ!), post-op 5 oral kapalı/NG takılı ve bağırsak sesleri 0/0/0/0 (hipoaktif, defekasyon -7 -> İLEUS riski!) ve anastomoz kaçağı/kanama/renal tromboz takibi!'
    ],
    nursingDiagnoses: [
      '[Pre-Op] Rüptür Gelişme Riski (ESVS 2025)',
      '[Pre-Op] Akut Böbrek Hasarı (ABH) Riski (Prowle vd. 2021 ADQI/POQI GRADE 1A/1C)',
      '[Pre-Op] Etkisiz Renal Doku Perfüzyonu Riski (ERAS 2022 GRADE 1A/1C)',
      '[Pre-Op] Kan Basıncında Dengesizlik Riski, Elektrolit & Sıvı Volüm Dengesizliği Riski',
      '[Pre-Op] Konstipasyon Riski (Defekasyon -2), Anksiyete, Bilgi Eksikliği, Uyku Örüntüsünde Bozulma, İnfiltrasyon/Flebit Riski',
      '[Post-Op] Renal Doku Perfüzyonunda Bozulma Riski ve Kanama Riski (Anastomoz / Cerrahi Alan)',
      '[Post-Op] Akut Ağrı (Post-op 1: 10/10, Post-op 2: 8/10)',
      '[Post-Op] Gastrointestinal Motilitede Bozulma / İleus Riski (NG takılı, oral kapalı, bağırsak sesleri 0/0/0/0, defekasyon -7)',
      '[Post-Op] Düşme Riski (İtaki: 12 Puan Yüksek Risk) ve Fiziksel Mobilitede Bozulma (Yardımla Mobil)',
      '[Post-Op] Etkisiz Hava Yolu Temizliği, Gaz Değişiminde Bozulma Riski, Tromboembolizm Riski, Beslenme Şeklinde Değişiklik, Oral Mukoz Membranda / Deri Bütünlüğünde Bozulma Riski (NG)'
    ],
    drugs: [
      {
        name: 'Adalat Crono 30 mg Tablet PO (Pre-Op 2x60 mg · Post-Op atlandı)',
        activeIngredient: 'Nifedipin',
        group: 'Dihidropiridin Kalsiyum Kanal Blokeri (Antihipertansif)',
        indication: 'Malign hipertansiyonun kontrolü ve arteriyel duvar geriliminin (rüptür riskinin) azaltılması',
        mechanism: 'Damar düz kasındaki L-tipi Ca2+ kanallarını bloke ederek vazodilatasyon yapar; periferik damar direncini ve afterload’u azaltır.',
        sideEffects: 'Hipotansiyon, baş ağrısı, baş dönmesi, yüzde kızarıklık/sıcaklık hissi, periferik (ayak bileği) ödemi, refleks taşikardi.',
        perioperativeRule: 'UZATILMIŞ SALIMLI (CRONO) TABLET KESİNLİKLE KIRILMAZ, EZİLMEZ, ÇİĞNENMEZ! Post-op kan basıncı/oral kapalı durumuna göre hekim onayıyla atlandı.'
      },
      {
        name: 'Flubest / Fludex SR 1.5 mg Tablet PO (1x1.5 mg · 14:00)',
        activeIngredient: 'İndapamid',
        group: 'Tiyazid Benzeri Diüretik / Antihipertansif',
        indication: 'Malign hipertansiyon ve sıvı yükünün kontrolü',
        mechanism: 'Distal kıvrımlı tübüllerde Na+ ve Cl- geri emilimini azaltarak idrarla Na+ ve su atılımını artırır, kan hacmini ve uzun dönemde damar direncini düşürür.',
        sideEffects: 'HİPOKALEMİ (K+ düşüklüğü), Hiponatremi, Hipotansiyon, Dehidratasyon, baş dönmesi, kas krampları, Hiperürisemi, Hiperglisemi.',
        perioperativeRule: 'SR (uzatılmış salımlı) tablet ASLA KIRILMAZ/EZİLMEZ/ÇİĞNENMEZ! Serum K+, Na+, ürik asit ve kan şekeri izlenir.'
      },
      {
        name: 'Kardozin 2 mg Tablet PO (Pre-Op 1x4 mg · Post-Op 18:00)',
        activeIngredient: 'Doksazosin',
        group: 'Alfa-1 Adrenerjik Reseptör Blokeri (Periferik Vazodilatör)',
        indication: 'Dirençli/malign hipertansiyon kontrolü',
        mechanism: 'Damar düz kasındaki alfa-1 reseptörleri bloke ederek noradrenalinin vazokonstriktör etkisini önler; damarları gevşetir ve KB’yi düşürür (mesane boynunu da gevşetir).',
        sideEffects: 'ORTOSTATİK HİPOTANSİYON (ayağa kalkınca ani tansiyon düşmesi / ilk doz senkopu!), baş dönmesi, baş ağrısı, halsizlik, çarpıntı/taşikardi.',
        perioperativeRule: 'Ortostatik hipotansiyon ve düşme riski (İtaki: 12!) nedeniyle hasta yataktan kademeli kaldırılır; tercihen akşam/gece (18:00–yatarken) uygulanır.'
      },
      {
        name: 'Spylacton 100 mg Tablet PO (Pre-Op 1x50 mg · Post-Op 12:00)',
        activeIngredient: 'Spironolakton',
        group: 'Potasyum Tutucu Diüretik (Aldosteron Reseptör Antagonisti)',
        indication: 'Malign hipertansiyon ve aldosteron aracılı sıvı/tuz tutulumunun baskılanması',
        mechanism: 'Distal tübül ve toplayıcı kanallarda mineralokortikoid (aldosteron) reseptörlerini bloke ederek Na+/su atılımını artırır, K+ ve H+ atılımını azaltır.',
        sideEffects: 'HİPERKALEMİ (EN ÖNEMLİ YAN ETKİ!), Hiponatremi, Hipotansiyon, bulantı/kusma, ishal, böbrek fonksiyon bozukluğu, jinekomasti, adet düzensizliği.',
        perioperativeRule: 'Serum POTASYUM (K+) ve böbrek fonksiyonları (kreatinin, eGFR) yakından izlenir; potasyumdan zengin tuz/takviyelerle birlikte dikkatli olunur.'
      },
      {
        name: 'Arlec 12.5 mg Tablet PO (Pre-Op 2x50 mg · Post-Op 12:00–00:00)',
        activeIngredient: 'Karvedilol',
        group: 'Non-Selektif Beta (β1/β2) + Alfa-1 Adrenerjik Reseptör Blokeri',
        indication: 'Malign hipertansiyon kontrolü, miyokard oksijen ihtiyacının ve arteriyel duvar stresinin azaltılması',
        mechanism: 'β1 blokajı ile kalp hızını ve kasılma gücünü azaltır; α1 blokajı ile periferik vazodilatasyon yaparak kan basıncını düşürür.',
        sideEffects: 'Bradikardi, hipotansiyon, ortostatik hipotansiyon, baş dönmesi, halsizlik, periferik ödem, nadiren bronkospazm (β2 blokajı!).',
        perioperativeRule: 'KESİNLİKLE ANİDEN KESİLMEMELİDİR! Aniden kesilirse sempatik sistem aşırı aktive olarak REBOUND TAŞİKARDİ, HİPERTANSİYON, ANJİNA PEKTORİS ve MİYOKARD ENFARKTÜSÜ (Mİ) gelişir! Uygulama öncesi nabız ve KB kontrol edilir.'
      },
      {
        name: 'Panto / Progas 40 mg Tablet/IV (1x40 mg · 06:00)',
        activeIngredient: 'Pantoprazol',
        group: 'Proton Pompası İnhibitörü (PPİ)',
        indication: 'Cerrahi stres ülseri ve GİS mukoza koruması',
        mechanism: 'Mide paryetal hücrelerinde H+/K+-ATPaz (proton pompası) enzimini inhibe ederek mide asidi üretimini azaltır.',
        sideEffects: 'Baş/karın ağrısı, bulantı, gaz, uzun süreli kullanımda HİPOMAGNEZEMİ ve B12 VİTAMİNİ EKSİKLİĞİ.',
        perioperativeRule: 'Sabah aç karnına (06:00) uygulanır; enterik kaplı tablet kırılmaz/ezilmez (NG/oral kapalı dönemde IV Progas kullanılır).'
      },
      {
        name: 'Partemol 10 mg/ml IV (1x1 — LH)',
        activeIngredient: 'Parasetamol (Asetaminofen)',
        group: 'Non-opioid Analjezik ve Antipiretik',
        indication: 'Post-op akut ağrı kontrolü ve ateş düşürülmesi (oral kapalı hastada IV)',
        mechanism: 'Santral sinir sisteminde prostaglandin sentezini inhibe ederek ağrı eşiğini yükseltir ve hipotalamik ısı merkezine etki eder.',
        sideEffects: 'Uygulama yerinde reaksiyon/ağrı, hipotansiyon, karaciğer enzimlerinde (AST/ALT — post-op 46/42 ↑) artış, nadiren döküntü.',
        perioperativeRule: '15 dakikada IV infüzyonla verilir; post-op AST/ALT hafif yüksekliği (46/42 U/L) nedeniyle günlük maks doz (4 g) aşılmaz.'
      },
      {
        name: 'Ramadex 100 mg Ampul IV (1x1 — LH)',
        activeIngredient: 'Tramadol Hidroklorür',
        group: 'Sentetik Opioid Analjezik',
        indication: 'Post-op orta-şiddetli ağrı (Post-op 1: 10/10, Post-op 2: 8/10)',
        mechanism: 'Santral sinir sisteminde mü-opioid reseptörlerine bağlanır ve serotonin/noradrenalin geri alımını inhibe eder.',
        sideEffects: 'Bulantı, baş dönmesi, sedasyon, kabızlık (post-op ileus/defekasyon -7 dikkat!), terleme, ağız kuruluğu; hızlı uygulamada solunum depresyonu ve hipotansiyon.',
        perioperativeRule: 'Yavaş IV infüzyonla uygulanır; solunum sayısı, sedasyon, düşme riski (İtaki: 12) ve bağırsak motilitesi (defekasyon -7) izlenir.'
      },
      {
        name: 'Petisel 100 mg Ampul IV (LH)',
        activeIngredient: 'Petidin (Meperidin)',
        group: 'Güçlü Opioid Analjezik',
        indication: 'Post-op 10/10 şiddetli cerrahi ağrının lüzum halinde (LH) kontrolü',
        mechanism: 'Santral mü-opioid reseptör agonizması ile şiddetli nosiseptif ağrıyı baskılar.',
        sideEffects: 'Solunum depresyonu, hipotansiyon, sedasyon, bulantı-kusma, bağırsak motilitesinde yavaşlama (ileus!).',
        perioperativeRule: 'Solunum depresyonu (SS <10–12/dk) açısından yakın izlem şarttır; antidotu NALOKSON’dur. MAO inhibitörleriyle kesinlikle kontrendikedir.'
      },
      {
        name: 'Cezol 1000 mg IV (4x1 · 06:00–12:00–18:00–00:00)',
        activeIngredient: 'Sefazolin Sodyum',
        group: '1. Kuşak Sefalosporin (Cerrahi Profilaksi Antibiyotiği)',
        indication: 'Median laparotomi ve femoral insizyon sonrası cerrahi alan enfeksiyonu profilaksisi',
        mechanism: 'Bakteri hücre duvarı sentezini inhibe eden bakterisidal beta-laktam antibiyotiktir.',
        sideEffects: 'Alerjik reaksiyon/anafilaksi, flebit, ishal, WBC/CRP takibi.',
        perioperativeRule: 'Mucinac IV ile aynı sette karıştırılmaz; öncesi/sonrası SF ile yıkanır.'
      },
      {
        name: 'Coraspin 100 mg (10:00) · Mucinac 300 mg IV (4x1) · Furoson 20 mg (LH) · Trinity 10 mg (LH) · İzo-Len-M 1000 ml (17:00)',
        activeIngredient: 'Asetilsalisilik Asit / N-Asetilsistein / Furosemid / Gliseril Trinitrat / Dengeli Elektrolit',
        group: 'Post-Op Destek, Antiagregan, Mukolitik, Diüretik & Acil Vazodilatör Grubu',
        indication: 'Coraspin: Anastomoz/damar trombozu profilaksisi; Mucinac: Post-op sekresyon yumuşatma & antioksidan destek; Furoson/Trinity (LH): Sıvı yüklenmesi veya hipertansif acil; İzo-Len-M: Oral kapalı hastada idame sıvı-elektrolit.',
        mechanism: 'Trombosit agregasyon inhibisyonu (ASA), disülfid bağı kırımı (NAC), Henle kıvrımı diürezi (Furosemid), NO vazodilatasyonu (Trinity).',
        sideEffects: 'Coraspin: anastomoz kanaması; Furoson: hipotansiyon/hipokalemi; Trinity: şiddetli hipotansiyon.',
        perioperativeRule: 'Mucinac antibiyotiklerle aynı sette verilmez. Furoson ve Trinity LH olup KB, idrar çıkışı (AÇT +790/+30) ve Hgb/Hct (12.3/34.7 ↓) değerlendirilerek hekim onayıyla uygulanır.'
      }
    ],
    detailedSections: [
      {
        heading: 'A. Hasta Profili (G.Ö.), 13 Yıllık Klinik Öykü, Ameliyat Notu ve Post-Op Seyir (s. 7–21, 57–58, 68, 71–83, 92)',
        bullets: [
          'Sosyodemografik & Anamnez (s. 7–9): Hasta G.Ö., 44 yaş Kadın, Kat Servis Personeli, Önlisans, Karabağlar/İzmir, Oda 3206-4, Boy 160 cm / Kilo 60 kg (BKİ 23.44), B Rh+, LATEKS ALERJİSİ, Anne Meme Ca, Sigara 25 yıl (1 paket/gün, 1 aydır bırakmış). 13 yıl önce vokal polip eksizyonu pre-op değerlendirmesinde HT fark edilip Malign HT + Fibromüsküler Displazi (FMD) tanısı almış; 15 gün önceki yıllık BT kontrolünde sağ renal arterde 18 mm ve 15 mm çapında iki anevrizmatik genişleme + darlık (renal kan akımı 320 cm/sn) saptanarak ameliyat planlanmıştır.',
          'Pre-Op Sistem Tanılama (12.11.2026 · s. 10–21): Bilinç oryante, SS 20–22/dk, akciğer sesleri HİHTEH, SpO2 %98 (oksijensiz), KB 114–130/70–88 mmHg, Nabız 72–88/dk ritmik, periferik nabızlar (radial, brakiyal, femoral, dorsalis pedis) güçlü, bağırsak sesleri normoaktif (6-6-7-6), defekasyon -2. gün, R3 tuzsuz/kolesterolden fakir diyet, Oral Grade 0, idrar 6–8 kez/gün açık sarı, Ateş 36.5–37°C, Ağrı YOK, Braden 23 (Risk yok), İtaki 4 (Düşük risk), Sol kol/el üstü 20G İV kateter (2. gün). Pre-op Lab (s. 57–58): WBC 4.8, MONO% 16.0 ↑, HGB 12.6, HCT 35.8 ↓, PLT 192, BUN 11.6, Kreatinin 0.67, eGFR 107, Glukoz 78, AST 26, ALT 20, Na 140, K 4.05, CRP 2.1, INR 1.05 (tüm biyokimya/koagülasyon normal).',
          'Ameliyat Notu (s. 68): ITGA altında önce üroloji ekibince median laparotomi ile sağ böbrek, renal arter/ven ve üreter eksplore edilip teyp ile askıya alındı. Eşzamanlı femoral insizyonla Vena Safena Magna (VSM) greft için hazırlandı. Sağ renal arter aortik orifise kadar eksplore edilerek 2 adet anevrizma görüldü; anevrizmalar nativ arterin proksimalinden dönülerek bağlandı, proksimaline transfiksiyon dikişi atıldı ve eksize edildi. VSM grefti KULLANILMADI! Kanama kontrolü sonrası batına 28F batın dreni konuldu.',
          'Post-Op 1–2. Gün Seyri (14–15.11.2026 · s. 71–83): İnvazivler: 1 Juguler SVK + Sol el üstü 16G İV + NG Sonda (post-op 5 oral kapalı) + Foley Sonda (AÇT +790/+30) + 1 Batın Dreni (28F). Bulgular: KB 116–143/70–88 mmHg, Nabız 72–88/dk, SpO2 O2 ile %98, Ateş 36.5–37.5°C, bağırsak sesleri HİPOAKTİF (0/0/0/0, defekasyon -7), yardımlı mobil, Ağrı Post-op 1: 10/10 -> Post-op 2: 8/10, Braden 16 (Düşük Risk), İtaki 12 Puan (YÜKSEK RİSK!).',
          'Post-Op Laboratuvar Trendleri (s. 92): WBC 10.8 ↑, NEU% 87.9 ↑, NEU# 9.5 ↑, LYM% 3.9 ↓, HGB 12.3 ↓, HCT 34.7 ↓ (kanama/hemodilüsyon izlemi!), Glukoz 148 ↑ (cerrahi stres hiperglisemisi), AST 46 ↑, ALT 42 ↑, Klor 97 ↓, APTT 24.65 sn ↓, CRP 11.63 mg/L ↑; Böbrek fonksiyonları korundu (BUN 10, Kreatinin 0.65, eGFR 108, Na 137, K 3.88).'
        ]
      },
      {
        heading: 'B. Vasküler Sistem, Damar Tabakaları ve Aort Anatomisi (s. 22–28)',
        bullets: [
          'Vasküler Sistem & Kan Damarları (Satish & Tadi, 2023): Arterler (kalpten organlara, kalın elastik duvarlı, yüksek basınca dayanıklı, diyastolde akımı sürdürür), Arteriyoller (kan akışını düzenleyen direnç damarları), Kapillerler (tek katlı endotel, O2/besin/atık alışverişi), Venüller ve Venler (düşük basınçlı, kapakçıklı, kan rezervuarı).',
          '3 Katmanlı Damar Yapısı ("Tunika"): 1) Tunica intima (en iç, endotel hücreleri), 2) Tunica media (orta, düz kas ve elastik lifler — damar çapını düzenler), 3) Tunica adventitia / eksterna (en dış, bağ dokusu — yapısal destek). Kapillerler bu 3 tabakaya sahip olmayıp tek katlı endotelden oluşur.',
          'Aort Anatomisi (s. 28): Sol ventrikülden aort kapağıyla çıkan vücudun en büyük elastik atardamarıdır. Torasik aort (aort kökü, çıkan aort, arkus aorta, inen aort) diyaframı T12 vertebra seviyesinde geçerek Abdominal Aort olur ve L4 vertebra seviyesinde sağ ve sol ana iliak arterlere ayrılarak sonlanır.'
        ]
      },
      {
        heading: 'C. Anevrizma Tanımı, 4 Türü, Patofizyolojisi, Epidemiyolojisi ve Lokalizasyonları (s. 29–35)',
        bullets: [
          'Tanım & Varis Ayrımı (ESC 2024): Damar çapının normal genişliğinin en az %50 (1.5 katı) kalıcı artışıdır. Varis toplardamar genişlemesi olup bir anevrizma DEĞİLDİR!',
          '4 Anevrizma Türü (Hall vd., 2025): 1) Mikotik (bakteriyel/fungal enfeksiyon, enfektif endokardit, septik emboli; yüksek rüptür riski), 2) Sakküler (dar boyunlu tek taraflı kese; Willis poligonu -> subaraknoid kanama), 3) Füziform (boyunsuz, tüm çevreyi saran uzun iğ şeklinde genişleme; aort, karotis, popliteal -> rüptür/tromboz/emboli), 4) Psödoanevrizma (tam kat yırtık + çevre dokudan yalancı kese, gerçek arter duvarı yok; travma/girişimsel işlem sonrası).',
          '8 Adımlı Patofizyoloji (Costa vd., 2023): 1) Başlatıcı etkenler (HT, sigara, genetik, inflamasyon, FMD) -> 2) Düz kas hücresi hasarı -> 3) Elastin kaybı & kollajen bozukluğu -> 4) MMP (Matriks Metalloproteinaz) aktivasyonu -> 5) Damar duvarı zayıflaması & mekanik gerilim artışı -> 6) Damar çapında ilerleyici genişleme -> 7) Anevrizma oluşumu -> 8) Komplikasyonlar (tromboz/distal emboli, rüptür/kanama, organ perfüzyon bozukluğu).',
          'Epidemiyoloji & Görüldüğü 4 Ana Bölge (ESC 2024): Aort hastalıkları genel toplumda %1–3, erkeklerde 4x sık (Avrupa >65 yaş erkek AAA %1.3–3.3). Yerleşimler: 1) Aort (torasik, abdominal, torakoabdominal), 2) Serebral (Willis poligonu), 3) Periferik (iliak, femoral, popliteal), 4) Visseral (RENAL arter, splenik, hepatik, mezenterik).'
        ]
      },
      {
        heading: 'D. Fibromüsküler Displazi (FMD), Renal Arter Anevrizması, Tanı ve Risk Faktörleri (s. 36–42)',
        bullets: [
          'Fibromüsküler Displazi (Tournebize 2024, Østergaard 2024, Sanidas 2016): Aterosklerotik ve inflamatuvar olmayan, orta boy arterleri (renal, karotis) tutan nadir damar hastalığıdır; daralma (stenoz), "boncuk dizisi" görünümü, anevrizma ve diseksiyon yapar. FMD’de anevrizma sıklığı %21.6–30.6 olup beyinden pelvise (brain-to-pelvis) damar görüntülemesi önemlidir.',
          'Tanı Yöntemleri (s. 39–40): 1) Bilgisayarlı Tomografi Anjiyografi (BTA — kontrastlı 3D anatomi, çap/şekil/dal ilişkisi, cerrahi planlamada EN ÖNEMLİ yöntem), 2) Doppler USG (akım yönü ve hızı takibi), 3) MRA (manyetik alan/radyo dalgaları), 4) DSA (kateterle arter içi kontrast), 5) Ekokardiyografi (ilişkili kalp hastalığı taraması).',
          'Renal Arter Anevrizması Risk Faktörleri (Leone vd., 2025): Değiştirilemeyen -> 50–60 yaş sonrası, KADIN cinsiyet, kronik hastalıklar (FMD, bağ dokusu hastalıkları, Malign HT). Değiştirilebilir -> Hipertansiyon (sistolik/diyastolik artış), Ateroskleroz (kolesterol kontrolü), Yaşam tarzı (sigara, hareketsizlik, beslenme bozukluğu).'
        ]
      },
      {
        heading: 'E. Belirti-Bulgular, Rüptür Acili, Tedavi Seçenekleri ve Kanıta Dayalı Çalışmalar (s. 43–48)',
        bullets: [
          'Klinik Belirtiler (Klausner vd., 2015 — 760 hasta / 865 RAA): %75 ASEMPTOMATİK (tesadüfen saptanır), %10 Dirençli Hipertansiyon, %6 Böğür/Yan Ağrısı, %4 Hematüri, %2 Karın Ağrısı, %3 Diğer (sırt ağrısı, nadiren ele gelen abdominal kitle ve renal arter üfürümü).',
          'RÜPTÜR ACİL BELİRTİLERİ (s. 48): Ani ve şiddetli yan veya karın ağrısı, hematüri, hipotansiyon, taşikardi, soğuk-soluk-nemli cilt, hemorajik şok ve bilinç değişikliği!',
          'Tedavi Yaklaşımları (ESVS 2025 · Koelemay vd.): Konservatif Tedavi -> KB kontrolü, düzenli antihipertansif, üre/kreatinin/eGFR ve idrar çıkışı takibi, seri görüntüleme, FMD değerlendirmesi, nefrotoksik ilaçlardan kaçınma. Cerrahi/Girişimsel Tedavi -> Anevrizmektomi (anevrizmanın çıkarılıp damarın onarılması), Aortorenal Bypass (uygun ven greftiyle aort-böbrek köprüsü) veya Endovasküler Tedavi (kateterle damar içi onarım).',
          'Choksi vd. (2023) Meta-Analizi (38 çalışma, 4.026 hasta): Akut Böbrek Yetmezliği (ABY) -> Açık cerrahide %7, Endovasküler tedavide %4.9; genel komplikasyon ve mortalite açısından anlamlı fark saptanmamıştır.'
        ]
      },
      {
        heading: 'F. 8 Maddelik Pre-Op Hasta Eğitimi ve Post-Op Komplikasyonlar (s. 64–67, 69–70)',
        bullets: [
          'Pre-Op 8 Maddelik Hasta Eğitimi (s. 64–67): 1) Ameliyat süreci (açık renal arter bypass ve femoral bölgeden ven alınabileceği), 2) Fiziksel hazırlık (ameliyat öncesi duş, kılların tek kullanımlık tıraş aletiyle temizlenmesi, 24:00 lavman), 3) Açlık süreci (gece 24:00’ten itibaren NPO -> aspirasyon önleme), 4) Solunum egzersizi (spirometre ile yavaş derin nefes alıp tutma + kesi yerini yastıkla destekleyerek kontrollü öksürme), 5) Erken mobilizasyon (DVT ve ileusu önleme, hemşire yardımıyla kademeli kalkma), 6) YBÜ süreci (monitörizasyon, geçici entübasyon ve bu sürede konuşamama bilgilendirmesi), 7) Tıbbi araçlar (Foley sonda, batın dreni, mide boşaltma ve kanama takibi için NG sonda), 8) Ağrı kontrolü ve bağırsak sesleri dönünce oral beslenme.',
          'Post-Op Vasküler & Renal Komplikasyonlar (Choksi vd., 2023 · s. 69): Renal arter trombozu, anastomoz kaçağı, renal arter diseksiyonu, anastomoz stenozu, distal embolizasyon, renal iskemi, akut böbrek hasarı, renal infarktüs, anüri/oligüri, elektrolit dengesizliği, böbrek fonksiyon kaybı, renal arter vazospazmı.',
          'Post-Op Genel Cerrahi Komplikasyonlar (s. 70): Hematom, venöz tromboemboli (VTE), İleus / GI motilite bozukluğu, cerrahi alan enfeksiyonu, pnömoni, atelektazi, yara ayrılması/gecikmiş iyileşme, konstipasyon, bulantı-kusma, beslenmede dengesizlik, akut ağrı.'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis: '[Pre-Op 1] Renal Arter Anevrizması, Darlık, Malign HT ve FMD’ye Bağlı Rüptür Gelişme Riski (ESVS 2025)',
        causeAndSigns: 'Sağ renal arterde 18 mm & 15 mm iki anevrizma, renal arter darlığı, Malign HT öyküsü, FMD’ye bağlı damar duvarı zayıflığı.',
        targetOutcome: 'Pre-op dönemde hemodinamik stabilitenin korunması, KB’nin hedeflenen aralıkta tutulması ve cerrahiye kadar rüptür gelişmemesi.',
        interventions: [
          'Vital bulgular düzenli aralıklarla (8x1) izlenir; hekim istemindeki antihipertansif ilaçlar (Adalat Crono, Arlec, Kardozin, Fludex SR, Spylacton) düzenli uygulanır.',
          'Ani başlayan karın, yan ve bel ağrısı ile hipotansiyon, taşikardi, solukluk, soğuk terleme ve bilinç değişikliği gibi kanama/şok belirtileri takip edilir.',
          'Hemoglobin, hematokrit ve böbrek fonksiyon testleri (24:00 kanları) izlenir; hastaya ani ağrı/baş dönmesini derhal bildirmesi öğretilir. (Değerlendirme: Ameliyata kadar rüptür/kanama olmadı, KB 110–130/75–86, Nabız 80, SpO2 %98 stabil.)'
        ]
      },
      {
        diagnosis: '[Pre-Op 2] Renal Arter Darlığı, Artmış Renal Akım (320 cm/sn) ve Kontrast/Cerrahiye Bağlı Akut Böbrek Hasarı Riski (Prowle vd. 2021 ADQI/POQI)',
        causeAndSigns: 'Renal arter darlığı ve anevrizması, renal kan akımı 320 cm/sn, kontrast madde (BTA) ve cerrahi sırasında renal perfüzyon etkilenme olasılığı.',
        targetOutcome: 'Kreatinin/üre değerlerinin bazal düzeyde (Kre 0.67, eGFR 107) stabil kalması ve akut böbrek hasarı gelişmemesi.',
        interventions: [
          'Üre, kreatinin ve eGFR değerleri (GRADE 1A), idrar çıkışı ve AÇT düzenli takip edilir (GRADE 1A*).',
          'Nefrotoksik ilaç kullanımı sorgulanır (GRADE 1C); kontrast madde planlanıyorsa maruziyeti azaltıcı önlemler konusunda ekip bilgilendirilir (GRADE 1A**).',
          'Kan basıncı, hemodinami (GRADE 1A) ve sıvı/diüretik tedavisi böbrek fonksiyonlarına göre yönetilir (GRADE 1C).'
        ]
      },
      {
        diagnosis: '[Pre-Op 3] Renal Arter Darlığı, FMD ve Malign HT’ye Bağlı Etkisiz Renal Doku Perfüzyonu Riski (ERAS 2022)',
        causeAndSigns: 'Renal arter darlığı/anevrizması, FMD’ye bağlı damar değişiklikleri, malign HT ve hemodinamik dalgalanmalar.',
        targetOutcome: 'Renal doku perfüzyonunun ve yeterli idrar çıkışının korunması, renal iskemi gelişmeden hastanın cerrahiye stabil hazırlanması.',
        interventions: [
          'Kan basıncı, hipotansiyon/hipertansiyon dalgalanmaları ve antihipertansif doz ayarlamaları (Adalat 60 mg, Arlec 50 mg) takip edilir (GRADE 1A).',
          'Üre, kreatinin, eGFR (GRADE 1A), idrar çıkışı (B1), periferik dolaşım/ekstremite nabızları (B1) ve sıvı dengesi (GRADE 1C) değerlendirilir.',
          'Ani gelişen yan/bel ağrısı ve idrar çıkışında azalma (oligüri/anüri) açısından hasta yakından gözlenir.'
        ]
      },
      {
        diagnosis: '[Post-Op · Taslak Özet] Anastomoz Kanaması, Şiddetli Akut Ağrı (10/10), İleus/GI Motilite Bozulması ve Yüksek Düşme Riski (İtaki: 12)',
        causeAndSigns: 'Median laparotomi + renal arter eksizyon/ligasyon, 28F batın dreni, Hgb 12.3 ↓ / Hct 34.7 ↓, Post-op 1 Ağrı 10/10 -> Post-op 2 8/10, NG takılı/oral kapalı, bağırsak sesleri 0/0/0/0 (defekasyon -7), İtaki: 12 puan (Yüksek Risk) + Kardozin/Arlec/opioid kullanımı.',
        targetOutcome: 'Anastomoz kanamasının ve renal trombozun erken tespiti, ağrının VAS ≤3 düzeyine inmesi, bağırsak motilitesinin dönmesi ve düşme yaşanmaması. (Not: Revize sunumla post-op 2. bakım planı detaylandırılacaktır.)',
        interventions: [
          '28F batın dreni miktar/renk, insizyon, Hgb/Hct, saatlik idrar çıkışı (Foley, AÇT +790/+30) ve KB/nabız yakından izlenir.',
          'Post-op 10/10 ağrı için hekim istemindeki analjezikler (Partemol/Ramadex/Petisel LH) uygulanır, solunum depresyonu ve ağrı yanıtı yeniden değerlendirilir.',
          'NG açıklığı ve aspirasyon/oral mukoza bakımı sağlanır, bağırsak sesleri ve gaz-gaita çıkışı takip edilir, mobilizasyon hekim onayıyla yardımlı ve ortostatik hipotansiyon (Kardozin/Arlec) önlemleriyle (İtaki 12) yapılır.'
        ]
      }
    ],
    dischargeEducation: [
      '[Taslak Notu] Bu sunumda taburculuk eğitimi slaytı (s. 98) henüz taslak aşamasındadır; revize sunum yüklendiğinde hastaya özel tüm maddeler güncellenecektir. Aşağıdaki temel kurallar sunumdaki ilaç ve hastalık slaytlarından derlenmiştir:',
      '1) Antihipertansif İlaç Güvenliği: Arlec (Karvedilol) ASLA aniden kesilmez (rebound HT, taşikardi, anjina, Mİ riski!). Adalat Crono (Nifedipin) ve Flubest/Fludex SR (İndapamid) kesinlikle kırılmaz, ezilmez, çiğnenmez. Kardozin (Doksazosin) ortostatik hipotansiyon yaptığı için yataktan yavaş kalkılır.',
      '2) Böbrek Koruma ve Kan Basıncı Takibi: Günlük ev kan basıncı ölçümü ve kaydı, düzenli üre/kreatinin/eGFR ve potasyum (Spylacton hiperkalemi / Fludex hipokalemi!) kontrolleri; hekim onayı olmadan nefrotoksik ilaçlardan (özellikle kontrolsüz NSAİİ) kesinlikle kaçınma.',
      '3) Acil Başvuru Belirtileri & Yaşam Tarzı: Ani şiddetli yan/karın/bel ağrısı, idrarda kan (hematüri), idrar miktarında azalma, baş dönmesi/bayılma veya insizyonda kızarıklık/akıntıda acil başvuru; R3 tuzsuz/kolesterolden fakir diyet, sigaranın kalıcı olarak bırakılması ve FMD nedeniyle düzenli damar görüntüleme takibi.'
    ]
  },

  // ============================================================================
  // SUNUM 9 (FİNAL): TOTAL KALÇA PROTEZİ (TKP) VAKA SUNUMU (HASTA M.A. · 113 SLAYT)
  // ============================================================================
  {
    id: 'sunum-tkp-final',
    title:
      'Total Kalça Protezi Ameliyatı Geçiren Hastanın Hemşirelik Bakımı (Hasta M.A.)',
    courseCode:
      'DEÜ Cerrahi Hastalıkları Hemşireliği A.D. · 11. Hafta Final Vaka Sunumu (26.11.2026 · 113 Slayt · Nihai Sürüm)',
    instructor:
      'Prof. Dr. Özlem Bilik · Hazırlayanlar: Mustafa Sönmez, Nilay İbiş (Ortopedi 2 Servisi)',
    categoryId: 'ortopedi',
    examPeriod: 'final',
    pdfUrl:
      '/assets/aistudio/Total_kal_a_protezi_vaka_sunumu_135393d3.pdf',
    patientCase:
      'Hasta M.A. (79 Yaş, Erkek · İlkokul, Emekli, Manisa/Akhisar · Ortopedi 2 Servisi Oda 3119 · Kan Grubu 0 Rh+ · Boy 155 cm, Kilo 80 kg, BKİ 33.3 kg/m² II. Derece Obez · Anamnez 23 yıldır bakımını üstlenen kızı aracılığıyla alındı). Yatış Tarihi: 15.11.2026. Başvuru Şikayeti: Evde yürüteç (walker) ile tek başına lavaboya gitmeye çalışırken yataktan düşme sonrası immobilite ve her iki kalçada 5/10 batıcı ağrı. Pre-Op Tanı: Bilateral femur fraktürü / Bilateral total kalça protezi planı (ilk aşamada Spinal/Genel anestezi altında Watson-Jones anterolateral yaklaşımla Sol Çimentosuz Parsiyel Kalça Protezi / Hemiartroplasti uygulandı; sağ kalça kırığı için ikinci ameliyat planlandı, 22–24.11 tarihlerinde operasyon ertelenmesi nedeniyle NPO kaldı). Kronik Hastalıklar: Şizofreni ve Benign Prostat Hiperplazisi (BPH). Özgeçmiş: 9 yıl önce diz protezi, ~30 yıl önce mide ülseri operasyonu ve apendektomi; çocuklukta geçirilen menenjit sonrası %70 işitme kaybı ve yürüme fonksiyonunda azalma. Pre-Op Kritik Bulgular: KB 107/66 mmHg, Nabız 80/dk, Solunum 19/dk, Ateş 36.5°C, Ağrı 5/10 batıcı (her iki tarafa da), Pre-Op NVT: Renk Pembe, Isı ılık, KDZ <3.5 sn, nabız güçlü; Kan gazında pH 7.314 ↓, HCO₃⁻ 20.3 ↓, pO₂ 63.3 ↓, SpO₂ %89 ↓ (Metabolik Asidoz + Hipoksemi); Biyokimyada Glukoz 166 ↑, Total Protein 5.68 ↓, Albumin 3.15 g/dL ↓, Hgb 11.0 ↓, Hct %34.2 ↓, WBC 10.6 ↑ (NEU %80 ↑, RDW 14.2 N); 6 gündür defekasyon yok (konstipasyon -> Duphalac ile açıldı); Braden 14 (Orta Risk), İtaki Pre-Op 9 -> Post-Op 16 (Yüksek Risk). Post-Op 1 gün PACU’da izlendi; dren YOK; post-op vitaller Ateş 36.0°C, Nabız 63–84/dk, KB 91/56–129/72 mmHg, Sağ Topuk 6×8 cm ve Sol Topuk 6×5 cm Evre 1 Basınç Yarası, bilateral alt ekstremite +1 ödem ve Foley sonda mevcut.',
    keyHighlights: [
      'KLİNİK ÖZET & CERRAHİ YAKLAŞIM (s. 5, 38, 55): Pre-op tanı Bilateral Femur Fraktürü / Bilateral Total Kalça Protezi planı olmakla birlikte ameliyat notunda (s. 38, 55) sol femur boyun kırığında asetabulum sağlam bulunduğu için Spinal/Genel anestezi altında Watson-Jones (anterolateral) yaklaşımla Sol Çimentosuz Parsiyel Kalça Protezi (Hemiartroplasti) uygulanmıştır; sağ kalça aşamalı ikinci operasyon beklemektedir.',
      'YENİ NİHAİ BAKIM PLANI — YAĞ EMBOLİSİ GELİŞME RİSKİ (s. 42, 43, 49 · Kanıt Düzeyi IV): Bilateral femur kırığı + femoral kanal hazırlama & protez stem yerleştirme sırasında kemik iliği yağının dolaşıma geçme riski nedeniyle 14. pre-op tanı ve ayrı bakım planı olarak eklenmiştir. Kritik izlem: Solunum/SpO₂, bilinç değişikliği/konfüzyon, taşikardi-hipotansiyon, GÖĞÜS-BOYUN-AKSİLLER bölgede peteşiyal döküntü, O₂ desteği ve kırıklı ekstremiteye kontrolsüz yük/hareket vermeme!',
      'EPİDEMİYOLOJİ & OBEZİTE KANITI (s. 29–30): GBD 2021 verisine göre (Gong vd., 2025) küresel kalça osteoartriti 1992–2021 arasında %140 artarak 35.89 milyona ulaşmış, 2040’ta 59.6 milyon öngörülmektedir. Mendelian Randomizasyon (Yuan vd., 2023; n=339.224): Genetik olarak yüksek BKİ kalça osteoartriti riskini %45 artırır (OR=1.45, p=0.02; M.A. BKİ: 33.3 II. Obez!).',
      'ANTİBİYOTİK PROFİLAKSİSİ KANITI — KANIT DÜZEYİ IV (Badge vd., 2022 · n=1.838 & Turan, 2015 · s. 50–52): İlk tercih Sefazolin (Cezol); kilo bazlı doz (<80 kg: 1 g, 80–120 kg: 2 g [M.A. 80 kg -> 2 g!], >120 kg: 3 g İV) kesiden 30–60 dk önce uygulanır. 60 dk içinde uygulama genel CAE’yi %44, derin CAE’yi %71 azaltır; kilo bazlı doz %32 ek koruma sağlar; >24 saat devamın ek yararı yoktur! (Kanıt düzeyi: Düzey IV prospektif kohort).',
      'DEÜ NVT İZLEM TAKVİMİ & HASTA FORMU (Önal, Bilik vd., 2015 · s. 66–67): 0–24 st (ilk 4 st saatte bir, 4–8 st 2 saatte bir, 8–24 st 4 saatte bir); 24–72 st (6 saatte bir); 72–108 st (12 saatte bir); 5. günde sorun yoksa NVT sonlandırılır ("Stop"). M.A.’nın 19.11 servisteki ilk NVT formunda 10:30’da ekstremite soğuk, 14:00’ten itibaren ılık, ödem +1 olup 23.11’de Stop edilmiştir.',
      'ANTEROLATERAL (WATSON-JONES) DİSLOKASYON KURALLARI & CİNSEL YAŞAM (s. 55, 81, 92–100): Anterolateral yaklaşımda aşırı ekstansiyon + dış rotasyon birlikte yapılmaz; genel protez güvenliğinde kalça >90° bükülmez, diz kalça üstüne kaldırılmaz, bacak bacak üstüne atılmaz (adduksiyon yasağı), alaturka tuvalet kullanılmaz ve tuvaletten ASLA yürüteçten destek alarak kalkılmaz! Cinsel yaşam (s. 97) kaynaklara göre 3 aydan önce tavsiye edilmez.',
      'TOPUK BASINÇ YARASI, GERİATRİK ÖNCELİKLER & ERAS KANIT DESTEĞİ (s. 44–48, 74, 82): Sağ topuk 6×8 cm ve sol topuk 6×5 cm Evre 1 basınç yarası -> baldır altına destek konularak topuk-yatak teması tamamen kesildi (KD: 1A). Ayan & Dağtekin (2020): Geriatrik cerrahide deliryum ve bilişsel değişikliklerin erken fark edilmesi kritik önceliktir; %70 işitme kaybında yüz yüze iletişim, şizofreni ilaçları (Zyzapin, Abilify) ASLA ani kesilmez!',
      'DVT/VTE, ERAS BESLENME, İŞE DÖNÜŞ, TABURCULUK KANITI & BLOOKET 17 SORU (s. 85–113): Profilaksisiz TKP’de DVT %40–84 iken mekanik+farmakolojik profilaksiyle asemptomatik %5.1, semptomatik %0.4’e düşer (pik 7–14. gün; Homans & Pratt; ICM-VTE 2022). Pasqualini vd. (2023 · s. 101): TKP sonrası işe dönüş ortalama 11,2 hafta (1–27 hf; genç/hafif iş 4–6 hf). ERAS (s. 102–103): İlk 4–6 st oral alım, 1.2–1.5 g/kg/gün protein, alınan her 1 kg proteze 4 kat yük bindirir! Merdiven çıkarken SAĞLAM, inerken AMELİYATLI bacak önde. Çam & Salık Asar (2019 · s. 108): Post-op 3. gün taburculuk eğitimi 1. ve 3. ayda Katz GYA (p<.001) ve SF-36 yaşam kalitesini anlamlı artırır. Sunum sonundaki Blooket değerlendirmesinde (s. 111–113) 17 soru yer alır.'
    ],
    criticalExamPearls: [
      'Yağ Embolisi Gelişme Riski (s. 49 · Kanıt Düzeyi IV): Bilateral femur kırığı ve femoral kanal hazırlama/protez stem yerleştirme sonrası kemik iliği yağının dolaşıma geçmesiyle oluşur! Klasik triad + alarm bulguları: Ani dispne / SpO₂ düşüşü, bilinç değişikliği / konfüzyon, taşikardi ve GÖĞÜS-BOYUN-AKSİLLER bölgede peteşiyal döküntü -> acil hekim bildirimi, O₂ desteği ve kırıklı ekstremiteye kontrolsüz yük/hareket vermeme!',
      'Sefazolin (Cezol) kilo bazlı profilaksi kuralı (Turan, 2015 · Badge, 2022 — Düzey IV Prospektif Kohort · s. 51–52): <80 kg = 1 g, 80–120 kg = 2 g, >120 kg = 3 g İV; kesiden 30–60 dk önce verilir, >24 saat sürdürülmez; kan kaybı >1500 mL veya ameliyat >2 yarı ömür sürerse ek doz yapılır. Kesiden <=60 dk önce verilmesi genel CAE’yi %44, derin CAE’yi %71 azaltır!',
      'Hasta M.A.’nın Psikiyatri ve BPH İlaçları Sınav Tuzakları (s. 8, 68–71): Zyzapin (Olanzapin) ve Abilify (Aripiprazol) ASLA aniden kesilmez! Urorec (Silodosin) ortostatik hipotansiyon ve katarakt ameliyatında IFIS (gevşek iris sendromu) yapar; Avodart (Dutasterid) 5-alfa redüktaz inhibitörüdür. Post-op Metamizol (Novalgin) hızlı İV verilirse hipotansiyon, nadir fakat ölümcül agranülositoz yapar!',
      'DVT/VTE Kanıt Rakamları (s. 85–89): TKP sonrası DVT en sık 7–14. günde görülür; profilaksisiz %40–84, mekanik+farmakolojik profilaksiyle semptomatik %0.4! Homans (dorsifleksiyonda baldır ağrısı) ve Pratt (baldır sıkma/sıvazlamada ağrı) değerlendirilir.',
      'ERAS Beslenme, Kilo-Yük & İşe Dönüş Kanıtı (s. 99, 101–103): İlk 4–6 saatte erken oral alım, 1.2–1.5 g/kg/gün protein, 2–2.5 L/gün su + posa. Alınan her 1 kg proteze 4 kat yük bindirerek aseptik gevşeme, polietilen aşınması ve osteoliz riskini artırır! Pasqualini vd. (2023 · JBJS Rev): TKP sonrası işe dönüş ortalama 11,2 hafta (1–27 hf; genç/hafif işlerde 4–6 hf)!',
      'Merdiven, Tuvalet, Araç & Cinsel Yaşam Altın Kuralları (RNOH NHS · s. 92–98): Merdiven çıkarken önce SAĞLAM sonra ameliyatlı bacak ("İyiler cennete çıkar"), inerken önce AMELİYATLI sonra sağlam bacak ("Kötüler cehenneme iner"). Tuvaletten kalkarken ASLA yürüteçten destek alınmaz (devrilme riski!) — önce tuvalet tutamağından kalkılır, sonra yürüteç tutulur. İlk 2 ay araç arka koltuğunda bacak uzatılarak seyahat edilir; cinsel yaşam 3 aydan önce tavsiye edilmez!'
    ],
    nursingDiagnoses: [
      '[Pre-Op · Bakım Planı 1] Kalça Kırığı ve Ağrıya (5/10 batıcı) Bağlı Fiziksel Mobilitede Bozulma (s. 44 · Braden 14, Enox 0.4 SC, Ramadex 100 mg IM)',
      '[Pre-Op · Bakım Planı 2] İleri Yaş (79), Önceki Düşme Öyküsü, %70 İşitme Kaybı ve Psikotrop/Alfa-Bloker Kullanımına Bağlı Düşme Riski (s. 45 · İtaki: Pre-Op 9 -> Post-Op 16 Yüksek Risk!)',
      '[Pre-Op · Bakım Planı 3] İmmobiliteye Bağlı Konstipasyon (s. 46 · Son defekasyon 6 gün önce, hipoaktif bağırsak sesleri 4/3/4/4, distansiyon -> Duphalac uygulandı, hedefe ulaşıldı)',
      '[Pre-Op · Bakım Planı 4] Fiziksel Kısıtlılığa Bağlı Öz Bakım Eksikliği (s. 47 · Foley sonda bakımı, 2x1 yüz, 4x1 ağız bakımı)',
      '[Pre-Op · Bakım Planı 5] İmmobiliteye Bağlı Bası Yarası Gelişme Riski (s. 48 · Braden 14, KD: 1A)',
      '[Pre-Op · Bakım Planı 6 · YENİ] Bilateral Femur Fraktürü ve Femoral Kanal Hazırlamasına Bağlı Yağ Embolisi Gelişme Riski (s. 49 · Kanıt Düzeyi IV — dispne/SpO₂, konfüzyon, göğüs-boyun-aksilla peteşi izlemi!)',
      '[Post-Op · Bakım Planı 1] Cerrahi İnsizyon ve Doku Travmasına Bağlı Akut Ağrı (s. 79 · 5/10 batıcı-sızlayıcı; NRS KD: Yüksek; Contramal/Metamizol/Petisel)',
      '[Post-Op · Bakım Planı 2] Kalça Artroplastisi ve Cerrahi Ödeme Bağlı Periferik Nörovasküler Disfonksiyon Riski (s. 80 · DEÜ 5 Günlük NVT Protokolü — 20–25.11 normal, 5. gün Stop)',
      '[Post-Op · Bakım Planı 3] Anterolateral (Watson-Jones) Kalça Protezi Cerrahisine Bağlı Protez Dislokasyonu Riski (s. 81 · Ekstansiyon + dış rotasyon ve adduksiyon/çaprazlama kısıtlaması)',
      '[Post-Op · Bakım Planı 4] İmmobilite, Hipoalbüminemi (3.15 g/dL), 22–24.11 NPO ve Sürtünmeye Bağlı Bası Yarası Gelişme / İlerleme Riski (s. 82 · Sağ topuk 6×8 cm & Sol topuk 6×5 cm Evre 1; Braden 14; topuk elevasyonu KD: 1A)',
      '[Post-Op · Bakım Planı 5] Anestezi, İmmobilite, İleri Yaş ve Opioid (Petisel/Contramal) Kullanımına Bağlı Solunum Fonksiyonlarında Etkisizlik Riski (s. 83 · Derin solunum & öksürme KD: 1A)',
      '[Post-Op · Bakım Planı 6] Post-Op Cerrahi Ağrı ve Bilateral Kırık Sürecine Bağlı Fiziksel Mobilitede Bozulma (s. 84 · Erken mobilizasyon & egzersiz)'
    ],
    drugs: [
      {
        name: 'Avodart 0.5 mg Kapsül PO (Düzenli BPH)',
        activeIngredient: 'Dutasterid',
        group: '5-Alfa Redüktaz İnhibitörü (BPH Tedavisi)',
        indication: 'Benign Prostat Hiperplazisi (BPH) — prostat hacminin küçültülmesi ve idrar akışının kolaylaştırılması',
        mechanism: 'Testosteronun dihidrotestosterona (DHT) dönüşümünü sağlayan Tip 1 ve Tip 2 5-alfa redüktaz enzimlerini inhibe eder.',
        sideEffects: 'Libido azalması, erektil disfonksiyon, ejakülasyon bozuklukları, jinekomasti, PSA düzeyinde ~%50 düşüş.',
        perioperativeRule: 'Rutin pre-op kesme süresi yoktur; kapsül bütün yutulur (çiğnenmez/ezilmez — hamile kadınlar kırık kapsüle dokunmamalıdır).'
      },
      {
        name: 'Urorec 8 mg Kapsül PO (Düzenli BPH)',
        activeIngredient: 'Silodosin',
        group: 'Selektif Alfa-1A Adrenerjik Reseptör Blokeri',
        indication: 'Benign Prostat Hiperplazisi (BPH) alt üriner sistem semptomlarının giderilmesi',
        mechanism: 'Prostat ve mesane boynundaki alfa-1A reseptörlerini bloke ederek düz kasları gevşetir ve idrar akımını artırır.',
        sideEffects: 'ORTOSTATİK HİPOTANSİYON, baş dönmesi, retrograd ejakülasyon, nazal konjesyon, katarakt cerrahisinde IFIS (gevşek iris sendromu!).',
        perioperativeRule: 'Ortostatik hipotansiyon ve düşme riski (İtaki: Pre-op 9 -> Post-op 16!) nedeniyle yataktan kademeli ve yardımlı kaldırılır.'
      },
      {
        name: 'Zyzapin 10 mg Tablet PO (Düzenli Şizofreni)',
        activeIngredient: 'Olanzapin',
        group: 'Atipik (2. Kuşak) Antipsikotik',
        indication: 'Şizofreni idame tedavisi (kronik hastalık öyküsü)',
        mechanism: 'Dopamin D2 ve Serotonin 5-HT2A reseptör antagonizması ile pozitif/negatif psikotik semptomları kontrol eder.',
        sideEffects: 'Sedasyon, kilo artışı (BKİ 33.3!), hiperglisemi (Glukoz 166 ↑!), dislipidemi, ORTOSTATİK HİPOTANSİYON, antikolinerjik kabızlık, QT uzaması.',
        perioperativeRule: 'KESİNLİKLE ANİDEN KESİLMEZ (psikotik relaps/deliryum/kolinerjik rebound!). Düşme, kan şekeri, sedasyon ve kabızlık açısından yakın izlenir.'
      },
      {
        name: 'Abilify 10 mg Tablet PO (Düzenli Şizofreni)',
        activeIngredient: 'Aripiprazol',
        group: 'Atipik Antipsikotik (D2 / 5-HT1A Kısmi Agonist)',
        indication: 'Şizofreni idame tedavisi (Zyzapin ile kombine takip)',
        mechanism: 'Dopamin D2 ve serotonin 5-HT1A reseptörlerinde kısmi agonist, 5-HT2A reseptöründe antagonist etki gösterir.',
        sideEffects: 'Akatizi (yerinde duramama), uykusuzluk, anksiyete, baş dönmesi, ortostatik hipotansiyon, bulantı.',
        perioperativeRule: 'Psikiyatri onayı olmadan ASLA kesilmez; yaşlı hastada deliryum, akatizi ve düşme riski yönünden izlenir.'
      },
      {
        name: 'Duphalac Oral Solüsyon PO (Pre-Op Konstipasyon)',
        activeIngredient: 'Laktüloz',
        group: 'Ozmotik Laksatif (Sentetik Disakkarit)',
        indication: 'Pre-op 6 günlük immobiliteye bağlı konstipasyonun (bağırsak sesleri 4/3/4/4, distansiyon) giderilmesi',
        mechanism: 'Kolonda bakterilerce organik asitlere yıkılarak lümene su çeker, dışkıyı yumuşatır ve peristaltizmi uyarır.',
        sideEffects: 'Gaz, şişkinlik, karın krampı, fazla dozda diyare ve elektrolit kaybı.',
        perioperativeRule: 'Sıvı alımı desteklenir (kontrendikasyon yoksa 2–2.5 L/gün); bağırsak sesleri ve defekasyon yanıtı takip edilir (M.A.’da defekasyon sağlandı).'
      },
      {
        name: 'Cezol İV (Cerrahi Profilaksi · 80 kg -> 2 g İV)',
        activeIngredient: 'Sefazolin Sodyum',
        group: '1. Kuşak Sefalosporin (Ortopedik Profilaksi İlk Tercih)',
        indication: 'Kalça protezi cerrahisinde S. aureus ve koagülaz negatif stafilokoklara karşı CAE profilaksisi',
        mechanism: 'Bakteri hücre duvarı peptidoglikan sentezini inhibe eden bakterisidal beta-laktam antibiyotiktir.',
        sideEffects: 'Beta-laktam alerjisi/anafilaksi, flebit, ishal, nadiren nefrotoksisite.',
        perioperativeRule: 'Kilo bazlı doz (<80 kg: 1 g, 80–120 kg: 2 g, >120 kg: 3 g İV) kesiden 30–60 dk önce verilir (genel CAE -%44, derin CAE -%71); >24 saat devam edilmez; kan kaybı >1500 mL veya ameliyat >2 yarı ömür sürerse ek doz yapılır.'
      },
      {
        name: 'Parol 500 mg PO & Partemol 10 mg/mL İV (Pre-Op 3x1 · 06-14-22)',
        activeIngredient: 'Parasetamol (Asetaminofen)',
        group: 'Non-Opioid Analjezik ve Antipiretik',
        indication: 'Pre-op kırık ağrısı (5/10 batıcı) ve multimodal analjezi temeli',
        mechanism: 'Santral sinir sisteminde prostaglandin sentezini inhibe ederek ağrı eşiğini yükseltir ve ateşi düşürür.',
        sideEffects: 'Yüksek dozlarda hepatotoksisite, İV hızlı infüzyonda geçici hipotansiyon.',
        perioperativeRule: 'Günlük maksimum 4 g (yaşlı/düşük albüminli hastada 3 g dikkat!) aşılmaz; İV formu 15 dk infüzyonla verilir.'
      },
      {
        name: 'Ramadex 100 mg İV/İM (Pre-Op) & Contramal 50 mg PO 3x1 (Post-Op)',
        activeIngredient: 'Tramadol Hidroklorür',
        group: 'Santral Etkili Sentetik Opioid Analjezik',
        indication: 'Pre-op (5/10) ve post-op (5/10) orta-şiddetli kalça kırığı / cerrahi ağrı kontrolü',
        mechanism: 'Zayıf mü-opioid reseptör agonizması + serotonin ve noradrenalin geri alım inhibisyonu.',
        sideEffects: 'Bulantı-kusma, baş dönmesi, sedasyon, kabızlık, terleme, nöbet eşiğinde düşme (antipsikotikle birlikte dikkat!).',
        perioperativeRule: 'Yavaş uygulanır; NRS ağrı yanıtı 30–60 dk sonra değerlendirilir (M.A.’da Ramadex ve Contramal ile ağrı geçti), solunum ve düşme riski (İtaki 16) izlenir.'
      },
      {
        name: 'Metamizol Ampul 1000 mg/2 mL İV 2x1 (Post-Op · 10:00/22:00)',
        activeIngredient: 'Metamizol Sodyum (Dipiron)',
        group: 'Pirazolon Türevi Non-Opioid Analjezik / Antipiretik',
        indication: 'Post-op multimodal analjezi protokolünde akut cerrahi ağrı kontrolü',
        mechanism: 'Santral ve periferik siklooksijenaz inhibisyonu ile güçlü analjezik ve spazmolitik etki gösterir.',
        sideEffects: 'Hızlı İV uygulamada ANİ HİPOTANSİYON, alerjik şok, nadir fakat ölümcül AGRANÜLOSİTOZ (WBC/nötrofil takibi!).',
        perioperativeRule: 'Daima sulandırılarak YAVAŞ İV infüzyonla verilir; uygulama sırasında KB izlenir, ateş/boğaz ağrısı/lökopeni gelişirse hemen kesilir.'
      },
      {
        name: 'Petisel 100 mg İM 2x1 (Post-Op Şiddetli Ağrı · 12:00/00:00)',
        activeIngredient: 'Petidin (Meperidin Hidroklorür)',
        group: 'Güçlü Sentetik Opioid Analjezik',
        indication: 'Post-op şiddetli cerrahi ağrının kontrolü (diğer analjeziklere yanıtsız dönemlerde)',
        mechanism: 'Santral mü-opioid reseptör agonizması ile şiddetli nosiseptif ağrıyı baskılar.',
        sideEffects: 'SOLUNUM DEPRESYONU (<12/dk alarm!), hipotansiyon, sedasyon, konstipasyon, idrar retansiyonu, yaşlılarda metaboliti normeperidine bağlı DELİRYUM/NÖBET riski!',
        perioperativeRule: '79 yaşındaki hastada solunum sayısı, SpO₂, bilinç/deliryum ve İtaki düşme riski (16 puan) çok sıkı izlenir; antidotu NALOKSON’dur.'
      },
      {
        name: 'Cipronatin 500 mg PO 2x1 (Post-Op Antibiyotik · 10:00/22:00)',
        activeIngredient: 'Siprofloksasin',
        group: 'Florokinolon Grubu Geniş Spektrumlu Antibiyotik',
        indication: 'Post-op enfeksiyon / üriner-cerrahi enfeksiyon kontrolü (Foley sonda + WBC 10.6 ↑)',
        mechanism: 'Bakteriyel DNA giraz (topoizomeraz II) ve topoizomeraz IV enzimlerini inhibe ederek bakterisidal etki gösterir.',
        sideEffects: 'Tendinit ve AŞİL TENDON RÜPTÜRÜ (ileri yaşta yüksek risk!), QT uzaması (Zyzapin ile birlikte dikkat!), bulantı, diyare, fotosensitivite.',
        perioperativeRule: 'Süt ürünleri, kalsiyum, demir ve antasitlerden en az 2 saat ayrı alınır; tendon ağrısı/şişliği veya aritmi gelişirse derhal bildirilir.'
      },
      {
        name: 'Enox 40 mg/0.4 mL SC (Pre-Op 1x1 · Post-Op 2x1 · 10:00/22:00)',
        activeIngredient: 'Enoksaparin Sodyum',
        group: 'Düşük Molekül Ağırlıklı Heparin (DMAH / Antikoagülan)',
        indication: 'Kalça kırığı ve kalça protezi cerrahisinde DVT ve Pulmoner Emboli (VTE) profilaksisi',
        mechanism: 'Antitrombin III’e bağlanarak ağırlıklı olarak Faktör Xa aktivitesini inhibe eder ve trombüs oluşumunu önler.',
        sideEffects: 'Enjeksiyon yerinde ekimoz/hematom, cerrahi saha kanaması, trombositopeni (HIT).',
        perioperativeRule: 'Göbek çevresinin 5 cm dışına 90° açıyla SC uygulanır; hazır enjektördeki hava kabarcığı ATILMAZ, enjeksiyon sonrası bölge OVULMAZ; ameliyattan 12 saat önce kesilir.'
      },
      {
        name: 'Omesek 20 mg PO 1x1 (06:00)',
        activeIngredient: 'Omeprazol',
        group: 'Proton Pompası İnhibitörü (PPİ)',
        indication: '30 yıl önceki mide ülseri operasyonu öyküsü + perioperatif stres ülseri ve GİS kanama profilaksisi',
        mechanism: 'Mide paryetal hücrelerindeki H+/K+-ATPaz enzimini geri dönüşümsüz inhibe ederek asit salgısını azaltır.',
        sideEffects: 'Baş ağrısı, bulantı, uzun süreli kullanımda hipomagnezemi, B12 eksikliği ve osteoporoz/kırık riski.',
        perioperativeRule: 'Sabah aç karnına (06:00) bütün yutulur (kapsül çiğnenmez/ezilmez); NPO günlerinde hekim istemiyle parenteral forma geçilebilir.'
      }
    ],
    detailedSections: [
      {
        heading:
          '1. Hasta M.A. Sosyodemografik Profil, Pre-Op Kan Gazı/Lab ve Geriatrik Riskler (Slayt 4–25)',
        bullets: [
          'Hasta Profili (s. 4–7): M.A., 79 yaş Erkek, ilkokul mezunu, emekli, Manisa/Akhisar, 0 Rh+, Boy 155 cm, Kilo 80 kg, BKİ 33.3 kg/m² (II. Derece Obez). 23 yıldır bakımını üstlenen kızı aracılığıyla anamnez alındı. Çocuklukta geçirdiği menenjit nedeniyle %70 işitme kaybı ve yürüme fonksiyonunda azalma mevcut.',
          'Hastalık & Ameliyat Öyküsü: Evde yürüteçle tek başına lavaboya giderken yataktan düşme -> Bilateral femur fraktürü / Bilateral total kalça protezi planı. Kronik hastalıklar: Şizofreni + BPH. Önceki cerrahiler: 9 yıl önce diz protezi, ~30 yıl önce mide ülseri operasyonu ve apendektomi.',
          'Pre-Op Fizik Muayene, NVT & Risk Skorları (15.11.2026 · s. 9–17): KB 107/66 mmHg, Nabız 80/dk, Solunum 19/dk HİHTEH, Ateş 36.5°C, Ağrı 5/10 batıcı (her iki tarafa da), Pre-Op NVT (s. 12): Renk Pembe, Isı ılık, His uyuşukluk yok, Hareket kısıtlı, KDZ <3.5 sn, Ödem yok, Nabız güçlü. Braden 14 (Orta Risk), İtaki 9 (Düşük Risk -> Post-op 16 Yüksek Risk!), Sağ kol 20G İV kateter (14.11). GİS: 6 gündür defekasyon yok, bağırsak sesleri hipoaktif (4/3 ve 4/4), batında distansiyon -> Duphalac (Laktüloz) ile defekasyon sağlandı.',
          'Pre-Op Kritik Kan Gazı & Biyokimya/Hemogram (14.11.2026 · s. 15, 18–20): Kan gazında pH 7.314 ↓, HCO₃⁻ 20.3 mmol/L ↓, pO₂ 63.3 mmHg ↓, O₂ sat %89 ↓ (Metabolik Asidoz + Hipoksemi!). Biyokimyada Glukoz 166 mg/dL ↑, Total Protein 5.68 g/dL ↓, Albumin 3.15 g/dL ↓ (malnütrisyon & basınç yarası / yara iyileşmesinde gecikme riski!), Kreatinin 0.65 ↓, eGFR 93, Na 142, K 4.72, Cl 106. Hemogramda WBC 10.6 ↑ (NEU %80 ↑, NEU# 8.5 ↑, LYM %12.2 ↓), RBC 3.84 ↓, Hgb 11.0 g/dL ↓, Hct %34.2 ↓, RDW 14.2 (N), PLT 246, PT 9.54 sn ↓.'
        ]
      },
      {
        heading:
          '2. Kalça Anatomisi, Osteoartrit Epidemiyolojisi, Femur Kırıkları ve Total vs. Parsiyel Protez (Slayt 26–41)',
        bullets: [
          'Kalça Eklemi Anatomisi: Asetabulum, asetabular labrum, eklem kıkırdağı, femur başı, eklem kapsülü/bağlar, ligamentum teres ve çevre kaslardan oluşan 3 düzlemde hareketli top-yuva (ball-and-socket) sinoviyal eklemdir.',
          'Küresel Yük & Obezite Kanıtı (s. 29–30): GBD 2021 analizine göre (Gong vd., 2025) kalça osteoartriti 1992–2021 arasında %140 artarak 35.89 milyona yükselmiştir; 2040 tahmini 59.6 milyondur (pik yeni insidans ~65 yaş). Mendelian Randomizasyon (Yuan vd., 2023; n=339.224): Genetik olarak artan BKİ kalça osteoartriti olasılığını %45 artırır (OR=1.45, %95 GA 1.04–2.00, p=0.02).',
          '4 Femur Kırığı Tipi (s. 33–34): 1) Femur boyun kırığı (M.A.’nın sol tarafında intra-op teyit edilen kırık!), 2) İntertrokanterik kırık, 3) Subtrokanterik kırık, 4) Femur başı kırığı.',
          'Parsiyel (Hemiartroplasti) vs. Total Kalça Protezi & Gecikme Riskleri (s. 36–40): Parsiyel protezde yalnızca hasarlı femur başı/boynu değiştirilir ve sağlam doğal asetabulum korunur (s. 38’de M.A.’nın sol parsiyel kalça protezi röntgeni görülmektedir); Total kalça protezinde hem femur başı/boynu hem de asetabulum değiştirilir. Cerrahinin geciktirilmesi sağlam diz, karşı kalça ve lomber omurgaya binen mekanik yükü artırarak ikincil artroz ve ek cerrahi riskini yükseltir.'
        ]
      },
      {
        heading:
          '3. Pre-Op 14 Tanı, Yağ Embolisi Riski (s. 49) & Kanıta Dayalı Cerrahi Antibiyotik Profilaksisi (Slayt 42–52)',
        bullets: [
          'Yağ Embolisi Gelişme Riski (s. 42, 43, 49 · Kanıt Düzeyi IV): Bilateral femur kırığı ve femoral kanal hazırlama/protez stem yerleştirme nedeniyle kemik iliği yağının dolaşıma geçme riski taşır. 8 kanıta dayalı girişim: solunum/SpO₂, bilinç/konfüzyon, vital bulgular, göğüs-boyun-aksiller bölgede peteşiyal döküntü, ani dispne/SpO₂ düşüşü/taşikardi/bilinç değişikliği/peteşi acil bildirimi, O₂ desteği, kırıklı ekstremiteye kontrolsüz yük/hareket vermeme ve hasta-yakını acil belirti eğitimi.',
          'Badge vd. (2022 · Bone & Joint Open · n=1.838 TKP/TDP hastası · s. 51 · Kanıt Düzeyi: Düzey IV Prospektif Kohort): 1 yıl izlemde 249 (%13.6) cerrahi alan enfeksiyonu saptanmıştır. Antibiyotiğin insizyondan <=60 dk önce uygulanması genel CAE riskini %44, derin CAE riskini %71 azaltır! Kilo bazlı doğru dozlama CAE riskini %32 daha düşürür. 24 saatten uzun profilaksi ek fayda sağlamaz.',
          'Turan (2015 · Klimik Dergisi · s. 52) Sefazolin (Cezol) Protokolü: Ortopedik protezlerde S. aureus ve koagülaz negatif stafilokoklara (biyofilm riski!) karşı ilk tercih Sefazolindir. Beta-laktam alerjisinde Klindamisin veya Vankomisin (2 saat önce başlanır) kullanılır.',
          'Kilo Bazlı Sefazolin Dozu & Tekrar Doz Kuralı: <80 kg: 1 g İV; 80–120 kg: 2 g İV (Hasta M.A. 80 kg olduğu için 2 g!); >120 kg: 3 g İV — kesiden 30–60 dk önce uygulanır, toplam süre 24 saati geçmez. Ameliyat süresi ilacın 2 yarı ömrünü aşarsa veya intra-op kan kaybı >1500 mL olursa ek doz verilir.'
        ]
      },
      {
        heading:
          '4. Ameliyat Notu (Watson-Jones), PACU/Aldrete, Geriatrik Öncelikler ve DEÜ 5 Günlük NVT Takvimi (Slayt 54–74)',
        bullets: [
          'Ameliyat Notu (s. 54–55): Spinal/Genel anestezi altında Watson-Jones (anterolateral) yaklaşımıyla sol femur boyun kırığına asetabulum sağlam bulunduğu için çimentosuz sol parsiyel kalça protezi yerleştirilmiştir (femur başı çıkarıldı, asetabulum normal). Dren takılmadı; hasta 1 gün PACU’da izlendi.',
          'PACU Taburculuk Kriterleri (8 Madde) & Modifiye Aldrete (>9 puan · s. 56–58): Vital bulgular stabil, solunum ve SpO₂ normal, idrar çıkışı >30 mL/saat, anestezi etkisi geçmiş, bulantı-kusma kontrol altında, dolaşım normal ve dren aşırı geleni yok.',
          'Post-Op Sistem Bulguları & Geriatrik Öncelikler (s. 59–65, 72–74): Ateş 36.0°C, Nabız 63–84/dk, Solunum 18–22/dk HİHTEH, KB 91/56 -> 129/72 mmHg (ağrı anı 104/67, Nabız 75/dk), bilateral alt ekstremite +1 ödem, konstipasyon (-5, bağırsak sesleri 4/3 ve 4/4), Foley sonda mevcut, immobil; Sağ topuk 6×8 cm ve Sol topuk 6×5 cm Evre 1 basınç yarası (Braden 14)! İnvazivler: (R) el 20G + 2 adet (L) kol 18G IV; dren YOK; PO 1 steril pansuman açılmadı, PO 2 ilk değişimde aşırı gelen yok. Ayan & Dağtekin (2020 · s. 74): Geriatrik cerrahide deliryum ve bilişsel değişikliklerin erken fark edilmesi, düşme/VTE/bası yarası önlenmesi ve GYA bağımsızlığı temel önceliklerdir.',
          'DEÜ NVT İzlem Sıklığı Protokolü (Önal, Bilik vd., 2015 · DEUHFED · s. 66–67): 0–24 saat (ilk 4 st saatte 1, 4–8 st 2 saatte bir, 8–24 st 4 saatte bir); 24–72 saat (48 saat boyunca 6 saatte 1); 72–108 saat (36 saat boyunca 12 saatte 1); 5. günde sorun yoksa NVT sonlandırılır. Hasta M.A.’nın orijinal hastane NVT formunda (s. 67) 19.11 10:30’da ekstremite soğuk başlayıp 14:00’te ılık olmuş, ödem +1 ve kapiller dolum <3–5 sn izlenerek 23.11’de "Stop" edilmiştir.'
        ]
      },
      {
        heading:
          '5. DVT/VTE (ICM-VTE 2022), Dislokasyon, İşe Dönüş (Pasqualini 2023), ERAS Beslenme, Taburculuk & Blooket 17 Soru (Slayt 85–113)',
        bullets: [
          'DVT/VTE Epidemiyoloji & Muayene (Kruger vd., 2019; Demir Korkmaz & Çullu, 2015; ICM-VTE Mont vd., 2022 · s. 85–89): TKP sonrası DVT en sık 7–14. günlerde gelişir. Profilaksisiz oran %40–84 iken mekanik + farmakolojik profilaksi ile asemptomatik %5.1, semptomatik %0.4’e düşer! Klinik muayenede Homans (dorsifleksiyonda baldır ağrısı) ve Pratt (baldır sıkma/sıvazlamada ağrı) testleri izlenir; geç komplikasyonlar Pulmoner Emboli ve Posttrombotik Sendromdur. ICM-VTE 2022: Tek bir evrensel skor yerine bireyselleştirilmiş profilaksi (DMAH + IPC + erken mobilizasyon) önerilir.',
          'Erken Dislokasyon Risk Faktörleri & Cinsel Yaşam (Güler, Esenkaya & Göçer, 2021 · TOTBİD · s. 94, 97): Hasta kaynaklı (ileri yaş, nöromüsküler hastalık, abduktor yetersizliği, önceki kalça cerrahisi, hareket kısıtlamalarına uymama) ve cerrahi kaynaklı (bileşen malpozisyonu, yetersiz yumuşak doku gerginliği, impingement, cerrahi yaklaşım). Cinsel yaşam (s. 97): Kaynaklara göre TKP sonrası 3 aydan önce tavsiye edilmez; sonrasında hekim onayıyla pasif ve güvenli pozisyonlar seçilir.',
          'TKP Sonrası İşe Dönüş (Pasqualini vd., 2023 · JBJS Rev · s. 101): TKP sonrası ortalama işe dönüş süresi 11,2 haftadır (çalışmalarda aralık 1–27 hafta). Genç yaşta ve fiziksel olarak daha az zorlayıcı işlerde çalışan hastalar 4–6 hafta gibi daha erken sürede işe dönebilir; ileri yaş ve ağır fiziksel iş işe dönüşü geciktirir.',
          'ERAS Beslenme & Kilo Kontrolü (Wainwright vd., 2020; Katanani vd., 2026 · s. 99, 102–103): İlk 4–6 saatte erken oral alım, 1.2–1.5 g/kg/gün protein, 2–2.5 L/gün su + posa, C vit + Çinko (kolajen sentezi), D vit + Kalsiyum (kemik-protez entegrasyonu), Varfarin kullananlarda K vitamini tutarlılığı. KRİTİK: Alınan her 1 kg proteze 4 kat yük bindirir (aseptik gevşeme, polietilen aşınması, osteoliz riski!).',
          'Erken Mobilizasyon, Yapılandırılmış Taburculuk Kanıtı & Blooket 17 Soru (s. 104–113): İlk 24 saatte mobilizasyon (Sara & Lewis, 2023) ve 4 ev egzersizi (3’e kadar say, 10 tekrar). Çam & Salık Asar (2019 · DEUHFED · s. 108; n=50 TKP): Post-op 3. gün taburculuk eğitimi ve kitapçıkla 1. ve 3. ayda Katz GYA (p<.001) ve 3. ayda SF-36 yaşam kalitesi anlamlı artmıştır. s. 110’da 24 akademik kaynak; s. 111–113’te "Neler Öğrendik?" Blooket 17 soruluk değerlendirme (parsiyel vs TKP, konservatif başarısız OA, dislokasyon acili, DVT profilaksisi, NVT, pozisyonlama, CAE, kanama, erken mobilizasyon, sinir yaralanması/düşük ayak, multimodal analjezi, bası yarası, taburculuk, PE acili, ilk kaldırma, protez çevresi kırık, pre-op albümin/protein) yer alır.'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis:
          '[Pre-Op 1] Kalça Kırığı ve Ağrıya (5/10 batıcı) Bağlı Fiziksel Mobilitede Bozulma (s. 44 · ERAS 2020 Kanıt Desteği)',
        causeAndSigns:
          'Bilateral femur kırığı, yataktan düşme sonrası tam immobilite, 5/10 batıcı-sızlayıcı ağrı, Braden 14 (Orta Risk).',
        targetOutcome:
          'Ağrının kontrol altına alınması, immobilite komplikasyonlarının (DVT, bası yarası, kontraktür) önlenmesi. (Pre-op değerlendirme: Kırık immobilitesi sürdüğü için mobilite hedefine ulaşılamadı; Ramadex 100 mg IM ile 30–45 dk sonra ağrı geçti).',
        interventions: [
          'Mobiliteyi kısıtlayan ağrı şiddeti/özellikleri değerlendirilip hekim istemindeki analjezik (Ramadex 100 mg IM) uygulandı ve 30–45 dk sonra yeniden değerlendirildi (KD: Güçlü).',
          'DVT profilaksisi için istemli Enox 40 mg/0.4 mL SC uygulandı; bası yarası (Braden 14) ve VTE belirtileri günlük takip edildi (KD: Güçlü).',
          'Hekimin belirlediği yük verme ve kalça hareket kısıtlamalarına uyuldu, yapabildiği günlük yaşam aktiviteleri desteklendi (KD: Güçlü/Orta).'
        ]
      },
      {
        diagnosis:
          '[Pre-Op 2] İleri Yaş (79), Önceki Düşme Öyküsü ve %70 İşitme Kaybına Bağlı Düşme Riski (İtaki: 9 -> Post-Op 16) (s. 45 · ERAS 2020)',
        causeAndSigns:
          '79 yaş, evde walker ile lavaboya giderken düşme + 3 yıl önce dengesini kaybedip düşme öyküsü, çocukluk menenjiti sonrası %70 işitme kaybı, psikotrop (Zyzapin, Abilify) + alfa-bloker (Urorec) + opioid kullanımı.',
        targetOutcome:
          'Hastanede yatış ve taburculuk sürecinde hiç düşme yaşanmaması (Pre-op değerlendirme: Hasta düşmedi — hedefe ulaşıldı).',
        interventions: [
          'Yatak en alçak seviyede, tekerlekleri kilitli ve yan korkuluklar kalkık tutuldu; oda çevresi kablo/kaygan zeminden arındırıldı (KD: Güçlü/Orta).',
          '%70 işitme kaybı nedeniyle hastayla yüz yüze, anlaşılır ve net iletişim kurularak güvenli mobilizasyon ve düşmeyi önleyici eğitim verildi (KD: Güçlü/Orta).',
          'Ortostatik hipotansiyon ve sedasyon yapan ilaçların (Urorec, Zyzapin, opioid) etkileri izlendi; tuvalet/mobilizasyonda tek başına kalkmaması sağlandı (KD: Güçlü).'
        ]
      },
      {
        diagnosis:
          '[Pre-Op 3] İmmobiliteye Bağlı Konstipasyon (6 Günlük Defekasyon Yokluğu) (s. 46 · ERAS 2020)',
        causeAndSigns:
          'Son defekasyon 6 gün önce, bağırsak sesleri hipoaktif (4/3 ve 4/4), batında distansiyon, yatak istirahati.',
        targetOutcome:
          'Hastanın normal bağırsak alışkanlığına dönmesi ve defekasyonun sağlanması (Duphalac sonrası defekasyon çıkışı sağlandı — hedefe ulaşıldı).',
        interventions: [
          'Son dışkılama zamanı, 4 kadrandan bağırsak sesleri (4/3 ve 4/4 hipoaktif), batın distansiyonu ve gaz-gaita çıkışı değerlendirildi (KD: Güçlü/Orta).',
          'Hekim istemiyle Duphalac (Laktüloz) oral solüsyon uygulandı, kontrendikasyon yoksa sıvı ve lifli beslenme ile mahremiyet desteklendi (KD: Güçlü/Orta).',
          'Şiddetli karın ağrısı, kusma, belirgin distansiyon veya gaz-dışkı çıkaramama yönünden izlem yapıldı (KD: Güçlü).'
        ]
      },
      {
        diagnosis:
          '[Pre-Op 4] Kalça Kırığı ve Hareket Kısıtlılığına Bağlı Öz Bakım Eksikliği (s. 47 · ERAS 2020)',
        causeAndSigns:
          'Tuvalet, banyo, giyinme ve günlük yaşam aktivitelerinde yardıma bağımlılık, immobilite, kalça ağrısı.',
        targetOutcome:
          'Hastanın öz bakım gereksinimlerinin mahremiyeti ve güvenliği korunarak karşılanması (Foley sonda bakımı, 2x1 yüz bakımı, 4x1 ağız bakımı yapıldı, genel görünümü temiz — hedefe ulaşıldı).',
        interventions: [
          'Banyo, ağız bakımı, giyinme ve tuvalet gereksinimleri ile bağımsızlık düzeyi ayrı ayrı değerlendirildi (KD: Güçlü).',
          'Mahremiyeti korunarak Foley sonda bakımı, 2x1 yüz bakımı ve 4x1 ağız bakımı uygulandı; yapabildiği öz bakım aktivitelerine katılımı teşvik edildi (KD: Güçlü/Orta).',
          'Tuvalet/banyo sırasında düşme önlemleri alındı, ağrı ve dinlenme durumuna göre kolay giyilip çıkarılan giysiler tercih edildi (KD: Güçlü/Orta).'
        ]
      },
      {
        diagnosis:
          '[Pre-Op 5 · YENİ] Bilateral Femur Fraktürü ve Femoral Kanal Hazırlamasına Bağlı Yağ Embolisi Gelişme Riski (s. 49 · Kanıt Düzeyi IV)',
        causeAndSigns:
          'Bilateral femur fraktürü, sol femur boyun kırığı cerrahisi, femoral kanal hazırlama ve protez stem yerleştirme sırasında kemik iliği yağının dolaşıma geçme olasılığı.',
        targetOutcome:
          'Yağ embolisi gelişmemesi; olası solunumsal, nörolojik ve kutanöz erken belirtilerin derhal tanınarak müdahale edilmesi (izlem süresince yağ embolisi bulgusu gelişmedi).',
        interventions: [
          'Solunum sayısı, derinliği, dispne, takipne ve SpO₂ düzenli izlendi; ani hipoksemi veya solunum sıkıntısı açısından takip edildi (Kanıt Düzeyi IV).',
          'Bilinç durumu, oryantasyon, ani konfüzyon/ajitasyon ve vital bulgular (taşikardi, hipotansiyon, ateş) sık değerlendirildi (Kanıt Düzeyi IV).',
          'Özellikle GÖĞÜS, BOYUN ve AKSİLLER bölgede peteşiyal döküntü varlığı günlük muayene edildi; ani dispne, SpO₂ düşüşü, taşikardi, bilinç değişikliği veya peteşi gelişiminde hekime acil bildirim ve O₂ desteği planlandı (Kanıt Düzeyi IV).',
          'Kırıklı ekstremiteye kontrolsüz yük/hareket verilmedi; hasta ve yakını yağ embolisi acil belirtileri konusunda eğitildi (Kanıt Düzeyi IV).'
        ]
      },
      {
        diagnosis:
          '[Post-Op 1] Cerrahi Doku Hasarı ve Sağ Kalça Fraktürüne Bağlı Akut Ağrı (5/10 Batıcı-Sızlayıcı) (s. 79)',
        causeAndSigns:
          'Sol kalça protezi cerrahi travması, sağ tarafta mevcut kırık, 5/10 sol tarafta batıcı-sızlayıcı ağrı, KB 104/67 mmHg, Nabız 75/dk.',
        targetOutcome:
          'Hastanın NRS ağrı puanının düşmesi ve sözel olarak ağrı ifade etmemesi (Contramal uygulandı, 30 dk sonra ağrısının olmadığını belirtti; uygun ortam sağlanamadığı için gevşeme egzersizi yapılamadı — hedefe kısmen ulaşıldı).',
        interventions: [
          'Ağrı NRS ile istirahat ve hareket sırasında değerlendirildi (KD: Yüksek); yeri, niteliği ve artıran-azaltan faktörler kaydedildi (KD: Orta).',
          'Hekim istemindeki multimodal analjezi (Contramal 50 mg PO, Metamizol 1000 mg İV yavaş, gerekirse Petisel 100 mg İM) uygulanıp 30 dk sonra yeniden değerlendirildi (KD: Güçlü).',
          'Cerrahi alan ödem/kızarıklık/ısı artışı/akıntı yönünden değerlendirildi (KD: Zayıf); patolojiye uygun Semi-Fowler pozisyon verildi (KD: Orta).'
        ]
      },
      {
        diagnosis:
          '[Post-Op 2] Kalça Protezi Cerrahisine Bağlı Periferik Nörovasküler Disfonksiyon Riski (DEÜ 5 Günlük NVT) (s. 80)',
        causeAndSigns:
          'Sol kalça cerrahi travması, bilateral alt ekstremite +1 ödem, protez basısı veya hematom/kompartman riski.',
        targetOutcome:
          '8 parametreli NVT bulgularının normal kalması (İlk 24 st NVT PACU’da normal; 20/23/25.11: Renk pembe, Isı ılık, Nabız güçlü, Kapiller dolum ≤2–3 sn, His normal, Ödem Ø, Ağrı 20.11 + -> 23/25.11 Ø; 5. gün Stop — hedefe ulaşıldı).',
        interventions: [
          'DEÜ NVT protokolüne (Önal & Bilik, 2015) göre 0–24 st (ilk 4 st saatlik, 4–8 st 2 saatte bir, 8–24 st 4 saatte bir), 24–72 st 6 saatte bir, 72–108 st 12 saatte bir takip yapılıp 5. günde sorunsuz sonlandırıldı.',
          'Her kontrolde ayak bileği öne-arkaya hareketi (dorsifleksiyon/düşük ayak taraması!), parmak ucu kapiller dolum (≤2–3 sn), duyu ve pedal nabızlar karşı ekstremiteyle kıyaslandı.',
          'Homans ve Pratt bulguları ile ani tek taraflı baldır şişliği/ısı artışı (DVT) ve nörovasküler bozulma belirtileri hasta/yakınına öğretildi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 3] Anterolateral (Watson-Jones) Kalça Artroplastisine Bağlı Protez Dislokasyonu Riski (s. 81)',
        causeAndSigns:
          'Sol çimentosuz parsiyel kalça protezi (Watson-Jones anterolateral yaklaşım), 79 yaş, sağ tarafta mevcut kırık nedeniyle immobilite ve transfer zorluğu.',
        targetOutcome:
          'Protez çıkığı (ani şiddetli ağrı, bacakta kısalma, anormal rotasyon, hareket kaybı) gelişmemesi (20–25.11 takibinde dislokasyon bulgusu saptanmadı — hedefe ulaşıldı).',
        interventions: [
          'Cerrahi yaklaşım (anterolateral) ve kısıtlamalar öğrenilip yatak içi transferlerde kontrolsüz hareketler önlendi (KD: Orta).',
          'Anterolateral yaklaşıma özgü olarak kalçanın aşırı EKSTANSİYON + DIŞ ROTASYON hareketini özellikle birlikte yapmaması, bacağını orta hattın ötesine çaprazlamaması ve ameliyatlı bacak üzerinde dönmemesi öğretildi.',
          'Ameliyatlı ekstremite uzunluğu/rotasyonu düzenli gözlendi; hasta yakını dislokasyon belirtileri (ani ağrı, takılma/yerinden çıkma hissi, bacak kısalığı) konusunda eğitildi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 4] İmmobilite, Hipoalbüminemi (3.15 g/dL) ve 3 Günlük NPO’ya (22–24.11) Bağlı Bası Yarası Gelişme / İlerleme Riski (s. 82)',
        causeAndSigns:
          'Braden 14 (Orta Risk), Sağ topuk 6×8 cm ve Sol topuk 6×5 cm Evre 1 basınç yarası, Albumin 3.15 ↓ / Total Protein 5.68 ↓, sağ kalça kırığı nedeniyle pozisyon verilememesi ve 22–24.11 tarihlerinde ertelenen ikinci ameliyat nedeniyle NPO.',
        targetOutcome:
          'Mevcut Evre 1 topuk bası yaralarının ilerlememesi ve yeni basınç yarası oluşmaması (18.11–25.11 takibinde ilerleme görülmedi, yeni bası yarası oluşmadı — hedefe ulaşıldı).',
        interventions: [
          'Baldır altına yumuşak destek/yastık yerleştirilerek topukların yatak yüzeyiyle teması TAMAMEN kesildi (topuk elevasyonu — KD: 1A).',
          'Braden ölçeği düzenli tekrarlandı; sakrum, topuk, trokanter ve dirsek bölgeleri renk/ısı/nem/sertlik yönünden izlendi, basınç dağıtıcı destek yüzeyi kullanıldı (KD: 1A).',
          'Cilt temiz/kuru tutuldu, hasta yakınına basınç yarası eğitimi verildi; NPO sonlandığında yüksek proteinli (1.2–1.5 g/kg/gün) ve C vit/çinko destekli ERAS beslenmesine geçildi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 5] Anestezi, İmmobilite, İleri Yaş (79) ve Post-Op Ağrıya Bağlı Solunum Fonksiyonlarında Etkisizlik Riski (s. 83)',
        causeAndSigns:
          'Spinal/genel anestezi, uzun süreli yatak istirahati/immobilizasyon, bilateral kalça kırığı, pre-op hipoksemi (pO₂ 63.3, SpO₂ %89) ve metabolik asidoz (pH 7.314), post-op 5/10 batıcı ağrı.',
        targetOutcome:
          'Solunum sayısı/ritmi ve AC seslerinin normal kalması, atelektazi/pnömoni gelişmemesi (20–25.11: Ateş 36.0°C, Nabız 63–84/dk, Solunum 20–22/dk, KB 91/56–129/72 mmHg, AC sesleri HİHTEH, sekresyon yok, solunum komplikasyonu gelişmedi — hedefe ulaşıldı).',
        interventions: [
          'Yatak başı klinik duruma göre Semi-Fowler pozisyonuna yükseltildi; derin solunum ve kontrollü öksürme egzersizleri yaptırıldı (KD: 1A).',
          'Vital bulgular, solunum sayısı/ritmi/derinliği, SpO₂ ve akciğer sesleri (HİHTEH) düzenli takip edildi; KOAH/astım/ÜSYE/sigara öyküsü sorgulandı (tümü negatif).',
          'Solunumu kısıtlayan 5/10 batıcı ağrı için istemdeki Contramal 50 mg kapsül uygulandı (KD: 1A); opioid sonrası solunum depresyonu (<12/dk alarm!) izlendi.'
        ]
      }
    ],
    dischargeEducation: [
      '1) Güvenli Hareket & Dislokasyon Kuralları (RNOH NHS · s. 92–100): Kalçayı >90° bükmeme, dizleri kalça hizasının üzerine kaldırmama, bacak bacak üstüne atmama (adduksiyon yasağı), aşırı iç/dış rotasyon yapmama ve alaturka tuvalet kullanmama (yükseltilmiş klozet adaptörü kullanma).',
      '2) Tuvalet, Yatak, Merdiven, Araç & Cinsel Yaşam Kuralları (s. 93, 95–97): Tuvaletten kalkarken ASLA yürüteçten destek alınmaz (önce sabit tutamaktan kalkılır, sonra yürüteç tutulur!). Merdiven çıkarken önce SAĞLAM sonra ameliyatlı bacak, inerken önce AMELİYATLI sonra sağlam bacak atılır. Yatağa uzanırken önce sağlam bacak alınır. İlk 2 ay otomobil arka koltuğunda bacak uzatılarak seyahat edilir; cinsel yaşam kaynaklara göre 3 aydan önce tavsiye edilmez (3 ay sonrası hekim onayıyla pasif pozisyonlar seçilir).',
      '3) Yara Bakımı, Banyo & İşe Dönüş (s. 98, 101): Ameliyattan 48 saat sonra yara ıslatılmadan banyo yapılabilir; dikişler alındıktan 2 gün sonra sabunlu su ile yıkanıp kurulanır (yükseltilmiş banyo oturağı + uzun saplı sünger). İşe Dönüş (Pasqualini vd., 2023 · s. 101): TKP sonrası ortalama 11,2 hafta (aralık 1–27 hafta; genç/hafif işlerde 4–6 hafta, ileri yaş/ağır fiziksel işlerde daha geç).',
      '4) ERAS Beslenme & Kilo Kontrolü (1 kg = 4x Yük! · s. 99, 102–103): İlk 4–6 saatte erken oral alım, 1.2–1.5 g/kg/gün protein, 2–2.5 L/gün su + lifli gıda (kabızlık için), C vit + Çinko (kolajen), D vit + Kalsiyum (kemik-protez uyumu), Varfarin kullanılıyorsa K vitamini tutarlılığı. Alınan her 1 kg kalça protezine 4 kat yük bindirerek aseptik gevşeme, polietilen aşınması ve osteolizi hızlandırdığı için kilo kontrolü esastır (M.A. BKİ 33.3!).',
      '5) Ev Egzersizleri, İlaç & Acil Başvuru Kuralları (Sara & Lewis, 2023; Çam & Salık Asar, 2019 · s. 104–109): İlk 24 saatte mobilizasyon; evde kuadriseps izometrik, düz bacak kaldırma ve ayakta kontrollü fleksiyon/ekstansiyon/abduksiyon (3’e kadar say, 10 tekrar). Şizofreni ilaçları (Zyzapin, Abilify) ve BPH ilaçları (Avodart, Urorec) hekim bilgisi olmadan kesilmez; yüksek ateş, insizyondan pürülan akıntı, ani şiddetli kalça ağrısı/bacak kısalığı (çıkık!), tek taraflı baldır şişliği-ağrısı (DVT), göğüs/boyun/aksillada peteşi + konfüzyon (yağ embolisi) veya ani nefes darlığında (PE) acile başvurulur.'
    ]
  },

  // ============================================================================
  // SUNUM 10 (FİNAL — TASLAK): TOTAL DİZ PROTEZİ (TDP) VAKA SUNUMU (HASTA M.Y. · 124 SLAYT)
  // ============================================================================
  {
    id: 'sunum-tdp-final',
    title:
      'Total Diz Protezi Ameliyatı Geçiren Hastanın Hemşirelik Bakımı (Hasta M.Y. — Taslak)',
    courseCode:
      'DEÜ Cerrahi Hastalıkları Hemşireliği A.D. · 13. Hafta Final Vaka Sunumu (10.12.2026 · 124 Slayt · Taslak)',
    instructor:
      'Prof. Dr. Özlem Bilik (Şube 1 Programı · Taslak kapakta Doç. Dr. Aylin Durmaz Edeer yazılı) · Hazırlayan: Aydanur Uçar (Ortopedi 2 Servisi)',
    categoryId: 'ortopedi',
    examPeriod: 'final',
    isDraft: true,
    draftNotice:
      'Bu sunum Total Diz Protezi (13. Hafta) vaka sunumunun TASLAK versiyonudur (124 slayt · Hasta M.Y. · henüz nihai sürüm değildir). Nihai revizyonda düzeltilmesi gereken taslak uyuşmazlıkları: (1) Kapak slaytında (s. 1) sorumlu öğretim üyesi "Dç. Dr. Aylin DURMAZ EDEER" yazılmışken Şube 1 haftalık programında 13. hafta "Prof. Dr. Özlem Bilik" olarak kayıtlıdır; (2) Post-op 1. gün mobilizasyon ve dren çekilme tarihi s. 75, 76, 81 ve 85’te "01.01.2026" yazılmıştır (doğrusu 01.12.2026); (3) Slayt 80 başlığı "AMELİYAT ÖNCESİ DÖNEM" kalmış olup içerik post-op döneme aittir; (4) Slayt 14 Pre-op NVT’de sağ (R) ekstremite hareketi "YOK" işaretlenmiştir; (5) Slayt 24’te Triplixam için "2x10 mg / Aritmi" yazılmıştır (üçlü antihipertansif kombinasyon olup günde 1x1 alınır) ve s. 31 başlığı "VANCOTEK 1 MG" kalmıştır (doğrusu 1 g / 1000 mg); (6) Slayt 52 ve 68’deki hastane belgelerinde hasta tam adı maskelenmemiştir (uygulamada gizlilik gereği yalnızca M.Y. kullanılmıştır); (7) Post-op listelenen 12 tanıdan 4’ünün tam bakım planı tablosu hazırlanmış olup post-op Akut Ağrı, Kanama, VTE, Enfeksiyon, Düşme ve Hipotermi tabloları nihai sürümde beklenmektedir.',
    pdfUrl: '/assets/aistudio/tdp_24a0fbbe.pdf',
    patientCase:
      'Hasta M.Y. (59 Yaş, Kadın · Okur-yazar, Ev hanımı, Balçova/İzmir · Ortopedi ve Travmatoloji 2 Servisi Oda 3122/1 · Kan Grubu 0 Rh+ · Boy 175 cm, Kilo 95 kg, BKİ 31.2 kg/m² Obez · 38 yaş menopoz, 4 normal doğum). Yatış: 29.11.2026, Anamnez: 30.11.2026, Bakım Günleri: 30.11–03.12.2026 (Pre-op ve Post-op 0–3. gün). Başvuru Şikayeti: Son 2 aydır dizlerde artan ağrı; yürüme, merdiven çıkma, ayakta durma ve diz bükmede güçlük; uzun süre oturup kalkınca yoğun ağrı, krepitasyon (çıtırtı sesleri) ve eklemde tutulma. Tanı / Ameliyat: Sol Gonartroz (Diz Osteoartriti) -> Elektif Sol Total Diz Protezi [(L) TDP] (1 saat, Spinal Anestezi + Pnömatik Turnike, 15 cm anterior orta hat insizyon, medial parapatellar artrotomi, PMMA kemik çimentosu, tibial size 8 / femoral size G / 8 mm insert, patellar denervasyon, Hemovac dren içine 500 mg Transamin; kan transfüzyonu yapılmadı). Kronik Hastalıklar: Hipertansiyon (HT), Cushing Hastalığı, Aritmi, Vertigo (DM ve geçirilmiş ameliyat yok). Düzenli İlaçlar: Beloc ZOK 25 mg (sabah az suyla içti), Triplixam 10 mg, Vasoserc 24 mg. Pre-Op Kritik Bulgular: KB 123/82 mmHg, Nabız 60/dk, Solunum 20/dk HİHEH, Ateş 36.7°C, Ağrı 5–6/10, İTAKİ II: 1 puan, Braden: 22 puan; Gece 00:00’dan itibaren ~9 saat açlık; Lab: Glukoz 114 mg/dL ↑ (Cushing -> insülin direnci!), CRP 8.9 mg/L ↑, Kreatinin 1.17 mg/dL ↑, PT 10.01 sn ↓, HGB 14.3 g/dL, HCT %43.0, WBC 8.1 (N). PACU (11:05–12:00): Aldrete 8 -> 8 -> 10 (>9 olunca servise). Post-Op Seyir: KB 114–186 / 79–108 mmHg (pik 186/108 mmHg!), Nabız 60–86/dk, Ateş 36.0–36.2°C, Ağrı 7–8 (PO 0) -> 6–7 (PO 1) -> 6 (PO 2) -> 4–5 (PO 3); Foley sonda mevcut; Hemovac dren PO 1 çekildi; Sol AE kas gücü PO 0: 3/5 -> PO 1–3: 4/5; PO 1–3 Walker ile mobilizasyon; Post-Op İTAKİ II: 19 puan (Yüksek Risk!), Braden: 19 puan; NVT 12:15–13:00 soğuk/uyuşuk (spinal) -> 14:00’ten itibaren ılık, his normal, pembe, kapiller dolum <3–5 sn, nabız güçlü, ödem yok.',
    keyHighlights: [
      'DİZ ANATOMİSİ & VİDA-YUVASI (SCREW-HOME) MEKANİZMASI (s. 33–37): Diz eklemi femur, tibia, fibula ve patelladan oluşur; 3 kompartmanı (medial/lateral tibiofemoral, patellofemoral) ve 4 ana bağı (ACL, PCL, MCL [valgus stabilitesi], LCL [varus stabilitesi]) vardır. Fleksiyonu hamstringler, ekstansiyonu quadriceps sağlar. Tam ekstansiyon sonunda tibianın hafif dış rotasyonu ile eklemi kilitleyen mekanizmaya "Vida-Yuvası (Screw-Home)" mekanizması denir (Kono vd., 2024; Gupton vd., 2023).',
      'GONARTROZ EPİDEMİYOLOJİSİ, KELLGREN–LAWRENCE (K-L) EVRELEMESİ & TDP ENDİKASYONLARI (s. 39–56): WHO (2023) verisine göre dünyada 364,6 milyon kişi gonartrozludur (%73’ü >55 yaş; ≥60 yaş prevalansı kadında %5,03 vs. erkekte %3,48; toplam vaka %134,5 artmıştır — Chen vd., 2025). K-L Evre 0–4 (Evre 4: büyük osteofitler, eklem aralığında belirgin daralma, şiddetli subkondral skleroz ve kemik uç deformitesi; Newman vd., 2022). NICE NG226 (2022): Hiyalüronik asit rutin önerilmez! TDP endikasyonları: Rahat yürüme mesafesi <500 m, gece/istirahatte dinmeyen ağrı ve konservatif tedaviye yanıtsızlık.',
      'PRE-OP AÇLIK (ERAS), ANTİBİYOTİK PROFİLAKSİSİ & CAE ÖNLEME KANITLARI (s. 29–31, 62–64): Hasta M.Y. gece 00:00’dan itibaren ~9 saat aç kaldı; ERAS (Wainwright vd., 2020) ise berrak sıvı 2 sa, hafif öğün 6 sa, ağır öğün ≥8 sa önerir. Pre-op Cezol (Sefazolin 2x1000 mg İV — kesiden ≤60 dk önce) + Vancotek (Vankomisin 1x2000 mg İV — MRSA; Peel vd., 2023 NEJM). Kaya S. vd. (2024 · Van Med J · n=424): Tek gün vs. uzatılmış antibiyotik profilaksisi arasında periprostetik enfeksiyon farkı YOKTUR (p=0.828). Kaya Ç. (2025 · TOTBİD): Klorheksidin banyosu, ameliyathane trafiğini azaltma ve normotermi CAE’yi düşürür.',
      'SPİNAL ANESTEZİ + PNÖMATİK TURNİKE + TRANSAMİN 500 MG + PACU ALDRETE >9 (s. 67–69): Elektif Sol TDP 1 saat sürdü; spinal anestezi + turnike altında PMMA çimentolu protez yerleştirildi ve Hemovac dren içine 500 mg Transamin (Traneksamik asit) verilerek kan transfüzyonuna gerek kalmadı. PACU’da (11:05–12:00) Modifiye Aldrete 8 -> 8 -> 10 (>9 olunca servise alındı).',
      'KANITA DAYALI FOLEY SONDA (<24 SAAT), ERKEN MOBİLİZASYON (8. SAAT RCT) & DEÜ 5 GÜNLÜK NVT (s. 74, 77–78, 97): Üriner kateter tercihen 24 SAAT İÇİNDE çıkarılmalıdır (Kategori 1B); rutin klempleme veya irrigasyon YAPILMAZ (Oğuz Erdem & Öztürk, 2024; Ersak vd., 2022). Koçoğlu Ağca & Karahan (2025 · RCT n=68): TDP sonrası 8. saatte erken mobilizasyon 20. saatte ağrı ve OMS puanını anlamlı düşürür (p=0.0001). DEÜ NVT (Önal, Bilik vd., 2015): 0–4 st (1 st), 4–8 st (2 st), 8–24 st (4 st), 24–72 st (6 st), 72–108 st (12 st), 5. gün Stop.',
      'TDP ALTIN POZİSYON KURALI — DİZ ÇUKURUNA YASTIK KESİNLİKLE YASAK! (AAOS 2024; Bohl 2019; Jette 2020; Bove 2026 · s. 104–118): Sırtüstü yatarken yastık YALNIZCA ayak bileği/topuk altına konur (tam 0° diz ekstansiyonu); diz çukurunun (popliteal fossa) altına yastık KESİNLİKLE KONULMAZ (kalıcı fleksiyon kontraktürü + popliteal ven basısı/DVT!). Merdiven çıkarken SAĞLAM bacak, inerken DEĞNEK + AMELİYATLI bacak önde. İlk 4–6 hf klozet yükseltici + duş sandalyesi, alaturka/çömelme yasak, diz çökme ilk 3–6 ay yasak, >5 kg ağır yük & ani pivot/dönme yasak; dikişler ~15 gün sonra alınır.'
    ],
    criticalExamPearls: [
      'TDP’de EN KRİTİK POZİSYON TUZAĞI (s. 104–105): Sırtüstü yatarken DİZ ÇUKURUNUN (popliteal bölge) ALTINA YASTIK KESİNLİKLE KONULMAZ -> kalıcı fleksiyon kontraktürü ve popliteal ven basısı (DVT) yapar! Yastık/rulo YALNIZCA ayak bileği/topuk altına konularak tam 0° diz ekstansiyonu korunur!',
      'Cushing Hastalığı & Pre-Op Lab Yorumu (Hasta M.Y. · s. 7, 21–22): DM tanısı olmamasına rağmen Glukoz 114 mg/dL ↑ (Cushing’e bağlı steroid/insülin direnci + yara iyileşmesinde gecikme/enfeksiyon riski!), CRP 8.9 mg/L ↑ (gonartroz inflamasyonu), Kreatinin 1.17 mg/dL ↑ (Vankomisin/Siprofloksasin/NSAİİ nefrotoksisite uyarısı!), BKİ 31.2 Obez!',
      'Post-Op Hipertansiyon & Foley Sonda Kanıtı (s. 70, 73–74): Post-op ağrı (7–8/10) ve stresle KB 186/108 mmHg’ya kadar yükseldi (Kapril/Kaptopril bilgi notu + düzenli Beloc ZOK sabah az suyla verildi; Liu vd., 2023). Foley sonda enfeksiyon riski nedeniyle tercihen 24 saat içinde çıkarılır (Kategori 1B) ve çekilmeden önce rutin klempleme YAPILMAZ!',
      'Erken Mobilizasyon (Koçoğlu Ağca & Karahan, 2025 · RCT n=68 · s. 77) & DEÜ NVT (Önal, Bilik vd., 2015 · s. 97): Post-op 8. saatte erken mobilizasyon 20. saatte ağrı ve OMS puanını anlamlı düşürür (p=0.0001). Spinal anestezi sonrası ilk 1–2 saatte ekstremite soğuk/uyuşuk olabilir (M.Y. 12:15–13:00 -> 14:00 normal); DEÜ NVT 5. günde sorunsuzsa sonlandırılır!',
      'TDP İlaç & Taburculuk Beslenme Kuralları (s. 24–31, 86–92, 111–113): Metamizol (Novalgin) en az 5 dk yavaş İV veya 50–100 mL SF’de 10–15 dk infüze edilir (ani hipotansiyon!); Cipronatin (Siprofloksasin) Ca/Fe/Zn/Mg/Al antasitlerle birlikte verilmez; Vancotek yavaş infüze edilir (Red Man / nefrotoksisite!). Taburculukta HT için günde 1,8 g Na (¼ çay kaşığı tuz), yara için protein + 15–20 mg çinko + 150–200 mg C vit, kemik için Ca + D vit (15–20 dk güneş), antikoagülanla yeşil çay/bitki çayı & greyfurt YASAK ve sabit K vitamini!'
    ],
    nursingDiagnoses: [
      '[Pre-Op · Bakım Planı 1] Gonartroz / Osteoartrite Bağlı Akut Ağrı (5–6/10 baskılayıcı-batıcı; KD: D1–D4 · Lavand’homme vd., 2022 PROSPECT)',
      '[Pre-Op · Bakım Planı 2] Diz Ağrısı, Krepitasyon ve Eklem Tutukluğuna Bağlı Fiziksel Mobilitede Bozulma Riski (ÜE 5/5, AE 4/5; KD: 1A/2B/3 · ERAS 2020)',
      '[Pre-Op · Bakım Planı 3] İlk Cerrahi Deneyime Bağlı Bilgi Eksikliği (9 saat pre-op açlık vs. ERAS 2–6 sa, post-op 72 sa elevasyon eğitimi · Durmaz Edeer 2018)',
      '[Post-Op · Bakım Planı 1] Sol TDP Cerrahisi, Pnömatik Turnike ve Ödeme Bağlı Periferik Nörovasküler Disfonksiyon Riski (12:15–13:00 spinal uyuşukluk -> 14:00 normal; DEÜ 5 günlük NVT)',
      '[Post-Op · Bakım Planı 2] Spinal Anestezi, İmmobilite ve Opioid (Contramal/Petisel) Kullanımına Bağlı Solunum Fonksiyonunda Bozulma Riski (HİHTEH 18–22/dk, SpO₂ %97–98)',
      '[Post-Op · Bakım Planı 3] Sol Total Diz Protezi Cerrahisine Bağlı Protez Dislokasyonu / Mekanik Zorlanma Riski (Hafif V abdüksiyon, yatak başı 45–60°, Walker ile kontrollü yük)',
      '[Post-Op · Bakım Planı 4] Taburculuk, Pozisyonlama, Antikoagülan ve Ev Egzersizlerine İlişkin Bilgi Eksikliği (Büyükyılmaz & Güven Özdemir 2018 -> 17 slaytlık taburculuk programı)',
      '[Post-Op Taslakta Listelenen Ek 8 Tanı — Nihai Sürümde Tablosu Beklenenler] Akut Ağrı (7–8 -> 4–5/10), Kanama Riski (Hemovac/Enox), VTE Riski, Cerrahi Alan Enfeksiyonu Riski (Cushing/Glukoz 114/Foley), Düşme Riski (İTAKİ II: 19 Yüksek Risk!), Hipotermi Riski (36.0°C), Aktivite İntoleransı, Konstipasyon Riski'
    ],
    drugs: [
      {
        name: 'Beloc ZOK 25 mg Uzatılmış Salımlı Tablet PO (Düzenli 1x1)',
        activeIngredient: 'Metoprolol Süksinat',
        group: 'Kardiyoselektif Beta-1 Adrenerjik Reseptör Blokeri',
        indication: 'Hipertansiyon ve aritmi kontrolü (Hasta M.Y. ameliyat sabahı az suyla düzenli dozunu aldı — Liu vd., 2023)',
        mechanism: 'Kalpteki beta-1 reseptörlerini selektif bloke ederek kalp hızını (kronotropi), kontraktiliteyi ve kan basıncını düşürür.',
        sideEffects: 'Bradikardi (<60/dk alarm!), hipotansiyon, yorgunluk, baş dönmesi, bronkospazm (yüksek dozda).',
        perioperativeRule: 'KESİNLİKLE ANİDEN KESİLMEZ (rebound taşikardi/HT/iskemi!). Ameliyat sabahı küçük yudum suyla alınır; tablet kırılmaz/ezilmez; uygulama öncesi Nabız (M.Y. 60/dk sınırda!) ve KB ölçülür.'
      },
      {
        name: 'Triplixam 10 mg / 2.5 mg / 10 mg Film Tablet PO (Düzenli HT)',
        activeIngredient: 'Perindopril Arjinin + İndapamid + Amlodipin',
        group: 'Üçlü Sabit Doz Antihipertansif (ACEi + Tiyazid Benzeri Diüretik + KKB)',
        indication: 'Esansiyel hipertansiyon kontrolü (Not: Taslak slayt 24’te 2x10 mg / Aritmi yazılmış olup standart kullanım günde 1x1 antihipertansiftir)',
        mechanism: 'Perindopril (RAAS blokajı/vazodilatasyon) + İndapamid (sodyum/su atılımı) + Amlodipin (arteriyoler vazodilatasyon) ile sinerjik kan basıncı düşüşü sağlar.',
        sideEffects: 'Hipotansiyon, kuru öksürük/anjiyoödem (ACEi), hipokalemi/hiponatremi (İndapamid), ayak bileği ödemi (Amlodipin), böbrek fonksiyon artışı (M.Y. Kreatinin 1.17 ↑!).',
        perioperativeRule: 'ACE inhibitörü içerdiği için anestezi hekimi kararıyla ameliyat sabahı kesilebilir (intraoperatif dirençli hipotansiyon riski!); serum K+ ve Kreatinin yakından izlenir.'
      },
      {
        name: 'Vasoserc 24 mg Tablet PO (Düzenli 1x1)',
        activeIngredient: 'Betahistin Dihidroklorür',
        group: 'Histamin Analoğu (H1 Reseptör Agonisti / H3 Antagonisti)',
        indication: 'Vertigo ve Ménière sendromuna bağlı baş dönmesi ataklarının önlenmesi',
        mechanism: 'İç kulak (koklea/vestibül) mikrodolaşımını artırarak endolenfatik basıncı azaltır ve vestibüler dengeyi destekler.',
        sideEffects: 'Mide bulantısı, dispepsi/gastrit, hafif baş ağrısı, nadiren cilt döküntüsü.',
        perioperativeRule: 'GİS tahrişini azaltmak için yemekle/tok karnına alınır; feokromositomada kontrendike, peptik ülser ve astımda dikkatli kullanılır; vertigo nedeniyle post-op düşme riski (İTAKİ 19!) izlenir.'
      },
      {
        name: 'Cezol 1000 mg İV Flakon (Pre-Op Profilaksi 2x1)',
        activeIngredient: 'Sefazolin Sodyum',
        group: '1. Kuşak Sefalosporin (Ortopedik Profilaksi İlk Tercih)',
        indication: 'TDP cerrahisinde S. aureus ve koagülaz negatif stafilokoklara karşı cerrahi alan enfeksiyonu profilaksisi',
        mechanism: 'Bakteri hücre duvarı peptidoglikan sentezini inhibe eden bakterisidal beta-laktam antibiyotiktir.',
        sideEffects: 'Beta-laktam alerjisi/anafilaksi, flebit, ishal, nadiren nefrotoksisite.',
        perioperativeRule: 'İnsizyondan önceki 60 dakika (30–60 dk) içinde İV verilir (Peel vd., 2023 NEJM); 24 saatten uzun kullanım periprostetik enfeksiyonu ek olarak azaltmaz (Kaya S. vd., 2024 · p=0.828).'
      },
      {
        name: 'Vancotek 1000 mg İV Flakon (Pre-Op 1x2000 mg İV)',
        activeIngredient: 'Vankomisin Hidroklorür',
        group: 'Glikopeptid Grubu Antibiyotik (MRSA Profilaksisi)',
        indication: 'Protez cerrahisinde MRSA kaynaklı periprostetik eklem enfeksiyonuna karşı Sefazolin ile kombine profilaksi (Peel vd., 2023)',
        mechanism: 'Gram-pozitif bakteri hücre duvarında D-Ala-D-Ala ucuna bağlanarak peptidoglikan polimerizasyonunu bloke eder.',
        sideEffects: 'NEFROTOKSİSİTE (M.Y. Kreatinin 1.17 ↑!), OTOTOKSİSİTE, hızlı infüzyonda RED MAN (Kırmızı Adam) SENDROMU (histamin deşarjı -> flushing, kaşıntı, hipotansiyon), flebit.',
        perioperativeRule: 'KESİNLİKLE HIZLI VERİLMEZ! 1 g en az 60 dk, 2 g en az 120 dk yavaş İV infüzyonla kesiden 60–120 dk önce başlanır; Kreatinin/AÇT ve cilt kızarıklığı izlenir.'
      },
      {
        name: 'Transamin %10 500 mg/5 mL Ampul (İntra-Op Hemovac Dren İçi)',
        activeIngredient: 'Traneksamik Asit',
        group: 'Antifibrinolitik Ajan (Lizin Analoğu)',
        indication: 'Total diz protezi ameliyatında perioperatif kan kaybını ve kan transfüzyonu ihtiyacını azaltma (Hasta M.Y.’de dren içine 500 mg uygulandı, transfüzyon gerekmedi!)',
        mechanism: 'Plazminojenin lizin bağlanma bölgelerini geri dönüşümlü bloke ederek fibrin pıhtısının parçalanmasını (fibrinoliz) önler.',
        sideEffects: 'Hızlı İV verilirse hipotansiyon, bulantı-kusma, renkli görme bozukluğu, aktif tromboembolizm öyküsünde tromboz riski.',
        perioperativeRule: 'İntraoperatif İV veya eklem/dren içi topikal uygulanır; post-op dönemde Hemovac dren miktarı, Hgb/Hct düşüşü ve DVT/PE belirtileri yakından takip edilir.'
      },
      {
        name: 'Kapril / Kaptoril 25 mg Tablet PO (Post-Op HT Bilgi Notu · s. 73)',
        activeIngredient: 'Kaptopril',
        group: 'Kısa Etkili ACE İnhibitörü (Antihipertansif)',
        indication: 'Post-op dönemde ağrı/stresle yükselen kan basıncının (M.Y. pik KB 186/108 mmHg!) acil/kısa süreli kontrolü',
        mechanism: 'Anjiyotensin I’in Anjiyotensin II’ye dönüşümünü bloke ederek arteriyoler vazodilatasyon ve aldosteron azalması sağlar.',
        sideEffects: 'İlk doz hipotansiyonu, kuru öksürük, HİPERKALEMİ (K+ yükselmesi), kreatinin artışı (M.Y. 1.17 ↑), anjiyoödem.',
        perioperativeRule: 'Hekim istemiyle uygulanır; ani hipotansiyon açısından 15–30 dk aralıklarla KB izlenir, öncesinde şiddetli ağrının (7–8/10) giderilmesi ihmal edilmez.'
      },
      {
        name: 'Cipronatin 500 mg Tablet PO (Post-Op 2x1)',
        activeIngredient: 'Siprofloksasin',
        group: 'Florokinolon Grubu Geniş Spektrumlu Antibiyotik',
        indication: 'Post-op enfeksiyon kontrolü (Foley sonda + pre-op CRP 8.9 ↑ + Cushing)',
        mechanism: 'Bakteriyel DNA giraz (topoizomeraz II) ve topoizomeraz IV enzimlerini inhibe ederek bakterisidal etki gösterir.',
        sideEffects: 'Tendinit ve AŞİL TENDON RÜPTÜRÜ (Cushing/kortizol yüksekliğinde risk artar!), QT uzaması, bulantı, diyare, fotosensitivite.',
        perioperativeRule: 'Süt ürünleri, Kalsiyum, Demir, Çinko ve Mg/Al içeren antiasitlerle şelasyon yaptığı için birlikte VERİLMEZ (en az 2 st önce veya 4–6 st sonra su ile alınır).'
      },
      {
        name: 'Contramal 50 mg Kapsül PO (Post-Op 3x1)',
        activeIngredient: 'Tramadol Hidroklorür',
        group: 'Santral Etkili Sentetik Opioid Analjezik',
        indication: 'Post-op orta-şiddetli cerrahi ağrının (7–8 -> 4–5/10) multimodal kontrolü',
        mechanism: 'Zayıf mü-opioid reseptör agonizması + serotonin ve noradrenalin geri alım inhibisyonu.',
        sideEffects: 'Bulantı-kusma, baş dönmesi, sedasyon, konstipasyon, terleme, nöbet eşiğinde düşme.',
        perioperativeRule: 'İTAKİ II puanı 19 (Yüksek Düşme Riski!) olan hastada sedasyon, ortostatik baş dönmesi ve solunum yakından izlenir; NRS yanıtı 30–60 dk sonra kaydedilir.'
      },
      {
        name: 'Metamizol 1000 mg/2 mL Ampul İV (Post-Op 2x1)',
        activeIngredient: 'Metamizol Sodyum (Dipiron)',
        group: 'Pirazolon Türevi Non-Opioid Analjezik / Antipiretik',
        indication: 'Post-op akut cerrahi ağrı (7–8/10) multimodal analjezi rejimi',
        mechanism: 'Santral ve periferik COX inhibisyonu ile güçlü analjezik, antipiretik ve spazmolitik etki gösterir.',
        sideEffects: 'Hızlı İV uygulamada ANİ ŞİDDETLİ HİPOTANSİYON, anafilaksi, nadir fakat ölümcül AGRANÜLOSİTOZ (WBC/ateş/boğaz ağrısı!).',
        perioperativeRule: 'ASLA hızlı İV puşe YAPILMAZ! En az 5 dk yavaş İV veya 50–100 mL SF içinde 10–15 dk infüzyonla verilir; uygulama sırasında KB izlenir.'
      },
      {
        name: 'Petisel 100 mg Ampul İM (Post-Op 2x1 Kurtarıcı)',
        activeIngredient: 'Petidin (Meperidin Hidroklorür)',
        group: 'Güçlü Sentetik Opioid Analjezik',
        indication: 'Post-op şiddetli (7–8/10) cerrahi ağrıda kurtarıcı analjezi',
        mechanism: 'Santral mü-opioid reseptör agonizması ile şiddetli nosiseptif ağrıyı baskılar.',
        sideEffects: 'SOLUNUM DEPRESYONU (<12/dk alarm!), hipotansiyon, sedasyon, idrar retansiyonu, konstipasyon, metaboliti normeperidine bağlı nöbet/deliryum (M.Y. Kreatinin 1.17 ↑ -> birikim riski!).',
        perioperativeRule: 'Solunum sayısı, SpO₂, bilinç ve İTAKİ 19 düşme riski sıkı izlenir; spesifik antidotu NALOKSON’dur.'
      },
      {
        name: 'Enox 40 mg/0.4 mL Hazır Enjektör SC (Post-Op 2x1)',
        activeIngredient: 'Enoksaparin Sodyum',
        group: 'Düşük Molekül Ağırlıklı Heparin (DMAH / Antikoagülan)',
        indication: 'Total diz protezi sonrası yüksek DVT ve Pulmoner Emboli (VTE) riskine karşı profilaksi',
        mechanism: 'Antitrombin III’e bağlanarak ağırlıklı olarak Faktör Xa’yı inhibe eder.',
        sideEffects: 'Enjeksiyon yerinde ekimoz/hematom, cerrahi yara/dren kanaması, Heparin İlişkili Trombositopeni (HIT).',
        perioperativeRule: 'Göbek çevresinin ≥5 cm dışına 90° açıyla SC yapılır; hava kilidi (kabarcık) ATILMAZ, bölge OVULMAZ; taburculukta antikoagülanla yeşil çay/bitki çayı ve greyfurt yasaktır.'
      },
      {
        name: 'Omesek 20 mg Enterik Kapsül PO (Post-Op 1x1)',
        activeIngredient: 'Omeprazol',
        group: 'Proton Pompası İnhibitörü (PPİ)',
        indication: 'Perioperatif stres ülseri, Cushing/kortizol fazlalığı ve çoklu analjezik/antikoagülan kullanımında GİS koruma',
        mechanism: 'Mide paryetal hücrelerindeki H+/K+-ATPaz proton pompasını geri dönüşümsüz inhibe eder.',
        sideEffects: 'Baş ağrısı, bulantı, diyare, uzun dönemde hipomagnezemi, B12 eksikliği ve osteoporoz riski.',
        perioperativeRule: 'Sabah aç karnına (kahvaltıdan 30–60 dk önce) bütün yutulur; kapsül çiğnenmez/ezilmez.'
      }
    ],
    detailedSections: [
      {
        heading:
          '1. Hasta M.Y. Sosyodemografik Profil, Cushing/HT Eşlik Eden Riskler ve Pre-Op Bulgular (Slayt 4–23)',
        bullets: [
          'Hasta Profili (s. 4–7): M.Y., 59 yaş Kadın, okur-yazar, ev hanımı, Balçova/İzmir, Ortopedi 2 Oda 3122/1, 0 Rh+, Boy 175 cm, Kilo 95 kg, BKİ 31.2 kg/m² (Obez — gonartroz ve protez yüklenmesi için majör risk!). 38 yaşında menopoz, 4 normal doğum. Yatış 29.11.2026, Anamnez 30.11.2026.',
          'Şikayet & Özgeçmiş (s. 7–8): Son 2 aydır dizlerde artan ağrı; yürüme, merdiven çıkma, ayakta durma ve diz bükmede zorluk; uzun süre oturup kalkınca şiddetli ağrı, krepitasyon (çıtırtı) ve tutukluk. Kronik hastalıklar: Hipertansiyon, Cushing hastalığı, Aritmi, Vertigo (DM ve geçirilmiş ameliyat yok).',
          'Pre-Op Fizik Muayene & Ölçekler (s. 9–20): Gözde miyop+hipermetrop, ağız Grade 0, bilinç oryante, AC HİHEH 20/dk, KB 123/82 mmHg, Nabız 60/dk, Ateş 36.7°C, bağırsak sesleri normoaktif (5-5-5-6), defekasyon -1. gün, R3 diyet ve gece 00:00 sonrası ~9 saat açlık. ÜE kas gücü 5/5, AE 4/5; sol dizde hareketle ağrı (5–6/10 baskılayıcı/batıcı). Pre-op İTAKİ II: 1 puan, Braden: 22 puan; sağ kol 22G İV kateter.',
          'Pre-Op Laboratuvar Yorumu (s. 21–23): Glukoz 114 mg/dL ↑ (N: 70–100 -> Cushing’e bağlı steroid/insülin direnci, yara iyileşmesi & enfeksiyon takibi!), CRP 8.9 mg/L ↑ (N: 0.2–5 -> eklem inflamasyonu), Kreatinin 1.17 mg/dL ↑ (N: 0.6–1.1 -> Vancotek/Petisel/Cipronatin böbrek izlemi!), PT 10.01 sn ↓ (APTT 26.63 N, INR 0.88 N); Hemogram tamamen normal (WBC 8.1, HGB 14.3 g/dL, HCT %43.0, RBC 4.72).'
        ]
      },
      {
        heading:
          '2. Diz Anatomisi, Vida-Yuvası Mekanizması, Gonartroz Patofizyolojisi & Kellgren–Lawrence Evrelemesi (Slayt 33–56)',
        bullets: [
          'Diz Eklemi Anatomisi & Biyomekaniği (s. 33–37): Femur, tibia, fibula ve patella kemikleri; medial tibiofemoral, lateral tibiofemoral ve patellofemoral olmak üzere 3 kompartman; ACL, PCL, MCL (valgus stresine karşı) ve LCL (varus stresine karşı) bağları. Fleksiyon = hamstringler, Ekstansiyon = quadriceps. Tam ekstansiyon sonunda tibianın hafif dış rotasyonu ile eklemi kilitleyen "Vida-Yuvası (Screw-Home)" mekanizması ayakta durmada stabilite sağlar (Kono vd., 2024; Gupton vd., 2023; Yan vd., 2024).',
          'Gonartroz Epidemiyoloji & Patofizyoloji (s. 39–47): WHO (2023): Dünyada 364,6 milyon kişi diz osteoartritlidir (%73 >55 yaş; ≥60 yaş prevalans kadın %5,03 vs. erkek %3,48; toplam vaka %134,5 artış — Chen vd., 2025). 7 aşamalı patofizyoloji: Kıkırdak matriks yıkımı -> kondrosit apoptozu -> subkondral kemik sklerozu/kist -> osteofit oluşumu -> sinovit -> eklem kapsülü/bağ zayıflaması -> mekanik eksen bozulması (varus [O-bacak] / valgus [X-bacak]; Langworthy vd., 2024; Sanchez-Lopez vd., 2022).',
          'Klinik Tanı & Kellgren–Lawrence (K-L) Evrelemesi (s. 48–52): <30 dk sabah tutukluğu, krepitasyon, kemik büyümesi ve aktiviteyle artan ağrı. K-L Evrelemesi (Newman vd., 2022): Evre 0 (Normal), Evre 1 (Şüpheli daralma/olası osteofit), Evre 2 (Kesin osteofit, olası daralma), Evre 3 (Orta-çoklu osteofit, kesin daralma, skleroz), Evre 4 (Büyük osteofit, belirgin eklem aralığı kaybı, şiddetli skleroz ve kemik deformitesi).',
          'Tedavi Basamakları & TDP Endikasyonları (s. 53–56): NICE NG226 (2022), WHO (2023) & TRASD (2018): 1) Non-farmakolojik (kilo kontrolü, egzersiz, eğitim), 2) Farmakolojik (topikal/oral NSAİİ — hiyalüronik asit enjeksiyonu rutin önerilmez!), 3) Cerrahi (TDP). TDP endikasyonları: Rahat yürüme mesafesi <500 metre, gece/istirahatte dinmeyen şiddetli ağrı, konservatif tedaviye yanıtsızlık ve ileri K-L radyolojik hasar (T.C. Sağlık Bakanlığı 2022; TOTBİD 2025).'
        ]
      },
      {
        heading:
          '3. Ameliyata Hazırlık (ERAS Açlık), CAE Önleme Kanıtları, Ameliyat Notu & PACU Aldrete (Slayt 62–69)',
        bullets: [
          'Pre-Op Açlık & CAE Önleme Kanıtları (s. 62–64): Hasta M.Y. gece 00:00’dan itibaren ~9 saat aç kaldı; ERAS kılavuzu (Wainwright vd., 2020) berrak sıvı 2 sa, anne sütü 4 sa, hafif öğün 6 sa, ağır öğün ≥8 sa önerir. Kaya Ç. (2025 · TOTBİD): Pre-op klorheksidin banyosu, normotermi, glisemik kontrol ve ameliyathane kapı açılma/insan trafiğinin azaltılması CAE’yi önler. Kaya S. vd. (2024 · Van Med J · n=424): Tek gün vs. uzatılmış antibiyotik profilaksisinde periprostetik eklem enfeksiyonu açısından anlamlı fark yoktur (p=0.828).',
          'Ameliyat Notu (30.11.2026 · s. 67): Elektif Sol Total Diz Protezi, süre 1 saat, Spinal Anestezi + Pnömatik Turnike. 15 cm anterior orta hat insizyon, medial parapatellar artrotomi, ACL/PCL/menisküs rezeksiyonu, PMMA kemik çimentosu ile tibial size 8 / femoral size G / 8 mm polietilen insert yerleştirildi, patellar denervasyon yapıldı; Hemovac dren içine 500 mg Transamin verildi, kan transfüzyonu yapılmadı.',
          'Derlenme (PACU · 11:05–12:00 · s. 68–69): TA 100/62 -> 112/65 mmHg, Nabız 80 -> 61/dk (AR/AF), SpO₂ %97–98, Ateş 36.0°C, Ağrı 0 (spinal blok etkisi), Foley çıkış 300+100 mL, Voluven + SF sıvı desteği. Modifiye Aldrete Skoru: 8 -> 8 -> 10 (>9 olunca servise devredildi).'
        ]
      },
      {
        heading:
          '4. Post-Op 0–3. Gün Klinik Seyir, Foley (<24 sa), 8. Saat Erken Mobilizasyon (RCT) & DEÜ NVT (Slayt 70–85, 97)',
        bullets: [
          'Post-Op Vitaller & Hipertansiyon Yönetimi (s. 70–73): Servise 12:15 kabulde KB 123/82 mmHg iken ağrı artışıyla 15:15’te 175/96 ve pik 186/108 mmHg’ya yükseldi (aralık 114–186 / 79–108 mmHg; Kapril bilgi notu + Beloc ZOK devamı). Nabız 60–86/dk, Solunum 18–22/dk HİHTEH, Ateş 36.0–36.2°C (hafif hipotermi takibi!).',
          'Beslenme, GİS & Foley Sonda Kanıtı (s. 73–74): 11:05 ameliyat çıkışı, 4 saat sonra R1 -> R2 -> R3 diyet; defekasyon post-op 2. günde (+1). Foley sonda (koyu sarı): Kanıt (Oğuz Erdem & Öztürk, 2024; Ersak vd., 2022) — üriner kateter tercihen 24 SAAT İÇİNDE çıkarılmalı (Kategori 1B), rutin klempleme veya mesane irrigasyonu YAPILMAMALIDIR.',
          'Kas Gücü, Mobilizasyon & Erken Mobilizasyon RCT Kanıtı (s. 75–77): Sol AE kas gücü PO 0: 3/5 -> PO 1–3: 4/5; PO 0 yatak içi mobilizasyon, PO 1–3 Walker ile mobilizasyon. Koçoğlu Ağca & Karahan (2025 · RCT n=68): TDP sonrası 8. saatte başlatılan erken mobilizasyon, 20. saatte ağrı şiddetini ve ortostatik intolerans/OMS puanını anlamlı düşürür (p=0.0001)!',
          'NVT Formu, Ağrı, Dren & Risk Ölçekleri (s. 78–85, 97): NVT 12:15–13:00 arası spinal anesteziye bağlı Soğuk & Uyuşuk -> 14:00’ten itibaren Ilık, His Normal, Pembe, <3–5 sn, Nabız güçlü, Ödem yok (Önal, Bilik vd., 2015: 0–4 st saatlik, 4–8 st 2 st, 8–24 st 4 st, 24–72 st 6 st, 72–108 st 12 st, 5. gün Stop). Ağrı 7–8 (PO 0) -> 6–7 (PO 1) -> 6 (PO 2) -> 4–5 (PO 3). Hemovac dren (koyu kırmızı) PO 1 çıkarıldı. Post-op İTAKİ II: 19 puan (Yüksek Risk!), Braden: 19 puan; 3 İV kateter (sağ kol 20G, sağ bilek 22G, sol el 22G).'
        ]
      },
      {
        heading:
          '5. TDP Komplikasyonları (6 Başlık), Pozisyon Yasakları, Merdiven, Beslenme ve Ev Egzersizleri (Slayt 101–118)',
        bullets: [
          '6 Temel TDP Komplikasyonu (s. 101): 1) Kanama ve hematom, 2) Periprostetik eklem/protez enfeksiyonu, 3) Derin Ven Trombozu (DVT), 4) Pulmoner Emboli (PE), 5) Nörovasküler yaralanma (peroneal sinir/düşük ayak!), 6) Eklem sertliği / Artrofibrozis (fleksiyon kontraktürü!).',
          'Yatak, Oturma, Tuvalet & Günlük Aktivite Kuralları (AAOS 2024; Bohl 2019; Jette 2020; Bove 2026 · s. 104–110): Sırtüstü yatarken yastık YALNIZCA ayak bileği/topuk altına (tam 0° diz ekstansiyonu); DİZ ÇUKURUNUN (popliteal bölge) ALTINA YASTIK KESİNLİKLE YASAK! Yan yatma 2–4. haftadan sonra bacak arası boydan boya yastıkla. Yüksek, sert ve kolçaklı sandalye; alçak koltuk ve bacak bacak üstüne atma yasak. 4–6 hafta klozet yükseltici + duş sandalyesi; alaturka tuvalet/çömelme yasak; diz çökme ilk 3–6 ay yasak; >5 kg ağır yük ve ani pivot/dönme yasak.',
          'Merdiven, Araç Kullanımı, Cinsel Yaşam & Yara Bakımı (s. 108–110, 114–118): Merdiven çıkarken önce SAĞLAM bacak -> ardından ameliyatlı + değnek; inerken önce DEĞNEK + AMELİYATLI bacak -> ardından sağlam bacak. Araç kullanımı ve cinsel yaşam ~4–6 hafta sonra hekim onayıyla (araçta koltuk geri alınır, önce kalça oturur, sonra iki bacak birlikte içeri alınır). Yara kuru/temiz tutulur, dikişler ~15 gün sonra alınır.',
          'TDP Taburculuk Beslenme & 5 Temel Ev Egzersizi (Chen 2019 · s. 111–116): Yara iyileşmesi için kaliteli protein + 15–20 mg çinko + 150–200 mg C vitamini; kemik-protez uyumu için Kalsiyum + D vitamini (günde 15–20 dk güneş); HT için günlük 1,8 g sodyum (¼ çay kaşığı tuz); antikoagülanla yeşil çay/bitki çayı ve greyfurt YASAK, K vitamini alımı sabit tutulur. 5 Ev Egzersizi: 1) Ayak bileği pompalama, 2) Quadriceps izometrik (5–10 sn sık), 3) Düz bacak kaldırma, 4) Oturarak diz bükme, 5) Havluyla destekli diz bükme (2 dk tut).'
        ]
      }
    ],
    carePlanDetails: [
      {
        diagnosis:
          '[Pre-Op 1] Gonartroz / Eklem Dejenerasyonuna Bağlı Akut Ağrı (5–6/10 Baskılayıcı-Batıcı) (s. 60 · Lavand’homme vd., 2022 PROSPECT)',
        causeAndSigns:
          'Sol dizde 2 aydır artan 5–6/10 baskılayıcı-batıcı ağrı, krepitasyon, ayakta durma ve merdiven çıkmayla ağrının artması.',
        targetOutcome:
          'Hastanın pre-op dönemde ağrı şiddetinin azalması (≤3/10) ve ağrıyla baş etme yöntemlerini kullanması (KD: D1–D4).',
        interventions: [
          'Ağrı NRS ile istirahat ve hareket sırasında değerlendirildi; yeri, niteliği, şiddeti ve artıran/azaltan faktörler kaydedildi (KD: D1).',
          'Eklem üzerine binen mekanik yükü azaltmak için dinlenme aralıkları düzenlendi ve uygun pozisyon desteği sağlandı (KD: D2).',
          'Non-farmakolojik yöntemler (gevşeme, dikkati başka yöne çekme, soğuk/sıcak uygulama eğitimi) ve hekim istemindeki analjezik yanıtı değerlendirildi (KD: D3–D4).'
        ]
      },
      {
        diagnosis:
          '[Pre-Op 2] Diz Ağrısı ve Eklem Tutukluğuna Bağlı Fiziksel Mobilitede Bozulma Riski (s. 61 · NANDA 2024–2026 & ERAS 2020)',
        causeAndSigns:
          'Alt ekstremite kas gücü 4/5, sol diz hareket açıklığında kısıtlılık, uzun oturma sonrası kalkmada şiddetli ağrı, BKİ 31.2 (Obez).',
        targetOutcome:
          'Hastanın pre-op dönemde düşme yaşamadan mevcut kas gücünü koruması ve post-op mobilizasyona hazırlanması (KD: 1A/2B/3).',
        interventions: [
          'Üst (5/5) ve alt ekstremite (4/5) kas gücü, eklem hareket açıklığı ve yürüyüş dengesi değerlendirildi (KD: 1A).',
          'Pre-op dönemde yatak içi quadriceps izometrik ve ayak bileği pompalama egzersizleri öğretilerek post-op erken mobilizasyona ön hazırlık yapıldı (KD: 2B).',
          'Güvenli çevre düzenlendi, düşme riski (İTAKİ II: 1) değerlendirildi ve yardımlı transfer ilkeleri anlatıldı (KD: 3).'
        ]
      },
      {
        diagnosis:
          '[Pre-Op 3] İlk Kez Total Diz Protezi Ameliyatı Geçirmeye Bağlı Bilgi Eksikliği (s. 62 · Durmaz Edeer 2018 & ERAS 2020)',
        causeAndSigns:
          'Geçirilmiş ameliyat öyküsünün olmaması, ameliyat öncesi açlık süresi (~9 saat açlık vs. ERAS), spinal anestezi ve post-op süreç hakkında bilgi gereksinimi.',
        targetOutcome:
          'Hastanın ameliyat öncesi hazırlık, anestezi ve post-op ilk 72 saatteki bakım kurallarını doğru ifade edebilmesi.',
        interventions: [
          'Ameliyat öncesi açlık protokolü (hasta 00:00 sonrası ~9 saat aç kaldı; ERAS kılavuzu berrak sıvı 2 sa / hafif öğün 6 sa önerisi) ve ameliyat sabahı Beloc ZOK’un az suyla alınması açıklandı.',
          'Post-op ilk 72 saatte ödem kontrolü için ekstremite elevasyonu (yalnızca topuk/ayak bileği altından, diz çukuruna yastık koymadan!), derin solunum-öksürme ve Walker kullanımı önceden öğretildi.',
          'Cerrahi alan enfeksiyonunu önlemek için pre-op cilt temizliği/klorheksidin banyosu ve ağrı bildirim skalası (NRS) anlatıldı.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 1] Sol TDP Cerrahisi, Pnömatik Turnike ve Ödeme Bağlı Periferik Nörovasküler Disfonksiyon Riski (s. 96 · Ackley 2022 & Büyükyılmaz/Aştı 2010)',
        causeAndSigns:
          '1 saatlik pnömatik turnike + Sol TDP cerrahi travması, post-op 12:15–13:00 arası spinal anestezi kaynaklı soğukluk ve uyuşukluk, ödem ve kompartman/peroneal sinir riski.',
        targetOutcome:
          '8 parametreli NVT bulgularının normal sınırda kalması ve kalıcı nörovasküler hasar gelişmemesi (14:00 itibarıyla ılık, pembe, his normal, nabız güçlü, <3–5 sn, ödem yok — hedefe ulaşıldı).',
        interventions: [
          'DEÜ NVT protokolüne (Önal, Bilik vd., 2015 · s. 97) göre ilk 4 st saatte 1, 4–8 st 2 saatte 1, 8–24 st 4 saatte 1, 24–72 st 6 saatte 1, 72–108 st 12 saatte 1 izlem yapıldı (KD: 2–3).',
          'Her kontrolde ayak bileği dorsifleksiyonu (peroneal sinir/düşük ayak taraması!), kapiller dolum (<3–5 sn), cilt ısısı/rengi, pedal nabızlar ve ödem karşı ekstremiteyle kıyaslandı (KD: 3–4).',
          'Ekstremite elevasyonu yalnızca ayak bileği/topuk altından yapıldı (popliteal bası önlendi!), sıkı bandaj/sargı kontrol edildi ve uyuşma/morarma/şiddetli ağrıda derhal bildirim öğretildi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 2] Spinal Anestezi, İmmobilite ve Opioid (Contramal/Petisel) Kullanımına Bağlı Solunum Fonksiyonunda Bozulma Riski (s. 98 · NANDA 2021–2023)',
        causeAndSigns:
          'Spinal anestezi sonrası yatak istirahati, BKİ 31.2 (Obez), post-op 7–8/10 ağrı nedeniyle yüzeyel solunum riski ve opioid analjezikler (Contramal 3x50 mg, Petisel 2x100 mg).',
        targetOutcome:
          'Solunum sayısı (18–22/dk), SpO₂ (≥%95) ve akciğer seslerinin normal kalması, atelektazi veya opioid solunum depresyonu gelişmemesi (AC HİHTEH, SpO₂ %97–98 — hedefe ulaşıldı).',
        interventions: [
          'Solunum sayısı, derinliği, ritmi, SpO₂ (%97–98) ve akciğer sesleri (HİHTEH) düzenli izlendi; opioid sonrası solunum <12/dk alarmı takip edildi (KD: 2–3).',
          'Yatak başı 45–60° (Semi-Fowler) pozisyona yükseltilerek diyafram ekspansiyonu desteklendi; saat başı derin solunum ve kontrollü öksürme egzersizleri yaptırıldı (KD: 3–4).',
          'Erken mobilizasyon (PO 1–3 Walker) ve yeterli multimodal analjezi ile ağrı kaynaklı yüzeyel solunum önlendi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 3] Sol Total Diz Protezi Cerrahisine Bağlı Protez Dislokasyonu / Mekanik Zorlanma Riski (s. 99)',
        causeAndSigns:
          'Yeni yerleştirilmiş PMMA çimentolu Sol TDP, post-op 0. gün sol AE kas gücü 3/5, post-op İTAKİ II: 19 puan (Yüksek Düşme Riski), BKİ 31.2 (Obez).',
        targetOutcome:
          'Protezde mekanik zorlanma, çıkık, düşme veya kontraktür gelişmeden güvenli mobilizasyonun sağlanması (PO 1–3 Walker ile sorunsuz mobilizasyon — hedefe ulaşıldı).',
        interventions: [
          'Yatakta bacaklar hafif V şeklinde abdüksiyonda ve nötral hizada tutuldu; yatak başı 45–60° ayarlandı; diz çukurunun altına yastık KESİNLİKLE konulmadı (KD: 2–3).',
          'Ani dönme/pivot hareketleri ve kontrolsüz diz bükme yasaklandı; post-op 1. günden itibaren Walker ile fizyoterapist/hemşire eşliğinde kontrollü yük verme uygulandı (KD: 3–4).',
          'Post-op İTAKİ II: 19 (Yüksek Risk) nedeniyle yatak alçak seviyede, korkuluklar kalkık tutuldu ve vertigo (Vasoserc) + opioid sedasyonu yönünden yardımsız kalkma engellendi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 4] Evde Bakım, Güvenli Pozisyonlama, Antikoagülan ve Egzersizlere İlişkin Bilgi Eksikliği (s. 100 · Büyükyılmaz & Güven Özdemir 2018)',
        causeAndSigns:
          'İlk protez cerrahisi, çoklu kronik hastalık (HT, Cushing, Aritmi, Vertigo), evde yürütülecek pozisyon yasakları, antikoagülan/beslenme kuralları ve 5 ev egzersizi.',
        targetOutcome:
          'Hasta ve yakınının diz altı yastık yasağı, merdiven kuralı, yara/enfeksiyon alarm belirtileri ve ev egzersizlerini doğru tekrarlayıp uygulayabilmesi.',
        interventions: [
          'Taburculuk eğitimi yapılandırılmış görsel/yazılı rehberle hasta ve bakım veren yakınına verildi; geri-anlatım (teach-back) yöntemiyle anlama doğrulandı.',
          'Diz çukuruna yastık koymama, klozet yükseltici/duş sandalyesi (4–6 hf), merdiven çıkarken sağlam / inerken değnek+ameliyatlı bacak kuralı ve >5 kg yük yasağı uygulamalı gösterildi.',
          'Yara dikişlerinin ~15. günde alınacağı, enfeksiyon/DVT/PE acil başvuru bulguları, 1,8 g Na HT diyeti ve antikoagülanla yeşil çay/greyfurt yasağı öğretildi.'
        ]
      }
    ],
    dischargeEducation: [
      '1) Kritik Pozisyon & Yatak Kuralları (AAOS 2024; Bohl 2019; Jette 2020; Bove 2026 · s. 104–106): Sırtüstü yatarken yastık YALNIZCA ayak bileği/topuk altına konularak tam 0° diz ekstansiyonu korunur; DİZ ÇUKURUNUN (popliteal fossa) ALTINA YASTIK KESİNLİKLE KONULMAZ (kalıcı fleksiyon kontraktürü & DVT!). Yan yatmaya 2–4. haftadan sonra bacaklar arasına boydan boya yastık konularak geçilir.',
      '2) Oturma, Tuvalet, Banyo & Yasak Hareketler (s. 106–108): Yüksek, sert ve kolçaklı sandalye tercih edilir; alçak yumuşak koltuk ve bacak bacak üstüne atma yasaktır. İlk 4–6 hafta klozet yükseltici ve duş sandalyesi kullanılır; alaturka tuvalet ve çömelme KESİNLİKLE yasaktır; diz çökme ilk 3–6 ay, ağır yük (>5 kg) ve ani pivot/dönme hareketleri yasaktır.',
      '3) Merdiven, Araç Kullanımı & Cinsel Yaşam (s. 108–110): Merdiven ÇIKARKEN önce SAĞLAM bacak -> ardından ameliyatlı bacak + değnek; İNERKEN önce DEĞNEK + AMELİYATLI bacak -> ardından sağlam bacak atılır. Araç kullanımı ve cinsel yaşam ~4–6 hafta sonra hekim onayıyla başlar (araç binişinde koltuk en geri çekilir, önce kalça oturtulur, sonra iki bacak birlikte içeri alınır).',
      '4) TDP Beslenme, HT & Antikoagülan Diyet Kuralları (Chen 2019 · s. 111–113): Yara iyileşmesi için yüksek kaliteli protein + 15–20 mg/gün çinko + 150–200 mg/gün C vitamini; kemik-protez uyumu için Kalsiyum + D vitamini (günde 15–20 dk güneş); HT nedeniyle günlük 1,8 g sodyum (¼ çay kaşığı tuz); antikoagülan kullanımında yeşil çay, bitki çayları ve greyfurt YASAK, K vitamini alımı sabit tutulur.',
      '5) 5 Temel Ev Egzersizi, Yara Bakımı & Acil Başvuru (s. 114–118): Günde düzenli olarak (1) Ayak bileği pompalama, (2) Quadriceps izometrik sıkma (5–10 sn), (3) Düz bacak kaldırma, (4) Oturarak diz bükme ve (5) Havluyla destekli diz bükme (2 dk tut) yapılır. Yara dikişleri ~15 gün sonra alınır; ateş >38°C, insizyondan pürülan akıntı/artmış kızarıklık, tek taraflı baldır şişliği-ağrısı (DVT), ani nefes darlığı/göğüs ağrısı (PE) veya ayak bileğini yukarı çekememe (düşük ayak) gelişirse acile başvurulur.'
    ]
  },
  {
    id: 'sunum-skolyoz-final',
    title: 'Skolyoz Yapılan Hastanın Hemşirelik Bakımı (Hasta S.N.Ö. — Revizesiz Taslak)',
    courseCode:
      'DEÜ Cerrahi Hastalıkları Hemşireliği A.D. · 14. Hafta Final Vaka Sunumu (17.12.2026 · 113 Slayt · Revizesiz Taslak)',
    instructor:
      'Prof. Dr. Özlem Bilik · Hazırlayanlar: Dilek GÜNDÜZ, Mevlüt Kerim ÖZTÜRK (Ortopedi 1 Servisi)',
    categoryId: 'ortopedi',
    examPeriod: 'final',
    isDraft: true,
    draftNotice:
      'Bu modül 14. Hafta (17.12.2026) Skolyoz Vaka Sunumunun REVİZESİZ TASLAK versiyonundan (113 slayt · Hasta S.N.Ö., 12/K · Konjenital Skolyoz) hazırlanmıştır; nihai revize sürüm paylaşıldığında güncellenecektir. Taslak notları: (1) Slayt 14, 57 ve 58’deki taranmış hastane formlarında hasta adı maskelenmemiştir (uygulamada gizlilik gereği yalnızca S.N.Ö. kullanılmıştır); (2) Bazı slaytlarda İTAKİ başlığı yer alsa da 12 yaş pediatrik hasta olduğu için Harizmi II (0–18 yaş) ölçeği uygulanmıştır (pre-op 1p -> post-op 18p).',
    pdfUrl: '/assets/aistudio/skolyozpdf_261217_061826_d5e9f5f9.pdf',
    patientCase:
      'Hasta S.N.Ö. (12 yaş, Kadın, Ortaokul öğrencisi, Buca/İzmir · Ortopedi 1 Servisi · Boy: 160 cm, Kilo: 46 kg, BKİ: 17,97 kg/m² [50. persentil — Sağlıklı] · Kan Grubu: B Rh+). Bakım Günleri: 12.10.2026 (Pre-op), 13.10.2026 (PO 0), 14.10.2026 (PO 1), 15.10.2026 (PO 2 gözlem), 16.10.2026 (PO 3). Ek hastalık / sürekli ilaç / alerji / soygeçmiş hastalığı YOKTUR. Tanı & Öykü: T6–T10 arası multipl hemivertebra ve T5–T11 posterior füzyon defekti zemininde Konjenital Skolyoz (torakolomber rotoskolyoz); Mayıs 2026’da T7–T8 laminektomi öyküsü mevcut. Ameliyat (13.10.2026 · Genel Anestezi İTGAA · Prone pozisyon · IONM · ~48 cm torakolomber insizyon): (1) T5–L4 Posterior Segmentasyon & Enstrümantasyon (poliaksiyel pedikül vidaları + 2 rod), (2) L1–L4 Ponte Osteotomisi, (3) Sağ 5–6–7. Kosta Kostoplasti / Torakoplasti. DREN YOK, FOLEY SONDASI YOK (spontan 6–7 kez/gün açık sarı idrar). PACU: Aldrete 10/10 (Dolantin 25 mg IV ile ağrı 8/10 -> 4/10). Post-Op Seyir: Ağrı Pre-op 0/10 -> PO 0: 6/10 -> PO 1: 7/10 -> PO 3: 2/10; Harizmi II: 1p -> 18p (Yüksek Risk, >10p); Braden: 21p -> 16p; Beck Anksiyete: 6p; NVT: 15:00–17:00 soluk/soğuk/uyuşuk/hareket kısıtlı -> 18:00 pembe/ılık -> 02:00 uyuşukluk tamamen geçti (nabız güçlü, KDZ <3–5 sn); GİS: PO 0–3 gaita çıkışı yok (-5. gün). Post-Op Lab: AKG pO₂ 72,6 ↓, Na 135 ↓, Glu 143 ↑, HCO₃ 27,1 ↑; Hemogram WBC 11,3 ↑, NEU% 81,9 ↑, RBC 3,36 ↓, Hgb 9,6 g/dL ↓, Htc %27,7 ↓.',
    keyHighlights: [
      'KONJENİTAL SKOLYOZ İLERLEME ŞİDDETİ (s. 33 · Özdemir & Akşan 2021; Ekinci 2023): En kötü prognoz UNİLATERAL BAR + KONTRALATERAL HEMİVERTEBRA (yılda 14°!) > Multipl hemivertebra > Tam segmente hemivertebra (2–3°/yıl) > Kama vertebra (1–2°/yıl) > Blok vertebra (en stabil). Doğal seyir: %25 ilerlemez, %25 hafif, %50 hızlı progresyon.',
      '%90 ÇOKLU SİSTEM ANOMALİSİ & TÜM SPİNAL AKS MR (s. 29, 31–32): Konjenital skolyoz embriyolojik 4–8. haftada geliştiği için ~%90 ek anomali bulunur: Kaburga %57,4, İntraspinal %21,8–35 (ayrık omurilik %36,4, siringomiyeli %18,2, tethered cord, Chiari tip 2 -> TÜM SPİNAL AKS MR ŞART!), Konjenital kalp %25, Genitoüriner/renal %20 (renal agenezi, at nalı böbrek), VACTERL/Klippel-Feil ve orta hat cilt bulguları (kıllanma, gamze, dermal sinüs, hemanjiyom).',
      '3 AYRI CERRAHİ İŞLEM + DREN/FOLEY YOK (s. 48, 52): S.N.Ö.’ye prone pozisyonda IONM eşliğinde ~48 cm insizyonla (1) T5–L4 posterior pedikül vidaları + 2 rod, (2) L1–L4 Ponte osteotomisi (lamina/faset rezeksiyonu ile 3B esneklik) ve (3) Sağ 5–6–7. kosta kostoplastisi (rib hump düzeltme) yapılmıştır. Ameliyat sonrası DREN YOK ve FOLEY SONDASI YOKTUR (spontan 6–7 kez/gün açık sarı idrar)!',
      'POST-OP #1 HAYATİ ÖNCELİK: KOSTOPLASTİYE BAĞLI SOLUNUM & HEMOTORAKS/PNÖMOTORAKS (s. 52, 61, 73, 84): Sağ 5–6–7. kostalara kostoplasti yapıldığı ve AKG pO₂ 72,6 mmHg ↓ olduğu için post-op ilk öncelik Etkisiz Solunum Örüntüsü Riski (pnömotoraks, hemotoraks, atelektazi), 2. öncelik ise dren olmadığı halde Hgb 9,6 g/dL ↓ / Htc %27,7 ↓ nedeniyle gizli Kanama Riski izlemidir!',
      'HARİZMİ II PEDİATRİK DÜŞME ÖLÇEĞİ (18p) & İLK 3 SAAT NVT SEYRİ (s. 14, 57, 75, 81): 12 yaş pediatrik hasta olduğu için erişkin İTAKİ yerine HARİZMİ II kullanılır (pre-op 1p -> post-op 18p Yüksek Risk; eşik >10p). Post-op 15:00–17:00 arası her iki bacakta solukluk, soğukluk, uyuşukluk ve hareket kısıtlılığı saptanmış; 18:00’de pembe/ılık olmuş, 02:00’de uyuşukluk tamamen geçerek motor-duyu normalleşmiştir (nabız güçlü, KDZ <3–5 sn).',
      '4 KANITA DAYALI ÇALIŞMA (s. 45, 84–89): (1) Kaya (2025, TOTBİD): CAE önleme (klorheksidin, kapı trafiği, normotermi, glisemi); (2) Bilik, Karayurt, Savcı & Damar (2018, Acta Paul Enferm.): 17 ergen + 9 aile, ölüm/tekrar ameliyat korkusu, dik durmanın beden algısına katkısı; (3) Su, Wu & Wang (2024, Scientific Reports): KS’de ERAS -> ilk 3 gün ağrı/ateş (%14,1 vs %33,3)/IL-6 düşük, yatış 7 vs 8 gün; (4) Odent vd. (2020): Pediatrik VTE <1/1000, SOFCOT ≥4p DMAH + 5–15. gün PLT takibi, >40 kg kompresyon çorabı.',
      'BLT KURALI (6–12 HF), 4 DÖNEM NORMAL HAYATA DÖNÜŞ & NSAİİ FÜZYON YASAĞI (s. 90–107): 6–12 hafta BLT (Bending eğilme yok, Lifting >2,5–4 kg yok, Twisting dönme yok; 30–45 dk üzeri oturma yok). Taburculukta cerrah onayı olmadan NSAİİ KULLANILMAZ (osteoblastik kemik füzyonunu engeller!). 2–4 haftada yarı zamanlı okul, 5–7. gün su geçirmez pansumanla ayakta ılık duş (küvet/havuz/deniz yasak), 2. hafta dikiş, 6. ay koşu, 12. ay tam spor.'
    ],
    criticalExamPearls: [
      'UNİLATERAL BAR + KONTRALATERAL HEMİVERTEBRA: Konjenital skolyozda yılda 14° ilerleme ile EN KÖTÜ PROGNOZLU tiptir; korse rijit konjenital eğriliklerde sınırlı yararlıdır ve uzun segment füzyon torasik yetmezlik sendromunu önlemek için 8–10 YAŞINDAN ÖNCE YAPILMAZ!',
      'KONJENİTAL SKOLYOZDA TÜM SPİNAL AKS MR ZORUNLULUĞU: İntraspinal anomali oranı %21,8–35 (en sık ayrık omurilik malformasyonu %36,4 ve siringomiyeli %18,2) olduğu için cerrahi öncesi nörolojik felci önlemek adına tüm spinal aks MR + kardiyak EKO (%25) + renal USG (%20) şarttır!',
      'HASTA S.N.Ö. ÖZELİNDE 3 CERRAHİ TUZAK: (1) Sağ 5–6–7. kosta KOSTOPLASTİ -> pnömotoraks/hemotoraks & AKG pO₂ 72,6 ↓ (#1 solunum önceliği!); (2) DREN ve FOLEY YOK -> gizli kanama takibi Hgb 9,6 / Htc %27,7 + vital/pansumanla yapılır; (3) 12 yaş pediatrik hasta -> düşme riski HARİZMİ II (18p >10p) ile değerlendirilir!',
      'POST-OP İLAÇ GÜVENLİĞİ (GRANİTRON, ENOX, RODİNAC/NSAİİ): Granitron 3 mg IV (5-HT3 antagonisti) PONV önler ama QT uzaması ve konstipasyon (S.N.Ö.’de 0–3. gün gaita yok!) yapar; Enox 40 mg SC (46 kg >40 kg) SOFCOT protokolüne göre 5–15. günlerde PLT (HİT) takibi gerektirir; Rodinac (Diklofenak IM) post-op tek doz/kısa süre kullanılsa da TABURCULUKTA CERRAH ONAYI OLMADAN NSAİİ KULLANILMAZ (kemik füzyonunu bozar!).',
      '4 GRUP SKOLYOZ KOMPLİKASYONU & SMA SENDROMU: (1) Nörolojik (<%1 parapleji -> IONM + DEÜ NVT), (2) Enfeksiyon (erken <30 gün S. aureus/S. epidermidis; geç >6 ay Cutibacterium acnes biyofilm/sinüs traktı!), (3) İmplant/Biyomekanik (psödoartroz, rod kırılması, PJK/DJK, Risser 0–2 adding-on fenomeni), (4) Sistemik (hemotoraks/pnömotoraks/atelektazi, ilk haftada SAFRALI KUSMA ile seyreden SMA sendromu, paralitik ileus, masif kanama).'
    ],
    detailedSections: [
      {
        heading: '1. Hasta S.N.Ö. Sosyodemografik Profili, Tıbbi Öykü ve Pre-Op Ölçekler (s. 5–16)',
        bullets: [
          'Demografi & Antropometri (s. 5–7): Hasta S.N.Ö., 12 yaş, kadın, ortaokul öğrencisi, Buca/İzmir. Boy: 160 cm, Kilo: 46 kg, BKİ: 17,97 kg/m² (yaşa göre 50. persentil — sağlıklı), Kan grubu: B Rh+. Bakım günleri: 12.10.2026 (Pre-op), 13.10.2026 (Post-op 0. gün), 14.10.2026 (Post-op 1. gün), 15.10.2026 (Post-op 2. gün — gözlem), 16.10.2026 (Post-op 3. gün).',
          'Öykü & Tanı (s. 6–8): Ek kronik hastalık, sürekli ilaç kullanımı, bilinen alerji ve soygeçmiş hastalığı YOKTUR. Doğuştan gelen T6–T10 arası multipl hemivertebra ve T5–T11 düzeylerinde posterior füzyon defekti zemininde Konjenital Skolyoz (torakolomber rotoskolyoz) tanısı almıştır. Özgeçmişinde Mayıs 2026’da T7–T8 laminektomi ameliyatı mevcuttur.',
          'Pre-Op Ölçekler & İnvaziv Girişimler (s. 10–16): Sayısal Ağrı: 0/10 | Harizmi II Pediatrik Düşme Risk Ölçeği (0–18 yaş): 1 puan (Düşük Risk) | Braden Basınç Yaralanması Skalası (5 yaş+): 21 puan (Risk Yok) | Beck Anksiyete Ölçeği: 6 puan (Hafif Düzey). Pre-op sağ kol 20G IV kateter (post-op stop) -> post-op sol kol 18G + sağ el üstü 20G IV kateter.'
        ]
      },
      {
        heading: '2. Omurga Anatomisi & Konjenital Skolyoz Patofizyolojisi, İlerleme Şiddeti ve %90 Eşlik Eden Anomaliler (s. 22–35)',
        bullets: [
          'Omurga Yapısı & Üçlü Eklem Kompleksi (Hussain & Boden 2022 · s. 22–26): 33 vertebra (24 hareketli: 7 servikal, 12 torakal, 5 lomber + 9 kaynaşmış: 5 sakral, 3–5 koksiks). Torakal ve sakral kifoz birincil, servikal ve lomber lordoz ikincil eğriliklerdir. İntervertebral disk + 2 faset eklem "Fonksiyonel Üçlü Eklem Kompleksi"ni oluşturur.',
          'Konjenital Skolyoz (Özdemir & Akşan 2021; Ekinci 2023 · s. 27–33): Embriyolojik 4–8. haftalarda (ilk 6 hafta) oluşan vertebra oluşum (formasyon — hemivertebra/kama) veya ayrışma (segmentasyon — unilateral bar/blok) kusuruna bağlı >10° koronal eğriliktir; tüm skolyozların %1–4’ü (prevalans 13–51 / 1.000 canlı doğum). Doğal seyir: %25 ilerlemez, %25 hafif, %50 hızlı progresyon gösterir.',
          'İlerleme Şiddeti Sıralaması (s. 33 — Sınav Favorisi!): (1) UNİLATERAL BAR + KONTRALATERAL HEMİVERTEBRA (yılda 14° — EN KÖTÜ PROGNOZ) > (2) Multipl hemivertebra > (3) Tam segmente hemivertebra (yılda 2–3°) > (4) Kama vertebra (yılda 1–2°) > (5) Blok vertebra (en stabil).',
          'Eşlik Eden Sistemik Anomaliler (~%90 Çoklu Sistem · s. 29, 31–32): Kaburga anomalileri %57,4, İntraspinal anomaliler %21,8–35 (en sık ayrık omurilik malformasyonu %36,4, siringomiyeli %18,2, tethered cord, Chiari tip 2, intradural lipom -> TÜM SPİNAL AKS MR ŞART!), Konjenital kalp anomalileri %25, Genitoüriner/renal anomaliler %20 (renal agenezi, at nalı böbrek), VACTERL & Klippel-Feil sendromu; fizik muayenede orta hat cilt bulguları (kıllanma, gamze, dermal sinüs, hemanjiyom, lipom) taranır.',
          'Konjenital Skolyoz Tedavi & Yaş Sınırı (s. 34–35, 51): Korse rijit konjenital eğriliklerde sınırlı yararlıdır (kompansatuvar eğriliklerde destek olabilir). Cerrahi endikasyonlar: 40–50° üzeri eğrilik, belgelenmiş progresyon veya unilateral bar (+ kontralateral hemivertebra). Torasik yetmezlik sendromunu önlemek için uzun segment füzyon 8–10 YAŞINDAN ÖNCE YAPILMAZ; küçük çocuklarda büyüme dostu sistemler (uzayan rod, VEPTR, Shilla), 5 yaş altında konveks hemiepifizyodez veya izole hemivertebrada eksizyon tercih edilir.'
        ]
      },
      {
        heading: '3. Ameliyat Notu (3 Cerrahi İşlem), PACU (Aldrete 10/10) ve Post-Op Klinik Seyir (s. 48–62)',
        bullets: [
          'Uygulanan 3 Cerrahi İşlem (13.10.2026 · s. 48, 52): Genel anestezi (İTGAA, Salon 7B) altında PRONE pozisyonda, intraoperatif nöromonitörizasyon (IONM) elektrotları eşliğinde ~48 cm torakolomber orta hat insizyonla: (1) Posterior Segmentasyon & Enstrümantasyon (T5–L4): Bilateral L4, L3, L2, L1, T12, T10, T8, T6, T5 poliaksiyel pedikül vidaları + 2 rod (skopi kontrollü); (2) Ponte Osteotomisi (L1–L4): Lamina ve faset eklemlerin rezeksiyonu ile omurgaya esneklik kazandırıp 3B düzeltme oranını artırma; (3) Kostoplasti / Torakoplasti (Sağ 5–6–7. Kosta): Kaburga çıkıntısını (rib hump) düzeltmek ve göğüs kafesi simetrisini iyileştirmek için kaburga kısaltma.',
          'Dren & Foley Durumu + PACU (s. 48, 50, 52): Ameliyat sonrası DREN YOK ve FOLEY SONDASI YOKTUR (spontan 6–7 kez/gün açık sarı idrar çıkışı). PACU’da ağrı 8/10 -> Dolantin 25 mg IV ile 4/10’a düşmüş ve Aldrete Skoru 10/10 ile saat 14:30’da servise devredilmiştir.',
          'Post-Op Ağrı, Harizmi II, Braden, NVT & GİS Seyri (s. 53–60, 75): Sayısal Ağrı: Pre-op 0/10 -> PO 0: 6/10 -> PO 1: 7/10 -> PO 3: 2/10. Harizmi II (0–18 yaş): Pre-op 1p -> PO 0: 18p (Yüksek Risk, eşik >10p: 12–18 yaş 1p + riskli ilaç 2p + ≥2 ekipman 2p + yürümede fiziksel destek 10p + post-op ilk 24 sa 3p). Braden: 21p -> 16p (Düşük Risk). NVT (DEÜ Protokolü: 0–4 sa saatte 1, 4–8 sa 2 sa 1, 8–24 sa 4 sa 1): 15:00–17:00 arası her iki alt ekstremitede solukluk, soğukluk, uyuşukluk, hareket kısıtlılığı ve ağrı gözlendi; 18:00’de pembe/ılık oldu; 02:00’de uyuşukluk tamamen geçip motor-duyu normalleşti (tüm takiplerde nabız güçlü, KDZ <3–5 sn, ödem yok). GİS: PO 0–3. günler boyunca gaita çıkışı yok (PO 3’te defekasyon -5. gün), bağırsak sesleri hipoaktif/normoaktif.',
          'Post-Op Arteriyel Kan Gazı & Hemogram (s. 61–62): AKG: pH 7,426 (N), pCO₂ 40,5 (N), pO₂ 72,6 mmHg ↓ (80–100 — hipoksemi/kostoplasti!), Na 135 ↓ (136–146), K 3,7 (N), Glukoz 143 ↑ (65–95 — cerrahi stres), HCO₃ 27,1 ↑ (22–26). Hemogram: WBC 11,3 ↑ (cerrahi strese bağlı reaktif), NEU% 81,9 ↑, LYM% 9,7 ↓, NEU# 9,2 ↑, RBC 3,36 ↓, Hgb 9,6 g/dL ↓, Htc %27,7 ↓ (kan kaybı -> gizli kanama/anemi izlemi!), RDW 14,4 ↑, PCT 14,4 ↑.'
        ]
      },
      {
        heading: '4. Skolyoz Cerrahisinin 4 Grup Komplikasyonu & 4 Kanıta Dayalı Çalışma (s. 45, 84–89)',
        bullets: [
          '4 Grup Komplikasyon (s. 84): (1) Nörolojik (<%1 parapleji, sinir kökü hasarı -> IONM + seri NVT); (2) Enfeksiyon (erken <30 gün: S. aureus / S. epidermidis; geç >6 ay: Cutibacterium acnes biyofilm ve akıntılı sinüs traktı!); (3) İmplant / Biyomekanik (psödoartroz, rod kırılması, PJK [proksimal bileşke kifozu] / DJK, Risser 0–2 immatür çocuklarda adding-on fenomeni); (4) Sistemik (kostoplastiye bağlı hemotoraks/pnömotoraks/atelektazi, ilk haftada safralı kusma yapan SMA sendromu, paralitik ileus, masif kanama).',
          'Kanıt 1 — Kaya (2025, TOTBİD · s. 45): Cerrahi Alan Enfeksiyonunu (CAE) önleme paketi: Pre-op klorheksidin glukonat banyosu + zamanında profilaktik antibiyotik (Cezol); intra-op ameliyathane kapı trafiğini azaltma + normotermi koruma; post-op steril pansuman + glisemi kontrolü (S.N.Ö. Glukoz 143 ↑).',
          'Kanıt 2 — Bilik, Karayurt, Savcı & Damar (2018, Acta Paul Enferm. · s. 85): Skolyoz ameliyatı olan 17 ergen ve 9 ailenin deneyimleri: Post-op ağrı, bulantı-kusma, kabızlık, hareket kısıtlılığı ile ölüm/tekrar ameliyat korkusu ön plandadır; dik durmanın beden algısına olumlu katkısı güçlüdür; bütüncül, aile merkezli eğitim şarttır.',
          'Kanıt 3 — Su, Wu & Wang (2024, Scientific Reports · s. 86–87): Konjenital Skolyozda ERAS protokolü: İlk 3 günde ağrı skorları anlamlı düşük, daha erken oral alım ve gaz çıkışı, >38,5 °C ateş oranı belirgin düşük (%14,1 vs %33,3), post-op 3. gün IL-6 inflamasyon düzeyi düşük ve hastanede yatış süresi daha kısadır (7 gün vs 8 gün).',
          'Kanıt 4 — Odent ve ark. (2020 · Pediatrik Ortopedi VTE & SOFCOT · s. 88–89): Çocuklarda VTE insidansı <1/1000’dir; risk 13 yaşta yükselmeye başlar ve 16 yaşta erişkin düzeyine ulaşır. SOFCOT skoruna göre ≤3 puan: hidrasyon + erken mobilizasyon; ≥4 puan: DMAH (Enox) + 5–15. günlerde trombosit (PLT) takibi (HİT taraması!); >40 kg çocuklarda (S.N.Ö. 46 kg!) elastik kompresyon çorabı önerilir.'
        ]
      },
      {
        heading: '5. Normal Hayata Dönüş (4 Dönem), BLT Kuralları, Taburculuk & Egzersizler (s. 90–107)',
        bullets: [
          '4 Dönem Normal Hayata Dönüş (s. 90–93): (1) Aktif İstirahat Dönemi (1. gün–6. hafta): Kısa yürüyüşler, yara/BLT koruma, 2–4. haftada yarı zamanlı okula dönüş; (2) Maksimum Koruma Dönemi (6–12. hafta): Kademeli günlük yaşam artışı, uzun oturma hâlâ sınırlı; (3) Minimum Koruma Dönemi (3–6. ay): 3. ay füzyon kontrol grafisi sonrası yüzme ve tempolu yürüyüş; (4) Dinamik Dönem (6–12. ay): 6. ayda koşu, 12. ayda tam spor aktivitesi.',
          'BLT Omurga Koruma Kuralı (6–12 Hafta · s. 94–96): Bending (belden öne eğilme YASAK — dizleri bükerek çömel), Lifting (2,5–4 kg üzeri yük/okul çantası kaldırma YASAK — çift kitap seti/tekerlekli çanta), Twisting (belden dönme/burulma YASAK — tüm vücutla tek blok dön). Tek seferde 30–45 dakikadan uzun oturma YASAK.',
          'İlaç (NSAİİ Yasağı!), Beslenme, Banyo, Uyku & Poliklinik Takibi (s. 97–102): Cerrah onayı olmadan NSAİİ (ibuprofen, diklofenak, naproksen vb.) KULLANILMAZ (osteoblastik kemik füzyonunu engeller -> psödoartroz!). Protein + Kalsiyum + D ve C vitamini + günde 2–2,5 L su + lifli beslenme. 5–7. günden itibaren su geçirmez pansumanla ayakta ılık duş (küvet, havuz, deniz yasak!). Sırtüstü yatarken diz altına, yan yatarken bacaklar arasına yastık konur (yüzüstü yatış yasak!). Dikişler ~2. haftada alınır; kontrol grafileri 6. hafta, 3. ay, 6. ay ve 1. yılda çekilir.',
          'Önerilen & Yasaklanan Egzersizler (s. 103–107): Önerilenler: Dirençli solunum egzersizi, izometrik abdominal sıkma, simetrik ekstansiyon, kedi-deve, emekleme, asimetrik lateral germe (fizyoterapist onaylı). Yasak / Kaçınılacaklar: Yarışmalı yüzme, yogada geriye bükülme (hiperextansiyon), futbol/temaslı sporlar, halter/ağır ağırlık ve uzun mesafe koşu (füzyon ve komşu segment yüklenmesi!).'
        ]
      }
    ],
    drugs: [
      {
        name: 'Cezol 1000 mg İV Flakon (Pre-Op & Post-Op 3x1000 mg)',
        activeIngredient: 'Sefazolin Sodyum',
        group: '1. Kuşak Sefalosporin (Profilaktik Antibiyotik)',
        indication: 'Spinal enstrümantasyon cerrahisinde Cerrahi Alan Enfeksiyonu (CAE) profilaksisi (Kaya 2025).',
        mechanism: 'Bakteriyel hücre duvarı peptidoglikan sentezini inhibe ederek Gram (+) cilt florasına karşı bakterisidal etki gösterir.',
        sideEffects: 'Anafilaksi/penisilin çapraz duyarlılığı, flebit, C. difficile ishali.',
        perioperativeRule: 'İnsizyondan 30–60 dk önce uygulanır; 48 cm uzun insizyon ve implant varlığında sterilite ve zamanında doz uygulaması kritiktir.'
      },
      {
        name: 'Partemol / Parol 10 mg/mL İV (Pre-Op & Post-Op 3x1)',
        activeIngredient: 'Parasetamol (Asetaminofen)',
        group: 'Non-Opioid Analjezik / Antipiretik',
        indication: 'Multimodal analjezinin temel basamağı — kemik füzyonunu engellemeden ateş ve ağrı kontrolü.',
        mechanism: 'Santral sinir sisteminde prostaglandin sentezini inhibe ederek analjezik ve antipiretik etki sağlar.',
        sideEffects: 'Yüksek dozda hepatotoksisite (pediatrik kilo bazlı 15 mg/kg/doz, maks 60 mg/kg/gün veya 4 g/gün sınırı).',
        perioperativeRule: '15 dakikada İV infüzyonla verilir; NSAİİ’lerin aksine spinal füzyonu bozmadığı için skolyoz cerrahisinde güvenle ilk seçenektir.'
      },
      {
        name: 'Ramadex 100 mg İV/LH (Post-Op 3x5 amp LH) & Dolantin 25 mg İV (PACU)',
        activeIngredient: 'Tramadol HCl & Petidin (Meperidin)',
        group: 'Opioid Analjezikler',
        indication: 'Orta-şiddetli post-op ağrı kontrolü (PACU 8/10 -> 4/10; servis PO 0: 6/10, PO 1: 7/10 -> PO 3: 2/10).',
        mechanism: 'Santral mü-opioid reseptör agonizması (ve tramadolde serotonin/noradrenalin geri alım inhibisyonu) ile ağrı iletimini baskılar.',
        sideEffects: 'Solunum depresyonu, sedasyon, bulantı-kusma, KONSTİPASYON (S.N.Ö.’de 0–3. gün gaita yok!) ve baş dönmesi/düşme (Harizmi II: 18p).',
        perioperativeRule: '100 mL SF içinde yavaş infüze edilir; solunum sayısı (<12–14/dk), SpO₂, sedasyon ve bağırsak hareketleri izlenir; opioid antidotu Nalokson’dur.'
      },
      {
        name: 'Enox 40 mg / 0,4 mL SC (Post-Op 1x1)',
        activeIngredient: 'Enoksaparin Sodyum (DMAH)',
        group: 'Düşük Molekül Ağırlıklı Heparin (Antikoagülan)',
        indication: '46 kg (>40 kg) pediatrik hastada majör spinal cerrahi sonrası VTE/DVT profilaksisi (Odent vd. 2020 SOFCOT).',
        mechanism: 'Antitrombin III üzerinden Faktör Xa inhibisyonu yaparak venöz trombüs oluşumunu önler.',
        sideEffects: 'Epidural/spinal kanama, enjeksiyon yeri hematomu, Heparin İlişkili Trombositopeni (HİT).',
        perioperativeRule: 'Göbek çevresine 90° dik SC uygulanır, aspirasyon/masaj yapılmaz. SOFCOT protokolüne göre 5–15. günlerde trombosit (PLT) takibi ve >40 kg kompresyon çorabı gerekir.'
      },
      {
        name: 'Granitron 3 mg / 3 mL İV (Post-Op 1x1)',
        activeIngredient: 'Granisetron HCl',
        group: '5-HT3 Reseptör Antagonisti (Antiemetik)',
        indication: 'Genel anestezi ve opioidlere bağlı postoperatif bulantı-kusma (PONV) önlenmesi ve tedavisi.',
        mechanism: 'Kemoreseptör tetikleyici bölgede (CTZ) ve vagal afferentlerde 5-HT3 serotonin reseptörlerini selektif olarak bloke eder.',
        sideEffects: 'EKG’de QT MESAFESİNDE UZAMA (aritmi riski), baş ağrısı ve şiddetli KONSTİPASYON.',
        perioperativeRule: 'Yavaş İV uygulanır; opioidlerle birlikte kabızlığı artırdığı için (S.N.Ö. defekasyon -5. gün) sıvı, mobilizasyon ve laksatif planı izlenir.'
      },
      {
        name: 'Omesek 20 mg Enterik Kapsül PO (Pre-Op & Post-Op 1x1)',
        activeIngredient: 'Omeprazol',
        group: 'Proton Pompa İnhibitörü (PPİ)',
        indication: 'Majör cerrahi stres ve analjezik kullanımına bağlı stres ülseri ve GİS mukozal koruma.',
        mechanism: 'Gastrik parietal hücrelerde H+/K+ ATPaz pompasını geri dönüşümsüz inhibe ederek mide asit sekresyonunu azaltır.',
        sideEffects: 'Baş ağrısı, GİS rahatsızlığı; uzun süreli kullanımda hipomagnezemi ve B12/kalsiyum emilim azalması.',
        perioperativeRule: 'Sabah aç karnına (kahvaltıdan 30–60 dk önce) bütün olarak su ile yutulur, kapsül çiğnenmez.'
      },
      {
        name: 'Rodinac 75 mg / 3 mL İM LH (Post-Op 1x50 mg İM) — NSAİİ FÜZYON UYARISI!',
        activeIngredient: 'Diklofenak Sodyum',
        group: 'Non-Steroid Antiinflamatuar İlaç (NSAİİ)',
        indication: 'Post-op şiddetli kas-iskelet ağrısında hekim istemiyle kısa süreli kurtarıcı analjezi (S.N.Ö.’de 1x50 mg İM).',
        mechanism: 'COX-1/COX-2 inhibisyonu ile prostaglandin sentezini baskılar; ancak osteoblastik kemik iyileşmesini de yavaşlatır.',
        sideEffects: 'Osteoblastik aktiviteyi baskılayarak KEMİK FÜZYONUNU BOZMA (psödoartroz riski!), GİS kanama, böbrek hasarı, İV verilirse doku nekrozu.',
        perioperativeRule: 'KESİNLİKLE İV PUŞE YAPILMAZ (sadece derin İM!). En kritik taburculuk kuralı: Spinal füzyonu engellediği için TABURCULUKTA CERRAH ONAYI OLMADAN NSAİİ KULLANILMAZ!'
      }
    ],
    nursingDiagnoses: [
      '[Pre-Op 1] Omurga Deformitesine Bağlı Kronik Ağrı (s. 38)',
      '[Pre-Op 2] Konjenital Omurga Anomalisi ve Cerrahi Sürece Bağlı Fiziksel Mobilitede Bozulma Riski (s. 39)',
      '[Pre-Op 3] Majör Omurga Cerrahisi ve Tekrar Ameliyat Deneyimine Bağlı Anksiyete (Beck: 6p · s. 40)',
      '[Pre-Op 4] Cerrahi İşlem ve Post-Op Kısıtlamalara İlişkin Bilgi Eksikliği (s. 41)',
      '[Pre-Op 5] Omurga Eğriliği ve Kaburga Çıkıntısına (Rib Hump) Bağlı Beden İmajında Bozulma (s. 42)',
      '[Pre-Op 6] Adolesan Dönem Fiziksel Görünüm Kaygısına Bağlı Sosyal Etkileşimde Bozulma (s. 43)',
      '[Post-Op 1 · #1 HAYATİ ÖNCELİK] Sağ 5–6–7. Kosta Kostoplastisi, Genel Anestezi ve Ağrıya Bağlı Etkisiz Solunum Örüntüsü Riski (AKG pO₂: 72,6 ↓ · s. 73)',
      '[Post-Op 2] Geniş Spinal Enstrümantasyon (T5–L4), Osteotomi ve Dren Yokluğuna Bağlı Kanama Riski (Hgb 9,6 ↓, Htc %27,7 ↓ · s. 74)',
      '[Post-Op 3] Spinal Kord/Sinir Kökü Traksiyonu ve Ödemine Bağlı Periferal Nörovasküler Disfonksiyon Riski (15:00–17:00 uyuşukluk -> 02:00 normal · s. 75)',
      '[Post-Op 4] ~48 cm Torakolomber İnsizyon, Ponte Osteotomisi ve Kostoplastiye Bağlı Akut Ağrı (PO 0: 6/10 -> PO 1: 7/10 -> PO 3: 2/10 · s. 76)',
      '[Post-Op 5] T5–L4 Enstrümantasyon ve Omurga Koruma Kısıtlamasına Bağlı Fiziksel Mobilitede Bozulma (2 saatte bir Log-Roll · s. 77)',
      '[Post-Op 6] Hareketsizlik, Opioid (Ramadex) ve Granitron Kullanımına Bağlı Konstipasyon (PO 0–3 gaita yok / -5. gün · s. 78)',
      '[Post-Op 7] 48 cm İnsizyon ve Çoklu İmplant Varlığına Bağlı Enfeksiyon Riski (WBC 11,3 ↑ reaktif, Kaya 2025 · s. 79)',
      '[Post-Op 8] Cerrahi, Yürüme Desteği ve Riskli İlaçlara Bağlı Düşme Riski (Harizmi II: 18p Yüksek Risk · s. 81)',
      '[Post-Op 9] Hareket Kısıtlılığı ve İyileşme Belirsizliğine Bağlı Anksiyete (Bilik vd. 2018 · s. 82)',
      '[Post-Op 10] Uzun Dorsal Cerrahi Skar ve Yeni Postüre Uyum Sürecine Bağlı Beden İmajında Bozulma (s. 83)'
    ],
    carePlanDetails: [
      {
        diagnosis:
          '[Post-Op 1 · #1 Öncelik] Sağ 5–6–7. Kosta Kostoplastisi ve Torakal Cerrahiye Bağlı Etkisiz Solunum Örüntüsü Riski (s. 61, 73)',
        causeAndSigns:
          'Sağ 5–6–7. kostalara kostoplasti (plevral zedelenme/hemotoraks-pnömotoraks riski), prone pozisyonda uzun genel anestezi, 6–7/10 ağrı nedeniyle yüzeyel solunum, AKG pO₂ 72,6 mmHg ↓.',
        targetOutcome:
          'Solunum seslerinin bilateral eşit ve temiz olması, SpO₂ ≥%95 korunması, hemotoraks/pnömotoraks ve atelektazi gelişmemesi.',
        interventions: [
          'Her iki hemitoraksta solunum sesleri, göğüs ekspansiyonu simetrisi, solunum sayısı/derinliği, SpO₂ ve ani dispne/plöretik ağrı (pnömotoraks/hemotoraks alarmı) sık izlendi.',
          'Ağrı kontrolü sağlandıktan sonra saat başı derin solunum, kontrollü öksürme ve spirometri/dirençli solunum egzersizleri yaptırıldı.',
          'Kontrendikasyon yoksa yatak başı hekim onayı dahilinde (omurgayı bükmeden) hafif yükseltildi ve erken mobilizasyon (ERAS — Su vd. 2024) desteklendi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 2] T5–L4 Enstrümantasyon, L1–L4 Ponte Osteotomisi ve Kostoplastiye Bağlı Kanama Riski (Dren Yok! · s. 62, 74)',
        causeAndSigns:
          'Geniş kemik dekortikasyonu ve osteotomi sahası, post-op DREN OLMAMASI nedeniyle gizli kanama riski, Hgb 9,6 g/dL ↓, Htc %27,7 ↓, RBC 3,36 ↓, Enox 40 mg SC kullanımı.',
        targetOutcome:
          'Hipovolemik şok gelişmemesi, insizyon pansumanında aşırı sızıntı/hematom olmaması ve vital bulguların stabil kalması.',
        interventions: [
          'Dren bulunmadığı için kanama takibi sık vital bulgu (KB, taşikardi, solukluk), sırt pansumanı çevresi sızıntı/şişlik (epidural/insizyonel hematom) ve seri Hgb/Hct izlemi ile yapıldı.',
          'SOFCOT/Odent vd. (2020) rehberine göre Enox SC uygulanan 46 kg hastada kanama bulguları ve 5–15. günlerde PLT takibi planlandı.',
          'Yeni gelişen sırt gerginliği veya bacaklarda ilerleyici güçsüzlük (epidural hematom!) açısından nörolojik izlemle eşzamanlı değerlendirildi.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 3] Posterior Enstrümantasyon (T5–L4) ve Ödeme Bağlı Periferal Nörovasküler Disfonksiyon Riski (s. 57, 75)',
        causeAndSigns:
          'Spinal düzeltme sonrası kord/sinir kökü traksiyonu ve ödemi; post-op 15:00–17:00 arası her iki alt ekstremitede solukluk, soğukluk, uyuşukluk, hareket kısıtlılığı ve ağrı.',
        targetOutcome:
          'Alt ekstremitelerde motor güç, duyu, renk, ısı, nabız ve KDZ’nin tamamen normalleşmesi (18:00 pembe/ılık, 02:00 uyuşukluk tamamen geçti — hedefe ulaşıldı).',
        interventions: [
          'DEÜ NVT protokolüne göre 0–4 saat saatte 1, 4–8 saat 2 saatte 1, 8–24 saat 4 saatte 1 renk, ısı, kapiller dolum (<3–5 sn), distal nabız, ödem, ağrı, duyu ve motor hareket değerlendirildi.',
          '15:00–17:00 dönemindeki soğukluk/uyuşukluk yakından kaydedilip ılık örtünme, ekstremite hizalama ve hekim iletişimi sürdürüldü; 02:00’de tam normalleşme doğrulandı.',
          'Foley sondası olmadığı için spontan idrar çıkışı (6–7 kez/gün) ve mesane/bağırsak sfinkter kontrolü (kauda ekuina taraması) her vardiyada sorgulandı.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 4 & 5] Cerrahi Travmaya Bağlı Akut Ağrı (6/10 -> 7/10 -> 2/10) ve Fiziksel Mobilitede Bozulma (Log-Roll · s. 76–77)',
        causeAndSigns:
          '~48 cm torakolomber insizyon, Ponte osteotomisi ve sağ 5–6–7 kostoplasti; PO 0 ağrı 6/10, PO 1 ağrı 7/10; omurgada burulma/eğilme yasağı.',
        targetOutcome:
          'Ağrının ≤3/10 düzeyine inmesi (PO 3: 2/10 — ulaşıldı) ve omurga hizası bozulmadan güvenli log-roll/mobilizasyonun sağlanması.',
        interventions: [
          'Multimodal analjezi (Partemol IV 3x1 + LH Ramadex IV + hekim istemiyle kısa süreli Rodinac IM) uygulandı ve 30–60 dk sonra ağrı yeniden değerlendirildi; mobilizasyon öncesi analjezi zamanlandı.',
          'Yatak içinde 2 saatte bir en az 2–3 personel koordinasyonuyla omurgayı bükmeden/burmadan "kütük çevirme (log-rolling)" tekniği uygulandı; yan yatışta bacaklar arasına yastık konuldu.',
          'Harizmi II Düşme Riski 18 puan (Yüksek Risk, eşik >10p) olduğu için yatak alçak, kenarlıklar kalkık tutuldu; ilk mobilizasyonda çift destek ve ortostatik hipotansiyon izlemi yapıldı.'
        ]
      },
      {
        diagnosis:
          '[Post-Op 6 & 7] Opioid/Granitron ve İmmobiliteye Bağlı Konstipasyon (-5. Gün) & Enfeksiyon Riski (s. 78–79)',
        causeAndSigns:
          'PO 0–3. günler boyunca gaita çıkışı yok (PO 3’te defekasyon -5. gün), bağırsak sesleri hipoaktif, Ramadex + Granitron kullanımı; 48 cm insizyon + çoklu vida/rod, WBC 11,3 ↑ (cerrahi stres).',
        targetOutcome:
          'Ikınma (Valsalva) olmadan yumuşak defekasyon sağlanması ve cerrahi alan enfeksiyonu (CAE) gelişmemesi.',
        interventions: [
          'Bağırsak sesleri, batın distansiyonu ve safralı kusma (SMA sendromu!) günlük değerlendirildi; ıkınmanın (Valsalva) spinal/intrakraniyal basıncı artıracağı açıklanarak 2–2,5 L/gün su, lifli diyet ve hekim istemiyle laksatif planlandı.',
          'Kaya (2025) CAE önleme ilkeleri doğrultusunda aseptik pansuman, Cezol 3x1000 mg IV, ateş (>38,5 °C — Su vd. 2024 ERAS), insizyon kızarıklık/akıntı/ısı artışı ve glisemi (143 ↑) takip edildi.',
          'Bilik vd. (2018) bulgularına uygun olarak 12 yaşındaki hasta ve annesine dik durmanın beden algısına olumlu katkısı vurgulanarak yaşa uygun duygusal destek ve aile merkezli taburculuk eğitimi verildi.'
        ]
      }
    ],
    dischargeEducation: [
      '1) BLT Omurga Koruma Kuralı (İlk 6–12 Hafta · s. 94–96): Bending (belden öne eğilme YASAK — yerden nesne alırken dizleri bükerek çömel), Lifting (2,5–4 kg üzeri yük/okul çantası kaldırma YASAK — evde ve okulda çift kitap seti veya tekerlekli çanta), Twisting (belden dönme YASAK — omuz ve kalça tek blok halinde dönülür). Tek seferde 30–45 dakikadan uzun oturma YASAK.',
      '2) İlaç Güvenliği — NSAİİ FÜZYON YASAĞI! (s. 97): Kemik kaynamasını (osteoblastik spinal füzyonu) baskılayıp psödoartroz riskini artırdığı için TABURCULUKTA CERRAH ONAYI OLMADAN NSAİİ (ibuprofen, diklofenak, naproksen vb.) KESİNLİKLE KULLANILMAZ; ağrıda yalnızca hekimin önerdiği parasetamol vb. ilaçlar kullanılır.',
      '3) 4 Dönem Normal Hayata & Okula Dönüş (s. 90–93): 1. Aktif İstirahat (1. gün–6. hf -> 2–4. haftada yarı zamanlı okula dönüş), 2. Maksimum Koruma (6–12. hf), 3. Minimum Koruma (3–6. ay -> 3. ay füzyon grafisi sonrası yüzme/yürüyüş), 4. Dinamik Dönem (6–12. ay -> 6. ay koşu, 12. ay tam spor).',
      '4) Yara Bakımı, Banyo, Uyku & Beslenme (s. 98–102): 5–7. günden itibaren su geçirmez pansumanla ayakta ılık duş alınabilir (küvet, havuz, deniz yara tam kapanana dek YASAK). Sırtüstü yatarken diz altına, yan yatarken bacaklar arasına yastık konur (yüzüstü yatış YASAK). Kemik iyileşmesi ve kabızlık önlemi için yüksek protein + Ca + D/C vitamini + lifli beslenme + günde 2–2,5 L su; dikişler ~2. haftada alınır; kontrol grafileri 6. hafta, 3. ay, 6. ay ve 1. yıldadır.',
      '5) Önerilen/Yasak Egzersizler & Acil Başvuru Belirtileri (s. 103–107): Fizyoterapist onaylı dirençli solunum, izometrik abdominal, simetrik ekstansiyon, kedi-deve, emekleme ve asimetrik lateral egzersizler yapılır; yarışmalı yüzme, yoga geriye bükülme, futbol/temas sporları, halter/ağırlık ve uzun mesafe koşudan kaçınılır. Ateş >38°C, insizyonda akıntı/kızarıklık/açılma, bacaklarda yeni uyuşukluk-güçsüzlük, idrar/gaita kaçırma, ani nefes darlığı/göğüs ağrısı veya yemek sonrası inatçı safralı kusma (SMA sendromu!) gelişirse acile başvurulur.'
    ]
  }
];


