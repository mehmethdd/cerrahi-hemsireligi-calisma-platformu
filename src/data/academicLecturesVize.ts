import { AcademicLectureWeek } from '../types/academicLecture';

export const ACADEMIC_LECTURES_VIZE: AcademicLectureWeek[] = [
  {
    id: 'akad-hafta-01',
    weekNumber: 1,
    weekLabel: '1. Hafta',
    dateLabel: '17.09.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Perioperatif & Ameliyathane Hemşireliği',
    title: 'Ameliyathane Hemşireliği, Cerrahi Asepsi ve Çalışan Güvenliği',
    shortTitle: 'Ameliyathane, Asepsi & Etik',
    abstract:
      'Perioperatif hemşirelik süreci; cerrahi alan enfeksiyonlarının (CAE) önlenmesi, ameliyathane ortamında cerrahi asepsi ilkelerinin sürdürülmesi, fiziko-kimyasal mesleki tehlikelerden çalışanların korunması ve Uluslararası Hemşireler Birliği (ICN 2021) etik kodlarının ameliyathane pratiğine entegrasyonu üzerine temellenir. Bu bölüm, AORN, DSÖ ve CDC kılavuzları ile temel cerrahi hemşireliği ders kitaplarına dayalı akademik çerçeveyi sunar.',
    estimatedReadMinutes: 11,
    keywords: [
      'Cerrahi Asepsi',
      'DSÖ Güvenli Cerrahi Kontrol Listesi',
      'AORN Standartları',
      'Cerrahi Alan Enfeksiyonu',
      'Çalışan Güvenliği',
      'ICN 2021 Etik Kodları'
    ],
    sections: [
      {
        id: 'ak1-sec-1',
        heading: '1. Ameliyathane Mimari Zonlaması ve Çevresel Kontrol Standartları',
        paragraphs: [
          'Ameliyathane ünitesi, mikrobiyal kontaminasyon riskini en aza indirmek amacıyla trafik kontrolüne dayalı üç aşamalı mimari zonlama (kısıtlanmamış, yarı kısıtlanmış ve kısıtlanmış alanlar) modeline göre yapılandırılır [1, 2]. Kısıtlanmış alanda (ameliyat odaları ve steril malzeme hazırlık bölmeleri) yalnızca steril ekibin ve ameliyathane kıyafeti, bone ile cerrahi maske kullanan personelin bulunmasına izin verilir [2].',
          'Hava kaynaklı patojenlerin cerrahi insizyona yerleşmesini önlemek için ameliyathane havalandırma sistemleri koridorlara kıyasla pozitif basınç altında çalışır, saatte en az 20 hava değişimi (en az 4’ü taze dış hava olmak üzere) ve %99,97 filtrasyon etkinliğine sahip HEPA filtreleme sağlar [2, 3]. Ortam sıcaklığı genellikle 20–24 °C, bağıl nem oranı ise mikrobiyal çoğalmayı ve elektrostatik yük birikimini engelleyecek şekilde %20–60 aralığında tutulur [2].'
        ],
        structuredPoints: [
          {
            term: 'Steril Alan Sınırları',
            detail:
              'Steril önlüğün yalnızca göğüs hizasından bel seviyesine kadar olan ön yüzeyi ve kollarda dirsekten 5 cm yukarıya kadar olan kısım steril kabul edilir; sırt, boyun, koltuk altı ve bel altı kontamine sayılır [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'Steril Masa Kuralı',
            detail:
              'Steril örtü ile kaplanan masanın yalnızca üst düzeyi sterildir; kenarlardan sarkan kısımlar göz hizası ve bel seviyesi altına düştüğü için kontamine kabul edilir [2].',
            citationIds: [2]
          },
          {
            term: 'Sıvı Geçirgenliği (Strike-Through)',
            detail:
              'Steril örtü veya paket ıslandığında kapiller etkiyle mikroorganizmalar kontamine yüzeyden steril yüzeye geçer; nemli veya bütünlüğü bozulmuş her paket kontamine kabul edilerek değiştirilir [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'Sirküle ve Scrub Hemşire Rolleri',
            detail:
              'Scrub hemşire steril alanda alet-sütür-spanç yönetimini ve sterilite denetimini yürütürken; sirküle hemşire steril olmayan alanda hasta savunuculuğu, DSÖ kontrol listesi koordinasyonu, numune yönetimi ve kayıt sorumluluğunu üstlenir [1, 2].',
            citationIds: [1, 2]
          }
        ]
      },
      {
        id: 'ak1-sec-2',
        heading: '2. DSÖ Güvenli Cerrahi Kontrol Listesi ve Cerrahi Alan Enfeksiyonu (CAE) Profilaksisi',
        paragraphs: [
          'Dünya Sağlık Örgütü (DSÖ) tarafından geliştirilen Güvenli Cerrahi Kontrol Listesi, önlenebilir cerrahi mortalite ve morbiditeyi azaltmak amacıyla ameliyat sürecini üç kritik duraklama fazına böler: Anestezi İndüksiyonu Öncesi (Sign In), Cerrahi İnsizyon Öncesi (Time Out) ve Hasta Ameliyat Odasından Çıkmadan Önce (Sign Out) [3]. Çok merkezli uluslararası kohort çalışmalarında listenin sistematik uygulanmasının cerrahi komplikasyon oranlarını ve hastane içi mortaliteyi anlamlı biçimde düşürdüğü gösterilmiştir [3].',
          'Cerrahi alan enfeksiyonlarının önlenmesinde CDC (2017) kılavuzu; profilaktik antibiyotiğin insizyondan önceki 60 dakika içinde (vankomisin ve florokinolonlar için 120 dakika) uygulanmasını, cilt antisepsisinde kontrendikasyon yoksa alkol bazlı ajanların tercih edilmesini, ameliyat öncesi kılların tıraş bıçağı yerine yalnızca gerekliyse elektrikli kırpıcı (clipper) ile kısaltılmasını, perioperatif normoterminin (≥36,0 °C) ve normogliseminin (<200 mg/dL) korunmasını yüksek kanıt düzeyiyle önerir [4].'
        ],
        structuredPoints: [
          {
            term: 'Sign In (Anestezi Öncesi)',
            detail:
              'Hasta kimliği, cerrahi bölge işaretlemesi, aydınlatılmış onam, anestezi güvenlik kontrolü, pulse oksimetre, bilinen alerji, zor hava yolu ve >500 mL kan kaybı riski doğrulanır [3].',
            citationIds: [3]
          },
          {
            term: 'Time Out (İnsizyon Öncesi)',
            detail:
              'Tüm ekip durur; ekip üyeleri kendini tanıtır, hasta adı-işlem-taraf teyit edilir, son 60 dakikada antibiyotik profilaksisi, olası kritik olaylar ve görüntüleme materyallerinin görünürlüğü doğrulanır [3].',
            citationIds: [3]
          },
          {
            term: 'Sign Out (Odadan Çıkmadan Önce)',
            detail:
              'Yapılan girişimin kaydı, alet-spanç-iğne sayımının tamlığı, patoloji numunelerinin doğru etiketlenmesi, cihaz arızaları ve postoperatif iyileşme planı sözlü olarak doğrulanır [3].',
            citationIds: [3]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 1.1: Cerrahi Yaraların Mikrobiyal Kontaminasyon Sınıflandırması (CDC / Mangram Kriterleri)',
          headers: ['Yara Sınıfı', 'Tanım ve Anatomik Özellik', 'Beklenen CAE Riski', 'Örnek Cerrahi Girişim'],
          rows: [
            ['Sınıf I · Temiz', 'Enflamasyon yok; solunum, GİS veya genitoüriner sisteme girilmemiş elektif yara', '%1 – %5', 'Tiroidektomi, herni onarımı, total eklem protezi'],
            ['Sınıf II · Temiz-Kontamine', 'Kontrollü koşullar altında solunum, GİS veya genitoüriner sisteme girilmiş, belirgin sızıntı yok', '%3 – %11', 'Elektif kolesistektomi, lobektomi, histerektomi'],
            ['Sınıf III · Kontamine', 'Açık taze travmatik yara, asepside majör kırılma veya GİS içeriğinin belirgin yayılımı', '%10 – %17', 'Açık kırık debridmanı, akut non-perfore apandisit'],
            ['Sınıf IV · Kirli / Enfekte', 'Pürülan eksüda, nekrotik doku veya perfore visser içeren eski travmatik ya da enfekte yara', '>%27', 'Perfore apandisit, nekrotizan fasiit, abse drenajı']
          ]
        }
      },
      {
        id: 'ak1-sec-3',
        heading: '3. Ameliyathanede Çalışan Güvenliği ve ICN 2021 Etik Çerçevesi',
        paragraphs: [
          'Ameliyathane çalışanları biyolojik (kan yoluyla bulaşan HIV, HBV, HCV patojenleri), kimyasal (atık anestezik gazlar, formalin, metilmetakrilat, cerrahi duman), fiziksel (iyonizan radyasyon, lazer, yüksek ses) ve ergonomik (uzun süre statik ayakta kalma, ağır hasta transferi) mesleki risklere eş zamanlı maruz kalır [2, 5]. Kesici-delici alet yaralanmalarının önlenmesinde “nötr bölge” (hands-free passing) tekniği, çift eldiven (double-gloving) kullanımı ve iğnelerin kapatılmadan delinmez atık kutusuna atılması temel kanıta dayalı koruma önlemleridir [2].',
          'Uluslararası Hemşireler Birliği’nin (ICN) 2021 revizyonlu Etik Kodları; hemşirenin sorumluluklarını dört ana unsurda tanımlar: (1) Hemşireler ve Bakıma Gereksinim Duyan Bireyler, (2) Hemşireler ve Uygulama, (3) Hemşireler ve Meslek, (4) Hemşireler ve Küresel Sağlık [5]. Ameliyathanede bilinci anestezi altında kapalı olan hastanın mahremiyetinin, bedensel bütünlüğünün ve güvenli pozisyonunun korunması hemşirenin savunuculuk (advocacy) rolünün doğrudan etik yansımasıdır [1, 5].'
        ],
        structuredPoints: [
          {
            term: 'Cerrahi Duman (Electrosurgical Plume) Kontrolü',
            detail:
              'Elektrokoter ve lazer kullanımı sırasında oluşan duman mutajenik kimyasallar ve viral partiküller içerir; lokal duman tahliye sistemleri (ULPA filtreli) aktif olarak kullanılmalıdır [2].',
            citationIds: [2]
          },
          {
            term: 'Radyasyondan Korunma (ALARA İlkesi)',
            detail:
              'Skopi kullanılan cerrahilerde süre minimizasyonu, kaynaktan uzaklaşma (en az 1,8 m) ve 0,5 mm kurşun eşdeğeri önlük ile tiroid koruyucu kullanımı zorunludur [2].',
            citationIds: [2]
          },
          {
            term: 'Perioperatif Pozisyon Yaralanmaları',
            detail:
              'Anestezi altında koruyucu kas tonusu ve ağrı refleksi kaybolduğu için brakiyal pleksus (kol abdüksiyonu <90°), ulnar sinir ve ortak peroneal sinir basıdan jel desteklerle korunmalıdır [1, 2].',
            citationIds: [1, 2]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'İntraoperatif dönemde cerrahi alan enfeksiyonunu azaltmak için tüm cerrahi hastalarda normotermi (≥36,0 °C) aktif ısıtma ile korunmalıdır.',
        evidenceLevel: 'Kategori IA · Güçlü Öneri (Yüksek Kanıt)',
        sourceShort: 'CDC SSI Guideline (2017)',
        citationId: 4
      },
      {
        recommendation:
          'Cerrahi duman oluşumuna yol açan enerji cihazlarında lokal duman tahliye sistemi ve kesici alet aktarımında nötr bölge (hands-free) tekniği kullanılmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Sistematik Kanıt',
        sourceShort: 'AORN Guidelines (2024)',
        citationId: 2
      },
      {
        recommendation:
          'Her cerrahi girişimde Sign In, Time Out ve Sign Out aşamalarını içeren DSÖ Güvenli Cerrahi Kontrol Listesi tüm ekip katılımıyla sözlü doğrulanmalıdır.',
        evidenceLevel: 'Düzey I · Uluslararası Hasta Güvenliği Standardı',
        sourceShort: 'WHO Safe Surgery (2009)',
        citationId: 3
      },
      {
        recommendation:
          'Profilaktik antimikrobiyal ajan, doku bakterisidal konsantrasyonunu sağlamak amacıyla insizyondan önceki 60 dakika içinde (vankomisin/florokinolonlar için 120 dk) uygulanmalıdır.',
        evidenceLevel: 'Kategori IB · Güçlü Öneri',
        sourceShort: 'CDC SSI Guideline (2017)',
        citationId: 4
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Perioperatif Pozisyon Yaralanması Riski',
        nocOutcome: 'Doku Bütünlüğü: Deri ve Mukoz Membranlar; Nörolojik Durum: Periferik',
        nicInterventions: [
          'Kemik çıkıntılarını (sakrum, topuk, oksiput, olekranon) viskoelastik jel pedlerle destekleme',
          'Üst ekstremite abdüksiyonunu brakiyal pleksus gerilmesini önlemek için <90° sınırında tutma',
          'Cerrahi örtülerin altında ıslaklık, kırışıklık veya sert kablo/alet basısı olmadığını doğrulama'
        ],
        rationale:
          'Genel ve rejyonel anestezi koruyucu ağrı duyusunu ve vazomotor otoregülasyonu baskılar; 2 saati aşan lokal bası kapiller perfüzyonu bozarak basınç yaralanmasına ve sinir nöropraksisine yol açar [1, 2].',
        citationId: 2
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Cerrahi Alan Enfeksiyonu Riski',
        nocOutcome: 'Enfeksiyon Şiddeti (Yok); Yara İyileşmesi: Primer İyileşme',
        nicInterventions: [
          'Cerrahi el antisepsisi, steril giyinme ve steril alan sınırlarının kesintisiz denetimi',
          'İnsizyondan 60 dakika önce antibiyotik profilaksisinin uygulandığını Time Out aşamasında doğrulama',
          'Ameliyat odası kapı açılma sıklığını en aza indirerek pozitif hava basıncını koruma'
        ],
        rationale:
          'Kapı açılma sıklığı arttıkça ameliyat odası içindeki koloni oluşturan birim (CFU) yoğunluğu yükselir; aseptik teknik ve zamanında antibiyotik profilaksisi bakteriyel inokulumu kritik eşiğin altında tutar [2, 4].',
        citationId: 4
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Ameliyat Odası Sıcaklığı',
        referenceRange: '20 – 24 °C',
        pathologicalThreshold: '<20 °C (hipotermi riski) / >24 °C',
        physiologicalRationale: 'Düşük oda sıcaklığı hastada istenmeyen perioperatif hipotermiye, yüksek sıcaklık ise terleme yoluyla kontaminasyona zemin hazırlar.'
      },
      {
        parameter: 'Ameliyat Odası Bağıl Nem',
        referenceRange: '%20 – %60',
        pathologicalThreshold: '<%20 (statik elektrik) / >%60 (mikrobiyal üreme)',
        physiologicalRationale: 'Yüksek nem steril paketlerde nemlenmeye (strike-through) ve fungal/bakteriyel çoğalmaya yol açar.'
      },
      {
        parameter: 'Hava Değişim Hızı (ACH)',
        referenceRange: '≥20 değişim/saat (≥4 taze hava)',
        pathologicalThreshold: '<15 değişim/saat veya negatif basınç',
        physiologicalRationale: 'Pozitif basınç ve HEPA filtrasyon partiküllerin koridordan ameliyat odasına girişini engeller.'
      },
      {
        parameter: 'Perioperatif Çekirdek Isısı',
        referenceRange: '36,0 – 37,5 °C',
        pathologicalThreshold: '<36,0 °C (Perioperatif Hipotermi)',
        physiologicalRationale: 'Hipotermi vazokonstriksiyon, nötrofil oksidatif öldürme kapasitesinde azalma ve trombosit disfonksiyonu ile CAE ve kanamayı artırır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapters 14–16: Preoperative, Intraoperative, and Postoperative Nursing Management). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Rothrock, J. C. (2023). Alexander’s Care of the Patient in Surgery (17th ed.). Elsevier; & Association of periOperative Registered Nurses (AORN). (2024). Guidelines for Perioperative Practice. AORN.',
        sourceType: 'kilavuz',
        year: 2024
      },
      {
        id: 3,
        citation:
          'World Health Organization (WHO). (2009). WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives & Surgical Safety Checklist. World Health Organization Press.',
        sourceType: 'kilavuz',
        year: 2009
      },
      {
        id: 4,
        citation:
          'Berríos-Torres, S. I., Umscheid, C. A., Bratzler, D. W., et al. (2017). Centers for Disease Control and Prevention Guideline for the Prevention of Surgical Site Infection, 2017. JAMA Surgery, 152(8), 784–791.',
        sourceType: 'kilavuz',
        year: 2017
      },
      {
        id: 5,
        citation:
          'International Council of Nurses (ICN). (2021). The ICN Code of Ethics for Nurses (Revised 2021). Geneva: ICN.',
        sourceType: 'etik_standart',
        year: 2021
      }
    ]
  },

  {
    id: 'akad-hafta-02',
    weekNumber: 2,
    weekLabel: '2. Hafta',
    dateLabel: '24.09.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Endokrin Cerrahi Hemşireliği',
    title: 'Tiroid Cerrahisi (Tiroidektomi) ve Perioperatif Hasta Güvenliği',
    shortTitle: 'Tiroid Cerrahisi & Hasta Güvenliği',
    abstract:
      'Tiroid bezinin yoğun vaskülaritesi ile rekürren laringeal sinir ve paratiroid bezlerine olan yakın anatomik komşuluğu, tiroidektomi sonrası dönemi yüksek riskli hava yolu ve elektrolit izlemi gerektiren bir süreç hâline getirir. Bu akademik ünite; tiroid fizyolojisi, Amerikan Tiroid Derneği (ATA) kılavuzları doğrultusunda preoperatif ötiroidizasyon, postoperatif servikal hematom, hipokalsemi ve sinir yaralanması yönetimini ele alır.',
    estimatedReadMinutes: 10,
    keywords: [
      'Tiroidektomi',
      'Servikal Hematom',
      'Hipokalsemi ve Tetani',
      'Rekürren Laringeal Sinir',
      'Tiroid Fırtınası',
      'Hasta Güvenliği'
    ],
    sections: [
      {
        id: 'ak2-sec-1',
        heading: '1. Cerrahi Anatomi, Endikasyonlar ve Preoperatif Ötiroidizasyon',
        paragraphs: [
          'Tiroid bezi trakeanın 2.–4. kıkırdak halkaları önünde yer alır ve süperior ile inferior tiroid arterlerden zengin bir kanlanma alır [1]. Posterior kapsüle komşu seyreden dört paratiroid bezi parathormon (PTH) salgılayarak kalsiyum homeostazını düzenler; trakeoözofageal olukta uzanan rekürren laringeal sinir (RLS) ise vokal kordların motor innervasyonunu sağlar [1, 2].',
          'Tiroidektomi başlıca diferansiye veya medüller tiroid karsinomları, trakea/özofagus basısına yol açan multinodüler guatr ve medikal tedaviye dirençli Graves hastalığı endikasyonlarıyla uygulanır [2]. Hipertiroidik hastalarda intraoperatif veya postoperatif tiroid fırtınasını (thyroid storm) önlemek amacıyla cerrahi öncesinde antitiroid ilaçlar (metimazol/propiltiyourasil), beta-blokerler (propranolol) ve bezin vaskülaritesini azaltmak için 7–10 gün süreyle inorganik iyot (Lugol solüsyonu) ile ötiroid durum sağlanması zorunludur [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Lugol Solüsyonu (Potasyum İyodür) Mekanizması',
            detail:
              'Wolff-Chaikoff etkisiyle tiroid hormon sentez ve salınımını geçici olarak inhibe eder; tiroid bezinin damarlanmasını ve kanama eğilimini belirgin biçimde azaltır [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'Preoperatif Ses ve Kalsiyum Bazali',
            detail:
              'ATA kılavuzları, yüksek riskli hastalarda ameliyat öncesi ses kalitesinin değerlendirilmesini ve gerektiğinde laringoskopik vokal kord muayenesini önerir [2].',
            citationIds: [2]
          },
          {
            term: 'Postoperatif Pozisyon ve Boyun Desteği',
            detail:
              'Hasta ayıldıktan sonra venöz drenajı kolaylaştırmak ve insizyon gerginliğini azaltmak için Semi-Fowler (30–45°) pozisyonuna alınır; boyun hiperekstansiyon ve ani fleksiyonundan kaçınılır [1, 4].',
            citationIds: [1, 4]
          }
        ]
      },
      {
        id: 'ak2-sec-2',
        heading: '2. Hayatı Tehdit Eden Erken Komplikasyonlar: Servikal Hematom ve Sinir Yaralanması',
        paragraphs: [
          'Tiroidektomi sonrası en acil ve fatal seyirli komplikasyon, kapalı servikal fasyal kompartman içinde hızla gelişen boyun hematomuna bağlı trakeal kompresyon ve laringeal venöz ödemdir [1, 3]. Servikal hematom olgularının büyük çoğunluğu ilk 6–24 saat içinde ortaya çıkar; ilk bulgular sıklıkla boyunda dolgunluk/gerginlik hissi, ajitasyon, disfaji, inspiratuar stridor ve pansumandan ziyade boyun arkasında (ense bölgesinde) kan birikmesidir [1, 4].',
          'Rekürren laringeal sinir (RLS) yaralanması tek taraflı olduğunda ses kısıklığı (disfoni) ve aspirasyon riskine; iki taraflı olduğunda ise vokal kordların orta hatta paralizisine bağlı akut üst hava yolu obstrüksiyonuna ve stridora neden olur [2, 3]. Süperior laringeal sinirin eksternal dalının zedelenmesi ise yüksek tiz sesleri çıkarma yeteneğinde kayıp ve ses yorgunluğu ile kendini gösterir [2].'
        ],
        structuredPoints: [
          {
            term: 'Hematomda Acil Yatak Başı Dekompresyon (SCOOP Protokolü)',
            detail:
              'Akut hava yolu obstrüksiyonu geliştiğinde entübasyon beklenmeden cerrahi sütürler/klipsler yatak başında açılarak hematom boşaltılır, oksijenasyon sağlanır ve hasta acil revizyona alınır [3, 4].',
            citationIds: [3, 4]
          },
          {
            term: 'Yatak Başı Acil Hazırlık',
            detail:
              'İlk 24–48 saat boyunca oda içinde oksijen kaynağı, aspiratör, steril sütür/klips alma seti, trakeostomi seti ve IV kalsiyum glukonat ampul hazır bulundurulmalıdır [1, 4].',
            citationIds: [1, 4]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 2.1: Tiroidektomi Sonrası Kritik Komplikasyonların Ayırıcı Klinik Özellikleri',
          headers: ['Komplikasyon', 'Tipik Başlangıç Zamanı', 'Kardinal Klinik Bulgular', 'Öncelikli Akademik Müdahale'],
          rows: [
            ['Servikal Hematom', 'İlk 6 – 24 saat', 'Boyunda gerginlik, ense arkasında kanama, dispne, stridor, ajitasyon', 'Yatak başında sütürlerin açılması, hava yolu güvenliği, acil cerrahi hemostaz'],
            ['Post-op Hipoparatiroidizm', 'Post-op 24 – 72 saat', 'Perioral/akral parestezi, Chvostek (+), Trousseau (+), karpopedal spazm, QT uzaması', 'Serum düzeltilmiş Ca/PTH kontrolü, yavaş IV %10 kalsiyum glukonat (EKG monitörlü)'],
            ['Bilateral RLS Paralizisi', 'Ekstübasyon anı / ilk saatler', 'Şiddetli inspiratuar stridor, afoni, hızlı desatürasyon', 'Acil endotrakeal entübasyon veya trakeostomi hazırlığı'],
            ['Tiroid Fırtınası', 'İlk 12 – 48 saat', 'Hipertermi (>39 °C), taşikardi (>140/dk), deliryum, yüksek debili kalp yetmezliği', 'PTU/metimazol, iyot (1 saat sonra), propranolol, hidrokortizon, aktif soğutma']
          ]
        }
      },
      {
        id: 'ak2-sec-3',
        heading: '3. Postoperatif Hipokalsemi Patofizyolojisi ve Kalsiyum Yönetimi',
        paragraphs: [
          'Total tiroidektomi sonrası paratiroid bezlerinin geçici iskemisi, travması veya istemsiz eksizyonu sonucu serum parathormon (PTH) düzeyi düşer ve akut hipokalsemi gelişir [3]. Serum iyonize kalsiyumunun azalması nöronal membranların sodyum geçirgenliğini artırarak nöromüsküler uyarılabilirlik eşiğini düşürür [1, 3].',
          'Amerikan Tiroid Derneği (ATA 2018) bildirisinde, postoperatif erken PTH (<15 pg/mL) ve seri düzeltilmiş kalsiyum izleminin semptomatik hipokalsemiyi öngörmede yüksek duyarlılığa sahip olduğu belirtilir [3]. Semptomatik hipokalsemide (tetani, laringospazm, EKG’de QTc uzaması) %10 kalsiyum glukonat 10–20 dakika içinde yavaş IV infüzyonla uygulanmalı; hızlı infüzyonun bradikardi ve kardiyak arreste yol açabileceği ve ekstravazasyonun doku nekrozu oluşturabileceği unutulmamalıdır [1, 3, 4].'
        ],
        structuredPoints: [
          {
            term: 'Chvostek Bulgusu',
            detail:
              'Dış kulak yolunun önündeki fasiyal sinire (CN VII) hafifçe vurulduğunda aynı taraf ağız köşesi ve yüz kaslarında istemsiz seğirme görülmesidir [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Trousseau Bulgusu',
            detail:
              'Tansiyon manşonu sistolik basıncın 20 mmHg üzerinde 3 dakika şişirildiğinde el bileği ve metakarpofalangeal eklemlerde fleksiyon ile parmaklarda ekstansiyon (karpopedal spazm) gelişmesidir; hipokalsemi için Chvostek’ten daha özgüldür [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'Levotiroksin (LT4) Yerine Koyma Eğitimi',
            detail:
              'Total tiroidektomi sonrası ömür boyu sabah aç karnına su ile alınmalı; kalsiyum, demir ve proton pompası inhibitörleriyle emilim etkileşimi nedeniyle en az 4 saat ara bırakılmalıdır [2, 3].',
            citationIds: [2, 3]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Total tiroidektomi sonrası erken PTH (<15 pg/mL) veya düşen serum kalsiyumu saptanan hastalarda semptomatik tetaniyi önlemek amacıyla rutin oral kalsiyum ve aktif D vitamini (kalsitriol) desteği başlanmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Orta-Yüksek Kanıt',
        sourceShort: 'ATA Hypoparathyroidism Statement (2018)',
        citationId: 3
      },
      {
        recommendation:
          'Hipertiroidik hastalarda perioperatif tiroid fırtınasını önlemek için elektif tiroidektomi öncesinde antitiroid tedavi, beta-bloker ve inorganik iyot ile ötiroid durum sağlanmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'ATA Guidelines (2016)',
        citationId: 2
      },
      {
        recommendation:
          'Hasta güvenliği kapsamında boyun cerrahisi sonrası ilk 24 saatte solunum sıkıntısı, ses değişikliği ve boyun çevresi/pansuman izlemi sık aralıklarla yapılarak yatak başında sütür açma seti hazır tutulmalıdır.',
        evidenceLevel: 'Klinik Standart · Uzman Konsensüsü',
        sourceShort: 'Brunner & Suddarth (2022) / WHO',
        citationId: 1
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Etkisiz Hava Yolu Temizliği Riski (Boyun Ödemi, Hematom veya RLS Paralizisine Bağlı)',
        nocOutcome: 'Solunum Durumu: Hava Yolu Açıklığı; Yaşam Bulguları',
        nicInterventions: [
          'İlk 6 saatte 15–30 dakikada bir solunum hızı, SpO2, inspiratuar stridor ve ses kalitesi değerlendirmesi',
          'Yalnızca ön pansumanı değil, yerçekimiyle kanın birikebileceği boyun arka kısmını (ense) düzenli kontrol etme',
          'Baş-boyun eksenini nötr koruyarak hastayı 30–45° Semi-Fowler pozisyonunda tutma'
        ],
        rationale:
          'Servikal fasya kompartmanı dar ve esnemez olduğundan küçük hacimli bir arteriyel veya venöz kanama bile hızla trakeaya bası yaparak akut asfiksiye neden olabilir [1, 3].',
        citationId: 1
      },
      {
        domain: 'Alan 2 · Beslenme / Metabolizma',
        nandaDiagnosis: 'Elektrolit Dengesizliği Riski (Postoperatif Hipokalsemi)',
        nocOutcome: 'Elektrolit Dengesi (Serum Kalsiyumu 8,5–10,5 mg/dL); Nöromüsküler Stabilite',
        nicInterventions: [
          'Her 4–6 saatte bir ağız çevresi ve parmak uçlarında uyuşma/karıncalanma sorgulaması ile Chvostek/Trousseau kontrolü',
          'Düzeltilmiş serum kalsiyum, magnezyum, fosfor ve PTH laboratuvar eğilimlerinin takibi',
          'Semptomatik olgularda IV %10 kalsiyum glukonatı sürekli EKG monitörizasyonu altında yavaş infüze etme'
        ],
        rationale:
          'Hipokalsemi aksiyon potansiyeli eşiğini düşürerek laringospazm, nöbet ve QT uzamasına bağlı ventriküler aritmilere yol açabilir; eşlik eden hipomagnezemi düzeltilmeden hipokalsemi tedaviye dirençli kalır [3, 4].',
        citationId: 3
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Serum Total Kalsiyum (Düzeltilmiş)',
        referenceRange: '8,5 – 10,5 mg/dL',
        pathologicalThreshold: '<8,0 mg/dL (tetani riski) / <7,0 mg/dL (acil)',
        physiologicalRationale: 'İyonize kalsiyum düşüşü nöromüsküler membran uyarılabilirliğini artırır ve kardiyak repolarizasyonu (QTc) uzatır.'
      },
      {
        parameter: 'İyonize Kalsiyum (Ca2+)',
        referenceRange: '4,5 – 5,3 mg/dL (1,12–1,32 mmol/L)',
        pathologicalThreshold: '<1,0 mmol/L',
        physiologicalRationale: 'Albümin düzeyinden bağımsız olarak fizyolojik aktif kalsiyum fraksiyonunu yansıtır.'
      },
      {
        parameter: 'Post-op Erken PTH (4. saat)',
        referenceRange: '15 – 65 pg/mL',
        pathologicalThreshold: '<15 pg/mL',
        physiologicalRationale: 'PTH yarı ömrü ~3–5 dakika olduğundan erken düşüş postoperatif hipoparatiroidizmi yüksek doğrulukla öngörür.'
      },
      {
        parameter: 'EKG QTc Aralığı',
        referenceRange: '<440 ms (E) / <460 ms (K)',
        pathologicalThreshold: '>500 ms (Torsades de Pointes riski)',
        physiologicalRationale: 'Hipokalsemide ST segmenti uzar; kalsiyum replasmanı sırasında EKG izlemi şarttır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 45: Assessment and Management of Patients with Endocrine Disorders). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Haugen, B. R., Alexander, E. K., Bible, K. C., et al. (2016). 2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer. Thyroid, 26(1), 1–133.',
        sourceType: 'kilavuz',
        year: 2016
      },
      {
        id: 3,
        citation:
          'Orloff, L. A., Wiseman, S. M., Bernet, V. J., et al. (2018). American Thyroid Association Statement on Postoperative Hypoparathyroidism: Diagnosis, Prevention, and Management in Adults. Thyroid, 28(7), 830–841.',
        sourceType: 'kilavuz',
        year: 2018
      },
      {
        id: 4,
        citation:
          'Karadakovan, A., & Eti Aslan, F. (Ed.). (2020). Dahili ve Cerrahi Hastalıklarda Bakım (5. Baskı, Endokrin Sistem Cerrahisinde Hemşirelik Bakımı). Akademisyen Kitabevi.',
        sourceType: 'ders_kitabi',
        year: 2020
      }
    ]
  },

  {
    id: 'akad-hafta-03',
    weekNumber: 3,
    weekLabel: '3. Hafta',
    dateLabel: '01.10.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Kanıta Dayalı Hemşirelik & ERAS',
    title: 'Kanıta Dayalı Hemşirelik (KDH), Kanıt Hiyerarşisi ve ERAS Protokolleri',
    shortTitle: 'Kanıta Dayalı Hemşirelik & ERAS',
    abstract:
      'Kanıta Dayalı Uygulama (KDU), mevcut en iyi bilimsel araştırma kanıtlarının hemşirenin klinik uzmanlığı ve hastanın değerleri/tercihleriyle bütünleştirilmesine dayanan sistematik bir problem çözme yaklaşımıdır. Bu bölüm; Melnyk & Fineout-Overholt’un 7 aşamalı KDU modelini, PICOT soru yapılandırmasını, kanıt piramidini ve cerrahi hemşireliğinde kanıta dayalı bakımın en güçlü örneği olan ERAS (Enhanced Recovery After Surgery) protokollerini akademik kaynaklarla inceler.',
    estimatedReadMinutes: 10,
    keywords: [
      'Kanıta Dayalı Hemşirelik',
      'PICOT Modeli',
      'Kanıt Hiyerarşisi',
      'Meta-Analiz ve RKÇ',
      'ERAS Protokolleri',
      'Modifiye Aldrete Skoru'
    ],
    sections: [
      {
        id: 'ak3-sec-1',
        heading: '1. Kanıta Dayalı Uygulamanın Kavramsal Temeli ve 7 Aşamalı Süreç',
        paragraphs: [
          'Sackett ve arkadaşlarının (1996) tıpta tanımladığı ve Melnyk ile Fineout-Overholt’un hemşireliğe sistematik olarak uyarladığı Kanıta Dayalı Uygulama (KDU), geleneklere veya “her zaman böyle yapılır” alışkanlıklarına dayalı bakım yerine metodolojik olarak doğrulanmış bilimsel bulguları klinik karar alma sürecine taşır [1, 2].',
          'KDU’nun üç temel bileşeni vardır: (1) Sistematik araştırmalardan elde edilen en iyi dışsal kanıt, (2) Hemşirenin klinik değerlendirme ve karar verme uzmanlığı (içsel kanıt) ve (3) Hastanın değerleri, kültürel inançları ve tercihleri [1]. Bu üç bileşen dengeli biçimde birleştirildiğinde bakım kalitesi artar, hastane yatış süresi kısalır ve bakım maliyetleri düşer [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Adım 0 – 2: Sorgulama Kültürü, PICOT ve Literatür Tarama',
            detail:
              'Klinik merak oluşturulur (Adım 0), yapılandırılmış PICOT sorusu yazılır (Adım 1) ve PubMed, CINAHL, Cochrane Library gibi veri tabanlarında sistematik tarama yapılır (Adım 2) [1].',
            citationIds: [1]
          },
          {
            term: 'Adım 3 – 4: Eleştirel Değerlendirme ve Klinik Entegrasyon',
            detail:
              'Bulunan çalışmaların geçerlik, güvenirlik ve klinik uygulanabilirliği değerlendirilir (Adım 3); kanıtlar klinik uzmanlık ve hasta tercihleriyle bütünleştirilerek uygulanır (Adım 4) [1].',
            citationIds: [1]
          },
          {
            term: 'Adım 5 – 6: Sonuç Değerlendirme ve Yaygınlaştırma',
            detail:
              'Uygulama sonrası klinik hasta sonuçları (ör. CAE hızı, ağrı skoru, yatış süresi) ölçülür (Adım 5) ve sonuçlar ekip, kurum veya bilimsel yayınlarla paylaşılır (Adım 6) [1].',
            citationIds: [1]
          }
        ]
      },
      {
        id: 'ak3-sec-2',
        heading: '2. PICOT Yapısı ve Bilimsel Kanıt Düzeyleri Hiyerarşisi',
        paragraphs: [
          'Klinik bir sorunun odaklanmış ve taranabilir biçimde ifade edilmesi için PICOT formatı kullanılır: P (Patient/Population — Hasta grubu), I (Intervention — Girişim/Maruziyet), C (Comparison — Karşılaştırma/Standart bakım), O (Outcome — Klinik sonuç) ve T (Time — Zaman dilimi) [1].',
          'Araştırma tasarımları, yanlılık (bias) kontrolü ve nedensellik kurma gücüne göre hiyerarşik düzeylere ayrılır [1, 2]. Sistematik derleme ve meta-analizler birden fazla randomize kontrollü çalışmanın (RKÇ) verilerini istatistiksel olarak birleştirerek en yüksek kanıt düzeyini (Düzey I) oluştururken, uzman görüşleri tek başına en alt basamakta (Düzey VII) yer alır [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Örnek Cerrahi PICOT Sorusu',
            detail:
              '“Abdominal cerrahi geçiren erişkin hastalarda (P), ameliyattan 2 saat önce berrak karbonhidratlı içecek verilmesi (I), gece yarısından itibaren aç bırakmaya kıyasla (C), postoperatif insülin direncini ve bulantıyı (O) ilk 48 saat içinde (T) azaltır mı?” [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'GRADE Yaklaşımı',
            detail:
              'Kılavuz geliştiricileri yalnızca çalışma tasarımına değil; yanlılık riski, tutarsızlık, dolaylılık ve etki büyüklüğüne bakarak kanıt kalitesini Yüksek, Orta, Düşük veya Çok Düşük olarak derecelendirir [2, 3].',
            citationIds: [2, 3]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 3.1: Melnyk & Fineout-Overholt Kanıt Hiyerarşisi (Düzey I – VII)',
          headers: ['Kanıt Düzeyi', 'Araştırma Tasarımı / Kaynak Türü', 'Klinik Karar Gücü'],
          rows: [
            ['Düzey I', 'Randomize Kontrollü Çalışmaların (RKÇ) Sistematik Derlemesi veya Meta-Analizi; Kanıta Dayalı Klinik Kılavuzlar', 'En yüksek iç geçerlik ve nedensellik gücü'],
            ['Düzey II', 'İyi tasarlanmış tek bir Randomize Kontrollü Çalışma (RKÇ)', 'Yüksek düzeyde nedensellik kanıtı'],
            ['Düzey III', 'Randomizasyon içermeyen iyi tasarlanmış kontrollü çalışma (Yarı-deneysel)', 'Orta-yüksek müdahale kanıtı'],
            ['Düzey IV', 'İyi tasarlanmış vaka-kontrol ve kohort çalışmaları (Gözlemsel analitik)', 'Etiyoloji ve prognoz sorularında güçlü'],
            ['Düzey V', 'Tanımlayıcı ve nitel çalışmaların sistematik derlemesi', 'Hasta deneyimi ve anlamlandırma'],
            ['Düzey VI', 'Tek bir tanımlayıcı veya nitel çalışma', 'Keşfedici ve hipotez üretici'],
            ['Düzey VII', 'Otoritelerin ve uzman komitelerinin görüş ve raporları', 'Deneysel kanıt yokluğunda rehberlik']
          ]
        }
      },
      {
        id: 'ak3-sec-3',
        heading: '3. Cerrahide Kanıta Dayalı Dönüşüm: ERAS Protokolleri ve PACU Değerlendirmesi',
        paragraphs: [
          'ERAS® (Enhanced Recovery After Surgery) protokolleri, cerrahi travmaya bağlı metabolik ve endokrin stres yanıtını minimize ederek organ fonksiyonlarını korumayı ve iyileşmeyi hızlandırmayı amaçlayan multimodal, disiplinlerarası kanıta dayalı bakım yollarıdır [3]. Geleneksel “gece yarısından sonra aç bırakma, rutin nazogastrik sonda, geç mobilizasyon ve opioid ağırlıklı analjezi” uygulamalarının yerini yüksek düzeyli RKÇ’lerle desteklenen modern uygulamalar almıştır [3].',
          'Postanestezi Bakım Ünitesinden (PACU) servise güvenli taburculuk kararında objektif ve standardize bir ölçüm aracı olarak Modifiye Aldrete Skorlama Sistemi kullanılır [4]. Aktivite, solunum, dolaşım, bilinç ve oksijen satürasyonu parametrelerinin her biri 0–2 arasında puanlanır; hastanın servise transferi için toplam puanın ≥9/10 olması ve hayati parametrelerin stabil seyretmesi gerekir [4, 5].'
        ],
        structuredPoints: [
          {
            term: 'Preoperatif Açlık Modernizasyonu',
            detail:
              'ASA ve ERAS kılavuzlarına göre sağlıklı erişkinlerde anestezi indüksiyonundan 6 saat öncesine kadar hafif katı gıda, 2 saat öncesine kadar ise berrak sıvı ve karbonhidratlı içecekler güvenle tüketilebilir [3].',
            citationIds: [3]
          },
          {
            term: 'Multimodal Opioid-Koruyucu Analjezi',
            detail:
              'Parasetamol, NSAİİ’ler, rejyonel sinir blokları veya torasik epidural analjezi kombinasyonu ile opioid tüketimi, postoperatif ileus ve solunum depresyonu anlamlı biçimde azaltılır [3].',
            citationIds: [3]
          },
          {
            term: 'Erken Oral Beslenme ve Mobilizasyon',
            detail:
              'Cerrahi sonrası ilk 24 saat içinde erken mobilizasyon ve tolere edilir edilmez oral alım; kas kaybını, insülin direncini, atelektaziyi ve venöz tromboembolizm riskini azaltır [3, 5].',
            citationIds: [3, 5]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Elektif cerrahi öncesi geleneksel gece yarısı açlığı yerine katılar için 6 saat, berrak sıvılar ve karbonhidratlı solüsyonlar için 2 saatlik açlık protokolü uygulanmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt (Düzey Ia)',
        sourceShort: 'ERAS Society Guidelines (2017)',
        citationId: 3
      },
      {
        recommendation:
          'Rutin nazogastrik dekompresyon ve gereksiz periton/yara dreni kullanımından kaçınılmalı, üriner kateterler mümkün olan en erken sürede (çoğunlukla 24 saat içinde) çekilmelidir.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'ERAS Society Guidelines (2017)',
        citationId: 3
      },
      {
        recommendation:
          'Klinik hemşirelik protokolleri güncellenirken PICOT formatı ile sistematik literatür taraması yapılmalı ve Düzey I–II kanıtlar kurumsal bakım standartlarına entegre edilmelidir.',
        evidenceLevel: 'Profesyonel Standart · KDU Modeli',
        sourceShort: 'Melnyk & Fineout-Overholt (2023)',
        citationId: 1
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 1 · Sağlığı Geliştirme',
        nandaDiagnosis: 'Gelişmiş Sağlık Öz-Yönetimine Hazır Oluş (ERAS Preoperatif Eğitim)',
        nocOutcome: 'Bilgi: Tedavi Rejimi; Cerrahi İyileşme: Erken Postoperatif Dönem',
        nicInterventions: [
          'Preoperatif dönemde hastaya ERAS hedeflerini (açlık saatleri, solunum egzersizi, erken mobilizasyon, ağrı ölçeği) yazılı ve sözlü öğretme',
          'Sigara ve alkolün cerrahiden en az 4 hafta önce bırakılması için danışmanlık sağlama',
          'Malnütrisyon taraması (NRS-2002) yaparak beslenme riski olan hastaları diyetisyenle koordine etme'
        ],
        rationale:
          'Yapılandırılmış preoperatif eğitim hasta anksiyetesini azaltır, postoperatif erken mobilizasyon ve spirometre uyumunu artırarak komplikasyon oranlarını düşürür [3, 5].',
        citationId: 3
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Cerrahi İyileşmede Gecikme Riski',
        nocOutcome: 'Cerrahi İyileşme: Konvalesans; Fizyolojik Stabilite',
        nicInterventions: [
          'PACU çıkışında Modifiye Aldrete Skorunun ≥9 olduğunu doğrulama',
          'Multimodal analjezi ve profilaktik antiemetik (PONV skoru Apfel kriterlerine göre) uygulaması',
          'Postoperatif 0. gün yatak kenarında oturma ve 1. gün yardımlı yürüyüş protokolünü uygulama'
        ],
        rationale:
          'ERAS bileşenlerinin tekil değil paket (bundle) hâlinde ≥%70 uyumla uygulanması postoperatif komplikasyonları %30–50 oranında azaltmaktadır [3].',
        citationId: 3
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Preoperatif Berrak Sıvı Açlığı',
        referenceRange: 'Anesteziden 2 saat öncesine kadar serbest',
        pathologicalThreshold: '>12 saat uzamış açlık (insülin direnci & katabolizma)',
        physiologicalRationale: 'Uzamış açlık hepatik glikojen depolarını tüketerek cerrahi stres yanıtını ve postoperatif hiperglisemiyi şiddetlendirir.'
      },
      {
        parameter: 'Preoperatif Katı Gıda Açlığı',
        referenceRange: 'Anesteziden 6 saat öncesi (yağlı gıda 8 saat)',
        pathologicalThreshold: '<6 saat (pulmoner aspirasyon riski)',
        physiologicalRationale: 'Normal gastrik boşalma süresine göre belirlenmiş uluslararası ASA/ERAS güvenlik eşiğidir.'
      },
      {
        parameter: 'Modifiye Aldrete Skoru',
        referenceRange: '≥9 / 10 puan (PACU taburculuk kriteri)',
        pathologicalThreshold: '≤8 puan (PACU gözlemi sürdürülür)',
        physiologicalRationale: 'Aktivite, solunum, dolaşım, bilinç ve SpO2 üzerinden post-anestezik derlenmeyi nesnel olarak ölçer.'
      },
      {
        parameter: 'Apfel PONV Risk Skoru',
        referenceRange: '0 – 1 faktör (Düşük risk)',
        pathologicalThreshold: '≥2 faktör (Kombine antiemetik profilaksi endikasyonu)',
        physiologicalRationale: 'Kadın cinsiyet, sigara içmeme, PONV/taşıt tutması öyküsü ve post-op opioid kullanımı bulantı-kusmayı öngörür.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Melnyk, B. M., & Fineout-Overholt, E. (2023). Evidence-Based Practice in Nursing & Healthcare: A Guide to Best Practice (5th ed.). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2023
      },
      {
        id: 2,
        citation:
          'Joanna Briggs Institute (JBI). (2014). JBI Levels of Evidence and Grades of Recommendation. The Joanna Briggs Institute, University of Adelaide.',
        sourceType: 'kilavuz',
        year: 2014
      },
      {
        id: 3,
        citation:
          'Ljungqvist, O., Scott, M., & Fearon, K. C. (2017). Enhanced Recovery After Surgery: A Review. JAMA Surgery, 152(3), 292–298.',
        sourceType: 'derleme_makale',
        year: 2017
      },
      {
        id: 4,
        citation:
          'Aldrete, J. A. (1995). The post-anesthesia recovery score revisited. Journal of Clinical Anesthesia, 7(1), 89–91.',
        sourceType: 'derleme_makale',
        year: 1995
      },
      {
        id: 5,
        citation:
          'Harding, M. M., Kwong, J., Hagler, D., & Reinisch, C. (2023). Lewis’s Medical-Surgical Nursing: Assessment and Management of Clinical Problems (12th ed., Chapter 1 & Chapter 19). Elsevier.',
        sourceType: 'ders_kitabi',
        year: 2023
      }
    ]
  },

  {
    id: 'akad-hafta-04',
    weekNumber: 4,
    weekLabel: '4. Hafta',
    dateLabel: '08.10.2026',
    examPeriod: 'vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Göğüs Cerrahisi Hemşireliği',
    title: 'Göğüs Cerrahisi (VATS / Lobektomi) ve Kapalı Su Altı Drenaj Hemşireliği',
    shortTitle: 'Göğüs Cerrahisi & Göğüs Tüpü',
    abstract:
      'Akciğer rezeksiyonları (kama rezeksiyon, segmentektomi, lobektomi, pnömonektomi) ve video yardımlı torakoskopik cerrahi (VATS) sonrası plevral negatif basıncın yeniden tesis edilmesi, pulmoner komplikasyonların (atelektazi, pnömoni, uzamış hava kaçağı) önlenmesi ve kapalı su altı drenaj sisteminin güvenli yönetimi göğüs cerrahisi hemşireliğinin odak noktasıdır. Bu bölüm, ESTS/ERAS Akciğer Cerrahisi ve BTS Plevral Hastalıklar kılavuzlarını temel alır.',
    estimatedReadMinutes: 11,
    keywords: [
      'VATS ve Lobektomi',
      'Kapalı Su Altı Drenaj',
      'Plevral Negatif Basınç',
      'Hava Kaçağı ve Osilasyon',
      'Subkutan Amfizem',
      'Pulmoner Rehabilitasyon'
    ],
    sections: [
      {
        id: 'ak4-sec-1',
        heading: '1. Toraks Fizyolojisi ve Akciğer Rezeksiyon Tiplerinin Hemşirelik Karşılığı',
        paragraphs: [
          'Fizyolojik koşullarda plevral boşlukta atmosfer basıncına göre negatif bir basınç (-4 ile -8 cmH2O) bulunur; bu negatif basınç akciğer parankiminin göğüs duvarına yapışık ve ekspanse kalmasını sağlar [1]. Torakotomi veya VATS sırasında plevral boşluk atmosfer basıncına açıldığında akciğer kollabe olur; cerrahi sonunda plevral boşluktaki hava ve sıvıyı tahliye edip negatif basıncı yeniden oluşturmak amacıyla toraks tüpü yerleştirilir [1, 2].',
          'Minimal invaziv yaklaşım olan VATS, klasik posterolateral torakotomiye kıyasla daha küçük insizyonlar ve kostal ekartasyon gerektirmemesi sayesinde daha az postoperatif ağrı, daha iyi solunum mekaniği ve daha kısa hastanede kalış süresi sağlar [2]. Pnömonektomi (tek akciğerin tamamen çıkarılması) sonrası ise rezeksiyon boşluğunda mediastinal şifti önlemek için genellikle dren konulmaz veya konulduysa negatif aspirasyon uygulanmadan dengeli drenaj izlenir [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Lobektomi vs. Pnömonektomi Pozisyon Farkı',
            detail:
              'Lobektomi sonrası kalan akciğer lobunun ekspansiyonu için her iki yana dönüş (genellikle sağlam tarafa yatış ventilasyon-perfüzyonu artırır) uygunken; pnömonektomi sonrası hasta mediastinal kaymayı önlemek için ameliyat tarafına veya sırtüstü (supin) pozisyonlanır, sağlam taraf üzerine tam yatırılmaz [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Ağrı Yönetimi ve Solunum Mekaniği',
            detail:
              'Toraks insizyonları derin inspirasyon ve öksürüğü kısıtlayarak sekresyon stazına ve atelektaziye yol açar; ESTS/ERAS kılavuzu torasik epidural veya paravertebral blok ile multimodal analjeziyi önerir [2].',
            citationIds: [2]
          }
        ]
      },
      {
        id: 'ak4-sec-2',
        heading: '2. Üç Odacıklı Kapalı Su Altı Drenaj Sisteminin Çalışma İlkeleri',
        paragraphs: [
          'Modern kapalı su altı göğüs drenaj sistemleri üç fonksiyonel bölmeden oluşur: (1) Drenaj Toplama Bölmesi (sıvı hacmini ve rengini izler), (2) Su Altı Mühür (Water-Seal) Bölmesi (2 cm steril su sütunu tek yönlü valf görevi görerek havanın çıkışına izin verir, geri dönüşünü engeller) ve (3) Aspirasyon (Emme) Kontrol Bölmesi (genellikle -15 ile -20 cmH2O arası düzenlenmiş vakum uygular) [1, 3].',
          'Su altı bölmesinde solunumla senkronize sıvı seviyesi hareketi (osilasyon/tidaling) tüpün plevral boşlukta açık ve çalışır olduğunu gösterir [1]. İnspirasyonda seviye yükselir (spontan solunumda), ekspirasyonda düşer; mekanik ventilasyondaki hastada ise bu hareket ters yöndedir. Osilasyonun aniden durması ya akciğerin tamamen ekspanse olduğunu ya da tüpün kıvrıldığını/pıhtıyla tıkandığını gösterir [1, 3].'
        ],
        structuredPoints: [
          {
            term: 'Hava Kaçağı (Bubbling) Değerlendirmesi',
            detail:
              'Su altı bölmesinde öksürük veya ekspirasyonla aralıklı kabarcıklanma plevral boşluktan hava tahliyesini gösterir; sürekli ve şiddetli kabarcıklanma ise bronkoplevral fistül veya sistem bağlantılarında hava kaçağına işaret eder [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'Tüp Sağma (Milking/Stripping) ve Klempleme Yasağı',
            detail:
              'BTS ve AORN/AACN kanıtlarına göre göğüs tüpünün rutin sağılması (stripping) plevral boşlukta -400 cmH2O’ya varan aşırı negatif basınç oluşturarak akciğer parankimine zarar verir ve önerilmez [1, 3]. Tüp, hava kaçağı varken asla klemplenmemelidir; klempleme tansiyon pnömotoraksa yol açar [3].',
            citationIds: [1, 3]
          },
          {
            term: 'Tüpün Yerinden Çıkması veya Sistemin Kırılması',
            detail:
              'Tüp göğüs duvarından tamamen çıkarsa yara üzerine üç kenarı bantlı (tek yönlü valf işlevi gören) steril vazelinli/oklüziv gazlı bez yerleştirilerek açık pnömotoraks önlenir ve acil hekime bildirilir; drenaj ünitesi kırılırsa tüp ucu geçici olarak steril su şişesine 2–3 cm batırılır [1, 4].',
            citationIds: [1, 4]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 4.1: Kapalı Su Altı Drenaj Sisteminde Normal ve Patolojik Bulguların Yorumu',
          headers: ['İzlem Parametresi', 'Beklenen / Normal Bulgu', 'Patolojik / Uyarıcı Bulgu', 'Hemşirelik Eylemi'],
          rows: [
            ['Drenaj Miktarı ve Niteliği', 'İlk saatlerde serohemorajik, giderek seröz; <100 mL/saat', '≥100–200 mL/saat parlak kırmızı taze kanama veya ani durma', 'Vital bulguları değerlendir, drenajı işaretle, acil cerraha bildir'],
            ['Su Altı Bölmesi (Osilasyon)', 'Solunumla 5–10 cm senkronize hareket', 'Ani kesilme (akciğer tam ekspanse değilse)', 'Tüpte kıvrılma, yatak altı sıkışma veya bağımlı halka (dependent loop) kontrolü'],
            ['Su Altı Bölmesi (Kabarcık)', 'Pnömotoraks/rezeksiyon sonrası aralıklı, giderek azalan', 'Sürekli ve yoğun kabarcıklanma', 'Bağlantı noktalarını kontrol et; bronkoplevral fistül açısından hekimi bilgilendir'],
            ['Göğüs Duvarı Palpasyonu', 'Krepitasyon yok', 'Cilt altında kar yağışı/baloncuk hissi (subkutan amfizem)', 'Yayılım sınırlarını kalemle işaretle, hava yolu ve SpO2’yi yakından izle']
          ]
        }
      },
      {
        id: 'ak4-sec-3',
        heading: '3. Postoperatif Pulmoner Rehabilitasyon ve Erken Komplikasyonların Önlenmesi',
        paragraphs: [
          'Göğüs cerrahisi sonrası en sık morbidite nedeni postoperatif pulmoner komplikasyonlardır (PPC: atelektazi, pnömoni, solunum yetmezliği) [2]. ESTS/ERAS kılavuzları; preoperatif sigara bırakma (en az 4 hafta), erken mobilizasyon (ilk 24 saat içinde), derin solunum ve destekli öksürme egzersizleri ile drenaj sisteminin göğüs seviyesinin altında tutularak bağımlı halkalardan (fluid-filled loops) arındırılmasını güçlü kanıtlarla vurgular [2, 3].',
          'Bununla birlikte lobektomi sonrası paroksismal atriyal fibrilasyon (PAF) %10–20 oranında görülebilen önemli bir kardiyak komplikasyondur; özellikle ileri yaş, geniş rezeksiyon ve hipoksemi/elektrolit imbalansı (K+, Mg2+) riski artırır [2].'
        ],
        structuredPoints: [
          {
            term: 'İnsentif Spirometre ve Destekli Öksürme',
            detail:
              'Uyanık olunan her saatte 10 kez yavaş ve derin inspirasyonla alveoler açılma desteklenir; öksürme sırasında insizyon bölgesi yastıkla desteklenerek ağrı kaynaklı solunum kısıtlanması azaltılır [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Göğüs Tüpü Çekim Kriterleri ve Valsalva Manevrası',
            detail:
              'Hava kaçağı kesildiğinde, akciğer grafisinde tam ekspansiyon sağlandığında ve 24 saatlik seröz drenaj genellikle <200–300 mL (veya dijital sistemde <20 mL/dk hava kaçağı) düzeyine indiğinde tüp çekilir; çekim anında hastaya derin nefes alıp tutması (Valsalva) öğretilerek plevraya hava girişi önlenir [1, 2, 3].',
            citationIds: [1, 2, 3]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Erken evre akciğer rezeksiyonlarında postoperatif ağrı, pulmoner komplikasyon ve yatış süresini azaltmak için açık torakotomi yerine VATS tercih edilmelidir.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'ESTS / ERAS Lung Surgery (2019)',
        citationId: 2
      },
      {
        recommendation:
          'Göğüs tüpü drenajında tek tüp kullanımı iki tüpe kıyasla eşit etkinlikte olup daha az ağrıya yol açar; dijital drenaj sistemleri hava kaçağı kararlarında tutarlılığı artırır.',
        evidenceLevel: 'Güçlü Öneri · Orta-Yüksek Kanıt',
        sourceShort: 'ESTS / ERAS Lung Surgery (2019)',
        citationId: 2
      },
      {
        recommendation:
          'Aktif hava kaçağı bulunan bir göğüs tüpü, tansiyon pnömotoraks riski nedeniyle nakil veya pozisyon değişimi sırasında kesinlikle klemplenmemelidir.',
        evidenceLevel: 'Güçlü Öneri · Klinik Güvenlik Standardı',
        sourceShort: 'BTS Pleural Disease Guideline (2023)',
        citationId: 3
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 3 · Eliminasyon ve Değişim',
        nandaDiagnosis: 'Gaz Değişiminde Bozulma Riski (Alveoler-Kapiller Yüzey Kaybı, Atelektazi veya Hava Kaçağı)',
        nocOutcome: 'Solunum Durumu: Gaz Değişimi ve Ventilasyon',
        nicInterventions: [
          'Her 2–4 saatte bir akciğer seslerinin oskültasyonu, solunum derinliği, SpO2 ve arteriyel kan gazı izlemi',
          'Kapalı su altı drenaj ünitesini göğüs seviyesinin altında dik konumda tutma, bağımlı halkaları düzeltme',
          'Multimodal analjezi sonrası her saat başı insentif spirometre, derin solunum ve destekli öksürme uygulaması'
        ],
        rationale:
          'Rezeksiyon sonrası kalan akciğer parankiminin tam ekspansiyonu ve ventilasyon-perfüzyon (V/Q) uyumunun korunması için plevral negatif basınç sürekliliği ve etkin sekresyon klirensi şarttır [1, 2].',
        citationId: 2
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Etkisiz Solunum Örüntüsü (Torakotomi/VATS İnsizyon Ağrısına Bağlı)',
        nocOutcome: 'Ağrı Kontrolü; Solunum Durumu: Ventilasyon',
        nicInterventions: [
          'Dinlenme ve öksürme sırasındaki ağrıyı sayısal ölçekle (NRS 0–10) düzenli değerlendirme',
          'Torasik epidural/paravertebral analjezi ve parasetamol/NSAİİ kombinasyonunu planlı uygulama',
          'Ameliyat tarafındaki omuz ekleminde donuk omuzu önlemek için 1. günden itibaren pasif/aktif ROM egzersizleri başlatma'
        ],
        rationale:
          'Kontrolsüz torasik ağrı yüzeyel solunuma, fonksiyonel rezidüel kapasitede düşüşe ve atelektazi-pnömoni kaskadına neden olur [1, 2].',
        citationId: 2
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Su Altı Mühür Sütunu',
        referenceRange: '2 cm steril su',
        pathologicalThreshold: '<2 cm (hava geri kaçış riski) / >4 cm (ekspirasyon direnci)',
        physiologicalRationale: '2 cm hidrostatik sütun havanın plevradan dışarı çıkmasına izin verirken inspirasyonda atmosfer havasının girişini engeller.'
      },
      {
        parameter: 'Standart Aspirasyon Basıncı',
        referenceRange: '-10 ile -20 cmH2O',
        pathologicalThreshold: '>-20 cmH2O yüksek vakum (hava kaçağı uzaması)',
        physiologicalRationale: 'Fizyolojik negatif plevral basıncı destekler; aşırı vakum parankimal hava kaçağını artırabilir.'
      },
      {
        parameter: 'Saatlik Hemorajik Drenaj Eşiği',
        referenceRange: '<100 mL/saat (giderek serözleşen)',
        pathologicalThreshold: '>100–200 mL/saat (ardışık 2–3 saat parlak kırmızı)',
        physiologicalRationale: 'İnterkostal arter veya vasküler güdük kanamasını düşündürür ve acil re-torakotomi/VATS revizyonu gerektirebilir.'
      },
      {
        parameter: 'Hedef Oksijen Satürasyonu (SpO2)',
        referenceRange: '≥%94 (KOAH’ta %88–92)',
        pathologicalThreshold: '<%90 veya bazale göre ani ≥%4 düşüş',
        physiologicalRationale: 'Hipoksemi atelektazi, pnömotoraks, pulmoner emboli veya plevral efüzyonun erken göstergesidir.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 25: Management of Patients with Chest and Lower Respiratory Tract Disorders). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Batchelor, T. J. P., Rasburn, N. J., Abdelnour-Berchtold, E., et al. (2019). Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS®) Society and the European Society of Thoracic Surgeons (ESTS). European Journal of Cardio-Thoracic Surgery, 55(1), 91–115.',
        sourceType: 'kilavuz',
        year: 2019
      },
      {
        id: 3,
        citation:
          'Roberts, M. E., Rahman, N. M., Maskell, N. A., et al. (2023). British Thoracic Society Guideline for pleural disease. Thorax, 78(Suppl 3), s1–s42.',
        sourceType: 'kilavuz',
        year: 2023
      },
      {
        id: 4,
        citation:
          'Aksoy, G., Kanan, N., & Akyolcu, N. (Ed.). (2017). Cerrahi Hemşireliği I–II (Göğüs Cerrahisi ve Hemşirelik Bakımı). Nobel Tıp Kitabevleri.',
        sourceType: 'ders_kitabi',
        year: 2017
      }
    ]
  },

  {
    id: 'akad-hafta-05',
    weekNumber: 5,
    weekLabel: '5. Hafta',
    dateLabel: '15.10.2026',
    examPeriod: 'vize',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi ve Travmatoloji Hemşireliği',
    title: 'Kırık, Alçı, Çoklu Travma ve Akut Kompartman Sendromu Hemşireliği',
    shortTitle: 'Kırık, Travma & Kompartman',
    abstract:
      'Kas-iskelet sistemi travmaları ve kırık cerrahisinde hemşirelik bakımı; ATLS ilkelerine göre sistematik birincil-ikincil değerlendirme, nörovasküler bütünlüğün izlemi, alçı ve traksiyon komplikasyonlarının önlenmesi ile akut kompartman sendromu (AKS) ve yağ embolisi sendromu (YES) gibi ekstremiteyi ve yaşamı tehdit eden acillerin erken tanınmasına odaklanır.',
    estimatedReadMinutes: 11,
    keywords: [
      'Kırık İyileşmesi',
      'Akut Kompartman Sendromu',
      '6P Nörovasküler Değerlendirme',
      'Yağ Embolisi Sendromu',
      'Alçı ve Traksiyon Bakımı',
      'ATLS ABCDE'
    ],
    sections: [
      {
        id: 'ak5-sec-1',
        heading: '1. Çoklu Travmada ATLS Yaklaşımı ve Kırık İyileşme Biyolojisi',
        paragraphs: [
          'Çoklu travmalı hastada Amerikan Cerrahlar Birliği’nin ATLS (Advanced Trauma Life Support) protokolü, önce yaşamı tehdit eden sorunların ele alındığı ABCDE birincil değerlendirme sırasını zorunlu kılar: A (Servikal stabilizasyonla hava yolu), B (Solunum ve ventilasyon), C (Kanama kontrolü ve dolaşım), D (Nörolojik değerlendirme — GKS ve pupiller), E (Soyma ve hipotermiden koruma) [2].',
          'Kemik kırıklarının fizyolojik iyileşmesi birbiriyle örtüşen dört evrede gerçekleşir: (1) Hematom ve inflamasyon evresi (ilk 48–72 saat), (2) Fibrokartilajinöz (yumuşak) kallus oluşumu (1–3. haftalar), (3) Kemiksi (sert) kallus mineralizasyonu (3–12. haftalar) ve (4) Remodeling/yeniden şekillenme (aylar–yıllar) [1]. Açık kırıklarda (Gustilo-Anderson sınıflaması) enfeksiyon ve osteomiyelit riskini azaltmak için erken IV antibiyotik, tetanoz profilaksisi ve cerrahi debridman/irigasyon temel standarttır [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Alçı Bakım İlkeleri',
            detail:
              'Alçı kuruyana kadar parmak uçlarıyla değil avuç içi ile tutularak çökme ve iç bası noktası oluşumu önlenir; alçı kenarları petalleme (moleskin) ile yumuşatılır ve kaşıntı için alçı içine asla yabancı cisim sokulmaz [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'İskelet Traksiyonu ve Pin Yolu Bakımı',
            detail:
              'Traksiyon ağırlıkları serbestçe asılı durmalı, yere veya yatak kenarına değmemeli ve hekim istemi olmadan kaldırılmamalıdır; pin giriş yerleri kızarıklık, pürülan akıntı ve gevşeme yönünden günlük değerlendirilir [1, 4].',
            citationIds: [1, 4]
          }
        ]
      },
      {
        id: 'ak5-sec-2',
        heading: '2. Akut Kompartman Sendromu (AKS) Patofizyolojisi ve AAOS Kılavuz İlkeleri',
        paragraphs: [
          'Akut kompartman sendromu, esnemeyen fasyal bir osteofasyal kompartman içinde (en sık bacağın anterior kompartmanı ve önkol) kanama veya ödem nedeniyle doku basıncının kapiller perfüzyon basıncını aşması sonucu gelişen ilerleyici mikrovasküler iskemi ve kas-sinir nekrozu tablosudur [1, 3].',
          'AAOS (2019) klinik uygulama kılavuzu, AKS tanısında en erken ve en duyarlı klinik bulgunun “hasarla orantısız, opioid analjeziklere yanıt vermeyen ve kompartmandaki kasların pasif gerilmesiyle şiddetlenen ağrı” olduğunu vurgular [3]. Nabızsızlık (pulselessness) ve paralizi çok geç bulgulardır; nabzın palpe edilmesi AKS’yi kesinlikle dışlamaz [1, 3]. İskeminin 4–6 saati aşması geri dönüşümsüz kas nekrozuna ve Volkmann iskemik kontraktürüne yol açar [1, 3].'
        ],
        structuredPoints: [
          {
            term: 'Delta Basınç (ΔP) Ölçümü',
            detail:
              'Tanıda şüphe varsa veya hasta bilinci kapalıysa intrakompartmantal basınç ölçülür; ΔP = Diyastolik Kan Basıncı (DKB) − Kompartman Basıncı ≤30 mmHg (veya mutlak basınç >30 mmHg) acil cerrahi fasyotomi endikasyonudur [3].',
            citationIds: [3]
          },
          {
            term: 'AKS Şüphesinde Kritik Hemşirelik Müdahalesi',
            detail:
              'Ekstremite kalp seviyesinde tutulur (kalp seviyesinin üzerine aşırı elevasyon arteriyel perfüzyon basıncını düşürerek iskemiyi kötüleştirir!), soğuk uygulama yapılmaz, tüm dairesel alçı ve sargılar cilde kadar kesilerek (bivalving) gevşetilir ve acil fasyotomi hazırlanır [1, 3, 4].',
            citationIds: [1, 3, 4]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 5.1: Ortopedik Travmada İki Kritik Acil Tablonun Karşılaştırması (AKS vs. Yağ Embolisi Sendromu)',
          headers: ['Özellik', 'Akut Kompartman Sendromu (AKS)', 'Yağ Embolisi Sendromu (YES)'],
          rows: [
            ['En Sık İlişkili Travma', 'Tibia diafiz kırığı, önkol kırıkları, sıkı alçı/bandaj, ezilme yaralanması', 'Femur ve pelvis gibi uzun kemik/çoklu kırıklar, intramedüller çivileme'],
            ['Başlangıç Zamanı', 'İlk 24 – 48 saat (en yüksek risk ilk 24 saat)', 'Travmadan 24 – 72 saat sonra'],
            ['Kardinal Erken Bulgular', 'Analjeziye dirençli orantısız ağrı, pasif germe ile ağrı, parestezi, gergin kompartman', 'Klasik triad: Hipoksemi/taşipne + Nörolojik değişiklik (konfüzyon) + Göğüs/aksilla/konjonktivada peteşiyal döküntü'],
            ['Kesin / Öncelikli Tedavi', 'Sargı/alçının cilde kadar açılması, kalp seviyesinde tutma, acil cerrahi fasyotomi', 'Yüksek akımlı O2 / ventilasyon desteği, erken kırık stabilizasyonu, hemodinamik destek']
          ]
        }
      },
      {
        id: 'ak5-sec-3',
        heading: '3. Yağ Embolisi Sendromu (YES) ve Rabdomiyoliz İzlemi',
        paragraphs: [
          'Uzun kemik (özellikle femur) ve pelvis kırıklarından 24–72 saat sonra kemik iliğinden salınan yağ globüllerinin pulmoner ve sistemik kapillerlere ulaşması (mekanik teori) ile serbest yağ asitlerinin endotel hasarı oluşturması (biyokimyasal teori) sonucu Yağ Embolisi Sendromu gelişir [1, 4]. En erken bulgu sıklıkla açıklanamayan hipoksemi (PaO2 <60 mmHg), taşipne, taşikardi ve mental durum değişikliğidir; boyun, aksilla, göğüs ön duvarı ve konjonktivada beliren peteşiler patognomonik kabul edilir [1, 4].',
          'Yaygın kas ezilmesi veya gecikmiş kompartman sendromunda yıkılan kas hücrelerinden dolaşıma salınan miyoglobin, kreatin kinaz (CK) ve potasyum; hiperkalemiye bağlı kardiyak aritmilere ve renal tübüler obstrüksiyonla akut böbrek hasarına (rabdomiyoliz) neden olabilir [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'YES Önlenmesinde Erken Fiksasyon',
            detail:
              'Uzun kemik kırıklarının erken anatomik immobilizasyonu ve cerrahi stabilizasyonu ile gereksiz manipülasyonun azaltılması YES insidansını belirgin biçimde düşürür [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Rabdomiyolizde Renal Koruma',
            detail:
              'Koyu çay/kola rengi idrar (miyoglobinüri) ve yükselen CK (>5.000 U/L) durumunda agresif izotonik kristaloid hidrasyonu ile saatlik idrar çıkışının ≥100–200 mL/saat düzeyinde sürdürülmesi hedeflenir [1, 2].',
            citationIds: [1, 2]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Akut kompartman sendromu şüphesinde tekrarlayan seri klinik muayene esas alınmalı; bilinçsiz veya muayeneye uyumsuz hastalarda intrakompartmantal basınç ölçümü (ΔP ≤30 mmHg) ile tanı desteklenmelidir.',
        evidenceLevel: 'Güçlü Öneri · Sistematik Kanıt',
        sourceShort: 'AAOS Acute Compartment Syndrome CPG (2019)',
        citationId: 3
      },
      {
        recommendation:
          'Çoklu travma hastalarında gizli yaralanmaları ve önlenebilir mortaliteyi azaltmak için yapılandırılmış ATLS ABCDE birincil değerlendirmesi eksiksiz uygulanmalıdır.',
        evidenceLevel: 'Uluslararası Travma Standardı',
        sourceShort: 'ACS ATLS 10th Ed. (2018)',
        citationId: 2
      },
      {
        recommendation:
          'Alçı, atel veya cerrahi fiksasyon uygulanan tüm ortopedi hastalarında ilk 24 saatte saatlik 6P nörovasküler değerlendirme (ağrı, solukluk, parestezi, paralizi, nabız, ısı/kapiller dolum) kayıt altına alınmalıdır.',
        evidenceLevel: 'Klinik Bakım Standardı',
        sourceShort: 'NAON Core Curriculum / Brunner (2022)',
        citationId: 1
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Etkisiz Periferik Doku Perfüzyonu Riski (Ödem, Sıkı Alçı veya Kompartman Basıncı Artışı)',
        nocOutcome: 'Doku Perfüzyonu: Periferik; Nörolojik Durum: Periferik',
        nicInterventions: [
          'Distal ekstremitede 6P bulgularını (özellikle pasif parmak germe ağrısı ve parestezi) ve kapiller dolum zamanını (<2 sn) düzenli değerlendirme',
          'AKS bulguları saptandığında ekstremiteyi kalp hizasında tutma, soğuk uygulamayı durdurma ve alçı/bandajın tamamen açılmasını sağlama',
          'İki ekstremitenin çevre ölçümü, cilt ısısı ve nabız kalitesini karşılaştırmalı kaydetme'
        ],
        rationale:
          'Mikrovasküler perfüzyon basıncı kritik eşiğin altına indiğinde 4–6 saat içinde geri dönüşsüz miyonekroz ve kalıcı sinir hasarı başlar; erken tanı ekstremite kurtarıcıdır [1, 3].',
        citationId: 3
      },
      {
        domain: 'Alan 3 · Eliminasyon ve Değişim',
        nandaDiagnosis: 'Gaz Değişiminde Bozulma Riski (Yağ Embolisi Sendromu)',
        nocOutcome: 'Solunum Durumu: Gaz Değişimi; Nörolojik Durum: Bilinç',
        nicInterventions: [
          'Uzun kemik kırıklarında ilk 72 saat boyunca sürekli SpO2, solunum sayısı ve mental durum (huzursuzluk, konfüzyon) izlemi',
          'Aksilla, üst göğüs ve konjonktivada peteşiyal döküntü kontrolü',
          'Kırık ekstremitenin gereksiz hareketini önleme ve hipoksemi geliştiğinde derhal oksijen desteği başlatma'
        ],
        rationale:
          'YES’te nörolojik bulgular ve hipoksemi peteşilerden önce ortaya çıkar; erken oksijenasyon ve ventilasyon desteği mortaliteyi azaltır [1, 4].',
        citationId: 1
      }
    ],
    clinicalParameters: [
      {
        parameter: 'İntrakompartmantal Delta Basınç (ΔP)',
        referenceRange: '>30 mmHg (Normal doku basıncı 0–8 mmHg)',
        pathologicalThreshold: 'ΔP ≤30 mmHg (DKB − Kompartman Basıncı)',
        physiologicalRationale: 'Diyastolik basınç ile kompartman basıncı farkının ≤30 mmHg’ye inmesi kapiller kapanma ve doku iskemisi eşiğidir.'
      },
      {
        parameter: 'Kapiller Dolum Zamanı (KDZ)',
        referenceRange: '<2 saniye',
        pathologicalThreshold: '≥3 saniye',
        physiologicalRationale: 'Distal mikrosirkülasyon perfüzyonunun yatak başı hızlı göstergesidir.'
      },
      {
        parameter: 'Arteriyel Oksijen Basıncı (PaO2 — YES Şüphesi)',
        referenceRange: '80 – 100 mmHg',
        pathologicalThreshold: '<60 mmHg (Gurd Majör Kriteri)',
        physiologicalRationale: 'Pulmoner kapiller yatakta yağ mikroembolileri şant etkisine ve akut hipoksemik solunum yetmezliğine yol açar.'
      },
      {
        parameter: 'Kas İskemisi Geri Dönüşüm Penceresi',
        referenceRange: 'İlk 4 saat içinde dekompresyon',
        pathologicalThreshold: '>6 – 8 saat (geri dönüşümsüz nekroz)',
        physiologicalRationale: 'Fasyotominin ilk 6 saat içinde yapılması kalıcı fonksiyon kaybını ve ampütasyon riskini önler.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 41: Management of Patients with Musculoskeletal Trauma). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'American College of Surgeons (ACS) Committee on Trauma. (2018). Advanced Trauma Life Support (ATLS) Student Course Manual (10th ed.). American College of Surgeons.',
        sourceType: 'kilavuz',
        year: 2018
      },
      {
        id: 3,
        citation:
          'American Academy of Orthopaedic Surgeons (AAOS). (2019). Management of Acute Compartment Syndrome: Evidence-Based Clinical Practice Guideline. AAOS.',
        sourceType: 'kilavuz',
        year: 2019
      },
      {
        id: 4,
        citation:
          'National Association of Orthopaedic Nurses (NAON). (2022). Core Curriculum for Orthopaedic Nursing (8th ed.). NAON; & Karadakovan, A., & Eti Aslan, F. (2020). Dahili ve Cerrahi Hastalıklarda Bakım. Akademisyen Kitabevi.',
        sourceType: 'ders_kitabi',
        year: 2022
      }
    ]
  },

  {
    id: 'akad-hafta-06',
    weekNumber: 6,
    weekLabel: '6. Hafta',
    dateLabel: '22.10.2026',
    examPeriod: 'vize',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kalp ve Damar Cerrahisi Hemşireliği',
    title: 'Koroner Arter Bypass Greft (KABG) ve Kardiyopulmoner Bypass Hemşireliği',
    shortTitle: 'KABG & Kardiyopulmoner Bypass',
    abstract:
      'Koroner Arter Bypass Greft (KABG) cerrahisi, miyokardiyal revaskülarizasyonu sağlamak amacıyla otolog arteriyel (LİMA, radiyal arter) veya venöz (büyük safen ven) greftlerin kullanıldığı majör bir açık kalp ameliyatıdır. Bu bölüm; ACC/AHA Koroner Revaskülarizasyon, EACTS Kardiyopulmoner Bypass ve ERAS® Cardiac kılavuzları ışığında KPB’nin sistemik fizyolojik etkilerini, erken postoperatif hemodinamik izlemi, kardiyak tamponadı, postoperatif atriyal fibrilasyonu ve sternum bakımını inceler.',
    estimatedReadMinutes: 12,
    keywords: [
      'KABG Cerrahisi',
      'Kardiyopulmoner Bypass (KPB)',
      'LİMA ve Safen Ven Grefti',
      'Kardiyak Tamponad (Beck Triadı)',
      'Postoperatif Atriyal Fibrilasyon',
      'ERAS Cardiac'
    ],
    sections: [
      {
        id: 'ak6-sec-1',
        heading: '1. Revaskülarizasyon Greftleri ve Kardiyopulmoner Bypass (KPB) Fizyolojisi',
        paragraphs: [
          'ACC/AHA (2022) revaskülarizasyon kılavuzu; sol ana koroner arter (LMCA) darlığı, proksimal LAD’yi içeren üç damar hastalığı ve diyabetik çok damar koroner arter hastalığında KABG’yi sınıf I öneri olarak konumlandırır [2]. Sol internal mammaryan arter (LİMA) grefti, 10 yıllık açıklık oranının %90’ın üzerinde olması nedeniyle sol ön inen artere (LAD) anastomozda altın standarttır; radiyal arter ve büyük safen ven diğer yaygın kondüitlerdir [1, 2].',
          'Kardiyopulmoner Bypass (KPB) sırasında venöz kan sağ atriyumdan alınarak oksijenatörde gaz değişimine uğratılır ve asendan aortaya geri pompalanır; bu süreçte yüksek doz heparin (ACT >480 sn), orta dereceli hipotermi ve kardiyopleji uygulanır [3]. Kanın yabancı ekstrakorporeal yüzeylerle teması sistemik inflamatuar yanıt sendromunu (SIRS), kapiller permeabilite artışını, hemodilüsyonu, trombosit tüketimini ve geçici miyokardiyal sersemlemeyi (stunning) tetikler [1, 3].'
        ],
        structuredPoints: [
          {
            term: 'Heparin Nötralizasyonu ve Protamin Sülfat',
            detail:
              'KPB sonlandırıldığında heparini nötralize etmek için yavaş IV protamin sülfat uygulanır; hızlı uygulama sistemik hipotansiyon, pulmoner vazokonstriksiyon ve anafilaktoid reaksiyona yol açabilir [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'Radiyal Arter Grefti Alımında Allen Testi',
            detail:
              'Radiyal arter kullanılacaksa ulnar kollateral dolaşımın yeterliliği Modifiye Allen Testi veya Doppler ile doğrulanmalı; greft alınan koldan kan basıncı ölçümü ve arteriyel/venöz girişim yapılmamalıdır [1, 2].',
            citationIds: [1, 2]
          }
        ]
      },
      {
        id: 'ak6-sec-2',
        heading: '2. Erken Postoperatif Yoğun Bakım İzlemi ve Kardiyak Tamponad',
        paragraphs: [
          'KABG sonrası ilk 24 saatte hemodinamik stabilite; önyük (CVP 8–12 mmHg, PCWP 12–15 mmHg), ardyük (SVR 800–1200 dyn·sn/cm5), kontraktilite (kardiyak indeks ≥2,2 L/dk/m2) ve kalp ritminin sürekli invaziv izlemiyle yönetilir [1, 4]. Mediastinal ve plevral göğüs tüplerinden gelen drenaj ilk saatlerde yakından takip edilmelidir; drenajın saatte >200 mL olması cerrahi kanamayı, yoğun kanama sonrası drenajın aniden durması ise tüp tıkanıklığı ve kardiyak tamponadı düşündürür [1, 4].',
          'Kardiyak tamponad, perikardiyal boşlukta kan veya pıhtı birikmesiyle diyastolik ventriküler doluşun kısıtlanmasıdır. Klasik Beck Triadı (hipotansiyon, juguler venöz distansiyon/yükselen CVP ve kalp seslerinin derinden gelmesi) yanında daralmış nabız basıncı, taşikardi, oligüri ve pulsus paradoksus (>10 mmHg inspiratuar sistolik düşüş) görülür; acil resternotomi gerektirir [1, 4].'
        ],
        structuredPoints: [
          {
            term: 'Postoperatif Atriyal Fibrilasyon (POAF)',
            detail:
              'KABG sonrası %20–40 oranında (en sık post-op 2.–4. günlerde) gelişir; serum K+ (4,0–4,5 mEq/L) ve Mg2+ (≥2,0 mg/dL) optimizasyonu ile preoperatif/postoperatif beta-bloker sürdürülmesi kanıtlanmış koruyucu stratejilerdir [2, 4].',
            citationIds: [2, 4]
          },
          {
            term: 'Perioperatif Glisemik Kontrol ve Mediastinit Önleme',
            detail:
              'ERAS® Cardiac kılavuzu derin sternal yara enfeksiyonunu (mediastinit) önlemek için kan glukozunun 140–180 mg/dL aralığında tutulmasını (hipoglisemiden kaçınarak) güçlü düzeyde önerir [4].',
            citationIds: [4]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 6.1: KABG Sonrası Kritik Hemodinamik Tabloların Ayırıcı Profili',
          headers: ['Klinik Tablo', 'Kan Basıncı / Kalp Hızı', 'CVP / PCWP', 'Drenaj ve Ek Bulgular', 'Öncelikli Yaklaşım'],
          rows: [
            ['Hipovolemi / Aktif Kanama', 'Düşük KB, Taşikardi', 'Düşük CVP (<5 mmHg)', 'Artmış drenaj (>200 mL/sa) veya düşük Hb', 'Kristaloid/kan ürünü replasmanı, koagülasyon kontrolü, cerrahi hemostaz'],
            ['Kardiyak Tamponad', 'Düşük KB, Dar nabız basıncı, Taşikardi', 'Hızla yükselen CVP (>15 mmHg), basınç eşitlenmesi', 'Drenajın aniden durması, derinden kalp sesleri, oligüri', 'Acil yatak başı/ameliyathane resternotomi ve dekompresyon'],
            ['Düşük Kalp Debisi Sendromu', 'Düşük KB, Taşikardi', 'Yüksek PCWP, Düşük CI (<2,0)', 'Soğuk ekstremiteler, laktat artışı, idrar <0,5 mL/kg/sa', 'İnotrop (dobutamin/milrinon), gerekirse IABP desteği']
          ]
        }
      },
      {
        id: 'ak6-sec-3',
        heading: '3. Sternum Koruması, Solunum Rehabilitasyonu ve İkincil Korunma',
        paragraphs: [
          'Medyan sternotomi iyileşmesi yaklaşık 6–8 hafta sürer [1]. Sternum dehissensi ve mediastiniti önlemek amacıyla hastaya 6–8 hafta boyunca >4–5 kg ağırlık kaldırmaması, yataktan kalkarken kollarına yüklenmeden “yan dönüp bacaklarını sarkıtarak” kalkması, öksürürken göğsünü yastıkla desteklemesi ve yara yerinde kızarıklık, pürülan akıntı veya “klik/oynama” hissi olduğunda derhal başvurması öğretilir [1, 4].',
          'ACC/AHA kılavuzu, greft açıklığını korumak ve uzun dönem mortaliteyi azaltmak için KABG sonrası tüm hastalarda (kontrendikasyon yoksa) ömür boyu düşük doz aspirin, yüksek yoğunluklu statin tedavisi, beta-bloker, kan basıncı/diyabet kontrolü ve yapılandırılmış Faz I–III kardiyak rehabilitasyon programını Sınıf I kanıtla önerir [2].'
        ],
        structuredPoints: [
          {
            term: 'Safen Ven Greft Bacağı Bakımı',
            detail:
              'Greft alınan alt ekstremitede ödemi azaltmak için otururken bacak elevasyonu, reçete edilen kompresyon çorabı kullanımı ve bacak bacak üstüne atılmaması öğretilir [1].',
            citationIds: [1]
          },
          {
            term: 'Erken Ekstübasyon (ERAS Cardiac)',
            detail:
              'Hemodinamisi stabil, normotermik ve kanaması olmayan hastalarda 6 saat içinde erken ekstübasyon mekanik ventilasyon ilişkili pnömoniyi ve yoğun bakım süresini azaltır [4].',
            citationIds: [4]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Sol ön inen koroner arter (LAD) revaskülarizasyonunda üstün uzun dönem açıklık ve sağkalım avantajı nedeniyle sol internal mammaryan arter (LİMA) grefti kullanılmalıdır.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi B-NR',
        sourceShort: 'ACC/AHA/SCAI Revascularization Guideline (2022)',
        citationId: 2
      },
      {
        recommendation:
          'KABG sonrası mediastinit ve yara enfeksiyonunu önlemek amacıyla tüm hastalarda (diyabetik ve non-diyabetik) kan glukozu <180 mg/dL hedeflenmelidir.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi B-R',
        sourceShort: 'ERAS® Cardiac Society Guidelines (2019)',
        citationId: 4
      },
      {
        recommendation:
          'Postoperatif atriyal fibrilasyon riskini azaltmak için ameliyat öncesinde kullanılan beta-bloker tedavisi kontrendikasyon yoksa postoperatif en erken dönemde yeniden başlatılmalıdır.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi A',
        sourceShort: 'ACC/AHA/SCAI Guideline (2022)',
        citationId: 2
      },
      {
        recommendation:
          'KABG sonrası tüm hastalar taburculuk öncesi yapılandırılmış kardiyak rehabilitasyon programına yönlendirilmelidir.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi A',
        sourceShort: 'ACC/AHA/SCAI Guideline (2022)',
        citationId: 2
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Kardiyak Çıktıda Azalma Riski (Miyokardiyal Sersemleme, Tamponad veya Aritmiye Bağlı)',
        nocOutcome: 'Kardiyak Pompa Etkinliği; Doku Perfüzyonu: Organlar',
        nicInterventions: [
          'Sürekli arteriyel hat, CVP, EKG ritmi (ST segmenti ve POAF izlemi) ve saatlik idrar çıkışı (≥0,5 mL/kg/sa) takibi',
          'Mediastinal drenaj miktarının saatlik ölçümü ve ani kesilme ile eşlik eden CVP yükselişinde tamponad alarmı',
          'Serum potasyum (4,0–4,5 mEq/L) ve magnezyum (≥2,0 mg/dL) düzeylerinin hekim istemiyle hedef aralıkta tutulması'
        ],
        rationale:
          'KPB sonrası miyokardiyal ödem, hipovolemi, elektrolit kayıpları ve perikardiyal kanama ilk 24 saatte hızlı hemodinamik bozulmaya neden olabilir [1, 3, 4].',
        citationId: 4
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Enfeksiyon Riski (Medyan Sternotomi ve Derin Sternal Yara Enfeksiyonu)',
        nocOutcome: 'Yara İyileşmesi: Primer İyileşme; Enfeksiyon Kontrolü',
        nicInterventions: [
          'Sternum insizyonunun eritem, eksüda, ısı artışı ve sternal instabilite (klik sesi) yönünden günlük değerlendirilmesi',
          'Kan glukozunun insülin protokolüyle 140–180 mg/dL aralığında sürdürülmesi',
          'Öksürükte yastık desteği ve 6–8 haftalık sternum koruma hareketlerinin (≤4–5 kg) uygulamalı öğretimi'
        ],
        rationale:
          'Mediastinit %10–30 mortalite taşır; hiperglisemi kontrolü, steril pansuman ve sternal stabilitenin korunması enfeksiyon riskini anlamlı biçimde azaltır [1, 4].',
        citationId: 4
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Kardiyak İndeks (CI)',
        referenceRange: '2,5 – 4,0 L/dk/m2',
        pathologicalThreshold: '<2,2 L/dk/m2 (Düşük Kalp Debisi)',
        physiologicalRationale: 'Doku oksijen sunumunun yeterli olduğunu gösteren temel pompa performansı parametresidir.'
      },
      {
        parameter: 'Santral Venöz Basınç (CVP)',
        referenceRange: '8 – 12 mmHg (Mekanik ventilasyonda)',
        pathologicalThreshold: '<5 mmHg (hipovolemi) / >15 mmHg (tamponad/sağ KY)',
        physiologicalRationale: 'Sağ ventrikül önyükünü ve perikardiyal kompresyon gelişimini yansıtır.'
      },
      {
        parameter: 'Mediastinal Drenaj Kanama Eşiği',
        referenceRange: '<100 mL/saat',
        pathologicalThreshold: '>200 mL/saat (veya ilk 4 saatte >400 mL/saat)',
        physiologicalRationale: 'Cerrahi anastomoz kanaması veya KPB kaynaklı koagülopatiyi gösterir; re-eksplorasyon kararı için kritiktir.'
      },
      {
        parameter: 'Hedef Post-op Serum Potasyum (K+)',
        referenceRange: '4,0 – 4,5 mEq/L',
        pathologicalThreshold: '<3,8 mEq/L veya >5,5 mEq/L',
        physiologicalRationale: 'KPB sonrası diürezle gelişen hipokalemi ventriküler taşikardi ve POAF eşiğini belirgin biçimde düşürür.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 27: Management of Patients with Coronary Vascular Disorders). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Lawton, J. S., Tamis-Holland, J. E., Bangalore, S., et al. (2022). 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. Circulation, 145(3), e18–e114.',
        sourceType: 'kilavuz',
        year: 2022
      },
      {
        id: 3,
        citation:
          'Kunst, G., Milojevic, M., Boer, C., et al. (2019). 2019 EACTS/EACTA/EBCP guidelines on cardiopulmonary bypass in adult cardiac surgery. European Journal of Cardio-Thoracic Surgery, 56(5), 815–844.',
        sourceType: 'kilavuz',
        year: 2019
      },
      {
        id: 4,
        citation:
          'Engelman, D. T., Ben Ali, W., Williams, J. B., et al. (2019). Guidelines for Perioperative Care in Cardiac Surgery: Enhanced Recovery After Surgery Society Recommendations. JAMA Surgery, 154(8), 755–766.',
        sourceType: 'kilavuz',
        year: 2019
      }
    ]
  }
];
