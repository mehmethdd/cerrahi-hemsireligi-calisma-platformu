import { LectureChapter } from '../types/lecture';

export const FINAL_COMPLETED_LECTURE_CHAPTERS: LectureChapter[] = [
  {
    id: 'konu-amputasyon-bakim',
    chapterNumber: '07',
    title: 'Ampütasyon Cerrahisi, Güdük Bakımı, Fantom Ağrı ve Rehabilitasyon',
    shortTitle: 'Ampütasyon & Güdük Bakımı',
    subtitle:
      'Ampütasyon endikasyonları ve MESS skoru, açık/kapalı teknikler, ilk 24 saat kanama ve turnike güvenliği, kontraktür önleme (yastık yasağı ve prone yatış), 8 figürü bandajlama ve fantom ağrı yönetimi.',
    examPeriod: 'final',
    weekLabel: '9. Hafta · Final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final',
    readTimeMinutes: 9,
    linkedPresentationId: 'sunum-amputasyon-final',
    learningObjectives: [
      'Ampütasyon endikasyonlarını (PVD/diyabetik ayak, travma/MESS ≥7, enfeksiyon, tümör) ve cerrahi seviyelerini açıklayabilmek.',
      'İlk 24 saat ile 24–48 saat sonrası güdük (stump) pozisyonlama farkını (kontraktür önleme) gerekçelendirebilmek.',
      '8 figürü (figure-of-eight) elastik bandajlama ilkelerini ve günlük güdük cilt bakımını tanımlayabilmek.',
      'Fantom ekstremite hissi ile fantom ağrısını ayırt ederek farmakolojik ve non-farmakolojik yaklaşımları planlayabilmek.'
    ],
    sections: [
      {
        id: 'sec-amp-endikasyon',
        title: '1. Ampütasyon Endikasyonları, Seviyeler ve Cerrahi Teknikler',
        summary:
          'Ampütasyon, yaşamı tehdit eden veya işlevini geri dönüşümsüz yitiren bir ekstremitenin kısmen ya da tamamen cerrahi olarak çıkarılmasıdır. Amaç mümkün olan en uzun fonksiyonel güdüğü (özellikle diz eklemini) koruyarak protez rehabilitasyonunu kolaylaştırmaktır.',
        keyPoints: [
          'En Sık Nedenler: Alt ekstremite ampütasyonlarının %80\'inden fazlası Periferik Vasküler Hastalık (PVD) ve kontrolsüz Diyabetes Mellitus (diyabetik ayak ülseri/gangren) nedeniyledir. Diğer nedenler ağır travma (MESS — Mangled Extremity Severity Score ≥ 7 ampütasyon göstergesi), malign tümörler, donma/yanık ve gazlı gangrendir.',
          'Açık (Giyotin) vs. Kapalı Ampütasyon: Ağır enfeksiyon/gangren varsa yara kapatılmaz (açık/giyotin ampütasyon), enfeksiyon temizlenip drenaj sağlandıktan sonra ikinci seansta kapatılır. Temiz vakalarda kas-cilt flepleri kapatılarak kapalı ampütasyon yapılır.',
          'Başlıca Seviyeler: Parmak/Transmetatarsal, Syme (ayak bileği), Transtibial (diz altı — protez yürüyüşünde enerji harcaması çok daha düşüktür!), Transfemoral (diz üstü) ve Kalça/Omuz dezartikülasyonu.'
        ]
      },
      {
        id: 'sec-amp-guduk-kontraktur',
        title: '2. Postoperatif Güdük (Stump) Bakımı ve Kontraktür Önleme Altın Kuralları',
        summary:
          'Ampütasyon sonrası en kritik iki erken komplikasyon majör damar ligasyonunun açılmasına bağlı hemoraji ve kalça/diz fleksiyon kontraktürleridir. Kontraktür gelişirse hasta protez kullanamaz!',
        keyPoints: [
          'İlk 24 Saat Kanama & Ödem Yönetimi: Yatak başında acil kanama için büyük bir TURNİKE (hekim/kurum protokolüne göre) hazır bulundurulur. İlk 24 saatte ödemi azaltmak için yatağın ayak ucu hafif yükseltilebilir (güdük altına yastık koymak yerine yatağın ayak ucunu yükseltmek tercih edilir!). Hemovac/dren takibi ve pansuman sızıntı kontrolü yapılır.',
          '24–48 Saat Sonra YASTIK YASAĞI: İlk 24–48 saatten sonra güdüğün altına kesinlikle yastık konulmaz! Yastık kalça ve diz eklemlerini fleksiyonda tutarak protez takılmasını imkânsız hale getiren kalıcı fleksiyon kontraktürü ve abduksiyon deformitesi geliştirir.',
          'Yüzüstü (Prone) Yatış Egzersizi: Kalça ekstansiyonunu korumak için post-op 24–48 saatten itibaren (kontrendikasyon yoksa) günde 3–4 kez 20–30 dakika yüzüstü yatış uygulanır; bacaklar abduksiyonda değil orta hatta (adduksiyona yakın) tutulur.',
          '8 Figürü (Figure-of-Eight) Bandajlama: Güdük ödemini azaltmak ve proteze uygun konik şekil vermek için elastik bandaj dairesel değil 8 figürü şeklinde, distalden proksimale doğru (distalde daha sıkı, proksimalde daha gevşek) sarılır; günde en az 2 kez açılıp cilt dolaşımı kontrol edilir.'
        ],
        clinicalNote:
          'Dairesel (sirküler) bandajlama güdükte turnike etkisi yaparak venöz dönüşü tıkar ve uçta soğan/ampul şeklinde ödem oluşturur! Bandaj daima "8 figürü" tekniğiyle distalden proksimale sarılmalıdır.'
      },
      {
        id: 'sec-amp-fantom-rehab',
        title: '3. Fantom Ağrı, Psikososyal Destek ve Protez Rehabilitasyonu',
        summary:
          'Ampütasyon yalnızca fiziksel bir kayıp değil, derin bir beden imajı değişikliği ve yas sürecidir. Hastanın yaşadığı fantom ağrı tamamen gerçektir ve nöropatik ağrı protokolüyle tedavi edilir.',
        keyPoints: [
          'Fantom Ekstremite Hissi vs. Fantom Ağrısı: Fantom hissi, kesilen uzvun hâlâ varmış gibi hissedilmesidir (normaldir ve zamanla azalır). Fantom ağrısı ise kesilen uzuvda yanma, batma, elektrik çarpması veya kramp şeklinde hissedilen gerçek nöropatik ağrıdır (hastaların %60–80\'inde görülür; özellikle pre-op kronik iskemik ağrısı olanlarda sıktır).',
          'Fantom Ağrı Tedavisi: Antikonvülzanlar (Gabapentin, Pregabalin), trisiklik antidepresanlar (Amitriptilin), kalsitonin, ayna terapisi (mirror therapy), TENS, güdük masajı/desensitizasyon ve gevşeme teknikleri kullanılır.',
          'Güdük Cilt Bakımı ve Sertleştirme: Dikişler iyileştikten sonra güdük her gün ılık su ve yumuşak sabunla yıkanır, iyice kurulanır; cildi yumuşatıp maserasyon yapacağı için alkol, parfümlü losyon ve pudra KULLANILMAZ. Ayna ile güdük arkası her gün kızarıklık/bası yarası yönünden incelenir.'
        ],
        comparisonTable: {
          title: 'Güdük Ağrısı ve Fantom Ekstremite Ağrısı Ayırımı',
          headers: ['Özellik', 'Güdük (Kalan Uzuv) Ağrısı', 'Fantom Ekstremite Ağrısı'],
          rows: [
            ['Lokalizasyon', 'Ameliyat edilen kalan güdük ucunda ve kesi hattında.', 'Artık mevcut olmayan (ampute edilmiş) ayak/bacak bölgesinde.'],
            ['Temel Neden', 'İnsizyon travması, ödem, hematom, enfeksiyon, nöroma veya uygunsuz protez basısı.', 'Periferik sinir kesisi sonrası santral sinir sistemi (kortikal) yeniden yapılanması.'],
            ['Yönetim', 'Multimodal analjezi (NSAİİ/opioid), ödem kontrolü, yara/protez ayarı.', 'Gabapentin/Pregabalin, ayna terapisi, TENS, desensitizasyon, psikolojik destek.']
          ]
        }
      }
    ],
    criticalNumbers: [
      { label: 'MESS Travma Skoru', value: '≥ 7 Puan', note: 'Ekstremite kurtarılabilirliği düşük; yüksek ampütasyon öngörüsü.' },
      { label: 'Prone (Yüzüstü) Yatış', value: 'Günde 3–4 × 20–30 dk', note: 'Kalça fleksiyon kontraktürünü önlemenin en etkili yolu.' },
      { label: 'Yastık Kısıtlaması', value: '24–48 saat sonrası YASAK', note: 'Güdük altına yastık koymak kalıcı kontraktür yapar.' },
      { label: 'Glisemik Hedef (DM)', value: '< 180 mg/dL', note: 'Diyabetik güdük iyileşmesi ve enfeksiyon önleme sınırı.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Beden İmajında Rahatsızlık ve Yas Süreci',
        etiology: 'Ekstremite kaybına bağlı fiziksel görünüm ve fonksiyonel rol değişikliği.',
        expectedOutcome: 'Hastanın duygularını ifade edebilmesi, güdüğüne bakmaya/dokunmaya başlaması ve rehabilitasyona katılması.',
        interventions: [
          'Hastanın öfke, üzüntü ve kaygılarını yargılamadan dinleyerek terapötik iletişim kurulur.',
          'Güdük bakımı ve bandajlama sürecine hasta kademeli olarak dahil edilir; aynada kendi güdüğünü incelemesi desteklenir.',
          'Başarılı protez kullanan akran destek grupları, fizyoterapist ve psikolog iş birliği sağlanır.'
        ]
      },
      {
        diagnosis: 'Fiziksel Mobilitede Bozulma ve Kontraktür Riski',
        etiology: 'Alt ekstremite kaybı, ağrı ve yanlış yatış/oturma pozisyonları.',
        expectedOutcome: 'Kalça ve diz eklemlerinde fleksiyon/abduksiyon kontraktürü gelişmeden bağımsız transfer ve yürüteç kullanımı.',
        interventions: [
          'İlk 24–48 saatten sonra güdük altına yastık konulmaz; günde 3–4 kez 20–30 dk prone yatış ve kalça ekstansiyon/adduksiyon egzersizleri yaptırılır.',
          'Üst ekstremite (kol/omuz) ve sağlam bacak güçlendirme egzersizleri ile şınav/trapez barı kullanımı erken başlatılır.',
          'İtaki düşme riski önlemleri uygulanır; yatak kenarından aniden kalkma (fantom hissiyle olmayan ayağa basıp düşme!) konusunda uyarılır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Majör Güdük Hemorajisi',
        earlySigns: 'Pansumanda hızla yayılan parlak kırmızı kanama, drenajda ani artış, taşikardi ve hipotansiyon.',
        immediateIntervention:
          'Güdük üzerine derhal steril kompresle direkt basınç uygulanır, hekime acil haber verilir, kanama direkt basınçla durmuyorsa yatak başındaki turnike proksimale uygulanır ve çift IV yoldan sıvı/kan hazırlığı yapılır.'
      },
      {
        name: 'Güdük İskemisi / Enfeksiyon ve Gazlı Gangren',
        earlySigns: 'Güdük ucunda morarma/siyahlaşma, soğukluk, şiddetli kötü kokulu/pürülan akıntı, ateş ve deri altında krepitasyon.',
        immediateIntervention:
          'Bandaj çıkarılarak yara değerlendirilir, kültür alınır, IV geniş spektrumlu antibiyotik ve acil cerrahi debridman/revizyon hazırlanır.'
      }
    ],
    examTips: [
      'Ampütasyon hastasında gece uykudan uyanıp tuvalete gitmek isterken "olmayan ayağına basıp düşme" çok sık görülür; düşme önleme maddesinde bunu mutlaka vurgulayın.',
      'Güdük altına 24–48 saat sonra yastık KOYMAMA ve günde 3–4 kez 20–30 dk PRONE (yüzüstü) yatış kontraktür sorusunun kilit anahtarıdır.',
      'Bandajlama tekniği daima "8 figürü (figure-of-eight), distalden proksimale" olmalıdır.'
    ],
    quickCheck: {
      prompt: 'Diz üstü ampütasyon sonrası 3. gündeki hastada kalça fleksiyon kontraktürünü önlemek için en doğru hemşirelik girişimi hangisidir?',
      options: [
        'Güdüğün altına sürekli iki yastık yerleştirip diz/kalçayı fleksiyonda tutmak',
        'Güdük altına yastık koymamak ve kontrendikasyon yoksa günde 3–4 kez 20–30 dakika yüzüstü (prone) yatırmak',
        'Elastik bandajı proksimalden distale doğru dairesel sarmak',
        'Hastayı ilk 2 hafta yataktan hiç kaldırmamak'
      ],
      correctIndex: 1,
      rationale:
        'İlk 24–48 saatten sonra güdük altına yastık koymak kalça fleksiyon kontraktürüne yol açarak protez kullanımını engeller. Günde 3–4 kez 20–30 dk yüzüstü (prone) yatış kalçayı ekstansiyonda tutarak kontraktürü önler.'
    }
  },
  {
    id: 'konu-anevrizma-damar-cerrahisi',
    chapterNumber: '08',
    title: 'Anevrizma Cerrahisi (AAA / Torasik / Renal) ve Damar Cerrahisi (PAH / ASO)',
    shortTitle: 'Anevrizma Cerrahisi (AAA / Renal)',
    subtitle:
      'Anevrizma tipleri ve çap eşikleri (AAA ≥5–5.5 cm, Renal ≥2 cm), Açık Onarım vs. EVAR/TEVAR (endoleak), rüptür alarmı, post-op 4 hedef organ perfüzyonu ve temel damar karşılaştırması.',
    examPeriod: 'final',
    weekLabel: '10. Hafta · Final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji · Damar Cerrahisi',
    readTimeMinutes: 10,
    linkedPresentationId: 'sunum-anevrizma-final',
    learningObjectives: [
      'Anevrizma sınıflandırmasını, rüptür eşiklerini (AAA >5–5.5 cm, Renal >2 cm) ve pre-op kan basıncı kontrol ilkelerini açıklayabilmek.',
      'Açık anevrizma onarımı ile endovasküler onarım (EVAR/TEVAR) arasındaki bakım ve komplikasyon (endoleak) farklarını karşılaştırabilmek.',
      'Aort/renal arter cerrahisi sonrası 4 kritik organ perfüzyonu izlemini (alt ekstremite, böbrek, bağırsak, spinal kord) sıralayabilmek.',
      'Periferik Arter Hastalığı (PAH/ASO) evrelerini, ABI değerlerini, arteriyel-venöz ülser farklarını ve Buerger-Allen egzersizlerini açıklayabilmek.'
    ],
    sections: [
      {
        id: 'sec-anevrizma-temel',
        title: '1. Anevrizma Patofizyolojisi, Rüptür Riski ve Cerrahi Yöntemler',
        summary:
          'Anevrizma, bir arter duvarının zayıflayarak normal çapının ≥ %50 (1.5 kat) genişlemesidir. En önemli risk faktörleri hipertansiyon, sigara, ateroskleroz, ileri yaş ve bağ dokusu hastalıklarıdır (Marfan sendromu).',
        keyPoints: [
          'Cerrahi Eşik Çapları: Abdominal Aort Anevrizması (AAA) genellikle ≥ 5.0–5.5 cm olduğunda veya yılda >0.5 cm büyüdüğünde; Renal Arter Anevrizması (Hasta G.Ö. vakası) genellikle ≥ 2.0 cm, semptomatik/dirençli hipertansiyon veya doğurganlık çağındaki kadınlarda cerrahi/endovasküler onarım gerektirir.',
          'Pre-op Altın Yasak: Bilinen veya şüphelenilen AAA\'lı hastada karındaki pulsatil kitleye KESİNLİKLE derin palpasyon yapılmaz (rüptürü tetikler!). Sistolik kan basıncı 100–120 mmHg civarında sıkı tutulur; ıkınma ve ağır kaldırma önlenir.',
          '4 Hedef Organ İzlemi (Post-Op): (1) Alt ekstremite perfüzyonu: Saatlik femoral, popliteal, dorsalis pedis ve tibialis posterior nabızları (Doppler ile işaretli noktalardan), sıcaklık, renk ve 6P; (2) Renal perfüzyon: Kross-klemp sonrası saatlik idrar ≥30 ml/saat, üre/kreatinin; (3) Bağırsak iskemisi: Kanlı diyare, batın distansiyonu/hassasiyeti, bağırsak sesi kaybı; (4) Spinal kord iskemisi: Alt ekstremitede güçsüzlük/parapleji ve duyu kaybı!'
        ],
        comparisonTable: {
          title: 'Açık Anevrizma Onarımı ile Endovasküler Onarım (EVAR / TEVAR) Karşılaştırması',
          headers: ['Özellik', 'Açık Cerrahi Greft Onarımı', 'Endovasküler Onarım (EVAR / TEVAR)'],
          rows: [
            ['Girişim Yolu', 'Geniş abdominal/torasik kesi, aortik kross-klemp ve sentetik Dacron/PTFE greft.', 'Femoral arterden kateterle anevrizma içine stent-greft yerleştirme (minimal invaziv).'],
            ['İyileşme & Yoğun Bakım', 'Daha uzun yoğun bakım yatışı, paralitik ileus ve solunum komplikasyonu riski yüksek.', 'Daha az kanama, hızlı mobilizasyon ve kısa yatış; femoral giriş yeri kanama/hematom takibi.'],
            ['Özgün Komplikasyon', 'Renal/bağırsak/spinal iskemi, greft enfeksiyonu, aortoenterik fistül.', 'Endoleak (stent çevresinden anevrizma kesesine kan sızması), kontrast nefropatisi, stent göçü.'],
            ['Uzun Dönem Takip', 'Periyodik klinik/USG kontrolü.', 'Endoleak taraması için ömür boyu düzenli BT anjiyografi kontrolü zorunludur.']
          ]
        }
      },
      {
        id: 'sec-pah-aso',
        title: '2. Periferik Arter Hastalığı (PAH / ASO), ABI ve Ülser Ayırımı',
        summary:
          'Ateroskleroz obliterans (ASO) alt ekstremite arterlerinde daralma/tıkanmaya yol açarak doku iskemisi oluşturur. Klasik belirtisi yürümekle ortaya çıkıp dinlenmekle geçen kramp tarzı baldır ağrısıdır (intermitan klodikasyo).',
        keyPoints: [
          'Fontaine Evrelemesi: Evre I (Asemptomatik), Evre II (İntermitan klodikasyo — yürüme mesafesi kısıtlı), Evre III (İstirahat ağrısı — özellikle gece yatınca artar, ayağı yataktan aşağı sarkıtınca yerçekimiyle azalır!), Evre IV (İskemik ülser ve gangren).',
          'Ayak Bileği–Kol İndeksi (ABI): Normal 0.90–1.30; 0.41–0.89 hafif-orta PAH; ≤ 0.40 kritik bacak iskemisi; >1.30 kalsifiye/sıkıştırılamaz arter (diyabet).',
          'Pozisyon ve Bakım Kuralları: PAH\'lı hastada bacak kalp seviyesinin ÜZERİNE KALDIRILMAZ (arteriyel akımı daha da azaltır — hafif aşağı/nötral konum rahatlatır!). Sıcak su torbası/elektrikli battaniye YASAKTIR (duyu kaybı nedeniyle ciddi yanık ve metabolik O₂ ihtiyacı artışı!). Sigaranın tamamen bırakılması en etkili tedavidir. Buerger-Allen egzersizleri kollateral dolaşımı destekler.'
        ],
        comparisonTable: {
          title: 'Arteriyel (İskemik) Ülser ve Venöz (Staz) Ülser Karşılaştırması',
          headers: ['Özellik', 'Arteriyel Ülser (PAH / ASO)', 'Venöz Ülser (Kronik Venöz Yetmezlik)'],
          rows: [
            ['Yerleşim Yeri', 'Ayak parmak uçları, topuk, lateral malleol ve bası noktaları.', 'Medial malleol çevresi ("tozluk/gaiter" bölgesi).'],
            ['Yara Görünümü', 'Keskin sınırlı ("zımba deliği gibi"), derin, soluk/nekrotik tabanlı, az eksüdalı.', 'Düzensiz kenarlı, yüzeyel, kırmızı granülasyonlu, bol eksüdalı.'],
            ['Çevre Cilt & Nabız', 'Soğuk, parlak, tüysüz cilt; kalın tırnak; nabızlar zayıf/yok; elevasyonda solukluk.', 'Sıcak, kahverengi hemosiderin pigmentasyonlu, ödemli cilt; nabızlar PALPABL.'],
            ['Ağrı & Pozisyon', 'Şiddetli ağrı; bacağı yukarı kaldırınca artar, aşağı sarkıtınca azalır.', 'Künt/ağırlık hissi; bacağı elevasyona alınca ve kompresyon çorabıyla azalır.']
          ]
        }
      }
    ],
    criticalNumbers: [
      { label: 'AAA Cerrahi Eşiği', value: '≥ 5.0 – 5.5 cm', note: 'Çap büyüdükçe rüptür mortalitesi hızla yükselir.' },
      { label: 'Renal Arter Anevrizması', value: '≥ 2.0 cm', note: 'Dirençli HT veya semptom varsa daha erken onarılır.' },
      { label: 'Normal ABI Değeri', value: '0.90 – 1.30', note: '<0.90 PAH; ≤0.40 kritik ekstremite iskemisi.' },
      { label: 'Pre-op Hedef Sistolik KB', value: '100 – 120 mmHg', note: 'Anevrizma duvar gerilimini ve rüptür riskini azaltır.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Periferik ve Organ Doku Perfüzyonunda Etkisizlik Riski',
        etiology: 'Aortik/renal kross-klemp, greft trombozu, embolizasyon veya aterosklerotik darlık.',
        expectedOutcome: 'Bilateral distal nabızların Doppler/palpasyonla alınması, ekstremitenin ılık-pembe ve saatlik idrarın ≥30 ml/saat olması.',
        interventions: [
          'Alt ekstremite nabız yerleri kalemle işaretlenir; ilk 24 saatte saatlik nabız, sıcaklık, renk, kapiller dolum ve motor-duyu değerlendirilir.',
          'Saatlik idrar çıkışı (<30 ml/saat = renal iskemi), kreatinin ve karın ağrısı/kanlı diyare (mezenterik iskemi) izlenir.',
          'EVAR sonrası femoral giriş yeri hematom/kanama açısından kontrol edilir; bacak 4–6 saat düz tutulur.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Aort Anevrizması Rüptürü / Aort Diseksiyonu',
        earlySigns: 'Ani başlayan, yırtılır/bıçak saplanır tarzda şiddetli sırt, böğür veya karın ağrısı; iki kol arası kan basıncı farkı (>20 mmHg — diseksiyonda).',
        lateSigns: 'Şiddetli hipotansiyon, taşikardi, soğuk-nemli cilt (hipovolemik şok), karında genişleyen pulsatil kitle ve ani Hct düşüşü.',
        immediateIntervention:
          'Hastaya derin abdominal palpasyon yapılmaz! Çift geniş çaplı IV yol açılır, acil kan grubu/cross-match hazırlanır, sürekli monitörizasyon eşliğinde hasta derhal ameliyathaneye alınır.'
      },
      {
        name: 'Akut Greft Tıkanıklığı / Akut Arteriyel Emboli',
        earlySigns: 'Ekstremitede ani şiddetli ağrı, solukluk, soğukluk, parestezi ve daha önce alınan Doppler nabzının kaybolması.',
        immediateIntervention:
          'Derhal damar cerrahına haber verilir, ekstremite oda sıcaklığında nötral/hafif aşağıda korunur (ısıtma ve elevasyon YASAK), IV Heparin ve acil embolektomi/revizyon hazırlanır.'
      }
    ],
    examTips: [
      'Anevrizma şüphesinde "karına derin palpasyon yapılmaz" ve "sistolik kan basıncı 100–120 mmHg kontrolünde tutulur" maddeleri klasiktir.',
      'Arteriyel vs. Venöz ülser karşılaştırması neredeyse her finalde çıkar: Venöz = Medial malleol + ödem + sıcak/kahverengi cilt + elevasyon iyi gelir; Arteriyel = Parmak ucu/lateral + soğuk/soluk + nabız yok + aşağı sarkıtınca rahatlar!',
      'EVAR sonrası en özgün komplikasyon Endoleak\'tir; ömür boyu düzenli BT anjiyografi takibi gerekir.'
    ],
    quickCheck: {
      prompt: 'Abdominal aort anevrizması açık greft onarımı sonrası 8. saatte sol ayakta soğukluk, solukluk ve daha önce alınan dorsalis pedis nabzının Doppler ile alınamaması neyi düşündürür?',
      options: [
        'Normal postoperatif vazospazm — 4 saat sonra tekrar bakılır',
        'Akut greft trombozu veya distal arteriyel emboli — acil damar cerrahisi müdahalesi gerekir',
        'Venöz yetmezlik — bacak yüksek elevasyona alınır',
        'Paralitik ileus — NG sonda takılır'
      ],
      correctIndex: 1,
      rationale:
        'Aort/damar grefti sonrası mevcut olan distal nabzın kaybolması, solukluk ve soğukluk akut greft tıkanıklığı veya distal emboli acilidir; ekstremiteyi kurtarmak için derhal damar cerrahına bildirilmelidir.'
    }
  }
];

export const CROSS_EXAM_LECTURE_CHAPTERS: LectureChapter[] = [
  {
    id: 'konu-jinekoloji-cocuk-cerrahisi',
    chapterNumber: '14',
    title: 'Kadın Doğum (Histerektomi) ve Çocuk Cerrahisi (TÖF & Pilor Stenozu)',
    shortTitle: 'Kadın Doğum & Çocuk Cerrahisi',
    subtitle:
      'Total Abdominal Histerektomi (TAH/BSO), vajinal kaf hemorajisi, üreter hasarı, cerrahi menopoz ve 6–8 hafta 4Y kuralları; Pediatrik 6-4-2 açlık, 4-2-1 sıvı hesabı, TÖF (3C) ve Pilor Stenozu.',
    examPeriod: 'ortak',
    weekLabel: 'Genel Sınav Kapsamı · Vize & Final Ortak',
    categoryId: 'kadin_dogum',
    categoryLabel: 'Kadın Doğum & Çocuk Cerrahisi',
    readTimeMinutes: 9,
    learningObjectives: [
      'Total Abdominal Histerektomi (TAH) + BSO sonrası vajinal kanama eşiği, üreter yaralanması bulguları ve 6–8 haftalık 4Y taburculuk kurallarını sayabilmek.',
      'Pediatrik 6-4-2 açlık kuralını ve Holliday-Segar 4-2-1 saatlik sıvı formülünü doğru hesaplayabilmek.',
      'Trakeoözofageal Fistül (TÖF) 3C bulgusu ve bakım ilkelerini Hipertrofik Pilor Stenozu yönetimiyle karşılaştırabilmek.'
    ],
    sections: [
      {
        id: 'sec-histerektomi',
        title: '1. Total Abdominal Histerektomi (TAH) ve Ooferektomi Bakımı',
        summary:
          'Uterus ve serviksin (TAH) — gerekirse her iki over ve tubanın (BSO) — çıkarılması pelvik damar pleksusu, mesane ve üreterlerle yakın komşuluk nedeniyle dikkatli post-op izlem gerektirir.',
        keyPoints: [
          'Kanama İzlemi: Perineal ped kontrolü yapılır. Normalde az miktarda pembe-kahverengi akıntı beklenir; 1–2 saat içinde 1 pedi tamamen dolduran parlak kırmızı kanama veya büyük pıhtılar vajinal kaf hemorajisidir.',
          'Üriner Sistem & Üreter Güvenliği: Saatlik idrar ≥30 ml/saat olmalı; tek taraflı böğür ağrısı, hematüri veya ani oligüri üreter ligasyonu/hasarı alarmıdır! Foley kateter çekildikten sonra ilk 4–6 saatte spontan idrar yapma ve glob vezikale kontrol edilir.',
          '6–8 Hafta 4Y Taburculuk Kuralları: (1) Yatak/Cinsel Perhiz — 6–8 hafta cinsel ilişki yasağı (vajinal kaf iyileşmesi için), (2) Yıkanma — küvet, havuz, deniz ve vajinal duş yasağı (yalnızca ayakta duş), (3) Yabancı Cisim — vajinal tampon yasağı (ped kullanılır), (4) Yük Kaldırma — >3–4 kg kaldırma ve ıkınma yasağı.',
          'Cerrahi Menopoz ve Pelvik Taban: Premenopozal kadında bilateral ooferektomi ani östrojen düşüşüne (ateş basması, gece terlemesi, vajinal kuruluk, osteoporoz) yol açar; kalsiyum + D vitamini, egzersiz, HRT bilgilendirmesi ve Kegel egzersizleri öğretilir.'
        ]
      },
      {
        id: 'sec-pediatrik-ilkeler',
        title: '2. Çocuk Cerrahisi Temel İlkeleri: 6-4-2 Açlık, 4-2-1 Sıvı ve Termoregülasyon',
        summary:
          'Yenidoğan ve bebekler erişkinlerin küçük bir kopyası değildir; glikojen depoları kısıtlı, vücut yüzey alanı/ağırlık oranı geniş ve titreme mekanizmaları gelişmemiştir.',
        keyPoints: [
          'Pediatrik 6-4-2 Açlık Kuralı: Uzamış açlık çocukta hızla hipoglisemi ve dehidratasyon yapar! Katı gıda ve formül mama: 6 saat; Anne sütü: 4 saat; Berrak sıvı (su, elma suyu): 2 saat önce kesilir.',
          'Holliday-Segar (4-2-1) Saatlik İdame Sıvı Formülü: İlk 10 kg × 4 ml + İkinci 10 kg × 2 ml + 20 kg üzeri her kg × 1 ml. Örnek: 24 kg çocuk = (10×4) + (10×2) + (4×1) = 40 + 20 + 4 = 64 ml/saat! Bebeklerde hedef saatlik idrar ≥ 1–2 ml/kg/saat\'tir.',
          'Termoregülasyon: En fazla ısı kaybı baştan olur → bebeklere başlık giydirilir, radyant ısıtıcı/küvöz, ısıtılmış IV sıvılar ve sıcak ameliyathane ortamı sağlanır.',
          'Yaşa Uygun Ağrı Ölçekleri: Yenidoğanda NIPS; 2 ay–7 yaş sözel ifade edemeyen çocukta FLACC (Yüz, Bacaklar, Aktivite, Ağlama, Teselli); >3 yaş sözel çocukta Wong-Baker Yüzler Ölçeği.'
        ]
      },
      {
        id: 'sec-tof-pilor',
        title: '3. Özofagus Atrezisi / TÖF ve Hipertrofik Pilor Stenozu Karşılaştırması',
        summary:
          'Çocuk cerrahisinin sınavlarda en çok karşılaştırılan iki yenidoğan/süt çocuğu acilidir; klinik bulguları, asit-baz tablosu ve cerrahi zamanlaması taban tabana farklıdır.',
        keyPoints: [
          'TÖF Pre-op & Post-op Bakım: Beslenme DERHAL kesilir (NPO), baş 30–45° yükseltilir (mide asidinin fistülden akciğere reflüsünü önlemek için!), üst kör poştaki tükürük Replogle çift lümenli kateterle sürekli aspire edilir. Post-op boyun hiperekstansiyonu yasaktır; aspirasyon kateteri sadece işaretli mesafeye (anastomoz dikişine değmeden!) ilerletilir ve göğüs tüpünden süt/tükürük gelmesi ANASTOMOZ KAÇAĞI bulgusudur.',
          'Pilor Stenozu Altın Kuralı: Ramstedt piloromiyotomi ameliyatı ACİL DEĞİLDİR! Önce IV %0.45/%0.9 NaCl + Dekstroz ve (idrar çıkışı görüldükten sonra) Potasyum ile dehidratasyon ve hipokloremik hipokalemik metabolik alkaloz mutlaka düzeltilir, ardından ameliyata alınır.'
        ],
        comparisonTable: {
          title: 'Trakeoözofageal Fistül (TÖF) ve Hipertrofik Pilor Stenozu Karşılaştırması',
          headers: ['Özellik', 'Özofagus Atrezisi / TÖF', 'Hipertrofik Pilor Stenozu'],
          rows: [
            ['Başlangıç Yaşı', 'Doğumda / İlk beslenme denemesi', '2 – 8 haftalık süt çocuğu (erkek bebekte sık)'],
            ['Klasik Klinik Bulgu', '3C Bulgusu (Coughing, Choking, Cyanosis), bol köpüklü tükürük, NG mideye ilerlemez.', 'Beslenme sonrası SAFRASIZ FIŞKIRIR (projektil) kusma, sağ üst kadranda ZEYTİN (olive) kitlesi, kusunca tekrar aç olup emme.'],
            ['Asit-Baz / Metabolik', 'Aspirasyon pnömonisi / Solunumsal asidoz riski', 'Mide HCl kaybına bağlı HİPOKLOREMİK HİPOKALEMİK METABOLİK ALKALOZ'],
            ['Pre-op Öncelik', 'NPO + Baş 30–45° + Replogle üst poş aspirasyonu', 'Acil cerrahi değil! Önce IV sıvı ve elektrolit (NaCl + KCl) ile alkalozu düzelt.']
          ]
        }
      }
    ],
    criticalNumbers: [
      { label: 'Histerektomi Kanama Eşiği', value: '1–2 saatte > 1 ped', note: 'Parlak kırmızı kanama vajinal kaf hemorajisi alarmıdır.' },
      { label: 'Pediatrik Açlık (6-4-2)', value: '6 sa mama · 4 sa anne sütü · 2 sa su', note: 'Hipoglisemi önleme standardı.' },
      { label: 'Bebek Hedef İdrar', value: '≥ 1 – 2 ml/kg/saat', note: 'Yetişkinlerdeki ≥0.5 ml/kg/saat eşiğinin 2–4 katıdır.' },
      { label: 'Foley Sonrası Miksiyon', value: 'İlk 4 – 6 saat', note: 'Histerektomi sonrası glob vezikale kontrol süresi.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Aspirasyon Riski (TÖF\'lü Yenidoğan)',
        etiology: 'Özofagusun kör poş şeklinde sonlanması ve trakeoözofageal fistül bağlantısı.',
        expectedOutcome: 'Solunum seslerinin berrak kalması, siyanoz/öksürük atağı ve aspirasyon pnömonisi gelişmemesi.',
        interventions: [
          'Oral beslenme derhal durdurulur (NPO); IV sıvı/glukoz desteği sağlanır.',
          'Bebek başı 30–45° yükseltilmiş pozisyonda tutulur ve üst özofagus poşu Replogle kateterle düşük sürekli aspirasyonla temizlenir.',
          'Post-op dönemde aspirasyon sondası anastomoz hattına zarar vermemek için yalnızca işaretli uzunluk kadar ilerletilir.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'TÖF Anastomoz Kaçağı',
        earlySigns: 'Göğüs tüpünden köpüklü tükürük veya beslenme sıvısı gelmesi, ateş, takipne, taşikardi ve solunum sıkıntısı.',
        immediateIntervention:
          'Oral beslenme hemen kesilir, baş yükseltilir, solunum/O₂ desteği sağlanır ve çocuk cerrahisine acil bildirim yapılır.'
      },
      {
        name: 'Histerektomi Sonrası Vajinal Kaf Hemorajisi / Üreter Yaralanması',
        earlySigns: '1–2 saatte bir pedi dolduran parlak kırmızı kanama, taşikardi-hipotansiyon VEYA tek taraflı böğür ağrısı + ani oligüri/hematüri.',
        immediateIntervention:
          'Yaşam bulguları ve AÇT sıkı izlenir, çift damar yolu açılır, hekime acil bilgi verilerek cerrahi/ürolojik değerlendirme hazırlanır.'
      }
    ],
    examTips: [
      'Pilor stenozu ameliyatı ACİL DEĞİLDİR! Sınavda "önce dehidratasyon ve hipokloremik hipokalemik metabolik alkaloz düzeltilir" maddesi her zaman puan getirir.',
      '4-2-1 sıvı hesabını pratik edin: 15 kg çocuk = (10×4) + (5×2) = 50 ml/saat; 25 kg çocuk = 40 + 20 + 5 = 65 ml/saat.',
      'Histerektomi taburculuk eğitiminde 6–8 haftalık 4Y (cinsel perhiz, küvet/duş, tampon, ağırlık kaldırma) + Kegel + cerrahi menopoz (Kalsiyum/D vit) maddelerini eksiksiz yazın.'
    ],
    quickCheck: {
      prompt: '5 haftalık erkek bebekte beslenme sonrası safrasız, fışkırır tarzda kusma ve sağ üst kadranda zeytin şeklinde kitle saptanıyor. Ameliyat öncesi hemşirelik yaklaşımında öncelik hangisidir?',
      options: [
        'Bebeği hiç beklemeden 15 dakika içinde acil ameliyata almak',
        'IV sıvı ve elektrolit replasmanı ile dehidratasyon ve hipokloremik hipokalemik metabolik alkalozu düzeltmek',
        'Bebeğe anne sütü miktarını iki katına çıkararak tekrar beslemek',
        'Yalnızca oral rehidratasyon sıvısı verip taburcu etmek'
      ],
      correctIndex: 1,
      rationale:
        'Hipertrofik pilor stenozunda piloromiyotomi acil cerrahi değildir; mide asidi kaybına bağlı ağır dehidratasyon ve hipokloremik hipokalemik metabolik alkaloz IV sıvı-elektrolit tedavisiyle stabilize edildikten sonra ameliyata alınır.'
    }
  }
];
