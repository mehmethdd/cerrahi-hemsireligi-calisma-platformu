import { ClassicExamCase } from '../types/classicExam';

export const VIZE_CLASSIC_EXAM_CASES: ClassicExamCase[] = [
  {
    id: 'klasik-h1-ameliyathane',
    weekNumber: 1,
    weekLabel: '1. Hafta',
    dateLabel: '17.09.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Perioperatif & Ameliyathane',
    title: 'Ameliyathane Hemşireliği, Cerrahi Asepsi ve Güvenli Cerrahi Vakası',
    shortTitle: 'Ameliyathane & Asepsi',
    patientTag: 'İntraoperatif Güvenlik Senaryosu',
    linkedModuleId: 'sunum-ameliyathane-kdh',
    linkedLectureId: 'konu-ameliyathane-kdh',
    caseVignette:
      '58 yaşında elektif açık kolesistektomi planlanan hasta ameliyat salonuna alınmıştır. Anestezi indüksiyonu öncesinde kan grubu ve alerji sorgulaması yapılmaktadır. Operasyon sırasında dolaşıcı (circulating) hemşire steril alana ek gazlı bez açarken, ameliyat sonunda fasya kapatılmadan önce spanç sayımında 1 adet tampon eksik çıkmıştır.',
    keyExamFocus: [
      'DSÖ Güvenli Cerrahi Kontrol Listesi 3 fazı (Sign-In, Time-Out, Sign-Out)',
      '4 zamanlı cerrahi sayım protokolü ve eksik materyal yönetimi',
      'Steril (scrub) vs dolaşıcı (circulating) hemşire görev dağılımı ve sterilite kuralları',
      'ICN 2021 Hemşirelik Etik Kodları ve hasta savunuculuğu'
    ],
    questions: [
      {
        id: 'kls-w1-q1',
        code: 'KLS-H1-01',
        focus: 'acil_mudahale',
        focusLabel: 'Hasta Güvenliği & Sayım Protokolü',
        points: 35,
        title: 'DSÖ Güvenli Cerrahi Kontrol Listesi 3 Fazı ve Eksik Spanç Yönetimi',
        questionPrompt:
          'Bu ameliyat sürecinde DSÖ Güvenli Cerrahi Kontrol Listesi’nin 3 aşamasını zamanlamalarıyla birlikte yazınız. Fasya kapatılmadan önce 1 adet tamponun eksik çıkması durumunda dolaşıcı ve steril hemşirenin izleyeceği adım adım güvenlik protokolünü açıklayınız.',
        modelAnswer: [
          '1. Anestezi Verilmeden Önce (Sign-In / Giriş): Hastanın kimliği, ameliyat bölgesi ve işaretlemesi, onam formu, bilinen alerjiler, zor hava yolu / aspirasyon riski ve 500 mL üzeri kan kaybı riski (en az 2 geniş damar yolu / kan hazırlığı) doğrulanır.',
          '2. Cerrahi Kesiden Önce (Time-Out / Mola): Ekip kendini tanıtır; hasta adı, yapılacak işlem ve kesi yeri son kez teyit edilir. Son 60 dakika içinde profilaktik antibiyotik verilip verilmediği, kritik cerrahi/anestezi adımları ve sterilite göstergeleri doğrulanır.',
          '3. Hasta Ameliyathaneden Çıkmadan Önce (Sign-Out / Çıkış): Yapılan işlemin kaydı, spanç/iğne/alet sayımlarının tam olduğu, biyopsi/patoloji materyalinin doğru etiketlendiği, ekipman sorunu olup olmadığı ve post-op kritik iyileşme gereksinimleri ekipçe onaylanır.',
          '4. Cerrahi Sayımın 4 Zamanı: (a) Ameliyat başlamadan önce başlangıç sayımı, (b) Boşluk (periton/toraks) kapatılmadan önce, (c) Fasya/deri kapatılmadan önce, (d) Ekip değişiminde veya şüphe durumunda ek sayım yapılır.',
          '5. Eksik Tampon Protokolü: Cerrah derhal sözlü olarak uyarılır ve yara kapatma işlemi durdurulur. Cerrah ameliyat sahasını tekrar kontrol eder; dolaşıcı hemşire tüm çöp kovalarını, örtü altlarını ve salon zeminini inceler. Tampon yine bulunamazsa hasta salondan çıkarılmadan intraoperatif taşınabilir direkt grafi (radyoopak şerit taraması) çekilir ve olay güvenlik raporlama sistemine kaydedilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Sign-In, Time-Out ve Sign-Out aşamalarını doğru zamanlamayla belirtme', points: 10 },
          { id: 'r2', label: 'Her aşamadaki en az 2 kritik doğrulama maddesini (kimlik, taraf işareti, profilaktik antibiyotik <60 dk, patoloji etiketi) yazma', points: 8 },
          { id: 'r3', label: 'Cerrahi sayımın yapıldığı temel zamanları (başlangıç, boşluk kapatma öncesi, deri kapatma öncesi) yazma', points: 7 },
          { id: 'r4', label: 'Eksik spançta cerrahı uyarma, saha/salon araması ve intraoperatif röntgen (radyoopak şerit) + olay bildirimini yazma', points: 10 }
        ],
        examPitfall:
          'Sadece "tekrar sayılır" yazmak eksik puan getirir; radyografik doğrulama (radyoopak şeritli gaz) ve olay bildirim formu (güvenlik raporlama) mutlaka vurgulanmalıdır.'
      },
      {
        id: 'kls-w1-q2',
        code: 'KLS-H1-02',
        focus: 'vaka_analizi',
        focusLabel: 'Cerrahi Asepsi & Rol Dağılımı',
        points: 35,
        title: 'Cerrahi Asepsinin Temel İlkeleri ve Steril–Dolaşıcı Hemşire Görevleri',
        questionPrompt:
          'Steril alana yeni malzeme açılırken ve ameliyat süresince uyulması gereken en az 6 cerrahi asepsi ilkesini yazınız. Steril (scrub) hemşire ile dolaşıcı (circulating) hemşirenin 3’er temel sorumluluğunu karşılaştırınız.',
        modelAnswer: [
          '1. Cerrahi Asepsi İlkeleri: (a) Steril alana yalnızca steril nesneler temas edebilir; steril olmayan yüzeyle temas kontaminasyon kabul edilir. (b) Steril önlüğün yalnızca göğüs hizasından bel hizasına kadar ön yüzeyi ve dirsekten el bileğine kadar kolları sterildir; bel altı ve sırt kontaminedir.',
          '2. (c) Steril örtülerin masa kenarından sarkan kısımları steril değildir. (d) Steril ekip üyeleri birbirlerinin yanından geçerken yüz yüze veya sırt sırta dönerek geçer, steril alana sırtını dönmez.',
          '3. (e) Steril paketlerin son kullanma tarihi, bütünlüğü ve kimyasal indikatörü kontrol edilmeli; ıslanan/nemlenen bariyerler kapiller etki (strike-through) nedeniyle kontamine sayılmalıdır. (f) Steril alana ulaşmak için steril olmayan kollar steril alan üzerinden uzatılmaz; en az 30 cm güvenli mesafe korunur.',
          '4. Steril (Scrub) Hemşire Görevleri: Cerrahi el yıkama/giyinme sonrası steril alet masasını (Mayo masası) düzenler; cerraha alet/sütür ve spançları zamanında ve güvenli sunar; dolaşıcı hemşire ile birlikte sesli ve görsel sayım yapar; doku/örnekleri korur.',
          '5. Dolaşıcı (Circulating) Hemşire Görevleri: Steril alan dışında kalarak hastanın pozisyonunu, topraklama plağını (koter plağı) ve normotermiyi yönetir; steril paketleri aseptik teknikle açar; cerrahi sayımı kayıt altına alır ve patoloji örneklerini etiketleyip laboratuvara iletir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Steril önlük sınırları (bel üstü ön yüz, dirsek-bilek) ve sarkan örtü kuralını belirtme', points: 9 },
          { id: 'r2', label: 'Nem/ıslanma (kapiller geçiş) ve steril alana sırt dönmeme / yüz yüze-sırt sırta geçiş kuralını yazma', points: 8 },
          { id: 'r3', label: 'Paket son kullanma tarihi, kimyasal indikatör ve steril alan üzerinden uzanmama kuralını yazma', points: 6 },
          { id: 'r4', label: 'Steril (scrub) ve dolaşıcı (circulating) hemşirenin 3’er ayırt edici görevini doğru karşılaştırma', points: 12 }
        ],
        examPitfall:
          'Dolaşıcı hemşirenin steril eldiven giymediği ve hasta güvenliği/koter plağı/kayıt/örnek etiketleme sorumluluğunun onda olduğu karıştırılmamalıdır.'
      },
      {
        id: 'kls-w1-q3',
        code: 'KLS-H1-03',
        focus: 'ilac_guvenlik',
        focusLabel: 'İntraoperatif Güvenlik & Etik',
        points: 30,
        title: 'Elektrokoter Yanığı, Pozisyon Hasarı, Hipotermi ve Hasta Savunuculuğu',
        questionPrompt:
          'Genel anestezi altındaki bu hastada intraoperatif dönemde gelişebilecek (a) elektrokoter yanığı, (b) sinir/basınç yaralanması ve (c) istemsiz hipotermiyi önlemeye yönelik hemşirelik girişimlerini ICN etik ilkeleriyle (zarar vermeme / hasta savunuculuğu) ilişkilendirerek açıklayınız.',
        modelAnswer: [
          '1. Elektrokoter Güvenliği: Dönüş (topraklama) plağı tüysüz, temiz, kuru, kas kitlesi yoğun (uyluk/kalça gibi) ve kemik çıkıntısı, metal protez, skar veya yara içermeyen alana tam temas edecek şekilde yapıştırılır; hastanın metal aksamlara değmesi ve ciltte alkollü antiseptik göllenmesi önlenir.',
          '2. Pozisyon ve Sinir/Basınç Hasarını Önleme: Supin pozisyonda topuklar, sakrum, oksiput ve dirsekler jel pedlerle desteklenir; kollar 90°’den fazla abduksiyona getirilmez (brakiyal pleksus hasarı riski) ve bacaklar çaprazlanmaz (peroneal sinir ve DVT riski).',
          '3. İstemsiz Perioperatif Hipotermiyi Önleme: Vücut sıcaklığı <36 °C altına düşmeden izlenir; aktif sıcak hava üflemeli ısıtıcı battaniye (forced-air warming), ısıtılmış İV sıvılar ve ısıtılmış irrigasyon solüsyonları kullanılır; çünkü hipotermi cerrahi alan enfeksiyonunu, kanamayı ve kardiyak olayları artırır.',
          '4. ICN Etik İlkeleri ve Hasta Savunuculuğu: Anestezi altındaki hasta kendi haklarını ve mahremiyetini koruyamaz. Hemşire "zarar vermeme", "yararlılık" ve "mahremiyet" ilkeleri gereği gereksiz cilt açıklığını önler, asepsi ihlali gördüğünde hiyerarşiden çekinmeden uyarıda bulunur.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Elektrokoter dönüş plağının yerleştirileceği ve yerleştirilmeyeceği bölgeleri + antiseptik göllenmesi önlemini yazma', points: 8 },
          { id: 'r2', label: 'Pozisyon güvenliği (kol <90° abduksiyon, basınç noktası jel pedi, bacak çaprazlamama) belirtme', points: 8 },
          { id: 'r3', label: 'Hipotermi eşiği (<36 °C), aktif ısıtma yöntemleri ve önleme gerekçesini yazma', points: 8 },
          { id: 'r4', label: 'ICN hasta savunuculuğu, zarar vermeme ve mahremiyet ilkesiyle ilişkilendirme', points: 6 }
        ],
        examPitfall:
          'Koter plağının metal protez üzerine veya kemik çıkıntısına konulmaması ve kol abduksiyonunun 90 dereceyi geçmemesi klasik sınavların en sık puan anahtarıdır.'
      }
    ]
  },
  {
    id: 'klasik-h2-tiroidektomi',
    weekNumber: 2,
    weekLabel: '2. Hafta',
    dateLabel: '24.09.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Endokrin & Genel Cerrahi',
    title: 'Total Tiroidektomi Vakası — Hasta Ç.E.',
    shortTitle: 'Tiroidektomi (Hasta Ç.E.)',
    patientTag: 'Hasta Ç.E. · Endokrin Cerrahisi',
    linkedModuleId: 'sunum-tiroid',
    linkedLectureId: 'konu-tiroidektomi',
    caseVignette:
      'Total tiroidektomi operasyonu geçiren hasta Ç.E. postoperatif 6. saatte boyunda ani dolgunluk, sıkışma hissi, inspiratuar stridor ve huzursuzluk tariflemektedir. Postoperatif 36. saatte ise dudak çevresinde ve parmak uçlarında uyuşma, karıncalanma (parestezi) ile karpopedal spazm gelişmiştir.',
    keyExamFocus: [
      'Boyun hematomu / hava yolu obstrüksiyonu ve yatak başı acil malzemeleri (trakeostomi seti, sütür açma seti)',
      'Post-op hipokalsemi (24–72 saat), Chvostek & Trousseau bulguları ve İV Kalsiyum Glukonat',
      'Rekürren laringeal sinir (RLN) hasarı izlemi ve boyun destekli Semi-Fowler pozisyonu',
      'Pre-op 14’lü ilaç ve bitkisel ürün kesilme kuralları (Aspirin, Varfarin, Ginkgo/Sarımsak/Ginseng)'
    ],
    questions: [
      {
        id: 'kls-w2-q1',
        code: 'KLS-H2-01',
        focus: 'acil_mudahale',
        focusLabel: 'Acil Post-Op Komplikasyon',
        points: 35,
        title: 'Post-Op 6. Saatte Gelişen Boyun Hematomu ve Hava Yolu Acil Yönetimi',
        questionPrompt:
          'Hasta Ç.E.’de postoperatif 6. saatte gelişen boyunda dolgunluk, sıkışma hissi ve inspiratuar stridor hangi hayatı tehdit eden komplikasyonu gösterir? Yatak başında mutlaka hazır bulundurulması gereken malzemeleri ve dakika-dakika acil hemşirelik girişimlerini yazınız.',
        modelAnswer: [
          '1. Komplikasyon Tanısı: İnsizyon altında arteriyel/venöz kanamaya bağlı "Boyun Hematomu ve Akut Trakeal Bası / Hava Yolu Obstrüksiyonu" gelişmiştir. İlk 24 saatte en ölümcül tiroidektomi acilidir.',
          '2. Yatak Başında Hazır Bulundurulması Gereken Acil Malzemeler: Steril trakeostomi seti, sütür/klips açma seti, oksijen kaynağı ve maske, aspirasyon sistemi (vakum + kateter), ambu (balon-valf-maske) ve İV Kalsiyum Glukonat ampulü.',
          '3. İlk Fiziksel Değerlendirme: Hemşire hastanın yalnızca ön pansumanına değil, yerçekimiyle kan arkaya akabileceği için ense ve boyun arka bölgesine de (ıslaklık/kanama açısından) bakar; solunum hızı, SpO2, stridor, siyanoz ve dren miktarını değerlendirir.',
          '4. Acil Hemşirelik Girişimleri: Derhal cerraha/mavi kod ekibine haber verilir. Hasta Semi-Fowler (30–45°) pozisyonuna alınarak baş ve boyun nötral hatta yastıklarla desteklenir (hiperekstansiyon ve fleksiyon önlenir). Yüksek akımlı O2 başlatılır, damar yolu açıklığı korunur.',
          '5. Hayati Müdahale: Solunum arresti veya ağır obstrüksiyon gelişir ve cerrah henüz ulaşmamışsa, hekim direktifi/kurum protokolü doğrultusunda cilt sütürleri/klipsleri açılarak hematomun trakea üzerindeki basısı acilen boşaltılır ve acil entübasyon/trakeostomi için hazırlık yapılır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Komplikasyonu boyun hematomu / trakeal bası olarak doğru adlandırma', points: 6 },
          { id: 'r2', label: 'Yatak başı acil malzemelerini (trakeostomi seti, sütür açma seti, O2, aspiratör, ambu) eksiksiz sayma', points: 9 },
          { id: 'r3', label: 'Sadece ön pansuman değil, boyun arkası ve ensenin kanama açısından kontrol edilmesini yazma', points: 7 },
          { id: 'r4', label: 'Semi-Fowler nötral boyun pozisyonu, O2 desteği, acil hekim bildirimi ve gerekirse sütür açma/dekompresyonu yazma', points: 13 }
        ],
        examPitfall:
          'Kanamanın yerçekimiyle enseden/boyun arkasından sızabileceğini yazmamak ve yatak başı trakeostomi + sütür açma setini unutmak en sık puan kaybıdır.'
      },
      {
        id: 'kls-w2-q2',
        code: 'KLS-H2-02',
        focus: 'vaka_analizi',
        focusLabel: 'Hipokalsemi & Sinir İzlemi',
        points: 35,
        title: 'Post-Op 36. Saat Hipokalsemi (Tetani) ve Rekürren Laringeal Sinir Değerlendirmesi',
        questionPrompt:
          'Hasta Ç.E.’de post-op 36. saatte ortaya çıkan ağız çevresi uyuşma ve karpopedal spazmın nedenini, yatak başında uygulanan 2 spesifik klinik testi, acil ilaç tedavisini ve ses kısıklığı açısından sinir izlemini açıklayınız.',
        modelAnswer: [
          '1. Patofizyoloji: Ameliyat sırasında paratiroid bezlerinin istemeden çıkarılması, zedelenmesi veya kanlanmasının bozulmasına bağlı geçici/kalıcı hipoparatiroidizm ve "Hipokalsemi (Tetani)" gelişmiştir (tipik pencere: post-op 24–72. saatler).',
          '2. Chvostek Bulgusu: Kulağın hemen önünden geçen fasiyal sinir trasesine (zigomatik ark altı) parmakla hafifçe vurulduğunda aynı taraf ağız köşesi, dudak ve yanak kaslarında seğirme/kasılma görülmesidir.',
          '3. Trousseau Bulgusu: Tansiyon aleti manşonunun sistolik kan basıncının ~20 mmHg üzerine şişirilip 3 dakika bekletilmesiyle el bileği ve parmaklarda fleksiyon, başparmakta adduksiyon (ebe eli / karpopedal spazm) oluşmasıdır; hipokalsemi için Chvostek’ten daha spesifiktir.',
          '4. Acil Farmakolojik Tedavi ve İzlem: Serum total/iyonize kalsiyum (normal: 8.5–10.5 mg/dL) acilen istenir. Hekim istemiyle %10 Kalsiyum Glukonat YAVAŞ İV infüzyonla (bradikardi, aritmi ve ekstravazasyon nekrozu riski nedeniyle EKG monitörizasyonu altında, ayrı damar yolundan) uygulanır; laringospazm açısından hava yolu izlenir.',
          '5. Rekürren Laringeal Sinir (RLN) İzlemi: Hasta uyandıktan sonra her 2 saatte bir kısa kelimeler söyletilerek (boğazı zorlamadan) ses kalitesi değerlendirilir. Tek taraflı hasarda ses kısıklığı/zayıf ses, çift taraflı hasarda akut stridor ve hava yolu tıkanıklığı görülür.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Paratiroid hasarına bağlı hipokalsemi / tetani mekanizmasını ve 24–72 saat pik zamanını yazma', points: 7 },
          { id: 'r2', label: 'Chvostek bulgusunun yapılışını ve pozitif sonucunu doğru tanımlama', points: 7 },
          { id: 'r3', label: 'Trousseau bulgusunun yapılışını (sistolik +20 mmHg, 3 dk, karpopedal spazm) doğru tanımlama', points: 8 },
          { id: 'r4', label: 'Yavaş İV %10 Kalsiyum Glukonat + EKG monitörizasyonu/ekstravazasyon güvenliğini yazma', points: 7 },
          { id: 'r5', label: 'Rekürren laringeal sinir değerlendirmesi (ses kısıklığı vs bilateral stridor) ekleme', points: 6 }
        ],
        examPitfall:
          'İV Kalsiyum Glukonatı "hızlı puşe yapılır" yazmak ağır hatadır; mutlaka yavaş İV infüzyon ve kardiyak monitörizasyon şartı belirtilmelidir.'
      },
      {
        id: 'kls-w2-q3',
        code: 'KLS-H2-03',
        focus: 'ilac_guvenlik',
        focusLabel: 'Pre-Op İlaç & Taburculuk',
        points: 30,
        title: 'Pre-Op İlaç/Bitkisel Ürün Kesilmesi ve Tiroidektomi Sonrası Taburculuk Eğitimi',
        questionPrompt:
          'Tiroidektomi gibi vaskülaritesi yüksek bir ameliyat öncesinde kesilmesi gereken başlıca ilaç ve bitkisel ürün gruplarını süreleriyle yazınız. Hasta Ç.E.’ye taburculukta verilecek boyun egzersizi, ilaç (Levotiroksin) ve acil başvuru eğitimini maddelendiriniz.',
        modelAnswer: [
          '1. Pre-Op Kanama Riskli İlaçlar ve Kesilme Süreleri: Aspirin ve Klopidogrel (Plavix) genellikle 5–7 gün önce; Varfarin (Coumadin) 5 gün önce (INR <1.5 hedefiyle, gerekirse LMWH köprüleme ile); NSAİİ’ler yarı ömrüne göre 2–3 gün önce kesilir.',
          '2. Pre-Op Bitkisel Ürünler (4G Kuralı): Sarımsak (Garlic), Ginkgo biloba, Ginseng, Zencefil (Ginger) ve E vitamini / balık yağı trombosit agregasyonunu bozup ameliyat kanamasını artırdığı için operasyondan en az 7–14 gün önce kesilir.',
          '3. Devam Edilmesi Gereken İlaçlar: Beta-blokerler, antihipertansifler (ACEİ/ARB genellikle ameliyat sabahı kesilir, beta-bloker devam eder) ve antitiroid/tiroid ilaçları ameliyat sabahı az bir yudum suyla hekim onayıyla sürdürülür.',
          '4. Levotiroksin (Ömür Boyu Replasman) Eğitimi: Total tiroidektomi sonrası levotiroksin her sabah aç karnına, kahvaltıdan en az 30–60 dakika önce tek başına su ile alınır; kalsiyum, demir veya antiasitlerle arasına en az 4 saat konulur.',
          '5. Boyun Koruma ve Acil Başvuru Belirtileri: İlk günlerde yataktan kalkarken ellerle ense arkasından destek verilir; hekim onayıyla nazik boyun fleksiyon/rotasyon egzersizlerine geçilir. Ağız çevresi uyuşma, kas spazmı, boyunda şişlik, nefes darlığı, ateş (>38 °C) veya yara akıntısında acile başvurulur.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Antitrombotik/antikoagülan kesilme sürelerini (Aspirin/Klopidogrel 5–7 gün, Varfarin 5 gün/INR) yazma', points: 8 },
          { id: 'r2', label: 'Bitkisel ürünlerin (Ginkgo, Sarımsak, Ginseng, Zencefil) 7–14 gün önce kesilmesi gerektiğini yazma', points: 7 },
          { id: 'r3', label: 'Levotiroksin kullanım kurallarını (sabah aç, 30–60 dk önce, Ca/demir ile 4 saat ara) belirtme', points: 8 },
          { id: 'r4', label: 'Ense destekli kalkma, nazik boyun egzersizi ve hipokalsemi/enfeksiyon/solunum acil başvuru bulgularını yazma', points: 7 }
        ],
        examPitfall:
          'Levotiroksinin kalsiyum preparatlarıyla aynı anda alındığında emiliminin belirgin azaldığı (en az 4 saat ara) detayını yazmak tam puan farkı yaratır.'
      }
    ]
  },
  {
    id: 'klasik-h3-kdh-eras',
    weekNumber: 3,
    weekLabel: '3. Hafta',
    dateLabel: '01.10.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'KDH, ERAS & PACU',
    title: 'Kanıta Dayalı Hemşirelik (KDH), ERAS Protokolü ve PACU/Aldrete Vakası',
    shortTitle: 'KDH, ERAS & Aldrete',
    patientTag: 'Perioperatif KDH & PACU Senaryosu',
    linkedModuleId: 'sunum-kdh',
    linkedLectureId: 'konu-ameliyathane-kdh',
    caseVignette:
      'Elektif laparoskopik kolon cerrahisi planlanan 62 yaşındaki hastaya ameliyat gecesi saat 24:00’ten itibaren tamamen açlık uygulanması istenmiştir. Ameliyat sonrası derlenme ünitesine (PACU) alınan hastada SpO2 %91 (oda havasında), 2 ekstremitesini hareket ettirebiliyor, sesli uyaranla uyanıyor, kan basıncı pre-op değerin %25 altında ve yüzeyel solunumu mevcuttur.',
    keyExamFocus: [
      'PICO soru kurulumu ve Kanıt Piramidi (Sistematik derleme/Meta-analiz -> RKÇ -> Kohort -> Olgu kontrol -> Uzman görüşü)',
      'ERAS protokolü pre-op açlık (2 saat berrak sıvı / 6 saat katı), karbonhidrat yükleme ve erken mobilizasyon',
      'Modifiye Aldrete Skoru 5 parametresi (0–10 puan, taburculuk eşiği ≥9)',
      'PACU erken post-op komplikasyonları (solunum depresyonu, hipotansiyon, bulantı-kusma)'
    ],
    questions: [
      {
        id: 'kls-w3-q1',
        code: 'KLS-H3-01',
        focus: 'kanita_dayali',
        focusLabel: 'Kanıta Dayalı Uygulama & PICO',
        points: 35,
        title: 'KDH 5 Adımı, PICO Kurulumu ve Kanıt Piramidi Hiyerarşisi',
        questionPrompt:
          'Bu hastada geleneksel "gece yarısından sonra tam açlık" uygulaması ile ERAS berrak sıvı/karbonhidrat protokolünü karşılaştıran bir PICO sorusu oluşturunuz. Kanıta Dayalı Hemşireliğin 5 aşamasını ve Kanıt Piramidini en yüksek düzeyden en düşüğe doğru sıralayınız.',
        modelAnswer: [
          '1. PICO Bileşenleri: P (Patient/Population): Elektif kolorektal cerrahi geçirecek erişkin hastalar; I (Intervention): Ameliyattan 2 saat öncesine kadar berrak karbonhidratlı sıvı verilmesi (ERAS); C (Comparison): Gece yarısından itibaren tam açlık (NPO) uygulanması; O (Outcome): Postoperatif insülin direnci, bulantı-kusma, açlık/susuzluk hissi ve hastanede kalış süresi.',
          '2. KDH 5 Aşaması: (1) Klinik sorunun PICO formatında sorulması, (2) En güncel ve güçlü kanıtların sistematik taranması, (3) Kanıtların geçerlik, güvenirlik ve klinik önem açısından eleştirel değerlendirilmesi, (4) Kanıtların klinik uzmanlık ve hasta tercihleriyle bütünleştirilerek uygulanması, (5) Uygulama sonuçlarının değerlendirilmesi ve yaygınlaştırılması.',
          '3. Kanıt Piramidi (Yukarıdan Aşağıya): Düzey 1: Sistematik derlemeler ve meta-analizler (RKÇ’lerin sentezi); Düzey 2: İyi tasarlanmış Randomize Kontrollü Çalışmalar (RKÇ); Düzey 3: Randomize olmayan kontrollü (yarı deneysel) çalışmalar; Düzey 4: Kohort ve vaka-kontrol çalışmaları; Düzey 5: Tanımlayıcı/kalitatif çalışmaların sistematik derlemeleri; Düzey 6: Tek tanımlayıcı/kalitatif çalışma; Düzey 7: Uzman komite raporları ve otorite görüşleri.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'P, I, C, O bileşenlerinin tamamını vaka bağlamında doğru ve eksiksiz yazma', points: 12 },
          { id: 'r2', label: 'KDH’nin 5 aşamasını doğru sırayla açıklama', points: 11 },
          { id: 'r3', label: 'Kanıt piramidini en üstte Sistematik Derleme/Meta-Analiz ve RKÇ, en altta Uzman Görüşü olacak şekilde sıralama', points: 12 }
        ],
        examPitfall:
          'KDH’nin yalnızca literatür okumak olmadığını; 4. adımda "bilimsel kanıt + klinik uzmanlık + hasta tercihleri" üçlüsünün birleştiğini belirtmek şarttır.'
      },
      {
        id: 'kls-w3-q2',
        code: 'KLS-H3-02',
        focus: 'kanita_dayali',
        focusLabel: 'ERAS Protokolü',
        points: 30,
        title: 'ERAS Protokolünün Pre-Op, İntra-Op ve Post-Op Temel Bileşenleri',
        questionPrompt:
          'Cerrahi Sonrası Hızlandırılmış İyileşme (ERAS) protokolüne göre bu hastanın (a) preoperatif açlık ve hazırlık, (b) intraoperatif sıvı/ısı/anestezi yönetimi ve (c) postoperatif erken beslenme, mobilizasyon ve kateter yönetimi kurallarını fizyolojik gerekçeleriyle açıklayınız.',
        modelAnswer: [
          '1. Preoperatif ERAS Kuralları: Rutin uzun açlık terk edilir; ameliyattan 6 saat öncesine kadar hafif katı gıda, 2 saat öncesine kadar berrak sıvı / oral karbonhidratlı içecek (400 mL) verilir. Gerekçe: Cerrahi stres yanıtını, post-op insülin direncini, protein katabolizmasını ve anksiyeteyi azaltır. Rutin mekanik bağırsak temizliği önerilmez.',
          '2. İntraoperatif ERAS Kuralları: Kısa etkili anestezikler ve opioid-koruyucu multimodal analjezi (epidural/TAP blok + parasetamol/NSAİİ) tercih edilir. Hedefe yönelik dengeli sıvı tedavisi uygulanır (aşırı sıvı yükü bağırsak ödemi ve ileus yapar). Aktif ısıtma ile normotermi (>36 °C) korunur ve rutin nazogastrik sonda/dren kullanımından kaçınılır.',
          '3. Postoperatif ERAS Kuralları: Post-op ilk saatlerde oral sıvı/erken beslenmeye başlanır ve sakız çiğneme gibi bağırsak motilitesini destekleyen uygulamalar yapılır. İlk 24 saat içinde erken mobilizasyon sağlanır (DVT, pnömoni ve kas kaybını önler). Üriner kateter mümkün olan en kısa sürede (genellikle 24 saat içinde) çekilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: '2 saat berrak sıvı / 6 saat katı kuralını ve insülin direnci azaltma gerekçesini doğru yazma', points: 10 },
          { id: 'r2', label: 'Multimodal/opioid-koruyucu analjezi, hedefe yönelik sıvı ve normotermi (>36 °C) kurallarını belirtme', points: 10 },
          { id: 'r3', label: 'Erken oral beslenme, erken mobilizasyon ve rutin NG/dren/Foley kateterden kaçınma/erken çekimi yazma', points: 10 }
        ],
        examPitfall:
          '"2 saat katı, 6 saat sıvı" şeklinde saatleri ters yazmak sık yapılan hatadır: doğru kural 2 saat berrak sıvı, 6 saat katı gıdadır.'
      },
      {
        id: 'kls-w3-q3',
        code: 'KLS-H3-03',
        focus: 'vaka_analizi',
        focusLabel: 'PACU & Modifiye Aldrete Skoru',
        points: 35,
        title: 'Modifiye Aldrete Skorlaması Hesabı ve PACU Taburculuk Kararı',
        questionPrompt:
          'Vaka metnindeki PACU bulgularına göre hastanın Modifiye Aldrete Skorunu 5 parametrenin her birine puan vererek hesaplayınız. Bu hastanın servise transfer edilip edilemeyeceğini gerekçesiyle belirtip öncelikli hemşirelik girişimlerini yazınız.',
        modelAnswer: [
          '1. Modifiye Aldrete Skor Hesabı (Her parametre 0–2 puan, toplam 0–10 puan): (a) Aktivite: 2 ekstremiteyi hareket ettirebiliyor = 1 puan; (b) Solunum: Yüzeyel/kısıtlı solunum = 1 puan; (c) Dolaşım: Kan basıncı pre-op değerden %20–50 sapmış (%25 düşük) = 1 puan; (d) Bilinç: Sesli uyaranla uyanıyor = 1 puan; (e) Oksijen Satürasyonu: Oda havasında SpO2 %91 (O2 ile >%90 koruma / <%92 oda havası) = 1 puan.',
          '2. Toplam Skor ve Transfer Kararı: Hastanın toplam Modifiye Aldrete Skoru 5/10’dur. Servise güvenli transfer için skorun en az ≥9/10 (ve hiçbir parametrenin 0 olmaması) gerekir. Bu nedenle hasta KESİNLİKLE servise transfer edilmemeli, PACU’da yakın izlem sürdürülmelidir.',
          '3. Öncelikli Hemşirelik Girişimleri: (a) Hava yolu açıklığı sağlanır, baş hafif ekstansiyona/yan pozisyona alınır ve hekim istemiyle maske/nazal kanül ile O2 desteği başlatılır; derin solunum ve öksürme teşvik edilir.',
          '4. (b) Hipotansiyonun nedeni (hipovolemi, cerrahi kanama, rezidüel anestezik etki) araştırılır; insizyon/dren kontrolü yapılır, İV kristaloid desteği ve 15 dakikada bir vital bulgu takibi sürdürülür. (c) Rezidüel opioid veya kas gevşetici etkisi varsa hekimle antidot (Nalokson / Sugammadeks) gereksinimi değerlendirilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Modifiye Aldrete’nin 5 parametresini (Aktivite, Solunum, Dolaşım, Bilinç, SpO2) doğru adlandırma', points: 10 },
          { id: 'r2', label: 'Vaka verilerine göre her parametreye 1’er puan verip toplam 5/10 skorunu doğru hesaplama', points: 10 },
          { id: 'r3', label: 'Taburculuk eşiğinin ≥9 olduğunu ve bu hastanın servise gönderilemeyeceğini net belirtme', points: 6 },
          { id: 'r4', label: 'Oksijenizasyon, kanama/hipotansiyon araştırması, vital takip ve rezidüel ilaç/antidot kontrolünü yazma', points: 9 }
        ],
        examPitfall:
          'Aldrete skorunun eski versiyonundaki "Renk" parametresi yerine Modifiye Aldrete’de "O2 Satürasyonu (SpO2)" yer alır; bunu doğru yazmak puan kazandırır.'
      }
    ]
  },
  {
    id: 'klasik-h4-gogus-vats',
    weekNumber: 4,
    weekLabel: '4. Hafta',
    dateLabel: '08.10.2026',
    examPeriod: 'vize',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Göğüs Cerrahisi',
    title: 'Göğüs Cerrahisi / VATS Lobektomi Vakası — Hasta A.G.S.',
    shortTitle: 'Göğüs / VATS (Hasta A.G.S.)',
    patientTag: 'Hasta A.G.S. · Göğüs Cerrahisi',
    linkedModuleId: 'sunum-gogus',
    linkedLectureId: 'konu-gogus-cerrahisi',
    caseVignette:
      'Sağ akciğer üst lob kitlesi nedeniyle VATS lobektomi yapılan hasta A.G.S.’nin sağ hemitoraksında kapalı su altı göğüs drenaj sistemi mevcuttur. Postoperatif 4. saatte drenaj şişesinde 1 saat içinde 160 mL parlak kırmızı kanama ve su altı haznesinde inspirasyon-ekspirasyonda şiddetli sürekli hava kabarcıklanması fark edilmiştir. Hasta mobilize olurken göğüs tüpünün yerinden çıkma riski de değerlendirilmektedir.',
    keyExamFocus: [
      'Kapalı su altı göğüs drenajı 3 haznesi, osilasyon (fluktuasyon) vs sürekli hava kaçağı yorumu',
      'Göğüs tüpü çıkarsa 3 tarafı bantlı steril gazlı bez (tüp koparsa steril suya daldırma)',
      'Post-op kanama alarm eşiği (>100 mL/saat veya >150–200 mL/saat parlak kırmızı drenaj)',
      'Klempleme yasağı (tansiyon pnömotoraks riski), 45° Semi-Fowler ve insentif spirometri (triflo)'
    ],
    questions: [
      {
        id: 'kls-w4-q1',
        code: 'KLS-H4-01',
        focus: 'vaka_analizi',
        focusLabel: 'Göğüs Drenajı Analizi',
        points: 35,
        title: 'Su Altı Göğüs Drenajında Fluktuasyon, Sürekli Hava Kaçağı ve Hemoraji Alarmı',
        questionPrompt:
          'Hasta A.G.S.’de 1 saatte 160 mL parlak kırmızı drenaj ve su altı haznesinde sürekli şiddetli hava kabarcıklanması neyi ifade eder? Normal osilasyon (fluktuasyon) ile patolojik sürekli kabarcıklanmayı ayırt edip acil hemşirelik girişimlerini yazınız.',
        modelAnswer: [
          '1. Hemoraji Alarmı Yorumu: Post-op ilk saatlerde göğüs drenajının >100 mL/saat (özellikle >150–200 mL/saat) parlak kırmızı ve sıcak olması aktif intratorasik kanama (hemotoraks) alarmıdır; 160 mL/saat bulgusu acil cerrahi bildirim gerektirir.',
          '2. Fluktuasyon (Osilasyon) vs Sürekli Kabarcıklanma: Su altı sütununda solunumla sıvı seviyesinin yukarı-aşağı inip çıkması (fluktuasyon) sistemin açık ve çalıştığını gösteren NORMAL bulgudur (akciğer tam ekspanse olunca veya tüp tıkanınca durur). Buna karşın su altı haznesinde ŞİDDETLİ VE SÜREKLİ hava kabarcıklanması sistemde bağlantı kaçağı veya bronkoplevral fistül/parankimal hava kaçağı olduğunu gösterir.',
          '3. Hemşirelik Müdahalesi — Kanama İçin: Cerraha derhal haber verilir; saatlik drenaj seviyesi kalemle işaretlenir, vital bulgular (taşikardi, hipotansiyon), hemoglobin/hematokrit ve solunum sesleri izlenir, damar yolu/kan hazırlığı kontrol edilir.',
          '4. Hemşirelik Müdahalesi — Hava Kaçağı İçin: Önce sistem bağlantıları (ek yerleri) kontrol edilir; tüp KESİNLİKLE rutin olarak klemplenmez (tansiyon pnömotoraks riski). Drenaj şişesi her zaman göğüs seviyesinin altında (yaklaşık 60–90 cm) dik tutulur ve borularda kıvrılma/bağımlı halka (loop) önlenir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: '160 mL/saat parlak kırmızı drenajı aktif kanama alarmı (>100–150 mL/saat) olarak doğru yorumlama', points: 9 },
          { id: 'r2', label: 'Normal solunumsal fluktuasyon ile patolojik sürekli hava kabarcıklanmasını net ayırt etme', points: 10 },
          { id: 'r3', label: 'Rutin klempleme yasağını ve tansiyon pnömotoraks gerekçesini yazma', points: 8 },
          { id: 'r4', label: 'Acil cerrah bildirimi, şişenin göğüs seviyesi altında tutulması, vital/Hgb izlemi ve bağlantı kontrolünü yazma', points: 8 }
        ],
        examPitfall:
          'Sürekli hava kaçağı gördüğünde "tüpü klemplerim" yazmak en büyük sınav tuzağıdır; hava kaçağı varken klempleme tansiyon pnömotoraksa yol açarak hastayı öldürebilir.'
      },
      {
        id: 'kls-w4-q2',
        code: 'KLS-H4-02',
        focus: 'acil_mudahale',
        focusLabel: 'Göğüs Tüpü Acil Senaryoları',
        points: 35,
        title: 'Göğüs Tüpünün Yerinden Çıkması vs Sistemden Ayrılması Acil Müdahalesi',
        questionPrompt:
          'Hasta A.G.S.’nin mobilizasyonu sırasında (a) göğüs tüpünün göğüs duvarından tamamen çıkması ile (b) göğüs tüpünün drenaj şişesi bağlantısından ayrılması durumlarında uygulanacak iki farklı acil hemşirelik müdahalesini gerekçeleriyle karşılaştırınız.',
        modelAnswer: [
          '1. Durum A — Göğüs Tüpü Göğüs Duvarından Tamamen Çıkarsa: Açılan toraks deliğinden içeri atmosferik hava girmesini önlemek için yara yeri derhal steril vazelinli/steril gazlı bez ile kapatılır ve gazlı bezin YALNIZCA 3 KENARI bantlanır (4. kenar açık bırakılır).',
          '2. 3 Tarafı Bantlama Gerekçesi: Tek yönlü valf (flutter-valve) mekanizması oluşturur; hasta nefes alırken gazlı bez yara üzerine yapışıp hava girişini engeller, nefes verirken açık kalan 4. kenardan plevradaki havanın dışarı çıkmasına izin vererek tansiyon pnömotoraksı önler.',
          '3. Durum B — Tüp Göğüste Kalıp Şişe Bağlantısından Ayrılırsa (veya Şişe Kırılırsa): Hastadan gelen tüpün açık ucu kontamine olmadan derhal yaklaşık 2–3 cm derinliğinde STERİL SU (veya serum fizyolojik) dolu şişeye daldırılarak geçici su altı kapalı drenajı oluşturulur; yeni steril drenaj seti hızla hazırlanır.',
          '4. Ortak Acil Takip: Her iki durumda da hasta sakinleştirilir, Semi-Fowler pozisyonuna alınır, O2 satürasyonu, solunum sıkıntısı, trakeal deviasyon (tansiyon pnömotoraks belirtisi) izlenir ve cerrah acilen bilgilendirilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Tüp tamamen çıkarsa 3 tarafı bantlı steril gazlı bez uygulamasını doğru yazma', points: 11 },
          { id: 'r2', label: 'Tek yönlü valf / tansiyon pnömotoraksı önleme fizyolojik gerekçesini açıklama', points: 8 },
          { id: 'r3', label: 'Tüp şişeden ayrılırsa ucunu 2–3 cm steril suya daldırma müdahalesini doğru yazma', points: 10 },
          { id: 'r4', label: 'Solunum/SpO2/trakeal deviasyon izlemi ve acil hekim bildirimini ekleme', points: 6 }
        ],
        examPitfall:
          'Tüp göğüsten çıktığında gazlı bezin 4 tarafını birden kapatmak tansiyon pnömotoraksa yol açar; "3 tarafı bantlı, 1 tarafı açık" ifadesi anahtar kelimedir.'
      },
      {
        id: 'kls-w4-q3',
        code: 'KLS-H4-03',
        focus: 'nanda_bakim_plani',
        focusLabel: 'NANDA Bakım Planı & Solunum Rehab.',
        points: 30,
        title: 'VATS Lobektomi Sonrası Solunum Fonksiyonu Bakım Planı ve Taburculuk',
        questionPrompt:
          'Hasta A.G.S. için "Etkisiz Solunum Örüntüsü / Gaz Değişiminde Bozulma" NANDA tanısına yönelik 5 temel hemşirelik girişimini (pozisyon, ağrı-analjezi zamanlaması, triflo, öksürme desteği, omuz egzersizi) ve göğüs tüpü çekilirken hastaya yaptırılacak manevrayı açıklayınız.',
        modelAnswer: [
          '1. Pozisyon ve Akciğer Ekspansiyonu: Hasta 30–45° Semi-Fowler pozisyonunda tutulur; yatarken lobektomi sonrası hekim aksini belirtmedikçe sağlam taraf veya sırtüstü pozisyonlar dönüşümlü kullanılır (pnömonektomiden farklı olarak lobektomide kalan lobun ekspansiyonu desteklenir).',
          '2. Ağrı Yönetimi ve Solunum Egzersizi Zamanlaması: İnsizyon ağrısı yüzeyel solunum ve atelektaziye yol açar. Analjezik (torakal epidural veya İV multimodal) uygulandıktan ~30 dakika sonra hastaya yastıkla insizyon bölgesini destekleyerek (splinting) derin solunum ve kontrollü öksürme yaptırılır.',
          '3. İnsentif Spirometri (Triflo): Uyanık olduğu saatlerde saatte 10 kez yavaş ve derin inspirasyonla (üfleyerek değil, içine çekerek) çalıştırılır; 3–5 saniye nefes tutturulur.',
          '4. Erken Mobilizasyon ve Omuz Egzersizi: Post-op erken saatlerde mobilize edilir; donuk omuz (frozen shoulder) gelişimini önlemek için ameliyat tarafı kola kademeli ROM (eklem açıklığı) egzersizleri öğretilir.',
          '5. Göğüs Tüpü Çekilirken Manevra: Akciğer grafisinde tam ekspansiyon ve 24 saat drenaj <100–150 mL/hava kaçağı yokluğu doğrulandıktan sonra tüp çekilirken hastaya derin nefes alıp tutması (Valsalva manevrası) söylenir; işlem sonrası hava sızdırmaz steril pansuman yapılır ve kontrol akciğer grafisi izlenir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Semi-Fowler pozisyonu ve yastıkla insizyon destekli (splinting) öksürme + analjezi zamanlamasını yazma', points: 8 },
          { id: 'r2', label: 'Triflo (insentif spirometri) kullanım tekniği (derin inspirasyon, saatte 10 kez) belirtme', points: 7 },
          { id: 'r3', label: 'Erken mobilizasyon ve ameliyat tarafı omuz ROM egzersizini ekleme', points: 6 },
          { id: 'r4', label: 'Göğüs tüpü çekilirken derin nefes tutma / Valsalva manevrası + hava sızdırmaz pansuman + kontrol grafi izlemini yazma', points: 9 }
        ],
        examPitfall:
          'Triflo cihazının üflenerek değil "derin nefes çekerek (inspirasyon)" kullanıldığını ve tüp çekilirken Valsalva manevrasını yazmak klasik puan anahtarıdır.'
      }
    ]
  },
  {
    id: 'klasik-h5-ortopedi-kirik',
    weekNumber: 5,
    weekLabel: '5. Hafta',
    dateLabel: '15.10.2026',
    examPeriod: 'vize',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    title: 'Kırık, Alçı, Traksiyon ve DEÜ 8 Parametreli NVT Vakası — Hasta S.S.',
    shortTitle: 'Kırık & NVT (Hasta S.S.)',
    patientTag: 'Hasta S.S. · Ortopedi & Travma',
    linkedModuleId: 'sunum-ortopedi',
    linkedLectureId: 'konu-kirik-travma',
    caseVignette:
      'Trafik kazası sonrası sol tibia-fibula ve femur şaft kırığı nedeniyle uzun bacak alçısı ve iskelet traksiyonu uygulanan hasta S.S., post-op 10. saatte İV opioid analjeziğe rağmen giderek şiddetlenen, parmakların pasif gerilmesiyle (ekstansiyon) dayanılmaz hale gelen ağrı ve parmaklarda uyuşma tariflemektedir. Post-op 36. saatte ise hastada ani taşipne, hipoksemi (SpO2 %86), konfüzyon ve boyun/ön göğüs duvarında noktasal peteşiler fark edilmiştir.',
    keyExamFocus: [
      'DEÜ Ortopedi 8 Parametreli NVT (Önal, Bilik ve ark. 2015) ve takip sıklığı (4sa x1sa -> 4sa x2sa -> 16sa x4sa -> 12sa)',
      'Akut Kompartman Sendromu (6P, en erken bulgu analjeziğe yanıtsız/pasif germede artan ağrı, elevasyon yasağı, alçı bivalve/fasyotomi)',
      'Yağ Embolisi Sendromu (FES) klasik triadı (solunum yetmezliği + nörolojik konfüzyon + göğüs/aksilla/konjonktiva peteşisi)',
      'İskelet traksiyonu kuralları (ağırlıklar serbest asılı, kesinlikle kaldırılmaz, pin dibi bakımı)'
    ],
    questions: [
      {
        id: 'kls-w5-q1',
        code: 'KLS-H5-01',
        focus: 'acil_mudahale',
        focusLabel: 'Kompartman Sendromu Acili',
        points: 35,
        title: 'Post-Op 10. Saatte Gelişen Akut Kompartman Sendromu ve Hemşirelik Yönetimi',
        questionPrompt:
          'Hasta S.S.’de post-op 10. saatte gelişen analjeziğe yanıtsız, pasif germe ile artan ağrı ve parestezi hangi ortopedik acili gösterir? 6P bulgularını yazınız ve bu durumda ekstremiteye NEDEN elevasyon ve soğuk uygulama yapılmaması gerektiğini açıklayarak acil müdahaleyi maddelendiriniz.',
        modelAnswer: [
          '1. Tanı: "Akut Kompartman Sendromu" gelişmiştir (kapalı fasyal kompartman içi basınç artarak kapiller perfüzyonu ve sinir-kas dolaşımını bozar; 4–6 saat içinde kalıcı kas nekrozu gelişebilir).',
          '2. 6P Bulguları: Pain (analjeziğe dirençli, pasif germede artan ağrı — EN ERKEN ve en güvenilir bulgu), Paresthesia (uyuşma/karıncalanma — erken sinir iskemisi), Pallor (solukluk), Poikilothermia (soğukluk), Paralysis (hareket kaybı — geç bulgu), Pulselessness (nabız kaybı — EN GEÇ bulgu; nabzın alınması kompartman sendromunu dışlamaz!).',
          '3. Elevasyon ve Soğuk Uygulama Yasağı: Ekstremiteyi kalp seviyesinin üzerine yükseltmek (elevasyon) arteriyel perfüzyon basıncını düşürerek doku iskemisini ağırlaştırır; bu nedenle ekstremite KALP SEVİYESİNDE (nötral) tutulur. Soğuk uygulama vazokonstriksiyon yaparak dolaşımı daha da bozacağı için KESİNLİKLE uygulanmaz.',
          '4. Acil Hemşirelik Girişimleri: Ortopedi hekimi acilen çağrılır. Alçı/sıkı elastik bandaj derhal gevşetilir veya alçı ikiye kesilerek (bivalve) bası azaltılır. Hasta acil cerrahi "Fasyotomi" için oral alımı kesilerek (NPO) hazırlanır; kompartman içi basınç (>30 mmHg alarm) ve 8 parametreli NVT sık izlenir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Akut Kompartman Sendromu tanısını ve en erken bulgunun analjeziğe dirençli / pasif germede ağrı olduğunu yazma', points: 9 },
          { id: 'r2', label: '6P bulgularını eksiksiz sayma ve nabız kaybının geç bulgu olduğunu belirtme', points: 9 },
          { id: 'r3', label: 'Elevasyon (kalp seviyesinde tutma) ve buz/soğuk uygulama yasağının perfüzyon/vazokonstriksiyon gerekçesini açıklama', points: 9 },
          { id: 'r4', label: 'Alçı/bandaj gevşetme (bivalve), acil hekim bildirimi ve fasyotomi hazırlığını yazma', points: 8 }
        ],
        examPitfall:
          'Klasik sınavda "ekstremiteyi eleve edip buz koyarım" yazmak bu soruda doğrudan sıfır/eksi puan sebebidir; kompartman şüphesinde ekstremite KALP SEVİYESİNDE tutulur ve buz KONULMAZ.'
      },
      {
        id: 'kls-w5-q2',
        code: 'KLS-H5-02',
        focus: 'vaka_analizi',
        focusLabel: 'DEÜ 8 Parametreli NVT',
        points: 35,
        title: 'DEÜ Ortopedi 8 Parametreli Nörovasküler Takip (NVT) ve İzlem Sıklığı',
        questionPrompt:
          'DEÜ Ortopedi protokolüne (Önal, Bilik ve ark.) göre Nörovasküler Takibin (NVT) ilk 24 saat ve sonrasındaki izlem sıklığını yazınız. 8 NVT parametresini sayarak arteriyel yetmezlik, venöz staz ve periferik sinir basısını birbirinden nasıl ayırt edeceğinizi açıklayınız.',
        modelAnswer: [
          '1. DEÜ Kanıta Dayalı NVT Sıklığı: Post-op ilk 4 saat SAATTE BİR (1 saatte bir) -> Sonraki 4 saat 2 SAATTE BİR -> İlk 24 saatin kalan 16 saatinde 4 SAATTE BİR -> 24 saatten sonra 12 SAATTE BİR izlenir (sorun yoksa 5. günde sonlandırılır).',
          '2. 8 NVT Parametresi (Sağlam ekstremite ile karşılaştırmalı): (1) Ağrı, (2) Renk, (3) Isı (sıcaklık), (4) Ödem, (5) Kapiller Dolum Zamanı (KDZ, normal <2–3 sn), (6) Nabız (dorsalis pedis / tibialis posterior), (7) Duyu (parestezi / 1.-2. parmak arası peroneal sinir), (8) Hareket (ayak bileği dorsifleksiyonu/plantarfleksiyonu ve parmak hareketi).',
          '3. Arteriyel Yetmezlik Bulguları: Ekstremite SOLUK ve SOĞUKTUR, kapiller dolum >3 sn gecikmiştir, distal nabız zayıflamış veya alınamamaktadır.',
          '4. Venöz Staz / Tıkanıklık Bulguları: Ekstremite SİYANOTİK/MORUMSU ve ILIK/ÖDEMLİDİR; dolgunluk ve gerginlik belirgindir.',
          '5. Sinir Basısı / Hasarı Bulguları: Parmaklarda uyuşma/karıncalanma (parestezi) ve aktif hareket kaybı gelişir; özellikle fibula başı basısında peroneal sinir etkilenir ve "düşük ayak" (ayak dorsifleksiyon kaybı) ortaya çıkar.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'DEÜ NVT zaman çizelgesini (ilk 4 sa: 1 sa, sonraki 4 sa: 2 sa, kalan 16 sa: 4 sa, >24 sa: 12 sa) doğru yazma', points: 10 },
          { id: 'r2', label: '8 NVT parametresinin tamamını eksiksiz sayma (sağlam tarafla kıyaslama vurgusuyla)', points: 10 },
          { id: 'r3', label: 'Arteriyel yetmezlik (soluk, soğuk, KDZ >3 sn, nabız yok) vs Venöz staz (mor/siyanotik, ödemli) ayrımını yazma', points: 9 },
          { id: 'r4', label: 'Sinir hasarı (parestezi, peroneal sinir -> düşük ayak / dorsifleksiyon kaybı) bulgusunu belirtme', points: 6 }
        ],
        examPitfall:
          'NVT parametrelerini 5–6 tane sayıp bırakmak yerine DEÜ’nün tam 8 parametresini (Ağrı, Renk, Isı, Ödem, KDZ, Nabız, Duyu, Hareket) ve 1–2–4–12 saatlik frekansı birlikte yazmak gerekir.'
      },
      {
        id: 'kls-w5-q3',
        code: 'KLS-H5-03',
        focus: 'acil_mudahale',
        focusLabel: 'Yağ Embolisi & Traksiyon Bakımı',
        points: 30,
        title: 'Post-Op 36. Saat Yağ Embolisi Sendromu (FES) ve İskelet Traksiyonu Kuralları',
        questionPrompt:
          'Hasta S.S.’de post-op 36. saatte gelişen taşipne, hipoksemi, konfüzyon ve ön göğüs/boyun peteşilerinin tanısını ve acil bakımını yazınız. Ayrıca iskelet traksiyonundaki hastada uyulması gereken 4 temel traksiyon bakım kuralını belirtiniz.',
        modelAnswer: [
          '1. Tanı — Yağ Embolisi Sendromu (FES): Uzun kemik (özellikle femur/tibia) ve pelvis kırıklarından sonraki ilk 24–72 saatte kemik iliğindeki yağ globüllerinin dolaşıma geçip akciğer ve beyin kapillerlerini tıkamasıyla gelişir.',
          '2. Klasik Triad ve Acil Bakım: (a) Akut solunum yetmezliği (taşipne, dispne, hipoksemi), (b) Nörolojik bozulma (huzursuzluk, konfüzyon, bilinç değişikliği), (c) Ön göğüs duvarı, boyun, aksilla ve konjonktivada peteşiyel döküntü. Acil bakım: Yüksek akımlı O2 (gerekirse entübasyon/mekanik ventilasyon), hastayı minimum hareket ettirme (kırığın erken stabilizasyonu), İV sıvı/hemodinamik destek ve hekime acil bildirim.',
          '3. İskelet Traksiyonu 4 Temel Kuralı: (a) Ağırlıklar yerden yüksekte, yatağa veya zemine değmeden SERBESTÇE asılı olmalıdır. (b) İpler makara oluklarından düzgün geçmeli, düğümler makaraya takılmamalıdır.',
          '4. (c) Hekim istemi olmadan ağırlıklar KESİNLİKLE çıkarılmaz, azaltılmaz veya hastayı çekerken elde tutulup kaldırılmaz (kas spazmı ve kırık deplasmanına yol açar). (d) Pin (çivi) giriş yerleri enfeksiyon (kızarıklık, pürülan akıntı, gevşeme) açısından izlenir ve kurum protokolüne göre steril pin dibi bakımı yapılır; hasta vücut ekseni (alignment) korunur.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Yağ Embolisi Sendromu (FES) tanısını ve 24–72 saat uzun kemik kırığı ilişkisini yazma', points: 7 },
          { id: 'r2', label: 'FES klasik triadını (hipoksemi/solunum + nörolojik konfüzyon + göğüs/boyun/konjonktiva peteşisi) ve O2/stabilizasyon bakımını yazma', points: 9 },
          { id: 'r3', label: 'Traksiyon ağırlıklarının serbest asılı kalması ve izinsiz kaldırılmaması kuralını yazma', points: 8 },
          { id: 'r4', label: 'Makara/ip ekseni ve steril pin dibi enfeksiyon bakımını belirtme', points: 6 }
        ],
        examPitfall:
          'Hastayı yatağın yukarısına çekerken traksiyon ağırlıklarını geçici olarak kaldırmak kesinlikle yanlıştır; traksiyon kuvveti kesintisiz sürdürülmelidir.'
      }
    ]
  },
  {
    id: 'klasik-h6-kabg',
    weekNumber: 6,
    weekLabel: '6. Hafta',
    dateLabel: '22.10.2026',
    examPeriod: 'vize',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kalp ve Damar Cerrahisi',
    title: 'Koroner Arter Bypass Greft (KABG) Vakası — Hasta Z.K.',
    shortTitle: 'KABG Vakası (Hasta Z.K.)',
    patientTag: 'Hasta Z.K. · Kalp Damar Cerrahisi',
    linkedModuleId: 'sunum-kardiyoloji',
    linkedLectureId: 'konu-kabg',
    caseVignette:
      'Üç damar koroner arter hastalığı nedeniyle kardiyopulmoner bypass (KPB) altında LİMA ve sol bacak safen ven grefti kullanılarak KABG yapılan hasta Z.K. postoperatif 5. saatte yoğun bakımda izlenmektedir. Saatlik 180 mL olan mediastinal drenajın aniden durduğu, hemen ardından kan basıncının 82/56 mmHg’ye düştüğü, nabzın 126/dk’ya çıktığı, boyun venlerinin dolgunlaştığı, kalp seslerinin derinden geldiği ve saatlik idrar çıkışının 18 mL’ye indiği gözlenmiştir.',
    keyExamFocus: [
      'Kardiyak Tamponad: Beck Triadı + drenajın aniden kesilmesi + acil perikardiyosentez/resternotomi',
      'KPB sonrası hemodinamik ve renal izlem (saatlik idrar <30 mL/saat alarmı, mediastinal drenaj >100–200 mL/saat)',
      'Safen ven grefti alınan bacak bakımı (elastik bandaj/varis çorabı, bacak elevasyonu, çaprazlama yasağı)',
      'Sternum koruma kuralları (6–8 hafta >2–5 kg kaldırmama, öksürürken yastıkla destekleme, araç kullanmama)'
    ],
    questions: [
      {
        id: 'kls-w6-q1',
        code: 'KLS-H6-01',
        focus: 'acil_mudahale',
        focusLabel: 'Kardiyak Tamponad Acili',
        points: 35,
        title: 'KABG Sonrası Kardiyak Tamponad (Beck Triadı) ve Acil Yönetimi',
        questionPrompt:
          'Hasta Z.K.’de mediastinal drenajın aniden durmasıyla birlikte gelişen klinik tablonun tanısını koyunuz. Beck Triadının 3 bileşenini ve ek destekleyici bulguları yazarak acil hemşirelik girişimlerini öncelik sırasıyla açıklayınız.',
        modelAnswer: [
          '1. Tanı: "Akut Kardiyak Tamponad" gelişmiştir. Mediastinal drenin pıhtıyla tıkanması sonucu perikard boşluğunda biriken kan kalbin diyastolik doluşunu engelleyerek kardiyak debiyi kritik düzeyde düşürmüştür.',
          '2. Beck Triadının 3 Bileşeni: (a) Arteriyel hipotansiyon (daralmış nabız basıncı ile birlikte), (b) Juguler venöz dolgunluk / CVP yükselmesi, (c) Derinden gelen / boğuk kalp sesleri.',
          '3. Destekleyici Klinik Bulgular: Daha önce bol gelen mediastinal drenajın aniden kesilmesi, refleks taşikardi, pulsus paradoksus (inspirasyonda sistolik KB’de >10 mmHg düşüş), oligüri (<30 mL/saat), soğuk terleme ve huzursuzluk.',
          '4. Acil Hemşirelik Girişimleri: Kalp damar cerrahı ve yoğun bakım hekimi ACİLEN çağrılır (yatak başı acil resternotomi / göğüs açma tepsisi ve perikardiyosentez hazırlığı yapılır). Drenaj hattında kıvrılma/bükülme olup olmadığı hızla kontrol edilir (ancak aşırı negatif basınç yaratacak agresif sağma/stripping yapılmaz).',
          '5. Hemodinamik Destek: Geniş damar yolundan hekim istemiyle İV sıvı/kan ürünleri (preload’u geçici korumak için) ve inotrop desteği hazırlanır; O2 desteği, sürekli EKG/invaziv arteriyel KB ve saatlik idrar izlemi sürdürülür.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Kardiyak Tamponad tanısını ve drenajın ani kesilmesi mekanizmasını doğru kurma', points: 8 },
          { id: 'r2', label: 'Beck Triadının 3 bileşenini (hipotansiyon, juguler venöz dolgunluk/yüksek CVP, derinden kalp sesleri) eksiksiz yazma', points: 10 },
          { id: 'r3', label: 'Ek bulguları (daralmış nabız basıncı, taşikardi, pulsus paradoksus, oligüri) belirtme', points: 6 },
          { id: 'r4', label: 'Acil cerrah bildirimi, resternotomi/perikardiyosentez hazırlığı, dren hattı açıklık kontrolü ve İV sıvı/monitörizasyonu yazma', points: 11 }
        ],
        examPitfall:
          'KABG sonrası bol gelen mediastinal drenajın aniden sıfırlanması "kanama durdu, iyileşti" demek değildir; aksine pıhtı tıkanması ve kardiyak tamponadın en tehlikeli habercisidir!'
      },
      {
        id: 'kls-w6-q2',
        code: 'KLS-H6-02',
        focus: 'vaka_analizi',
        focusLabel: 'KPB İzlemi & Düşük Debi',
        points: 35,
        title: 'Kardiyopulmoner Bypass Sonrası Böbrek Perfüzyonu, Elektrolit ve Aritmi Yönetimi',
        questionPrompt:
          'Hasta Z.K.’de saatlik idrar çıkışının 18 mL’ye düşmesinin klinik anlamını açıklayınız. KABG sonrası erken yoğun bakım izleminde takip edilmesi gereken (a) kritik drenaj eşiği, (b) potasyum (K+) hedefi ve aritmi riski, (c) nörolojik/ısı izlemini maddeler halinde yazınız.',
        modelAnswer: [
          '1. Oligüri Alarmı (<30 mL/saat): Erişkin kalp cerrahisi hastasında saatlik idrar çıkışı en az ≥30 mL/saat (0.5 mL/kg/saat) olmalıdır. 18 mL/saat çıkışı düşük kardiyak debiye, hipovolemiye, tamponada veya KPB kaynaklı akut böbrek hasarına (ABH) işaret eder; derhal hekime bildirilir ve BUN/kreatinin/sıvı dengesi değerlendirilir.',
          '2. Mediastinal Drenaj Alarm Eşiği: İlk saatlerde >100–200 mL/saat (veya 2 saat üst üste >150 mL/saat) kanama cerrahi re-eksplorasyon gerektirebilecek aktif hemoraji alarmıdır; protamin sülfat (heparin antagonisti) ve koagülasyon (ACT, aPTT, trombosit) izlenir.',
          '3. Elektrolit ve Aritmi İzlemi: KABG sonrası en sık görülen aritmi Atriyal Fibrilasyon (AF)’dur (özellikle post-op 2–4. günler). Ventriküler ve atriyal aritmileri önlemek için serum Potasyum (K+) düzeyi 4.0–4.5 mEq/L aralığında (yüksek-normal) ve Magnezyum (Mg2+) normal düzeyde tutulur; sürekli EKG ve epikardiyal pace telleri izlenir.',
          '4. Nörolojik ve Normotermi İzlemi: KPB sırasında mikroemboli veya hipoperfüzyon kaynaklı inme/deliryum riskine karşı uyanıklık, pupil ve ekstremite kuvveti (GKS) takip edilir. Hipotermi sonrası kontrollü yeniden ısıtma sırasında titremeden (oksijen tüketimini %300–400 artırır) ve rebound vazodilatasyon/hipotansiyondan kaçınılır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Saatlik idrar eşiğinin ≥30 mL/saat olduğunu ve 18 mL/saatin düşük debi/ABH alarmı olduğunu yazma', points: 9 },
          { id: 'r2', label: 'Mediastinal kanama alarm eşiğini (>100–200 mL/saat) ve heparin-protamin/koagülasyon takibini belirtme', points: 8 },
          { id: 'r3', label: 'Post-op AF riskini ve serum K+’un 4.0–4.5 mEq/L aralığında tutulması gerektiğini yazma', points: 10 },
          { id: 'r4', label: 'Nörolojik (inme/deliryum) izlem ve titreme/yeniden ısıtma yönetimini ekleme', points: 8 }
        ],
        examPitfall:
          'KABG hastasında potasyumu 3.5 mEq/L’de bırakmak yeterli değildir; miyokardiyal irritabiliteyi önlemek için hedef 4.0–4.5 mEq/L aralığıdır.'
      },
      {
        id: 'kls-w6-q3',
        code: 'KLS-H6-03',
        focus: 'taburculuk_egitimi',
        focusLabel: 'Sternum & Safen Ven Eğitimi',
        points: 30,
        title: 'KABG Taburculuk Eğitimi: Sternum Koruma, Safen Ven Bacağı ve Sekonder Korunma',
        questionPrompt:
          'Hasta Z.K.’ye taburculuk öncesinde (a) median sternotomi / sternum koruma kuralları, (b) safen ven grefti alınan sol bacak bakımı ve (c) kardiyak rehabilitasyon ile ilaç uyumu konularında kapsamlı taburculuk eğitimini maddelendiriniz.',
        modelAnswer: [
          '1. Sternum Koruma Kuralları (6–8 Hafta): Kemik kaynaması tamamlanana kadar 2–5 kg’dan ağır yük kaldırılmaz, itme/çekme yapılmaz ve kollarla yataktan destek alarak kalkılmaz. Öksürürken, hapşırırken veya gülerken göğse sarılan "kalp yastığı" ile sternum desteklenir. İlk 4–6 hafta araç kullanılmaz, yan yatış/ani kol germe hareketlerinden kaçınılır.',
          '2. Sternum Enfeksiyonu (Mediastinit) Uyarı Bulguları: Göğüs insizyonunda kızarıklık, ısı artışı, pürülan akıntı, ateş (>38 °C) veya sternumda tıkırtı/oynama hissi (dehissens) olursa derhal hastaneye başvurulur.',
          '3. Safen Ven Grefti Alınan Sol Bacak Bakımı: Venöz drenaj azaldığı için bacakta ödem gelişebilir. Otururken bacak elevasyonda (kalp seviyesine yakın) tutulur; uzun süre ayakta/oturur hareketsiz kalınmaz ve bacak bacak üstüne KESİNLİKLE atılmaz. Hekim önerisiyle gündüz anti-emboli çorabı/elastik bandaj giyilir; insizyon temiz-kuru tutulur.',
          '4. İlaç Uyumu ve Kardiyak Rehabilitasyon: Antiagregan (Aspirin/Klopidogrel), statin, beta-bloker ve ACEİ gibi ilaçlar hekim onayı olmadan asla bırakılmaz. Sigara kesinlikle bırakılır, düşük tuzlu/doymuş yağdan fakir Akdeniz tipi diyet ve kademeli yürüyüş programı uygulanır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Sternum koruma süresi (6–8 hafta), ağırlık sınırı (<2–5 kg), yastıkla öksürme ve araç kullanmama kuralını yazma', points: 10 },
          { id: 'r2', label: 'Sternum dehissensi (tıkırtı/oynama) ve yara enfeksiyonu acil başvuru bulgularını belirtme', points: 6 },
          { id: 'r3', label: 'Safen ven greft bacağında elevasyon, varis çorabı ve bacak çaprazlama yasağını yazma', points: 8 },
          { id: 'r4', label: 'Antiagregan/statin/beta-bloker uyumu, sigarayı bırakma ve kademeli yürüyüş/diyet eğitimini ekleme', points: 6 }
        ],
        examPitfall:
          'Safen ven grefti alınan bacakta bacak bacak üstüne atma yasağı ve sternumun iyileşme süresinin (6–8 hafta) yazılması taburculuk sorularında zorunlu kriterlerdir.'
      }
    ]
  }
];
