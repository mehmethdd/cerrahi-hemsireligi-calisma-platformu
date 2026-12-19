import { LectureChapter } from '../types/lecture';

export const VIZE_LECTURE_CHAPTERS: LectureChapter[] = [
  {
    id: 'konu-perioperatif-ameliyathane-eras',
    chapterNumber: '01',
    title: 'Perioperatif Süreç, Ameliyathane Hemşireliği, ERAS ve Kanıta Dayalı Bakım',
    shortTitle: 'Perioperatif, Ameliyathane & ERAS',
    subtitle:
      'Preoperatif hazırlık, DSÖ Güvenli Cerrahi Kontrol Listesi, sterilizasyon sınırları, çalışan güvenliği, ERAS protokolü, anestezi acilleri ve PICO ile kanıta dayalı hemşirelik.',
    examPeriod: 'vize',
    weekLabel: '1. ve 3. Hafta · Vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi & Ameliyathane',
    readTimeMinutes: 9,
    linkedPresentationId: 'sunum-ameliyathane-kdh',
    learningObjectives: [
      'Preoperatif, intraoperatif ve postoperatif (PACU) dönemlerin temel hemşirelik sorumluluklarını ayırt edebilmek.',
      'DSÖ Güvenli Cerrahi Kontrol Listesi aşamalarını, 4 zamanlı cerrahi sayımı ve steril alan sınırlarını açıklayabilmek.',
      'ERAS (Cerrahi Sonrası Hızlandırılmış İyileşme) protokolünün kanıta dayalı maddelerini (açlık, tüy temizliği, normotermi, antibiyotik) sıralayabilmek.',
      'Malign hipertermi ve postoperatif 5W ateş takvimini klinik zamanlamasına göre yönetebilmek.',
      'PICO formatıyla klinik soru oluşturabilmek ve ICN 2021 Hemşirelik Etik Kodları bileşenlerini tanımlayabilmek.'
    ],
    sections: [
      {
        id: 'sec-preop-eras',
        title: '1. Preoperatif Hazırlık ve ERAS Protokolü',
        summary:
          'Modern cerrahi hazırlıkta amaç hastayı fizyolojik stresten korumak, insülin direncini azaltmak ve cerrahi alan enfeksiyonunu (CAEA) önlemektir. Geleneksel gece yarısından itibaren açlık ve jilet tıraşı güncel kanıtlara göre terk edilmiştir.',
        keyPoints: [
          'Açlık Süreleri (ERAS): Yetişkinlerde katı gıdalar ameliyattan 6 saat önce, berrak sıvılar (su, posasız elma suyu, karbonhidratlı içecek) 2 saat önce kesilir. Bağırsak tıkanıklığı veya gastroparezide 8–12 saat uygulanabilir.',
          'Cilt ve Tüy Temizliği: Cerrahi bölge tüyleri ameliyattan bir gün önce değil, ameliyat sabahı ameliyathane dışında jilet kullanılmadan elektrikli tüy kısaltıcı (clipper) ile alınır; jilet mikro-abrazyon oluşturarak CAEA riskini artırır.',
          'Antiseptik Duş ve Profilaktik Antibiyotik: Ameliyat gecesi ve sabahı klorheksidin glukonatlı duş aldırılır. Profilaktik IV antibiyotik (çoğunlukla Sefazolin) cerrahi kesiden 30–60 dakika önce uygulanır (Vankomisin/Florokinolon 60–120 dk önce).',
          'Perioperatif Normotermi ve Glisemi: Vücut sıcaklığı ≥ 36.0 °C düzeyinde tutulur (aktif sıcak hava üflemeli ısıtıcı battaniye, ısıtılmış IV sıvılar). Hipotermi koagülopatiyi, CAEA riskini ve uyanma süresini artırır. Kan şekeri < 180 mg/dL hedeflenir.',
          'Yasal ve Fiziksel Kontrol: Aydınlatılmış onam imzası, cerrahi taraf işaretlemesi, kimlik doğrulama, alerji sorgulama, takı/protez/oje/lens çıkarma ve pre-op derin solunum/triflo eğitimi eksiksiz tamamlanır.'
        ],
        clinicalNote:
          'Sınavlarda "24 saat aç bırakılır" veya "bir gece önce jiletle tıraş edilir" ifadeleri kesinlikle yanlıştır; daima 6 saat katı / 2 saat berrak sıvı ve ameliyat sabahı elektrikli makine (clipper) kuralını yazın.'
      },
      {
        id: 'sec-ameliyathane-guvenlik',
        title: '2. Ameliyathane Hemşireliği, Sterilite ve Çalışan Güvenliği',
        summary:
          'Ameliyathane; sınırsız (koridor), yarı sınırlı (hazırlık/steril depo) ve sınırlı (ameliyat odası — maske, bone, steril kıyafet zorunlu) olmak üzere üç bölgeden oluşur. Ekip içinde steril (scrub) ve dolaşıcı (sirküle) hemşireler net görev paylaşımıyla çalışır.',
        keyPoints: [
          'DSÖ Güvenli Cerrahi Kontrol Listesi (3 Aşama): (1) Anestezi Verilmeden Önce (Sign-in: kimlik, onam, taraf işareti, alerji, zor hava yolu, kan kaybı riski), (2) Cerrahi Kesiden Önce (Time-out: ekip tanıtımı, hasta/bölge/işlem son doğrulama, antibiyotik zamanı, görüntülemeler), (3) Ameliyathaneden Çıkmadan Önce (Sign-out: işlem adı, gazlı bez/alet/iğne sayımı, patoloji örneği etiketlemesi, derlenme planı).',
          'Cerrahi Sayım Zamanları (4 Kez): (1) Ameliyat başlamadan önce bazal sayım, (2) Boşluk içinde boşluk kapatılırken (örn. uterus, periton), (3) Fasya/yara kapatılmaya başlanırken, (4) Cilt kapatılırken. Sayım tutmazsa ameliyat kapatılmaz ve X-ray/skopi çekilir.',
          'Steril Alan Kuralları: Steril önlüğün yalnızca ön yüzünde bel hizasından omuz/koltuk altına kadar olan kısım ve kollar sterildir; sırt, bel altı ve koltuk altı non-sterildir. Steril masa yalnızca üst yüzey hizasında sterildir, kenardan sarkan örtüler kontamine kabul edilir.',
          'Çalışan Güvenliği: Kesici-delici aletler elden ele değil "nötral bölge" (tepsi/küvet) üzerinden aktarılır; iğne kapakları kapatılmaz. Radyasyonda ALARA ilkesi (en kısa süre, en uzak mesafe, kurşun önlük/tiroid koruyucu) uygulanır. Cerrahi duman tahliye sistemi ve lazer gözlükleri kullanılır.'
        ],
        comparisonTable: {
          title: 'Steril (Scrub) Hemşire ile Dolaşıcı (Sirküle) Hemşire Görev Karşılaştırması',
          headers: ['Alan', 'Steril (Scrub) Hemşire', 'Dolaşıcı (Sirküle) Hemşire'],
          rows: [
            ['Sterilite Durumu', 'Cerrahi el yıkama yapar, steril önlük ve eldiven giyer; steril alandan ayrılmaz.', 'Steril değildir; steril alanın dışından odayı ve hasta güvenliğini yönetir.'],
            ['Temel Sorumluluk', 'Cerrahi alet masasını kurar, cerraha alet/sütür verir, steril alanı korur.', 'Hasta pozisyonu, koter plağı yerleştirme, malzeme açma, kayıt ve iletişim yönetimi.'],
            ['Cerrahi Sayım', 'Steril alandaki gazlı bez, tampon, iğne ve aletleri yüksek sesle sayar.', 'Atılan/kullanılan malzemeleri kontrol eder, sayımı tahtaya ve dosyaya kaydeder.'],
            ['Patoloji Örneği', 'Çıkarılan dokuyu korur ve adını doğrulayarak sirküle hemşireye teslim eder.', 'Örneği uygun solüsyonla etiketler, hasta kimliğiyle doğrulayıp laboratuvara iletir.']
          ]
        }
      },
      {
        id: 'sec-pacu-anestezi-5w',
        title: '3. PACU (Ayılma Ünitesi), Aldrete Skoru ve Post-Op 5W Ateş Takvimi',
        summary:
          'Ameliyat sonrası erken dönemde hava yolu açıklığı, solunum depresyonu, hemodinamik stabilite ve uyanma değerlendirmesi PACU hemşiresinin önceliğidir. Post-op ateşin ortaya çıkış günü altta yatan komplikasyonu doğrudan işaret eder.',
        keyPoints: [
          'Modifiye Aldrete Derlenme Skoru: 5 parametre (Aktivite, Solunum, Dolaşım/Kan Basıncı, Bilinç, SpO₂) her biri 0–2 puan üzerinden değerlendirilir (toplam 10 puan). Hastanın servise çıkabilmesi için skor ≥ 9 olmalıdır.',
          'Spinal / Epidural Anestezi Bakımı: Motor blok (Bromage skalası) ve duyu seviyesi gerileyene dek yatak istirahati sağlanır. Post-dural ponksiyon baş ağrısında (oturunca artan, yatınca azalan) düz yatış, bol hidrasyon, kafein ve gerekirse epidural kan yaması uygulanır.',
          'Anestezi Antidotları: Opioid solunum depresyonu (<10–12/dk) → Nalokson; Benzodiazepin sedasyonu → Flumazenil; Kas gevşetici (Roküronyum) → Sugammadeks / Neostigmin; Lokal anestezik sistemik toksisitesi (LAST) → %20 IV Lipid Emülsiyonu.'
        ],
        comparisonTable: {
          title: 'Postoperatif 5W Ateş Takvimi (Zamanlama ve Hemşirelik Yaklaşımı)',
          headers: ['Dönem', '5W Kodu', 'Olası Neden', 'Klinik Bulgu & Öncelikli Girişim'],
          rows: [
            ['İlk 24–48 saat', 'Wind (Rüzgar)', 'Atelektazi / Pnömoni', 'Bazallerde solunum sesi azalması, hafif ateş → Semi-Fowler, saat başı 10 kez derin solunum + triflo, erken mobilizasyon.'],
            ['3.–5. gün', 'Water (Su)', 'İdrar Yolu Enfeksiyonu', 'Dizüri, bulanık/kötü kokulu idrar, suprapubik hassasiyet → Sonda endikasyonunu sorgula, idrar kültürü, kapalı drenaj ve hidrasyon.'],
            ['4.–7. gün', 'Wound (Yara)', 'Cerrahi Alan Enfeksiyonu', 'İnsizyonda kızarıklık, ısı artışı, şişlik, pürülan akıntı → Aseptik pansuman, kültür alma, yara ayrışması kontrolü.'],
            ['5.–7. gün+', 'Walking (Yürüyüş)', 'DVT / Pulmoner Emboli', 'Tek taraflı baldır şişliği/ısı artışı/ağrı; ani dispne → Masaj YASAK, varis çorabı, DMAH, erken mobilizasyon.'],
            ['Herhangi bir gün', 'Wonder Drugs', 'İlaç Ateşi / Transfüzyon', 'Döküntü, eozinofili veya kan ürünü sonrası üşüme-titreme → Transfüzyonu durdur, SF ile damar yolunu açık tut, hekime bildir.']
          ]
        }
      },
      {
        id: 'sec-kdh-pico-etik',
        title: '4. Kanıta Dayalı Hemşirelik (PICO), Kanıt Piramidi ve ICN 2021 Etik Kodları',
        summary:
          'Kanıta dayalı uygulama; en iyi bilimsel araştırma kanıtlarını, hemşirenin klinik uzmanlığını ve hastanın değer/tercihlerini birleştiren sistematik karar verme sürecidir.',
        keyPoints: [
          'PICO(T) Formülü: P (Patient/Problem: Hasta popülasyonu), I (Intervention: Uygulanan girişim), C (Comparison: Karşılaştırma/standart bakım), O (Outcome: Beklenen klinik sonuç), T (Time: Zaman dilimi).',
          'Kanıt Piramidi: Düzey I (En yüksek kanıt: Randomize kontrollü çalışmaların sistematik derleme ve meta-analizleri), Düzey II (Tekil RKÇ), Düzey III (Yarı deneysel), Düzey IV (Vaka-kontrol/Kohort), Düzey VII (En düşük: Uzman görüşü).',
          'ICN 2021 Hemşirelik Etik Kodları (4 Ana Unsur): (1) Hemşireler ve Bakım Gereksinimi Olan Bireyler/Hastalar, (2) Hemşireler ve Uygulama, (3) Hemşireler ve Meslek, (4) Hemşireler ve Küresel Sağlık. Özerklik, yarar sağlama, zarar vermeme, adalet ve gizlilik temel ilkelerdir.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Yetişkin ERAS Açlık', value: '6 sa katı / 2 sa sıvı', note: 'Berrak sıvı 2 saat öncesine kadar güvenlidir.' },
      { label: 'Profilaktik Antibiyotik', value: 'Kesiden 30–60 dk önce', note: 'Cerrahi alan enfeksiyonunu azaltmada Düzey I kanıt.' },
      { label: 'Perioperatif Normotermi', value: '≥ 36.0 °C', note: '<36 °C kanama, enfeksiyon ve aritmi riskini artırır.' },
      { label: 'Modifiye Aldrete Skoru', value: '≥ 9 / 10 Puan', note: 'PACU\'dan servise güvenli taburculuk eşiği.' },
      { label: 'Dantrolen Dozu (MH)', value: '2.5 mg/kg IV', note: 'Malign hipertermide spesifik antidot; 38 °C\'de soğutma durdurulur.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Cerrahi Alan Enfeksiyonu Riski',
        etiology: 'Deri bütünlüğünün bozulması, invaziv kateterler ve perioperatif hipotermi/hiperglisemi.',
        expectedOutcome: 'Hastada post-op yara yerinde kızarıklık, ısı artışı, pürülan akıntı ve ateş (>38 °C) gelişmemesi.',
        interventions: [
          'Ameliyat sabahı elektrikli makine ile tüy temizliği ve klorheksidinli cilt hazırlığı sağlanır.',
          'Profilaktik antibiyotik kesiden 30–60 dk önce IV uygulanır ve perioperatif vücut sıcaklığı ≥36 °C tutulur.',
          'Kan şekeri <180 mg/dL sınırında izlenir; tüm pansuman değişimlerinde cerrahi asepsiye uyulur.',
          'Her vardiyada insizyon hattı rubor, kalor, tumor, dolor ve akıntı yönünden değerlendirilir.'
        ]
      },
      {
        diagnosis: 'Perioperatif Hipotermi Riski',
        etiology: 'Soğuk ameliyathane ortamı, genel anesteziye bağlı vazodilatasyon ve ısıtılmamış IV/yıkama sıvıları.',
        expectedOutcome: 'Hastanın kor vücut sıcaklığının tüm perioperatif süreçte 36.0–37.5 °C aralığında korunması.',
        interventions: [
          'Pre-op aktif ısıtma başlatılır; intraoperatif sıcak hava üflemeli (forced-air) battaniye kullanılır.',
          'IV sıvılar, kan ürünleri ve vücut boşluğu yıkama solüsyonları ısıtılarak verilir.',
          'PACU girişinde ve 15–30 dk aralıklarla sıcaklık izlenir; titreme (oksijen tüketimini %400 artırır!) önlenir.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Malign Hipertermi (MH)',
        earlySigns: 'End-tidal CO₂ (ETCO₂) değerinde ani ve açıklanamayan yükselme, çene/masseter kas rijiditesi, taşikardi, takipne ve kas sertliği.',
        lateSigns: '41–43 °C\'ye ulaşan hipertermi, yaygın asidoz, hiperkalemi, miyoglobinüri (koyu idrar) ve kardiyak arrest.',
        immediateIntervention:
          'Tetikleyici ajanlar (Sevofluran/İzofluran, Süksinilkolin) DERHAL kesilir, %100 yüksek akımlı O₂ ile hiperventilasyon sağlanır, spesifik antidot IV Dantrolen Sodyum (2.5 mg/kg) uygulanır ve kor sıcaklık 38 °C\'ye inene kadar aktif soğutma yapılır.'
      },
      {
        name: 'Laringospazm / Post-Op Akut Hava Yolu Tıkanıklığı',
        earlySigns: 'Ekstübasyon sonrası tiz inspiratuvar stridor, suprasternal çekilme, paradoksal göğüs hareketi ve hızla düşen SpO₂.',
        immediateIntervention:
          'Çene itme (jaw-thrust) manevrası uygulanır, %100 O₂ ile pozitif basınçlı ventilasyon (ambu/maske) başlanır, sekresyonlar aspire edilir ve anestezi hekimine acil bildirim yapılır.'
      }
    ],
    examTips: [
      'Malign hiperterminin EN ERKEN bulgusu yüksek ateş değil, ETCO₂ artışı ve masseter spazmıdır; ateş geç bulgudur.',
      'DSÖ Güvenli Cerrahi Kontrol Listesi\'nin 3 aşamasını (Sign-in, Time-out, Sign-out) ve cerrahi sayımın 4 zamanını mutlaka ezberleyin.',
      'Post-op ilk 24–48 saatteki ateşin en sık nedeni atelektazidir (Wind); ilk yapılacak girişim derin solunum/triflo ve mobilizasyondur.'
    ],
    quickCheck: {
      prompt: 'Genel anestezi sırasında Sevofluran alan bir hastada Malign Hiperterminin EN ERKEN klinik göstergesi aşağıdakilerden hangisidir?',
      options: [
        'Vücut sıcaklığının 41 °C\'nin üzerine çıkması',
        'End-tidal CO₂ (ETCO₂) değerinde ani artış ve masseter kas spazmı',
        'Ciltte peteşiyal döküntü ve bradikardi gelişmesi',
        'Saatlik idrar çıkışının 250 ml üzerine çıkması'
      ],
      correctIndex: 1,
      rationale:
        'Malign hipertermide hipermetabolik kriz ilk olarak CO₂ üretiminde patlama (ETCO₂ yükselmesi), taşikardi ve çene/masseter kas rijiditesi ile kendini gösterir. Yüksek ateş (>40 °C) geç bir bulgudur; acil antidotu IV Dantrolen\'dir.'
    }
  },
  {
    id: 'konu-tiroid-cerrahisi',
    chapterNumber: '02',
    title: 'Tiroid ve Paratiroid Cerrahisi (Tiroidektomi) Hemşirelik Bakımı',
    shortTitle: 'Tiroid Cerrahisi (Tiroidektomi)',
    subtitle:
      'Ötiroid pre-op hazırlık (PTU, Lugol, Beta-bloker), post-op boyun stabilizasyonu, boyun hematomu, rekürren laringeal sinir hasarı, hipokalsemik tetani (Chvostek/Trousseau) ve tiroid fırtınası yönetimi.',
    examPeriod: 'vize',
    weekLabel: '2. Hafta · Vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi · Endokrin',
    readTimeMinutes: 8,
    linkedPresentationId: 'sunum-tiroid',
    learningObjectives: [
      'Hipertiroidili hastanın ameliyat öncesi ötiroid hale getirilme sürecini ve Lugol solüsyonunun etki mekanizmasını açıklayabilmek.',
      'Tiroidektomi sonrası yatak başında hazır bulundurulması gereken 4 acil ekipmanı sayabilmek.',
      'Hipokalsemi (Chvostek, Trousseau), rekürren laringeal sinir hasarı, boyun hematomu ve tiroid fırtınasını birbirinden ayırt edebilmek.',
      'Levotiroksin kullanımı ve taburculuk eğitimini yapılandırabilmek.'
    ],
    sections: [
      {
        id: 'sec-tiroid-anatomi-preop',
        title: '1. Endokrin Fizyoloji ve Preoperatif Ötiroid Hazırlık',
        summary:
          'Tiroid bezi trakeanın önünde yer alır; arka yüzünde kalsiyum dengesini düzenleyen 4 adet paratiroid bezi ve ses tellerini innerve eden rekürren laringeal sinirler bulunur. Hipertiroidili hasta ötiroid olmadan ameliyat edilirse ölümcül tiroid fırtınası gelişir.',
        keyPoints: [
          'Ötiroid Durumun Sağlanması: Ameliyat öncesi T3 ve T4 düzeylerini normale çekmek için antitiroid ilaçlar (Propiltiyourasil [PTU] veya Metimazol) başlanır.',
          'Sempatik Kontrol: Taşikardi, çarpıntı ve tremoru baskılamak için Beta-bloker (Propranolol) uygulanır.',
          'Lugol (İyot) Solüsyonu: Ameliyattan 10–14 gün önce verilir; tiroid bezinin damarlanmasını (vaskülarizasyonunu) azaltarak ameliyat içi kanamayı en aza indirir. Dişlerde lekelenmeyi ve ağız mukozası irritasyonunu önlemek için pipetle, süt veya meyve suyu içinde içirilir.',
          'Ses ve Kalsiyum Bazal Kaydı: Ameliyat öncesi hastanın doğal ses tonu ve serum kalsiyum (8.5–10.5 mg/dL) düzeyi kaydedilir; post-op başı ellerle destekleyerek doğrulma egzersizi öğretilir.'
        ],
        comparisonTable: {
          title: 'Hipertiroidi (Graves) ve Hipotiroidi Klinik Karşılaştırması',
          headers: ['Özellik', 'Hipertiroidi (Tirotoksikoz)', 'Hipotiroidi (Tiroidektomi Sonrası Risk)'],
          rows: [
            ['Metabolizma & Isı', 'Artmış metabolizma, sıcağa tahammülsüzlük, aşırı terleme, kilo kaybı.', 'Yavaşlamış metabolizma, soğuğa tahammülsüzlük, kilo artışı, ödem.'],
            ['Kardiyovasküler', 'Taşikardi, çarpıntı, atriyal fibrilasyon, sistolik hipertansiyon.', 'Bradikardi, hipotansiyon, soğuk-kuru cilt.'],
            ['Nöromüsküler / Ruhsal', 'Sinirlilik, anksiyete, ince tremor, uykusuzluk, egzoftalmi.', 'Halsizlik, letarji, depresyon, unutkanlık, kabızlık.'],
            ['Acil Tablo', 'Tiroid Fırtınası (Yüksek ateş, taşikardi >140, deliryum).', 'Miksödem Koması (Hipotermi, bradikardi, hipoventilasyon).']
          ]
        }
      },
      {
        id: 'sec-tiroid-postop-bakim',
        title: '2. Postoperatif Bakım İlkeleri ve Yatak Başı Acil Hazırlık',
        summary:
          'Tiroidektomi sonrası ilk 24–48 saat, hava yolu tıkanıklığı ve akut hipokalsemi açısından en kritik dönemdir. Hemşire her vardiyada boyun basısını, ses tonunu ve kalsiyum bulgularını aktif olarak sorgular.',
        keyPoints: [
          'Yatak Başı Acil Ekipmanlar (Mutlaka Bulunmalı!): (1) Steril trakeostomi seti, (2) Aspiratör ve aspirasyon sondaları, (3) Oksijen kaynağı ve maske, (4) IV %10 Kalsiyum Glukonat ampul.',
          'Pozisyon ve Boyun Desteği: Baş 30–45° Semi-Fowler pozisyonuna alınır. Dikiş hattında gerginliği önlemek için baş ve boyun yastık/kum torbalarıyla nötral hatta desteklenir; boyun hiperekstansiyonu ve ani dönmeler yasaktır. Hasta yataktan kalkarken iki eliyle ensesini destekler.',
          'Gizli Kanama Kontrolü: Yerçekimi etkisiyle kan boynun arka kısmına akıp yastık altında birikebilir! Bu nedenle yalnızca ön pansuman değil, mutlaka boyun arkası/ense, yastık kılıfı, boyunda dolgunluk/sıkışma hissi ve yutkunma sıklığı kontrol edilir.',
          'Ses Kontrolü: Rekürren laringeal sinir hasarını erken yakalamak için hasta her 1–2 saatte bir kısa cümlelerle konuşturulur; ancak uzun konuşma ve zorlu öksürme önerilmez.'
        ],
        clinicalNote:
          'Entübasyon tüpüne bağlı hafif boğaz ağrısı ve 24–48 saat süren hafif ses kısıklığı geçici ödem nedeniyle olabilir; ancak giderek artan ses kısıklığı, fısıltı şeklinde konuşma veya inspiratuvar stridor acil sinir/hematom alarmıdır!'
      },
      {
        id: 'sec-tiroid-hipokalsemi-taburculuk',
        title: '3. Hipokalsemi Muayenesi (Chvostek & Trousseau) ve Taburculuk Eğitimi',
        summary:
          'Total tiroidektomi sırasında paratiroid bezlerinin zedelenmesi veya yanlışlıkla çıkarılması PTH düşüşüne ve post-op 24–72. saatlerde akut hipokalsemiye (tetani) yol açar.',
        keyPoints: [
          'Erken Hipokalsemi Belirtileri: Ağız çevresi, dudaklar, dil ucu ve el/ayak parmak uçlarında uyuşma-karıncalanma (parestezi), kas krampları ve anksiyete.',
          'Chvostek Bulgusu: Kulak önündeki fasiyal sinir trasesine parmakla hafifçe vurulduğunda aynı taraf dudak köşesi ve yanak kaslarında seğirme olmasıdır.',
          'Trousseau Bulgusu (Daha Özgül): Tansiyon aleti manşonu kola bağlanıp sistolik basıncın 20 mmHg üzerine şişirilerek 3 dakika beklendiğinde el bileği ve parmaklarda fleksiyon spazmı ("ebe eli" / karpal spazm) gelişmesidir.',
          'Levotiroksin (Euthyrox) Eğitimi: Total tiroidektomi sonrası ömür boyu tiroid hormonu kullanılır. Her sabah aç karnına, kahvaltıdan 30–60 dakika önce tek doz su ile alınır; kalsiyum, demir ve antiasitlerle arasında en az 4 saat bırakılır (emilimi bozar!).',
          'Yara ve Aktivite Bakımı: Dikiş hattı temiz-kuru tutulur, güneşten korunur, boyun egzersizleri hekim izniyle kademeli başlanır.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Normal Serum Kalsiyum', value: '8.5 – 10.5 mg/dL', note: '<8.0 mg/dL tetani, laringospazm ve QT uzaması riski.' },
      { label: 'Lugol Hazırlık Süresi', value: 'Pre-op 10 – 14 gün', note: 'Tiroid vaskülarizasyonunu azaltır; pipetle içilir.' },
      { label: 'Baş Pozisyonu', value: '30 – 45° Semi-Fowler', note: 'Boyun nötral orta hatta, hiperekstansiyon yasak.' },
      { label: 'Levotiroksin – Kalsiyum Arası', value: 'En az 4 saat', note: 'Kalsiyum ve demir tiroid hormonu emilimini azaltır.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Hava Yolu Açıklığında Etkisizlik Riski',
        etiology: 'Boyun hematomunun trakeaya basısı, laringeal ödem, bilateral rekürren laringeal sinir hasarı veya hipokalsemik laringospazm.',
        expectedOutcome: 'Hastanın solunum hızının 12–20/dk, SpO₂ ≥ %95 olması ve stridor/dispne gelişmemesi.',
        interventions: [
          'Yatak başında steril trakeostomi seti, oksijen, aspiratör ve IV %10 Kalsiyum Glukonat hazır bulundurulur.',
          'Solunum sesi, stridor, boyun çevresi dolgunluğu, ön pansuman ve boyun arkası/ense sızıntısı ilk saatlerde 15 dk arayla izlenir.',
          'Hasta 30–45° Semi-Fowler pozisyonunda tutulur ve 1–2 saatte bir kısa konuşturularak ses kalitesi değerlendirilir.'
        ]
      },
      {
        diagnosis: 'Elektrolit Dengesizliği Riski (Hipokalsemi)',
        etiology: 'Cerrahi sırasında paratiroid bezlerinin travmatize olması veya çıkarılması sonucu PTH eksikliği.',
        expectedOutcome: 'Serum kalsiyum düzeyinin 8.5–10.5 mg/dL aralığında korunması, Chvostek/Trousseau bulgularının negatif kalması.',
        interventions: [
          'Ağız çevresi ve parmak uçlarında uyuşma/karıncalanma sorgulanır; Chvostek ve Trousseau bulguları kontrol edilir.',
          'Serum total/iyonize kalsiyum, fosfor ve magnezyum düzeyleri ile EKG\'de QT aralığı takip edilir.',
          'Tetani geliştiğinde hekim istemiyle IV %10 Kalsiyum Glukonat yavaş infüzyonla (EKG monitörizasyonu altında, ekstravazasyondan kaçınarak) uygulanır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Boyun Hematomu ve Trakeal Bası',
        earlySigns: 'Boyunda ani gerginlik/dolgunluk, sık yutkunma, yastık arkasında kan sızıntısı, huzursuzluk ve ses değişikliği.',
        lateSigns: 'İnspiratuvar stridor, dispne, siyanoz ve solunum arresti.',
        immediateIntervention:
          'Derhal cerraha haber verilir, baş yükseltilir, yüksek akımlı O₂ başlanır; hayatı tehdit eden boğulmada hekim tarafından yatak başı sütür/klipsler açılarak hematom boşaltılır ve trakeostomi/entübasyon hazırlanır.'
      },
      {
        name: 'Tiroid Fırtınası (Tirotoksik Kriz)',
        earlySigns: 'Ani yüksek ateş (>39 °C), şiddetli taşikardi (>140/dk), hipertansiyon, aşırı terleme, ajitasyon ve bulantı-kusma.',
        lateSigns: 'Deliryum, konfüzyon, atriyal fibrilasyon, kalp yetmezliği ve şok.',
        immediateIntervention:
          'Hava yolu ve O₂ desteği sağlanır, aktif soğutma ve Parasetamol uygulanır (ASPİRİN KESİNLİKLE VERİLMEZ — serbest T4\'ü artırır!), PTU + Lugol + IV Beta-bloker + Kortikosteroid başlanır.'
      }
    ],
    examTips: [
      'Tiroidektomi sonrası hemşire pansuman kontrolünde mutlaka "boyun arkası ve ense sızıntı yönünden kontrol edilir" cümlesini yazmalıdır.',
      'Tiroid fırtınasında ateş düşürmek için Aspirin YASAKTIR (tiroid hormonlarını proteinden ayırıp serbest T3/T4\'ü artırır); Parasetamol ve soğuk uygulama kullanılır.',
      'Chvostek = Yanak (fasiyal sinir tıkırtısı), Trousseau = Tansiyon manşonu (3 dk şişirme → ebe eli).'
    ],
    quickCheck: {
      prompt: 'Total tiroidektomi sonrası 30. saatte dudak çevresinde uyuşma ve tansiyon ölçümü sırasında el bileğinde karpal spazm (Trousseau) gelişen hastada öncelikli IV acil ilaç hangisidir?',
      options: [
        'IV %10 Kalsiyum Glukonat (EKG eşliğinde yavaş infüzyon)',
        'IV Protamin Sülfat',
        'IV Dantrolen Sodyum',
        'IV Potasyum Klorür bolus'
      ],
      correctIndex: 0,
      rationale:
        'Ağız çevresi parestezi ve pozitif Trousseau bulgusu paratiroid hasarına bağlı akut hipokalsemik tetani göstergesidir. Acil tedavisi EKG monitörizasyonu altında yavaş IV %10 Kalsiyum Glukonat uygulamasıdır.'
    }
  },
  {
    id: 'konu-gogus-cerrahisi-drenaj',
    chapterNumber: '03',
    title: 'Göğüs Cerrahisi (Torakotomi / VATS / Lobektomi) ve Sualtı Kapalı Drenaj',
    shortTitle: 'Göğüs Cerrahisi & Göğüs Tüpü',
    subtitle:
      'Plevral negatif basınç fizyolojisi, pnömotoraks/hemotoraks, akciğer rezeksiyonları, 3 odacıklı sualtı drenaj sistemi kuralları, tidaling vs. hava kaçağı ve göğüs tüpü acilleri.',
    examPeriod: 'vize',
    weekLabel: '4. Hafta · Vize',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Göğüs Cerrahisi',
    readTimeMinutes: 9,
    linkedPresentationId: 'sunum-gogus',
    learningObjectives: [
      'Plevral boşluktaki negatif basıncın akciğer ekspansiyonundaki rolünü ve pnömotoraks tiplerini açıklayabilmek.',
      '3 odacıklı sualtı kapalı göğüs drenaj sisteminin her bir odacığının işlevini ve normal/anormal bulgularını yorumlayabilmek.',
      'Göğüs tüpünün göğüs duvarından çıkması ile drenaj şişesinin kırılması durumlarındaki acil müdahale farkını ayırt edebilmek.',
      'Lobektomi ile pnömonektomi sonrası pozisyon ve drenaj farklarını açıklayabilmek.'
    ],
    sections: [
      {
        id: 'sec-plevra-rezeksiyon',
        title: '1. Plevra Fizyolojisi, VATS / Torakotomi ve Rezeksiyon Tipleri',
        summary:
          'Parietal ve visseral plevra arasındaki boşlukta normalde negatif basınç (-4 ile -10 cmH₂O) bulunur. Bu boşluğa hava (pnömotoraks) veya kan (hemotoraks) girerse akciğer kollabe olur ve gaz değişimi bozulur.',
        keyPoints: [
          'Tüp Yerleşim Seviyesi: Hava yukarı yükseldiği için pnömotoraksta tüp 2.–3. interkostal aralıktan (midklaviküler hat); kan/sıvı aşağı çöktüğü için hemotoraks/efüzyonda 5.–6. interkostal aralıktan (midaksiller hat) yerleştirilir.',
          'VATS vs. Açık Torakotomi: Video Yardımlı Torakoskopik Cerrahi (VATS) minimal invazivdir; daha az ağrı, daha kısa hastane yatışı ve daha hızlı solunum toparlanması sağlar.',
          'Pnömonektomi Özel Kuralı: Tek akciğerin tamamen alındığı pnömonektomide mediastinal kaymayı önlemek için genellikle göğüs tüpü takılmaz (takılırsa klempli tutulur ve vakuma bağlanmaz!). Hasta asla tamamen sağlam tarafına yatırılmaz; sırtüstü veya hafif ameliyatlı tarafına yatırılır.'
        ]
      },
      {
        id: 'sec-sualti-drenaj',
        title: '2. 3 Odacıklı Sualtı Kapalı Drenaj Sistemi ve Altın Bakım Kuralları',
        summary:
          'Sualtı kapalı drenaj sistemi, plevral boşluktaki hava ve sıvının tek yönlü dışarı çıkmasını sağlarken inspirasyonda dış ortam havasının göğüs boşluğuna geri kaçmasını engeller.',
        keyPoints: [
          '1. Odacık (Toplama Odası): Plevral drenajı toplar. İlk saatlerde seröanjinöz drenaj beklenir; saatlik > 100–150 ml parlak kırmızı drenaj aktif HEMORAJİ alarmıdır.',
          '2. Odacık (Su Kilidi / Water-Seal — 2 cm steril su): Solunumla su sütununda inip çıkma (Tidaling / Osilasyon) tüpün açık ve çalışır olduğunu gösterir. Tidaling aniden durursa: (a) Akciğer tamamen ekspanse olmuştur VEYA (b) Tüp kıvrılmış/pıhtıyla tıkanmıştır! Aralıklı kabarcık normaldir; SÜREKLİ kabarcık hava kaçağı göstergesidir.',
          '3. Odacık (Vakum / Emme Kontrol Odası): Genellikle -20 cmH₂O negatif basınç ayarlanır; ıslak sistemde nazik, sürekli kabarcıklanma normaldir.',
          'Değişmez Bakım Kuralları: Şişe daima göğüs seviyesinden 60–100 cm aşağıda dik tutulur; nakil sırasında tüp ASLA klemplenmez (tansiyon pnömotoraks geliştirir!); tüp sağılmaz (milking/stripping yüksek negatif basınçla akciğer dokusunu zedeler); yatak başında 2 korumalı klemp, steril vazelinli gazlı bez ve steril SF bulundurulur.'
        ],
        comparisonTable: {
          title: 'Göğüs Tüpünde Normal ve Anormal Bulguların Yorumlanması',
          headers: ['Parametre', 'Normal / Beklenen Bulgu', 'Anormal / Acil Müdahale Gerektiren Bulgu'],
          rows: [
            ['Su Kilidi Dalgalanması (Tidaling)', 'İnspirasyonda yükselir, ekspirasyonda alçalır.', 'Ani durma → Tüpte kıvrılma/pıhtı veya tam ekspansiyon (akciğer sesi kontrol et).'],
            ['Su Kilidinde Hava Kabarcığı', 'Öksürme/ekspirasyonla aralıklı kabarcık (pnömotoraks boşalırken).', 'Sürekli ve yoğun kabarcıklanma → Sistemde veya bronkoplevral alanda hava kaçağı!'],
            ['Saatlik Drenaj Miktarı', 'Azalarak seröanjinöz/seröz renge döner (< 70–100 ml/saat).', '> 100–150 ml/saat parlak kırmızı taze kan → Cerrahi hemoraji, acil bildirim!'],
            ['Deri Altı (Subkutan) Amfizem', 'Tüp çevresinde krepitasyon yok veya sınırlı/stabil.', 'Boyna ve yüze hızla yayılan krepitasyon ("kar ezme" hissi) → Hava kaçağı/tıkanıklık!']
          ]
        }
      },
      {
        id: 'sec-solunum-rehab',
        title: '3. Postoperatif Solunum Fizyoterapisi, Ağrı ve Omuz Egzersizleri',
        summary:
          'Torakotomi en ağrılı cerrahilerden biridir; ağrı kontrol edilmezse hasta derin nefes alamaz, sekresyon birikir ve hızla atelektazi/pnömoni gelişir.',
        keyPoints: [
          'Pre-emptif Analjezi ve Splinting: Solunum egzersizlerinden 30 dakika önce analjezik (epidural PCA veya multimodal IV analjezi) uygulanır; öksürürken kesi yeri küçük yastıkla desteklenir.',
          'Saat Başı Egzersiz: Semi-Fowler (30–45°) pozisyonda saat başı 10 kez derin solunum, öksürme ve insentif spirometre (triflo) uygulanır.',
          'Ameliyatlı Taraf Omuz/Kol ROM Egzersizleri: Donuk omuz (adeziv kapsülit) ve skapular kısıtlılığı önlemek için ameliyat sonrası erken dönemde sarkaç ve duvar tırmanma egzersizleri başlanır.',
          'Tüp Çıkarılma Anı (Valsalva Manevrası): Akciğer grafisinde tam ekspansiyon, 24 saat hava kaçağı olmaması ve drenajın <100–150 ml/gün olmasıyla tüp çıkarılır. Çekilirken hastaya derin nefes alıp tutması (Valsalva) söylenir ve giriş yeri hava geçirmez steril vazelinli pansumanla kapatılır.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Drenaj Şişesi Seviyesi', value: '60 – 100 cm aşağıda', note: 'Göğüs seviyesinin üstüne çıkarsa sıvı plevraya geri kaçar.' },
      { label: 'Su Kilidi Derinliği', value: '2 cm steril su', note: 'Tek yönlü valf oluşturur.' },
      { label: 'Kanama Alarm Eşiği', value: '> 100–150 ml/saat', note: 'Parlak kırmızı taze drenaj aktif hemoraji göstergesidir.' },
      { label: 'Tipik Vakum Basıncı', value: '-20 cmH₂O', note: 'Hekim istemine göre ayarlanır.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Gaz Değişiminde Bozulma',
        etiology: 'Akciğer doku rezeksiyonu, plevral boşlukta hava/sıvı birikimi ve insizyon ağrısına bağlı hipoventilasyon.',
        expectedOutcome: 'SpO₂ ≥ %94 (KOAH\'ta %88–92), normal ABG değerleri ve akciğerlerin tam ekspansiyonu.',
        interventions: [
          'Semi-Fowler (30–45°) pozisyon verilir, saatlik SpO₂, solunum sayısı/derinliği ve akciğer sesleri oskülte edilir.',
          'Sualtı drenaj sisteminin açıklığı, tidaling ve hava kaçağı kontrol edilir; hortumda kıvrılma ve sıvı göllenmesi önlenir.',
          'Analjezi sonrası saat başı 10 kez derin solunum, insizyonu destekleyerek öksürme ve triflo egzersizi yaptırılır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Göğüs Tüpünün Göğüs Duvarından Çıkması',
        earlySigns: 'Tüpün plevral giriş yerinden tamamen ayrılması, açık yara deliğinden hava emilme sesi ve ani dispne.',
        immediateIntervention:
          'Kesi yeri DERHAL steril vazelinli gazlı bez ile 3 TARAFI FLASTERLENİP 1 TARAFI AÇIK bırakılacak şekilde (tek yönlü valf: nefes verirken hava çıkar, alırken girmez) kapatılır, O₂ verilir ve cerraha acil haber verilir.'
      },
      {
        name: 'Drenaj Şişesinin Kırılması veya Tüpün Şişeden Ayrılması',
        earlySigns: 'Göğüs tüpünün distal ucunun açık havaya maruz kalması ve su kilidinin kaybolması.',
        immediateIntervention:
          'Tüpün açık ucu DERHAL yatak başındaki steril distile su veya %0.9 NaCl şişesinin içine 2 cm derinlikte daldırılarak geçici su kilidi oluşturulur; yeni steril drenaj seti hazırlanır.'
      },
      {
        name: 'Tansiyon Pnömotoraks (Klempleme veya Tıkanma Sonucu)',
        earlySigns: 'Şiddetli dispne, taşikardi, etkilenen tarafta solunum sesi kaybı ve hipotansiyon.',
        lateSigns: 'Trakeanın sağlam tarafa kayması (mediastinal şift), juguler venöz dolgunluk, derin siyanoz ve kardiyak arrest.',
        immediateIntervention:
          'Tüpte klemp varsa derhal açılır, kıvrılma düzeltilir, %100 O₂ başlanır ve acil iğne dekompresyonu (2. İKA midklaviküler hat) için hekim çağrılır.'
      }
    ],
    examTips: [
      'İki acil durumu asla karıştırmayın: Tüp GÖĞÜSTEN çıkarsa → 3 tarafı flasterli vazelinli gazlı bez; tüp ŞİŞEDEN ayrılırsa → steril SF/suya 2 cm daldır!',
      'Göğüs tüpü hasta nakli sırasında ASLA klemplenmez; klempleme tansiyon pnömotoraksa yol açar.',
      'Pnömonektomi sonrası hasta tamamen sağlam yanına yatırılmaz (mediastinal şift riski!).'
    ],
    quickCheck: {
      prompt: 'VATS lobektomi sonrası göğüs tüpü takılı hastanın drenaj şişesi yanlışlıkla devrilip kırıldığında hemşirenin İLK yapması gereken acil girişim nedir?',
      options: [
        'Tüpü hemen klemp ile sıkıca kapatıp 1 saat beklemek',
        'Tüpün açık ucunu derhal steril distile su / %0.9 NaCl içine 2 cm daldırmak',
        'Göğüs duvarındaki tüpü tamamen çekip çıkarmak',
        'Hastayı Trendelenburg pozisyonuna almak'
      ],
      correctIndex: 1,
      rationale:
        'Şişe kırıldığında su kilidi bozulur; tüpün açık ucunu derhal 2 cm steril suya/SF içine daldırmak plevral boşluğa hava girmesini önleyen geçici su kilidi oluşturur. Uzun süreli klempleme tansiyon pnömotoraks riski taşır.'
    }
  },
  {
    id: 'konu-kirik-travma-kompartman',
    chapterNumber: '04',
    title: 'Kırıklar, Çoklu Travma, Alçı/Fiksatör, Kompartman ve Yağ Embolisi',
    shortTitle: 'Kırık, Travma & Kompartman',
    subtitle:
      '4 evreli kemik iyileşmesi, 8 parametreli NVT ve 6P muayenesi, akut kompartman sendromu acil yönetimi, yağ embolisi triadı, alçı, traksiyon ve eksternal fiksatör bakımı.',
    examPeriod: 'vize',
    weekLabel: '5. Hafta · Vize',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi ve Travmatoloji',
    readTimeMinutes: 9,
    linkedPresentationId: 'sunum-ortopedi',
    learningObjectives: [
      'Kemik kırık iyileşmesinin 4 fizyolojik evresini kronolojik sırasıyla açıklayabilmek.',
      '6P nörovasküler değerlendirme parametrelerini uygulayarak akut kompartman sendromunun en erken bulgusunu tanıyabilmek.',
      'Kompartman sendromunda ekstremitenin neden kalp seviyesinde tutulması gerektiğini (elevasyon ve buz yasağı) gerekçelendirebilmek.',
      'Yağ embolisi sendromunun (FES) klasik triadını ve alçı/traksiyon/eksternal fiksatör bakım kurallarını açıklayabilmek.'
    ],
    sections: [
      {
        id: 'sec-kirik-iyilesme',
        title: '1. Kırık Tipleri ve 4 Evreli Kemik İyileşme Süreci',
        summary:
          'Kırık, kemiğin anatomik bütünlüğünün bozulmasıdır. Açık (komplike) kırıklarda kemik uçları cildi deldiği için osteomiyelit ve tetanoz riski çok yüksektir; steril nemli örtüyle kapatılıp erken IV antibiyotik başlanır.',
        keyPoints: [
          'Evre 1 — Hematom ve İnflamasyon (İlk 24–72 saat): Kırık uçları arasında kanama ile fibrin ağı (pıhtı) oluşur; inflamatuvar hücreler bölgeye göç eder.',
          'Evre 2 — Fibrokartilajinöz (Yumuşak) Kallus (3. gün – 2. hafta): Fibroblastlar ve kondroblastlar kırık uçlarını birleştiren yumuşak kıkırdak köprüsü oluşturur (henüz yük taşıyamaz).',
          'Evre 3 — Kemik (Sert / Ossifikasyon) Kallus (3.–6. hafta): Osteoblastlar mineralizasyonu (kalsiyum birikimi) başlatarak yumuşak kallusu sert kemik dokusuna çevirir; grafide kaynama görülür.',
          'Evre 4 — Remodeling / Yeniden Şekillenme (Aylar – Yıllar): Osteoklastlar fazla kallusu rezorbe eder, kemik mekanik yük çizgilerine göre orijinal kortikal formuna kavuşur.'
        ]
      },
      {
        id: 'sec-6p-kompartman',
        title: '2. 6P Nörovasküler Değerlendirme ve Akut Kompartman Sendromu',
        summary:
          'Kompartman sendromu, esnemeyen kas fasyası içinde kanama/ödem veya sıkı alçı nedeniyle basıncın artarak kapiller kan akımını durdurmasıdır. 4–8 saat içinde geri dönüşümsüz kas-sinir nekrozu (Volkmann iskemik kontraktürü) gelişir.',
        keyPoints: [
          '6P Parametreleri: (1) Pain — Pasif germeyle şiddetlenen ve narkotik analjeziğe yanıt vermeyen orantısız ağrı (EN ERKEN BULGU!), (2) Paresthesia — Uyuşma/karıncalanma, (3) Pallor — Solukluk/kapiller dolum >3 sn, (4) Paralysis — Hareket kaybı, (5) Pulselessness — Nabız kaybı (GEÇ BULGU — nabız var diye kompartman dışlanmaz!), (6) Poikilothermia — Soğukluk.',
          'Kritik Pozisyon Kuralı: Kompartman şüphesinde ekstremite KALP SEVİYESİNDE tutulur! Kesinlikle kalp seviyesinin üzerine kaldırılmaz (elevasyon arteriyel perfüzyon basıncını daha da düşürür) ve soğuk/buz uygulanmaz (vazokonstriksiyon iskemiyi ağırlaştırır!).',
          'Kesin Tedavi: Sıkı alçı/bandaj derhal gevşetilir veya ikiye kesilir (bivalving); basınç >30 mmHg ise acil FASYOTOMİ ameliyatı yapılır.'
        ],
        clinicalNote:
          'Normal alçılı hastada ödemi azaltmak için ilk 24–48 saat elevasyon ve soğuk uygulanır; ANCAK kompartman sendromu şüphesi doğduğu anda elevasyon ve soğuk DERHAL durdurulur, ekstremite kalp seviyesine indirilir!'
      },
      {
        id: 'sec-alci-traksiyon-fiksator',
        title: '3. Alçı, Traksiyon ve Eksternal Fiksatör Bakım Kuralları',
        summary:
          'Ortopedik immobilizasyon araçlarının hatalı bakımı bası yarası, sinir felci (peroneal sinir — düşük ayak), çivi yolu enfeksiyonu ve kaynama gecikmesine yol açar.',
        keyPoints: [
          'Alçı Bakımı: Alçıtaşı 24–48 saatte, sentetik/fiberglas alçı 30 dakikada kurur. Kururken parmak uçlarıyla değil AVUÇ İÇİ ile tutulur (parmak izleri içte çöküntü ve bası yarası oluşturur). Alçı içine kaşıma için yabancı cisim sokulmaz; soğuk üfleyen fön makinesi kullanılabilir. Kötü koku, sıcak nokta (hot spot) veya lekelenme enfeksiyon/bası yarası belirtisidir.',
          'Traksiyon İlkeleri: Ağırlıklar serbestçe sallanmalı, ASLA yere/yatağa değmemeli ve hekim izni olmadan kaldırılmamalıdır. İpler makaralara tam oturmalı ve düğümler makaraya takılmamalıdır.',
          'Eksternal Fiksatör (Çivi Dibi / Pin) Bakımı: Her bir çivi dibi AYRI steril gazlı bezle (%0.9 NaCl veya klorheksidin) merkezden dışa dairesel silinir. Çivi dibindeki doğal koruyucu kabuklar zorla koparılmaz. Ekstremite asla fiksatör metal çerçevesinden tutularak kaldırılmaz.'
        ],
        comparisonTable: {
          title: 'Kompartman Sendromu ve Yağ Embolisi Sendromu (FES) Karşılaştırması',
          headers: ['Özellik', 'Akut Kompartman Sendromu', 'Yağ Embolisi Sendromu (FES)'],
          rows: [
            ['Zamanlama & Risk', 'İlk 4–48 saat; tibia/önkol kırığı, sıkı alçı, ezilme travması.', 'İlk 24–72 saat; uzun kemik (femur/tibia) ve pelvis kırıkları.'],
            ['En Erken / Klasik Bulgu', 'Pasif germeyle artan, opioide dirençli ağrı + parestezi.', 'Klasik Triad: Dispne/hipoksemi + Konfüzyon/ajitasyon + Peteşiyal döküntü (boyun, göğüs, aksilla, konjonktiva).'],
            ['Acil Hemşirelik Müdahalesi', 'Alçıyı ikiye kes/gevşet, ekstremiteyi KALP SEVİYESİNDE tut, buz koyma, acil fasyotomi.', 'Kırık ekstremiteyi kıpırdatma, Semi-Fowler, yüksek akımlı O₂/ventilasyon desteği, sıvı tedavisi.']
          ]
        }
      }
    ],
    criticalNumbers: [
      { label: 'Normal Kapiller Dolum', value: '< 2 – 3 saniye', note: 'Uzaması periferik perfüzyon bozukluğunu gösterir.' },
      { label: 'Kompartman İskemi Süresi', value: '4 – 8 saat', note: 'Gecikilirse geri dönüşümsüz kas-sinir nekrozu gelişir.' },
      { label: 'Yağ Embolisi Pik Zamanı', value: 'İlk 24 – 72 saat', note: 'Uzun kemik kırıklarının erken stabilizasyonu riski azaltır.' },
      { label: 'Braden & İtaki Eşikleri', value: 'Braden ≤12 / İtaki ≥5', note: 'Çoklu travmada yüksek bası yarası ve düşme riski sınırı.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Periferik Nörovasküler Disfonksiyon Riski',
        etiology: 'Kemik fragmanları, yumuşak doku ödemi, sıkı alçı/bandaj veya traksiyon basısı.',
        expectedOutcome: 'Ekstremitede 6P bulgularının normal olması, kapiller dolum <2–3 sn ve distal nabızların palpabl kalması.',
        interventions: [
          'İlk 24 saatte saatlik, sonrasında 2–4 saatte bir sağlam ekstremite ile karşılaştırmalı 8 parametreli NVT (6P + ödem + kapiller dolum) yapılır.',
          'Analjeziğe yanıt vermeyen ve pasif germeyle artan ağrıda ek analjezik verilmez; derhal hekime bildirilerek alçı bivalving yapılır.',
          'Kompartman şüphesinde ekstremite kalp seviyesinde tutulur, soğuk uygulama kesilir ve fasyotomi hazırlığı yapılır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Akut Kompartman Sendromu',
        earlySigns: 'Pasif parmak germesiyle artan, narkotik analjezikle geçmeyen şiddetli ağrı; uyuşma/karıncalanma ve gergin/sert kompartman.',
        lateSigns: 'Solukluk, paralizi, soğukluk ve distal nabız kaybı (nekroz işareti).',
        immediateIntervention:
          'Alçı/bandaj acilen gevşetilir veya ikiye ayrılır, ekstremite kalp seviyesine indirilir (elevasyon ve buz YASAK), cerraha acil haber verilerek fasyotomiye hazırlanır.'
      },
      {
        name: 'Yağ Embolisi Sendromu (FES)',
        earlySigns: 'Femur/pelvis kırığından 24–72 saat sonra ani başlayan takipne, dispne, taşikardi, SpO₂ düşüşü ve huzursuzluk/konfüzyon.',
        lateSigns: 'Boyun, ön göğüs, aksilla ve konjonktivada peteşiyal döküntüler, ARDS tablosu ve koma.',
        immediateIntervention:
          'Kırık ekstremitenin hareketi tamamen durdurulur, Semi-Fowler pozisyonu ve yüksek akımlı oksijen/entübasyon hazırlığı sağlanır, IV sıvı ve hemodinamik destek başlanır.'
      }
    ],
    examTips: [
      'Kompartman sendromunda nabız alınması sendromu EKART ETTİRMEZ! Nabızsızlık en geç bulgudur; en erken bulgu opioide dirençli ağrıdır.',
      'Yağ embolisinde peteşiler özellikle boyun, ön göğüs duvarı, koltuk altı (aksilla) ve konjonktivada görülür.',
      'Eksternal fiksatör pin bakımında her çivi dibi AYRI steril gazlı bezle silinir ve kabuklar koparılmaz.'
    ],
    quickCheck: {
      prompt: 'Tibia kırığı nedeniyle sirküler alçısı bulunan hastada morfin yapılmasına rağmen geçmeyen ve ayak parmaklarını pasif olarak gerdiğinizde şiddetlenen ağrı gelişti. Hemşirenin ilk yapması gereken nedir?',
      options: [
        'Bacağı 3 yastıkla kalp seviyesinin üzerine kaldırıp buz uygulamak',
        'Ek doz narkotik analjezik uygulayıp 1 saat sonra tekrar değerlendirmek',
        'Hekime derhal haber vererek alçının gevşetilmesini/bivalv edilmesini sağlamak ve ekstremiteyi kalp seviyesinde tutmak',
        'Bacağa dolaşımı hızlandırmak için masaj yapmak'
      ],
      correctIndex: 2,
      rationale:
        'Analjeziğe dirençli ve pasif germeyle artan ağrı akut kompartman sendromunun en erken bulgusudur. Alçı acilen gevşetilip ikiye kesilmeli, arteriyel perfüzyonu korumak için ekstremite kalp seviyesinde tutulmalıdır (elevasyon ve buz kontrendikedir).'
    }
  },
  {
    id: 'konu-kabg-kpb-bakim',
    chapterNumber: '05',
    title: 'Koroner Arter Bypass Greft (KABG) ve Kardiyopulmoner Bypass (KPB) Bakımı',
    shortTitle: 'KABG (Koroner Bypass) & KPB',
    subtitle:
      'Greft türleri (LİMA, Safen ven), KPB fizyolojik etkileri, pre-op antikoagülan kesme süreleri, oligürinin 5 nedeni, Kardiyak Tamponad (Beck Triadı) ve Sternum 5K koruma kuralları.',
    examPeriod: 'vize',
    weekLabel: '6. Hafta · Vize (12. Hafta ile Yer Değiştirdi)',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji · KVC',
    readTimeMinutes: 9,
    linkedPresentationId: 'sunum-kardiyoloji',
    learningObjectives: [
      'KABG\'de kullanılan arteriyel (LİMA/Radial) ve venöz (Safen) greftlerin özelliklerini ve bakım farklarını açıklayabilmek.',
      'Kardiyopulmoner Bypass (KPB) makinesinin post-op sıvı-elektrolit, koagülasyon ve renal sistem üzerindeki etkilerini sıralayabilmek.',
      'CABG sonrası saatlik idrar çıkışının <30 ml/saat olmasının 5 temel nedenini ve kardiyak tamponad (Beck Triadı) bulgularını tanımlayabilmek.',
      'Sternotomi koruma kurallarını (Sternum 5K) ve safen ven bacak bakımını taburculuk eğitimine entegre edebilmek.'
    ],
    sections: [
      {
        id: 'sec-kabg-kpb',
        title: '1. KABG Cerrahisi, Greft Türleri ve Kardiyopulmoner Bypass (KPB)',
        summary:
          'Koroner Arter Bypass Greft (KABG), aterosklerozla tıkanan koroner arterin distaline yeni bir damar köprüsü oluşturarak miyokardın kanlanmasını (perfüzyonunu) yeniden sağlar.',
        keyPoints: [
          'Greft Seçenekleri: Sol İnternal Mammarian Arter (LİMA) göğüs duvarından alınır ve 10 yıllık açıklık oranı >%90 ile en dayanıklı grefttir. Safen Ven (bacak) uzun ve kolay alınabilir ancak venöz yapısı nedeniyle zamanla daralma riski daha yüksektir. Radial Arter (önkol) kullanılacaksa öncesinde ulnar kollateral dolaşım için Allen Testi yapılır.',
          'KPB (Kalp-Akciğer Makinesi) Etkileri: Ameliyat sırasında kalp soğuk yüksek potasyumlu kardiyopleji solüsyonuyla durdurulurken dolaşım ve oksijenasyonu KPB yürütür. KPB kanın yabancı yüzeyle teması nedeniyle: (1) Sistemik İnflamatuvar Yanıt (SIRS) ve kapiller geçirgenlik artışı (üçüncü boşluğa sıvı kaçışı / ödem), (2) Trombosit tüketimi ve heparin etkisiyle kanama riski, (3) Hemodilüsyon ve hipotermi, (4) Renal hipoperfüzyon ve elektrolit (özellikle K⁺) dalgalanmalarına yol açar.',
          'Pre-op İlaç Kuralları: Aspirin ve Klopidogrel (Plavix) genellikle 5–7 gün önce, Warfarin 3–5 gün önce kesilir (gerekirse DMAH köprülemesi); Beta-blokerler (Beloc) ve statinler ameliyat sabahı bir yudum suyla devam ettirilir.'
        ]
      },
      {
        id: 'sec-kabg-postop-yogunbakim',
        title: '2. Postoperatif Yoğun Bakım: Hemodinami, Potasyum, İdrar ve Tamponad',
        summary:
          'İlk 24–48 saatte kalbin pompa gücü, ritim kararlılığı, mediasten drenajı ve böbrek perfüzyonu dakika dakika izlenir.',
        keyPoints: [
          'Hemodinamik Hedefler: Sürekli EKG (AF, ventriküler taşikardi, ST yükselmesi — greft tıkanıklığı!), arteriyel kan basıncı (hipertansiyon anastomoz dikişlerini zorlar, hipotansiyon grefti tıkar!), CVP 4–10 cmH₂O (2–8 mmHg) ve SpO₂ ≥ %95 hedeflenir.',
          'Potasyum (K⁺) Hassasiyeti: KPB ve Furosemid (Lasix) kullanımı potasyumu hızla düşürür; hipokalemi ölümcül ventriküler aritmilere (VT/VF) neden olur. Kalp cerrahisi hastalarında serum K⁺ 4.0–4.5 mEq/L aralığında sıkı tutulur.',
          'Saatlik İdrar Azalmasının (<30 ml/saat) 5 Temel Nedeni: (1) Hipovolemi / cerrahi kanama, (2) Düşük kardiyak debi / kalp yetmezliği / hipotansiyon, (3) KPB\'ye bağlı renal vazokonstriksiyon / akut böbrek hasarı, (4) Foley kateterin kıvrılması veya tıkanması, (5) Üçüncü boşluğa sıvı kaçışı ve vazokonstriktör ilaçlar.',
          'Mediasten Tüpü ve Tamponad Alarmı: >100–150 ml/saat parlak kırmızı drenaj cerrahi kanamayı; yüksek drenajın ANİDEN kesilmesiyle birlikte hipotansiyon, CVP yükselmesi ve boğuk kalp seslerinin görülmesi (Beck Triadı) KARDİYAK TAMPONAD\'ı gösterir!'
        ]
      },
      {
        id: 'sec-sternum-safen',
        title: '3. Sternotomi Koruma (Sternum 5K), Safen Ven Bakımı ve Taburculuk',
        summary:
          'Median sternotomi ile kesilen göğüs kemiğinin (sternum) tamamen kaynaması 8–12 hafta sürer. Sternum dehissensi (açılması) ve mediastinit yüksek mortaliteli komplikasyonlardır.',
        keyPoints: [
          'Sternum 5K Kuralı: (1) Kucakla — öksürürken/hapşırırken göğsü küçük yastıkla destekle, (2) Korse tak — sternal destek yeleği kullan, (3) Kaldırma — 8–12 hafta boyunca >2–3 kg ağırlık kaldırma, itme-çekme yapma, (4) Kollarla dayanma — yataktan kalkarken kollarla itme, önce yan dönüp bacakları sarkıtarak doğrul, (5) Kemer/Direksiyon — ilk 6–8 hafta araç kullanma ve sırtüstü yat.',
          'Safen Ven Greft Yeri (Bacak) Bakımı: Ödemi önlemek için otururken bacak elevasyona alınır, antiembolik varis çorabı/elastik bandaj kullanılır, bacak bacak üstüne atılmaz ve uzun süre ayakta hareketsiz durulmaz; bacak insizyonu enfeksiyon yönünden izlenir.',
          'Cinsel Yaşam ve Rehabilitasyon: Genellikle 4–6 hafta sonra (2 kat merdiveni göğüs ağrısı/dispne olmadan çıkabildiğinde) sternuma yük bindirmeyen pozisyonlarda cinsel yaşama dönülebilir. Akdeniz tipi az tuzlu-az doymuş yağlı diyet ve kesin sigara bırakma şarttır.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Normal CVP', value: '4 – 10 cmH₂O', note: '<4 hipovolemi; >12–15 hipervolemi / tamponad / sağ kalp yetmezliği.' },
      { label: 'Hedef Serum Potasyum (K⁺)', value: '4.0 – 4.5 mEq/L', note: 'Aritmi önleme için kalp cerrahisinde dar aralıkta tutulur.' },
      { label: 'Minimum Saatlik İdrar', value: '≥ 30 ml/saat', note: 'Veya ≥ 0.5 ml/kg/saat; böbrek perfüzyon göstergesi.' },
      { label: 'Sternum Kaynama Süresi', value: '8 – 12 hafta', note: 'Bu sürede >2–3 kg ağırlık kaldırma ve tek kolla zorlama yasak.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Kardiyak Debide Azalma Riski',
        etiology: 'KPB sonrası miyokardiyal sersemleme (stunning), hipovolemi, aritmiler veya kardiyak tamponad.',
        expectedOutcome: 'Kan basıncının stabil, CVP 4–10 cmH₂O, saatlik idrar ≥30 ml/saat ve EKG\'nin sinüs ritminde olması.',
        interventions: [
          'Sürekli EKG, invaziv arteriyel basınç, CVP ve saatlik idrar çıkışı (AÇT) izlenir.',
          'Serum K⁺ (4.0–4.5 mEq/L) ve Mg²⁺ düzeyleri ile Troponin/CK-MB değerleri takip edilir.',
          'Mediasten tüpü drenajı saatlik kaydedilir; ani drenaj durması ve Beck Triadı yönünden hasta gözlenir.'
        ]
      },
      {
        diagnosis: 'Sternal İnsizyon Bütünlüğünde Bozulma (Dehissens) Riski',
        etiology: 'Kontrolsüz öksürme, ağırlık kaldırma, obezite, diyabet ve LİMA alınmasına bağlı sternal kanlanma azalması.',
        expectedOutcome: 'Sternumun stabil kaynaması, insizyonda açılma, klik sesi ve pürülan akıntı olmaması.',
        interventions: [
          'Öksürme ve derin solunum sırasında sternumu küçük yastıkla destekleme (splinting) öğretilir ve uygulatılır.',
          'Sternal korse kullanımı, yan dönerek yataktan kalkma ve 8–12 hafta >2–3 kg kaldırmama eğitimi verilir.',
          'Kan şekeri <180 mg/dL tutulur; insizyonda hareketlilik/klik sesi, kızarıklık veya ateş hemen bildirilir.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Kardiyak Tamponad',
        earlySigns: 'Mediasten tüpü drenajının yüksek seyrederken ANİDEN kesilmesi, taşikardi, huzursuzluk ve nabız basıncında daralma.',
        lateSigns: 'Beck Triadı (Hipotansiyon + Juguler venöz dolgunluk/yüksek CVP + Kalp seslerinin derinden/boğuk gelmesi) ve pulsus paradoksus.',
        immediateIntervention:
          'Derhal cerrahi ekibe haber verilir, tüpte kıvrılma kontrol edilir, IV sıvı desteği hazırlanır ve acil perikardiyosentez veya yatak başı/ameliyathane re-sternotomi hazırlığı yapılır.'
      },
      {
        name: 'Akut Greft Tıkanıklığı / Perioperatif Miyokard Enfarktüsü',
        earlySigns: 'EKG\'de yeni ST segment yükselmesi, şiddetli/baskı tarzında göğüs ağrısı, yeni ventriküler aritmiler ve ani hipotansiyon.',
        immediateIntervention:
          '12 derivasyonlu EKG çekilir, oksijen desteği artırılır, hekime acil bilgi verilir, IV Nitrogliserin ve acil anjiyografi/revizyon hazırlığı yapılır.'
      }
    ],
    examTips: [
      'Kardiyak Tamponad sorusunda Beck Triadını (Hipotansiyon + JVD/Yüksek CVP + Boğuk kalp sesleri) ve "mediasten drenajının aniden kesilmesi" ipucunu mutlaka yazın.',
      'CABG sonrası saatlik idrarın <30 ml/saat olmasının 5 nedenini sayarken basit ama hayati olan "idrar sondasının kıvrılması/tıkanması" maddesini unutmayın.',
      'LİMA grefti göğüs içi arterdir (en uzun ömürlü); Safen ven bacaktan alınır (bacak elevasyonu ve varis çorabı gerekir).'
    ],
    quickCheck: {
      prompt: 'KABG sonrası 6. saatte mediasten tüpünden saatlik 120 ml gelen drenajın aniden durduğu, CVP\'nin 18 cmH₂O\'ya yükseldiği, tansiyonun düştüğü ve kalp seslerinin derinden geldiği hastada ön tanı nedir?',
      options: [
        'Atelektazi',
        'Kardiyak Tamponad',
        'Dumping Sendromu',
        'Yağ Embolisi Sendromu'
      ],
      correctIndex: 1,
      rationale:
        'Mediasten drenajının aniden kesilmesiyle birlikte hipotansiyon, CVP yükselmesi (juguler venöz dolgunluk) ve kalp seslerinin derinden gelmesi (Beck Triadı) kardiyak tamponadın klasik tablosudur ve acil dekompresyon gerektirir.'
    }
  },
  {
    id: 'konu-norosirurji-genel-cerrahi',
    chapterNumber: '06',
    title: 'Nöroşirürji (KİBA / Kraniyotomi) ve Genel Cerrahi Temel Modülleri',
    shortTitle: 'Nöroşirürji & Genel Cerrahi',
    subtitle:
      'Monro-Kellie, KİBA önleme, Cushing Triadı, GKS, BOS fistülü, Diabetes İnsipidus; ayrıca Mastektomi (Lenfödem), Stoma bakımı, Gastrektomi (Dumping), Eviserasyon ve TUR-P sendromu.',
    examPeriod: 'vize',
    weekLabel: 'Genel Sınav Kapsamı · Vize & Ortak',
    categoryId: 'noroloji',
    categoryLabel: 'Nöroşirürji & Genel Cerrahi',
    readTimeMinutes: 10,
    learningObjectives: [
      'Monro-Kellie doktrinini, Serebral Perfüzyon Basıncı (SPB) formülünü ve KİBA\'yı önleyen 6 temel hemşirelik girişimini açıklayabilmek.',
      'Cushing Triadını hipovolemik şoktan ayırt edebilmek; BOS fistülü (Halo) ve Diabetes İnsipidus acillerini yönetebilmek.',
      'Mastektomi sonrası lenfödem koruma kurallarını, kolostomi bakımını ve Dumping sendromu diyet ilkelerini sıralayabilmek.',
      'Yara eviserasyonu ve TUR-P sendromunun acil hemşirelik müdahalelerini uygulayabilmek.'
    ],
    sections: [
      {
        id: 'sec-kiba-monro',
        title: '1. Nöroşirürji: Monro-Kellie, KİBA Önleme ve Pozisyon Farkları',
        summary:
          'Kafatası rijit ve kapalı bir hacimdir (%80 beyin dokusu, %10 kan, %10 BOS). Bir bileşendeki artış kafa içi basıncı (Normal KİB: 5–15 mmHg) yükseltir; KİB ≥ 20 mmHg beyin perfüzyonunu (SPB = OAB − KİB; normal 60–100 mmHg) tehdit eder.',
        keyPoints: [
          'Baş ve Boyun Pozisyonu: Supratentoryal kraniyotomide yatak başı 30–45° yükseltilir, baş ve boyun NÖTRAL ORTA HATTA tutulur (boyun fleksiyonu/rotasyonu juguler veni sıkıştırarak KİB\'i artırır!). Kalça fleksiyonu >90° yapılmaz. İnfratentoryal (beyincik/beyin sapı) cerrahide ise baş düz/yastıksız ve yan yatış verilir.',
          'Solunum ve Aspirasyon: Karbondioksit (PaCO₂) en güçlü serebral vazodilatatördür! Hiperkapni ve hipoksi önlenir. Aspirasyon yalnızca gerektiğinde, işlem öncesi-sonrası %100 O₂ verilerek ve en fazla 10–15 saniye süreyle yapılır.',
          'Valsalva Manevrasından Kaçınma: Öksürme, hapşırma, ıkınma ve nefes tutma KİB\'i fırlatır; laksatif/dışkı yumuşatıcı kullanılır, lavman yapılmaz, dönerken nefes vermesi söylenir.',
          'BOS Fistülü (Halo Belirtisi) ve Diabetes İnsipidus: Burun/kulaktan berrak sıvı gelip gazlı bezde ortası kanlı çevresi sarı halka (Halo) yapıyorsa tamponlanmaz, sümkürtülmez, NG sonda ASLA takılmaz! Hipofiz/kraniyal cerrahi sonrası saatlik >200–250 ml açık renkli idrar ve dansite <1005 ise Diabetes İnsipidus (ADH eksikliği → Desmopressin) düşünülür.'
        ],
        comparisonTable: {
          title: 'Cushing Triadı (KİBA Geç Bulgu) ve Hipovolemik Şok Karşılaştırması',
          headers: ['Vital Parametre', 'Cushing Triadı (KİBA / Herniasyon)', 'Hipovolemik / Hemorajik Şok'],
          rows: [
            ['Kan Basıncı', 'Sistolik Hipertansiyon + Genişlemiş nabız basıncı', 'Hipotansiyon + Daralmış nabız basıncı'],
            ['Nabız', 'Bradikardi (Yavaş nabız)', 'Taşikardi (Hızlı, zayıf/filiform nabız)'],
            ['Solunum', 'Düzensiz solunum (Cheyne-Stokes / Biot)', 'Takipne (Hızlı ve yüzeyel solunum)'],
            ['En Erken Uyarı', 'Bilinç düzeyi (GKS) gerilemesi ve anizokori', 'Huzursuzluk, taşikardi ve oligüri (<30 ml/saat)']
          ]
        }
      },
      {
        id: 'sec-mastektomi-stoma',
        title: '2. Mastektomi (Lenfödem Önleme) ve Kolostomi / İleostomi Bakımı',
        summary:
          'Aksiller lenf nodu diseksiyonu yapılan kolda lenfatik drenaj kalıcı olarak azaldığı için ömür boyu koruma gerekir. Stoma bakımında ise sağlıklı stoma renginin tanınması ve peristomal cilt bütünlüğü esastır.',
        keyPoints: [
          'Mastektomi Ameliyatlı Kol Yasakları: O koldan ASLA tansiyon ölçülmez, kan alınmaz, IV kateter veya enjeksiyon yapılmaz! Kol yastıkla kalp seviyesinin üzerinde desteklenir; dar bilezik/saat/kıyafet giyilmez; kesik, yanık, böcek ısırığı ve ağır kaldırmadan korunur; el topu sıkma ve duvar tırmanma egzersizleri yaptırılır.',
          'Stoma Değerlendirmesi: Sağlıklı stoma parlak kırmızı-pembe ve nemlidir. Soluk, mor, koyu kahverengi veya siyah stoma İSKEMİ/NEKROZ acilidir!',
          'Stoma Torba & Adaptör Kuralları: Adaptör stoma çapından 2–3 mm (1/8 inç) geniş kesilir (çok dar kesilirse stomayı sıkar, çok geniş kesilirse dışkı cildi yakar). Torba 1/3 veya 1/2\'si dolunca boşaltılır. Gaz-koku yapan besinler (lahana, fasulye, yumurta, balık, gazlı içecek) kısıtlanır; yoğurt, ayran ve maydanoz önerilir.'
        ]
      },
      {
        id: 'sec-dumping-eviserasyon-turp',
        title: '3. Gastrektomi (Dumping Sendromu), Eviserasyon ve TUR-P Sendromu',
        summary:
          'Abdominal ve ürolojik cerrahinin klasik sınavlarda en sık sorulan üç özel tablosudur; her birinin kendine özgü pozisyon, beslenme veya sıvı dengesi kuralı vardır.',
        keyPoints: [
          'Dumping Sendromu Diyeti: (1) Az ve sık (günde 6 küçük öğün) beslenilir, (2) Yemeklerle birlikte sıvı ALINMAZ (sıvılar yemekten 30–45 dk önce veya sonra içilir), (3) Basit karbonhidrat/şeker kısıtlanır, yüksek protein ve orta yağlı diyet verilir, (4) Yemekten sonra mide boşalmasını yavaşlatmak için 20–30 dk sol yan/yarı yatar pozisyonda dinlenilir. B12 vitamini (intrinsik faktör kaybı) parenteral takip edilir.',
          'TUR-P (Prostat Cerrahisi) & 3 Yollu İrrigasyon: Sürekli mesane irrigasyonunda hedef açık pembe drenajdır; gerçek idrar miktarı = (Torbadan çıkan toplam sıvı) − (Verilen irrigasyon sıvısı). İrrigasyon sıvısının prostatik venlerden dolaşıma emilmesiyle gelişen dilüsyonel hiponatremi (Na⁺ <125 mEq/L), hipertansiyon, bradikardi ve konfüzyon tablosuna TUR Sendromu denir.'
        ],
        comparisonTable: {
          title: 'Erken ve Geç Dumping Sendromu Farkları',
          headers: ['Özellik', 'Erken Dumping Sendromu', 'Geç Dumping Sendromu'],
          rows: [
            ['Başlangıç Zamanı', 'Yemekten 15 – 30 dakika sonra', 'Yemekten 2 – 3 saat sonra'],
            ['Mekanizma', 'Hiperosmolar gıdanın bağırsağa hızla geçip damar içinden lümene sıvı çekmesi.', 'Hızlı glukoz emilimine aşırı insülin yanıtı → Reaktif hipoglisemi.'],
            ['Klinik Bulgular', 'Karın krampı, diyare, bulantı, taşikardi, baş dönmesi, terleme.', 'Terleme, titreme, çarpıntı, açlık hissi, konfüzyon (hipoglisemi).']
          ]
        }
      }
    ],
    criticalNumbers: [
      { label: 'Normal KİB & SPB', value: 'KİB 5–15 / SPB 60–100 mmHg', note: 'KİB ≥20 mmHg ve SPB <50 mmHg beyin iskemisi riski.' },
      { label: 'Glaskow Koma Skalası', value: '3 – 15 Puan (≤8 Koma)', note: 'Göz (4) + Sözel (5) + Motor (6); 0 puan yoktur!' },
      { label: 'Stoma Adaptör Payı', value: '+2 – 3 mm geniş', note: 'Torba 1/3 – 1/2 dolunca boşaltılır.' },
      { label: 'TUR Sendromu Sodyum', value: 'Na⁺ < 125 mEq/L', note: 'Dilüsyonel hiponatremi + beyin ödemi/konfüzyon.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'İntrakraniyal Adaptif Kapasitede Azalma',
        etiology: 'Serebral ödem, intrakraniyal kanama veya BOS dolaşım engeline bağlı KİB artışı.',
        expectedOutcome: 'KİB <15–20 mmHg, GKS stabil/artışta, pupillalar izokorik ve ışık refleksinin pozitif olması.',
        interventions: [
          'Baş 30–45° yükseltilir ve boyun nötral orta hatta tutulur; kalça fleksiyonu <90° sınırlandırılır.',
          'Saatlik GKS, pupilla çapı/ışık refleksi, ekstremite kas gücü ve Cushing Triadı takip edilir.',
          'Aspirasyon <10–15 sn ve %100 O₂ eşliğinde yapılır; ateş, ıkınma ve gereksiz uyaranlar önlenir.',
          'İstemlenen %20 Mannitol filtreli setle (kristal kontrolü ve saatlik idrar takibiyle) uygulanır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Yara Açılması (Dehissens) ve Eviserasyon',
        earlySigns: 'Post-op 5.–10. günlerde öksürme/ıkınma sonrası "dikişlerim koptu" hissi, bol pembe-somon (seröanjinöz) sıvı gelmesi ve bağırsakların dışarı çıkması.',
        immediateIntervention:
          '1) Hastaya derhal DİZLER FLEKSİYONDA DÜŞÜK FOWLER pozisyonu verilir, 2) Dışarı çıkan organlar STERİL ILIK %0.9 NaCl İLE ISLATILMIŞ KOMPRESLERLE örtülür, 3) Organlar KESİNLİKLE karın içine itilmez, 4) NPO + IV damar yolu + acil ameliyathane hazırlığı yapılır.'
      },
      {
        name: 'KİBA Krizi ve Beyin Herniasyonu',
        earlySigns: 'GKS skorunda ≥2 puan düşüş, huzursuzluk, şiddetli baş ağrısı, fışkırır (projektil) kusma ve tek taraflı dilate pupilla (anizokori).',
        lateSigns: 'Cushing Triadı (hipertansiyon, bradikardi, düzensiz solunum) ve dekortike/deserebre postür.',
        immediateIntervention:
          'Baş 30° nötral hatta alınır, hava yolu/oksijenizasyon güvenceye alınır, hekime acil bildirilir ve %20 Mannitol veya hipertonik salin uygulanır.'
      }
    ],
    examTips: [
      'KİBA\'nın EN ERKEN bulgusu bilinç düzeyi (GKS) değişikliğidir; Cushing Triadı ise beyin sapı basısının GEÇ bulgusudur.',
      'Eviserasyonda "dizler fleksiyonda düşük Fowler + ılık steril %0.9 NaCl ıslak kompres + organları geri itmeme" 3 altın puan maddesidir.',
      'BOS rinore/otore şüphesinde burun tamponlanmaz ve nazogastrik sonda kesinlikle takılmaz (menenjit/intrakraniyal geçiş riski!).'
    ],
    quickCheck: {
      prompt: 'Abdominal cerrahi sonrası 7. günde şiddetli öksürük ardından insizyon yerinin açılıp bağırsak anslarının dışarı çıktığını (eviserasyon) gören hemşirenin doğru müdahalesi hangisidir?',
      options: [
        'Bağırsakları steril eldivenle dikkatlice karın içine geri yerleştirmek',
        'Hastayı düz sırtüstü yatırıp kuru gazlı bezle sıkıca bastırmak',
        'Dizler fleksiyonda düşük Fowler pozisyonu verip bağırsakları ılık steril %0.9 NaCl ile ıslatılmış kompresle örtmek ve cerraha acil haber vermek',
        'Hastaya oral ağrı kesici ve su verip sakinleşmesini beklemek'
      ],
      correctIndex: 2,
      rationale:
        'Eviserasyonda dizler fleksiyonda düşük Fowler pozisyonu karın duvarı gerginliğini azaltır; dışarıdaki organlar kurumaması ve nekroza gitmemesi için ılık steril %0.9 NaCl ile nemli kompresle örtülür ve asla içeri itilmez.'
    }
  }
];
