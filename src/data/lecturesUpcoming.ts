import { LectureChapter } from '../types/lecture';

export const UPCOMING_PRESENTATION_CHAPTERS: LectureChapter[] = [
  {
    id: 'konu-total-kalca-protezi',
    chapterNumber: '09',
    title: 'Total Kalça Protezi (TKP) Yapılan Hastanın Hemşirelik Bakımı',
    shortTitle: '11. Hafta · Total Kalça Protezi (TKP)',
    subtitle:
      'Osteoartrit ve femur boynu kırığı endikasyonları, posterior/anterior yaklaşım, çimentolu vs. çimentosuz protez yük verme kuralları, 5 altın dislokasyon önleme kuralı, 8 parametreli NVT (siyatik/peroneal sinir), DVT/PE profilaksisi ve ev güvenliği.',
    examPeriod: 'final',
    weekLabel: '11. Hafta · 26.11.2026 · Nihai Sunum Yüklendi',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final',
    linkedPresentationId: 'sunum-tkp-final',
    readTimeMinutes: 11,
    seminarPrep: {
      weekNumber: 11,
      dateLabel: '26.11.2026',
      instructor: 'Prof. Dr. Özlem Bilik',
      presenters: 'Nilay İBİŞ, Mustafa SÖNMEZ',
      seminarFocus:
        'Total Kalça Artroplastisi (TKP) geçiren hastada pre-op hazırlık, posterior yaklaşımda protez çıkığını (dislokasyon) önleme kuralları, 8 parametreli nörovasküler tanılama (siyatik ve peroneal sinir dahil), DVT/PE profilaksisi ve taburculukta ev içi uyarlamalar.',
      mustWatchInPresentation: [
        'Hastanın ameliyat endikasyonu (koksartroz / osteoartrit mi, yoksa femur boynu kırığı mı?) ve seçilen cerrahi yaklaşım (posterior yaklaşımda fleksiyon >90° + adduksiyon + iç rotasyon en riskli kombinasyondur!).',
        'Protezin çimentolu (PMMA) mı çimentosuz (poröz kaplı) mı olduğu — çünkü çimentosuz protezde kemik büyümesi (osteointegrasyon) için ilk 6 hafta tam yük verilmez, kısmi/temaslı yük verilir.',
        'Pre-op ve post-op 8 parametreli Nörovasküler Tanılama (NVT): özellikle düşük ayak (peroneal/siyatik sinir hasarı) için ayak bileği dorsifleksiyonu ve 1.–2. parmak arası dorsal duyu kaydı.',
        'Hemovac dren miktarı, ototransfüzyon/Hb-Hct takibi ve kanama yönetimi (Traneksamik asit / Transamin kullanımı).',
        'DVT/PE profilaksisi: Enoksaparin (Clexane) uygulama tekniği, antiembolik çorap ölçümü ve saat başı ayak bileği pompalama egzersizi.',
        'İtaki düşme riski, Braden basınç yarası skoru (topuk/sakrum koruması!) ve taburculukta abduksiyon yastığı, yükseltilmiş klozet, uzun saplı giyinme yardımcıları.'
      ],
      expectedCaseDrugs: [
        'Enoksaparin Sodyum (Clexane 0.4–0.6 ml SC — DVT/PE profilaksisi)',
        'Sefazolin (Eqizolin / Cefamezin — cerrahi antibiyotik profilaksisi, kesiden 30–60 dk önce)',
        'Traneksamik Asit (Transamin — perioperatif kan kaybını azaltma)',
        'Parasetamol (Parol IV) + Diklofenak / Deksketoprofen / Tramadol (multimodal analjezi)',
        'Pantoprazol (Pulcet / Pantpas — stres ülseri ve NSAİİ mide koruması)',
        'Ondansetron (Zofer — post-op bulantı-kusma profilaksisi)'
      ],
      assessmentScales: [
        '8 Parametreli Nörovasküler Tanılama (NVT)',
        'VAS / NRS Ağrı Skalası',
        'İtaki Düşme Riski Ölçeği',
        'Braden Basınç Yarası Risk Ölçeği',
        'Wells DVT / Pulmoner Emboli Risk Skoru',
        'Harris Kalça Skoru / Barthel GYA İndeksi'
      ],
      likelyInstructorQuestions: [
        {
          question:
            'Prof. Dr. Özlem Bilik derste sorabilir: "TKP sonrası hastanızda protez çıkığı (dislokasyon) geliştiğini hangi 4 klasik bulguyla anlarsınız ve ilk yapacağınız / ASLA yapmayacağınız şey nedir?"',
          modelAnswer:
            'Klasik bulgular: (1) Kalçada ani "tık/çıt" sesiyle şiddetli ağrı, (2) Ameliyatlı bacakta diğerine göre gözle görülür KISALMA, (3) Anormal DIŞ (veya posterior çıkıkta iç) ROTASYON deformitesi, (4) Bacağı aktif hareket ettirememe / ağırlık verememe. İlk eylem: Ekstremiteyi mevcut pozisyonunda yastıklarla desteklemek, acil 8 parametreli NVT (siyatik sinir!) yapmak, hastayı NPO tutup ortopedi hekimine haber vermek. ASLA yapılmayacak: Bacağı zorla düzeltmeye veya yerine oturtmaya çalışmak!'
        },
        {
          question:
            '"Çimentolu (PMMA) ile çimentosuz kalça protezi arasında hemşirelik bakımı ve mobilizasyon açısından ne fark vardır?"',
          modelAnswer:
            'Çimentolu protezde kemik çimentosu (polimetilmetakrilat) hemen sertleştiği için hasta genellikle post-op 1. gün fizyoterapist eşliğinde tolere edebildiği kadar yük vererek yürütülebilir; ancak intraoperatif/erken dönemde "kemik çimentosu implantasyon sendromu" (ani hipotansiyon, hipoksemi, aritmi) riski vardır. Çimentosuz protezde kemik dokusunun protez yüzeyine büyümesi (osteointegrasyon) gerektiğinden ilk 6 hafta tam yük verilmez, yürüteç/koltuk değneği ile kısmi (parmak ucu temaslı) yük verme uygulanır.'
        },
        {
          question:
            '"Hastayı yatakta yan çevirmek gerektiğinde hangi tarafa ve nasıl çevirirsiniz?"',
          modelAnswer:
            'Hekim onayıyla hasta genellikle SAĞLAM (ameliyat edilmemiş) kalçası üzerine çevrilir; çevirme öncesinde ve sırasında bacaklar arasındaki ABDUKSİYON YASTIĞI kesinlikle çıkarılmaz (üstteki ameliyatlı bacağın orta hattı geçip adduksiyona düşmesi protezi çıkarır!). Tüm dönüş 2 hemşireyle ve bacak abduksiyonda korunarak yapılır.'
        },
        {
          question:
            '"TKP hastasına taburcu olmadan önce vereceğiniz 5 temel ev güvenliği ve enfeksiyon önleme kuralı nedir?"',
          modelAnswer:
            '(1) Alçak koltuk/yatak yerine diz seviyesinden yüksek, kolçaklı sandalye ve yükseltilmiş klozet aparatı kullanın; (2) İlk 6–12 hafta bacak bacak üstüne atmayın, öne >90° eğilmeyin, çorap/ayakkabı için uzun saplı tutucu kullanın; (3) Evdeki kaygan halı ve kabloları kaldırıp banyoya tutunma barı/kaydırmaz paspas yerleştirin; (4) Clexane/antikoagülan tedavisini 28–35 gün kesintisiz tamamlayın ve baldırda şişlik/kızarıklıkta masaj yapmadan acile başvurun; (5) İleride diş çekimi, kanal tedavisi veya invaziv girişimlerden önce mutlaka kalça proteziniz olduğunu bildirin (periprostetik enfeksiyon profilaksisi).'
        }
      ]
    },
    learningObjectives: [
      'Total Kalça Protezi (TKP) endikasyonlarını, cerrahi yaklaşımlarını (posterior vs. anterior) ve çimentolu/çimentosuz protez bakım farklarını açıklayabilmek.',
      'Posterior yaklaşım sonrası protez dislokasyonunu önleyen 5 altın pozisyon ve günlük yaşam kuralını uygulayabilmek.',
      'TKP sonrası 8 parametreli NVT (siyatik ve peroneal sinir), Hemovac kanama izlemi ve multimodal DVT/PE profilaksisini yönetebilmek.',
      'Protez çıkığı, pulmoner emboli ve periprostetik enfeksiyon acil bulgularını erken saptayıp taburculuk eğitimini yapılandırabilmek.'
    ],
    sections: [
      {
        id: 'sec-tkp-anatomi-endikasyon',
        title: '1. Endikasyonlar, Cerrahi Yaklaşımlar ve Protez Tipleri',
        summary:
          'Total Kalça Artroplastisi (TKP), ileri düzeyde hasar görmüş femur başı-boynu ve asetabulum eklem yüzeylerinin metal, seramik veya yüksek çapraz bağlı polietilen protezlerle değiştirilmesidir. Temel hedef ağrıyı ortadan kaldırmak ve bağımsız mobiliteyi geri kazandırmaktır.',
        keyPoints: [
          'Başlıca Endikasyonlar: Medikal tedaviye yanıt vermeyen ileri evre Osteoartrit (koksartroz — en sık neden), Romatoid Artrit, femur başı avasküler nekrozu (AVN), deplase femur boynu kırıkları ve gelişimsel kalça displazisi sekelleri.',
          'Posterior vs. Anterior Yaklaşım: Klinikte en sık uygulanan posterior (posterolateral) yaklaşımda arka kapsül açıldığı için kalçanın >90° fleksiyonu + adduksiyon + iç rotasyonu çıkık (dislokasyon) riskini en üst düzeye çıkarır. Anterior yaklaşımda ise aşırı hiperekstansiyon ve dış rotasyondan kaçınılır.',
          'Preoperatif Hazırlık: Diş çürükleri, idrar yolu enfeksiyonu ve cilt lezyonları ameliyat öncesi mutlaka tedavi edilir (hematojen protez enfeksiyonu önlemi!). Pre-op klorheksidin banyosu, anemi taraması/kan hazırlığı, bazal 8 parametreli NVT ve ameliyat sonrası kullanılacak yürüteç/abduksiyon yastığı eğitimi verilir.'
        ],
        comparisonTable: {
          title: 'Çimentolu (PMMA) ve Çimentosuz Total Kalça Protezi Karşılaştırması',
          headers: ['Özellik', 'Çimentolu Protez (PMMA)', 'Çimentosuz (Poröz Kaplı) Protez'],
          rows: [
            ['Hedef Hasta Grubu', 'Genellikle ileri yaş (>70), osteoporotik veya kemik kalitesi düşük hastalar.', 'Daha genç (<65–70), kemik kalitesi iyi ve aktif hastalar.'],
            ['Fiksasyon Mekanizması', 'Polimetilmetakrilat (kemik çimentosu) ile ameliyat anında mekanik tutunma.', 'Gözenekli yüzeye hastanın kendi kemiğinin 6–12 haftada büyümesi (osteointegrasyon).'],
            ['Post-op Yük Verme', 'Genellikle post-op 1. gün fizyoterapist eşliğinde tolere edildiği kadar tam yük.', 'İlk 6 hafta yürüteç/koltuk değneği ile kısmi (parmak ucu temaslı) yük verme.'],
            ['Özgün Klinik Risk', 'Kemik çimentosu implantasyon sendromu (ani hipotansiyon, hipoksemi, kardiyak arrest).', 'Erken aşırı yüklenmeye bağlı protez gevşemesi veya intraoperatif femur fissürü.']
          ]
        }
      },
      {
        id: 'sec-tkp-dislokasyon-5-kural',
        title: '2. Protez Çıkığını (Dislokasyon) Önleme: 5 Altın Pozisyon Kuralı',
        summary:
          'İlk 6–12 hafta boyunca kesilen eklem kapsülü ve yumuşak dokular iyileşip protezi stabilize edene kadar mekanik çıkık en yüksek risktir. Hastanın yataktan kalkmasından tuvalete oturmasına kadar her hareket bu 5 kurala göre planlanır.',
        keyPoints: [
          '1. Kalça Fleksiyonu Daima < 90°: Hasta dizlerini göğsüne çekmez, öne eğilip yerden eşya almaz, çorap/ayakkabı giyerken eğilmez (uzun saplı tutucu/çekecek kullanır) ve otururken dizleri asla kalça seviyesinin yukarısında kalmaz.',
          '2. Sürekli Abduksiyon Koruması: Sırtüstü yatarken ve sağlam tarafa dönerken bacaklar arasına üçgen ABDUKSİYON YASTIĞI yerleştirilir; ameliyatlı bacak gövde orta hattını kesinlikle geçmez.',
          '3. Adduksiyon ve İç Rotasyon Yasağı: Bacak bacak üstüne atma, ayak bileklerini çaprazlama ve ameliyatlı ayağın parmak uçlarını içe doğru çevirme kesinlikle yasaktır.',
          '4. Yükseltilmiş Klozet ve Yüksek Kolçaklı Sandalye: Alçak koltuk ve standart tuvalet kalçayı >90° büker; mutlaka yükseltilmiş klozet adaptörü ve sert, yüksek, kolçaklı sandalye kullanılır. Oturup kalkarken ameliyatlı bacak hafif öne uzatılır, güç sağlam bacak ve kollardan alınır.',
          '5. Güvenli Yataktan Kalkış ve Pozisyon Değişimi: Hasta yatak başı 45–60°\'den fazla dikleştirilmez. Çıkık alarm bulguları (ani "tık" sesi + şiddetli ağrı + bacakta kısalma + anormal rotasyon + hareket kaybı) her vardiyada değerlendirilir.'
        ],
        clinicalNote:
          'TKP sonrası en sık yapılan hata, hastayı yan çevirirken abduksiyon yastığını aradan almaktır. Yastık çıkarıldığında üstte kalan ameliyatlı bacak yerçekimiyle adduksiyona ve iç rotasyona düşerek saniyeler içinde protezin çıkmasına neden olur!'
      },
      {
        id: 'sec-tkp-nvt-kanama-dvt',
        title: '3. Postoperatif 8 Parametreli NVT, Kanama/Dren ve DVT-PE Profilaksisi',
        summary:
          'Kalça eklemi siyatik sinir, femoral damarlar ve geniş pelvik ven pleksuslarına doğrudan komşudur. Bu nedenle TKP sonrası hemşirelik izlemi üç sacayağı üzerine kurulur: Nörovasküler bütünlük, kanama/anemi yönetimi ve tromboemboli önleme.',
        keyPoints: [
          'Siyatik ve Peroneal Sinir Muayenesi (8 Parametreli NVT): İlk 24 saatte sık aralıklarla Renk, Sıcaklık, Kapiller Dolum (<2–3 sn), Ödem, Nabızlar (dorsalis pedis/tibialis posterior), Ağrı (0–10), Duyu (özellikle 1.–2. parmak arası dorsal ve ayak tabanı) ve Motor güç değerlendirilir. Ayak bileği dorsifleksiyonunun kaybolması ("düşük ayak") siyatik/peroneal sinir yaralanmasının kırmızı bayrağıdır!',
          'Hemovac Dren ve Kan Kaybı Takibi: TKP\'de gizli ve açık kan kaybı 500–1000 ml\'yi bulabilir. İlk 24 saatte drenaj rengi ve miktarı saatlik izlenir (>100 ml/saat parlak kırmızı kanama alarmdır!). Hb/Hct, ortostatik hipotansiyon ve pansuman sızıntısı takip edilir; dren genellikle 24–48 saatte çıkarılır.',
          'Multimodal DVT / Pulmoner Emboli Profilaksisi: TKP, cerrahi branşlar içinde DVT riskinin en yüksek olduğu ameliyatlardan biridir. (a) Farmakolojik: Enoksaparin (Clexane SC — göbekten ≥5 cm uzağa, 90°, hava kilidi tekniğiyle, ovuşturmadan) veya oral antikoagülan/Aspirin 28–35 gün; (b) Mekanik: Antiembolik varis çorabı (günde 1–2 kez çıkarılıp cilt kontrolü, kıvrım/turnike etkisi olmamalı!) + aralıklı pnömatik kompresyon; (c) Egzersiz: İlk günden itibaren saat başı 10–15 kez ayak bileği pompalama (ankle pumps), kuadriseps ve gluteal izometrik sıkma.'
        ]
      },
      {
        id: 'sec-tkp-rehab-enfeksiyon',
        title: '4. Erken Mobilizasyon, Periprostetik Enfeksiyon ve Taburculuk',
        summary:
          'ERAS ortopedi protokolleri kapsamında hasta genellikle post-op 0. veya 1. gün ayağa kaldırılır. Protez yabancı bir implant olduğundan yaşam boyu enfeksiyon odaklarından korunması şarttır.',
        keyPoints: [
          'İlk Mobilizasyon ve Yürüteç (Walker) Tekniği: İlk kalkışta ortostatik hipotansiyon yönünden hasta yatak kenarında birkaç dakika oturtulup yaşam bulguları izlenir. Yürüteçle yürürken önce yürüteç öne alınır → ardından ameliyatlı bacak (hekim yük iznine göre) → en son sağlam bacak öne getirilir.',
          'Merdiven İnme-Çıkma Altın Kuralı: Çıkarken önce SAĞLAM bacak, inerken önce AMELİYATLI bacak atılır ("Sağlam bacak yukarı/cennete, ameliyatlı bacak aşağı/cehenneme!").',
          'Periprostetik Eklem Enfeksiyonu (PJI) Önleme: Ateş >38°C, insizyonda artan kızarıklık/ısı artışı/pürülan akıntı ve yeni başlayan derin kalça ağrısı acil enfeksiyon belirtisidir. Hastaya ömür boyu diş çekimi, diş taşı temizliği, endoskopi veya ürolojik işlemlerden önce protezi olduğunu bildirmesi öğretilir.',
          'Basınç Yarası ve Konstipasyon Önleme: İmmobilite ve opioid analjezikler sakrum/topuk bası yarasına ve kabızlığa yol açar; topuklar yataktan serbestleştirilir, yüksek lifli diyet + bol sıvı (≥2 L/gün) + profilaktik laksatif planlanır.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Maks. Kalça Fleksiyonu', value: '< 90°', note: 'İlk 6–12 hafta boyunca kesin mekanik sınır.' },
      { label: 'DVT Profilaksi Süresi', value: '28 – 35 gün', note: 'TKP sonrası taburculukta da enoksaparin/oral profilaksi sürer.' },
      { label: 'Çimentosuz Yük Kısıtlaması', value: 'İlk 6 hafta kısmi yük', note: 'Osteointegrasyon (kemik büyümesi) tamamlanana kadar.' },
      { label: 'Hemovac Kanama Alarmı', value: '> 100 ml/saat', note: 'Parlak kırmızı aktif drenajda cerraha acil bildirim.' },
      { label: 'Sefazolin Profilaksi Zamanı', value: 'Kesiden 30–60 dk önce', note: 'Protez enfeksiyonunu önlemede en kritik pencere.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Fiziksel Yaralanma / Protez Dislokasyonu Riski',
        etiology: 'Eklem kapsülünün cerrahi insizyonu ve >90° fleksiyon, adduksiyon veya iç rotasyon hareketleri.',
        expectedOutcome: 'Protezin anatomik pozisyonunu koruması, ekstremite uzunluklarının eşit kalması ve hastanın 5 pozisyon kuralını doğru uygulaması.',
        interventions: [
          'Sırtüstü yatışta ve sağlam tarafa yan çevirmede bacaklar arasında sürekli abduksiyon yastığı bulundurulur.',
          'Yatak başı 45–60° ile sınırlandırılır; yükseltilmiş klozet aparatı, yüksek kolçaklı sandalye ve uzun saplı tutucu temin edilir.',
          'Her vardiyada ekstremite kısalması, rotasyon deformitesi ve ani kalça ağrısı değerlendirilir.'
        ]
      },
      {
        diagnosis: 'Periferik Nörovasküler Disfonksiyon ve Venöz Tromboemboli Riski',
        etiology: 'Ortopedik cerrahi travma, venöz staz, siyatik/peroneal sinir gerilmesi ve hiperkoagülabilite.',
        expectedOutcome: 'Distal nabızların alınması, ayak bileği dorsifleksiyonunun 5/5 korunması ve DVT/PE gelişmemesi.',
        interventions: [
          'İlk 24 saat sık aralıklarla 8 parametreli NVT (özellikle dorsifleksiyon ve 1.–2. parmak arası duyu) kaydedilir.',
          'Reçeteli antikoagülan (Clexane SC), antiembolik varis çorabı ve saat başı ayak bileği pompalama egzersizleri uygulanır.',
          'Tek taraflı baldır şişliği, ısı artışı, kızarıklık veya ani dispne/plöretik göğüs ağrısı gelişiminde bacağa masaj yapılmadan acil müdahale başlatılır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Akut Kalça Protezi Çıkığı (Dislokasyon)',
        earlySigns: 'Transfer veya eğilme sırasında ani "tık" sesi, şiddetli kalça/kasık ağrısı, ameliyatlı bacakta kısalma ve anormal rotasyon.',
        lateSigns: 'Siyatik sinir basısına bağlı ayak uyuşması, düşük ayak ve ekstremitede dolaşım bozukluğu.',
        immediateIntervention:
          'Bacak ASLA zorla düzeltilmeye çalışılmaz! Ekstremite mevcut pozisyonda yastıklarla sabitlenir, acil 8 parametreli NVT yapılır, hasta NPO tutulur ve kapalı/açık redüksiyon için ortopediye acil haber verilir.'
      },
      {
        name: 'Pulmoner Emboli (PE)',
        earlySigns: 'Ani başlayan dispne, takipne, batıcı plöretik göğüs ağrısı, taşikardi, SpO₂ düşüşü ve şiddetli anksiyete/ölüm korkusu.',
        lateSigns: 'Hemoptizi, hipotansiyon, siyanoz ve kardiyopulmoner arrest.',
        immediateIntervention:
          'Yatak başı yükseltilir (Semi-Fowler), yüksek akımlı O₂ başlanır, sürekli EKG/SpO₂ monitörizasyonu yapılır, hekime acil haber verilerek BT pulmoner anjiyografi ve IV antikoagülan/trombolitik tedavi hazırlanır.'
      }
    ],
    examTips: [
      'TKP dislokasyon 5 kuralı (<90° fleksiyon, abduksiyon yastığı, adduksiyon/iç rotasyon yasağı, yükseltilmiş klozet, bacak bacak üstüne atmama) finalde neredeyse garanti puan sorusudur.',
      'Çıkık belirtisi: "Kısalma + Anormal Rotasyon + Ani Ağrı + Hareket Kaybı"; asla zorla düzeltme, NPO + NVT + hekim!',
      'Merdiven kuralını unutmayın: Çıkarken SAĞLAM bacak, inerken AMELİYATLI bacak ilk atılır.'
    ],
    quickCheck: {
      prompt: 'Posterior yaklaşımla Total Kalça Protezi (TKP) yapılan hasta post-op 2. günde yatakta yan dönmek istiyor. En güvenli hemşirelik yaklaşımı hangisidir?',
      options: [
        'Bacaklar arasındaki abduksiyon yastığını çıkarıp hastayı ameliyatlı kalçası üzerine yatırmak',
        'Abduksiyon yastığını bacaklar arasında tutmaya devam ederek iki hemşireyle hastayı sağlam tarafına çevirmek',
        'Hastanın dizlerini karnına doğru 110° çekerek kendi başına dönmesini istemek',
        'Ameliyatlı bacağı diğer bacağın üzerine çaprazlayıp döndürmek'
      ],
      correctIndex: 1,
      rationale:
        'TKP sonrası yan çevirme sırasında bacaklar arasındaki abduksiyon yastığı çıkarılmaz; aksi halde üstteki ameliyatlı bacak orta hattı geçip adduksiyona düşerek protez çıkığına yol açar.'
    }
  },
  {
    id: 'konu-damar-cerrahisi-pah-aso',
    chapterNumber: '10',
    title: 'Damar Cerrahisi (PAH, ASO, Revaskülarizasyon ve Venöz Ülser) Hemşirelik Bakımı',
    shortTitle: '12. Hafta · Damar Cerrahisi (PAH / ASO)',
    subtitle:
      'Ateroskleroz obliterans (ASO) ve Periferik Arter Hastalığı (PAH), Fontaine evrelemesi, ABI (<0.90) ölçümü, Buerger-Allen egzersizleri, femoro-popliteal/aorto-bifemoral bypass & PTA/stent sonrası greft/6P/reperfüzyon izlemi ve arteriyel vs. venöz ülser ayırımı.',
    examPeriod: 'final',
    weekLabel: '12. Hafta · 03.12.2026 · Ön Hazırlık',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji · Damar Cerrahisi',
    readTimeMinutes: 11,
    seminarPrep: {
      weekNumber: 12,
      dateLabel: '03.12.2026',
      instructor: 'Prof. Dr. Aylin Durmaz Edeer',
      presenters: 'Rabia KOÇ',
      seminarFocus:
        '6. haftadaki KABG ile yer değiştirerek Final kapsamına alınan Damar Cerrahisi (PAH, ASO, periferik bypass / endovasküler girişim ve anevrizma/venöz hastalıklar) hastasında perfüzyon tanılama, greft açıklığı koruma, sigara bırakma ve ülser/ayak bakımı.',
      mustWatchInPresentation: [
        'Hastanın PAH evresi (Fontaine II intermitan klodikasyo mu, Evre III gece istirahat ağrısı mı, Evre IV iskemik ülser/gangren mi?) ve Ayak Bileği–Kol İndeksi (ABI) değeri.',
        'Uygulanan revaskülarizasyon tipi: Otolog safen ven grefti mi, sentetik PTFE/Dacron greft mi, yoksa PTA/stent (endovasküler anjiyoplasti) mi?',
        'Greft sonrası bacak pozisyonu: Femoro-popliteal veya diz altı bypasslarda dizin/kalçanın >90° keskin bükülmesinin grefti katlayıp tıkayabileceği kuralı!',
        'El Doppleri ile işaretlenmiş distal nabızların (dorsalis pedis, tibialis posterior) saatlik takibi ve 6P bulguları.',
        'Kontrastlı anjiyografi/BT sonrası kontrast nefropatisi önlemi (IV hidrasyon + kreatinin/saatlik idrar takibi) ve femoral giriş yeri hematom/psödoanevrizma izlemi.',
        'Kanıta dayalı sigara bırakma danışmanlığı, kontrollü yürüme programı, Buerger-Allen egzersizleri ve sıcak su torbası/ısıtıcı yasağı!'
      ],
      expectedCaseDrugs: [
        'Asetilsalisilik Asit (Coraspin 100 mg) ve/veya Klopidogrel (Plavix 75 mg — greft/stent açıklığı için ikili antiagregan)',
        'Silostazol (Pletal — fosfodiesteraz III inhibitörü, klodikasyo yürüme mesafesini artırır; kalp yetmezliğinde kontrendike!)',
        'Pentoksifilin (Trental — eritrosit esnekliğini artırıp kan viskozitesini azaltır)',
        'Atorvastatin / Rosuvastatin (plak stabilizasyonu ve LDL <55–70 mg/dL hedefi)',
        'Heparin (IV infüzyon — aPTT takibi) veya Enoksaparin (Clexane SC)',
        'Antihipertansifler (Ramipril/ACEi) ve DM varsa İnsülin/OAD (Metformin kontrasttan önce/sonra 48 saat kesilir!)'
      ],
      assessmentScales: [
        'ABI (Ayak Bileği–Kol İndeksi) & El Doppleri Skoru',
        'Fontaine ve Rutherford PAH Evrelemesi',
        '6P Akut Arteriyel İskemi Değerlendirmesi',
        'WIfI (Yara–İskemi–Ayak Enfeksiyonu) Sınıflaması',
        'Fagerström Nikotin Bağımlılık Testi',
        'VAS Ağrı & Braden Basınç Yarası Ölçeği'
      ],
      likelyInstructorQuestions: [
        {
          question:
            'Prof. Dr. Aylin Durmaz Edeer derste sorabilir: "Periferik arter hastasında bacağı neden kalp seviyesinin üzerine (yüksek elevasyona) KALDIRMAMALIYIZ? Venöz yetmezlikten farkı nedir?"',
          modelAnswer:
            'PAH\'ta sorun dokuya temiz arteriyel kanın yerçekimine karşı ulaşamamasıdır; bacağı kalp seviyesinin üzerine kaldırmak hidrostatik basıncı düşürerek arteriyel akımı daha da azaltır ve iskemik ağrıyı şiddetlendirir (elevasyonda solukluk — Buerger belirtisi). Bu nedenle PAH\'lı hasta bacağını yataktan hafifçe aşağı sarkıtınca (dependent rubor) yerçekimiyle kan akımı artar ve ağrısı rahatlar. Venöz yetmezlikte ise sorun kirli kanın geri dönememesidir; tam tersine elevasyon ve kompresyon çorabı ödemi ve ağrıyı azaltır.'
        },
        {
          question:
            '"Femoro-popliteal bypass sonrası 6. saatte hastanın daha önce Doppler ile duyulan dorsalis pedis nabzı kayboldu, ayak soğuk ve soluk. Bu neyin bulgusudur ve hemşire ne yapmalıdır?"',
          modelAnswer:
            'Akut greft trombozu (tıkanıklığı) veya distal arteriyel emboli acilidir! İlk 6 saat ("altın pencere") içinde akım sağlanmazsa geri dönüşümsüz doku nekrozu ve ampütasyon gelişir. Hemşire derhal damar cerrahına haber verir, ekstremiteyi oda sıcaklığında nötral/hafif aşağıda korur (ısıtma ve elevasyon YASAK), bacağa masaj yapmaz, çift IV yol/kan hazırlığı ve IV Heparin + acil trombektomi/revizyon hazırlığı yapar.'
        },
        {
          question:
            '"Damar hastasının ayağı üşüdüğü için sıcak su torbası veya elektrikli battaniye koyabilir miyiz? Neden?"',
          modelAnswer:
            'KESİNLİKLE HAYIR! İki temel nedeni vardır: (1) Kronik iskemi ve eşlik eden diyabetik nöropati nedeniyle ısı duyusu bozulmuştur, hasta yanığı hissetmeden ağır termal yanık ve iyileşmeyen gangrenöz ülser gelişir; (2) Direkt ısı dokunun metabolik oksijen ihtiyacını artırır ancak daralmış arter bu ekstra oksijeni sağlayamadığı için iskemiyi ve nekrozu derinleştirir. Bunun yerine bol, dikişsiz pamuklu/yünlü çorap ve sıcak oda ortamı sağlanır.'
        },
        {
          question:
            '"Kanıta dayalı hemşirelik açısından PAH hastasında yürüyüş egzersizi (supervised exercise therapy) nasıl planlanır?"',
          modelAnswer:
            'Haftada en az 3 gün, 30–45 dakika süreyle yürüyüş önerilir: Hasta klodikasyo ağrısı (orta-şiddetli baldır krampı) başlayana kadar yürür, ağrı tamamen geçene kadar oturup dinlenir ve sonra yürümeye devam eder ("yürü–dinlen–yürü" döngüsü). Bu kontrollü iskemi uyarısı yeni kollateral damarların (anjiojenez) gelişmesini tetikleyerek ağrısız yürüme mesafesini belirgin şekilde uzatır.'
        }
      ]
    },
    learningObjectives: [
      'Periferik Arter Hastalığı (PAH / ASO) patofizyolojisini, Fontaine evrelerini ve ABI (Ayak Bileği–Kol İndeksi) yorumlamasını açıklayabilmek.',
      'Femoro-popliteal/aorto-bifemoral bypass ve endovasküler PTA/stent sonrası greft açıklığı, 6P, reperfüzyon kompartman sendromu ve kontrast nefropatisi izlemini yapabilmek.',
      'Arteriyel (iskemik) ülser ile Venöz (staz) ülseri lokalizasyon, yara tabanı, nabız ve pozisyon yanıtına göre ayırt edebilmek.',
      'Sigara bırakma, kontrollü yürüyüş, Buerger-Allen egzersizleri ve güvenli ayak bakımını kanıta dayalı olarak öğretebilmek.'
    ],
    sections: [
      {
        id: 'sec-pah-patofizyoloji-abi',
        title: '1. PAH / ASO Patofizyolojisi, Fontaine Evrelemesi ve ABI',
        summary:
          'Ateroskleroz Obliterans (ASO), alt ekstremite arter duvarlarında lipid ve kalsifiye plak birikimiyle lümenin daralması ve doku oksijenlenmesinin bozulmasıdır. En güçlü değiştirilebilir risk faktörü SİGARA (%80–90 hastada öykü), ardından diyabet, hipertansiyon ve dislipidemidir.',
        keyPoints: [
          'Fontaine Evrelemesi: Evre I (Asemptomatik — ABI <0.90), Evre IIa/IIb (İntermitan Klodikasyo — yürüyünce başlayan, dinlenince 2–5 dk\'da geçen kramp tarzı baldır/uyluk ağrısı; >200 m IIa, <200 m IIb), Evre III (İstirahat Ağrısı — özellikle gece yatınca bacak yatayken artar, hasta ayağını yataktan aşağı sarkıtarak uyur!), Evre IV (İskemik ülser, nekroz ve kuru/yaş gangren).',
          'Ayak Bileği–Kol İndeksi (ABI): Ayak bileği sistolik basıncı (dorsalis pedis veya tibialis posterior) / Brakiyal sistolik basınç oranıdır. Normal: 0.90–1.30; Hafif-Orta PAH: 0.41–0.89; Kritik Ekstremite İskemisi: ≤0.40; Kalsifiye/Sıkıştırılamaz Damar (diyabet/KBH): >1.30 (bu durumda ayak başparmağı basıncı TBI ölçülür).',
          'Fizik Muayene Bulguları: Ekstremitede soğukluk, parlak-ince-tüysüz cilt, kalınlaşmış/kırılgan tırnaklar, kapiller dolumda uzama (>3 sn), elevasyonda solukluk (pallor), aşağı sarkıtınca koyu kırmızı-mor renk değişikliği (dependent rubor) ve zayıf/alınamayan distal nabızlar.'
        ]
      },
      {
        id: 'sec-revaskularizasyon-bakim',
        title: '2. Cerrahi Bypass, Endarterektomi ve PTA/Stent Sonrası Hemşirelik Bakımı',
        summary:
          'Kritik bacak iskemisinde (Evre III–IV) veya yaşam kalitesini bozan ağır klodikasyoda kan akımını yeniden sağlamak için endovasküler (balon anjiyoplasti/stent) veya açık cerrahi (femoro-popliteal/aorto-bifemoral bypass) revaskülarizasyon yapılır.',
        keyPoints: [
          'Saatlik Greft Açıklığı ve 6P İzlemi: Pre-op dönemde dorsalis pedis ve tibialis posterior nabız noktaları cilt kalemiyle işaretlenir. Post-op ilk 24 saatte saatlik Doppler/palpasyon nabız, cilt sıcaklığı, renk, kapiller dolum ve duyu-motor (6P: Pain, Pallor, Pulselessness, Paresthesia, Poikilothermia, Paralysis) izlenir. Mevcut nabzın aniden kaybolması akut greft trombozu acilidir!',
          'Greft Bükülmesini (Kinking) Önleme: Femoro-popliteal veya diz altı bypass uygulanan hastada uzun süre sandalyede bacak bükülü oturma, diz veya kalçanın >90° keskin fleksiyonu ve bacak bacak üstüne atma YASAKTIR (grefti katlayarak tromboza yol açar!).',
          'Reperfüzyon Ödemi ve Kompartman Sendromu: Uzun süre iskemik kalan bacağa aniden yüksek kan akımı gelince kapiller geçirgenlik artar ve şiddetli ödem gelişir. Baldırda giderek artan gerginlik, opioidlere yanıtsız ağrı ve pasif parmak germe ağrısı gelişirse REPERFÜZYON KOMPARTMAN SENDROMU düşünülür (acil fasyotomi!).',
          'Endovasküler Girişim (PTA/Stent) Bakımı: Femoral arter giriş yerinde hematom, kanama ve retroperitoneal kanama (sırt/böğür ağrısı + ani hipotansiyon!) izlenir; işlem sonrası bacak 4–6 saat düz tutulur. Kontrast nefropatisini önlemek için yeterli IV hidrasyon sağlanır, saatlik idrar ≥30 ml/saat ve kreatinin izlenir; hasta Metformin kullanıyorsa işlemden önce/sonra 48 saat kesilir.'
        ]
      },
      {
        id: 'sec-arteriyel-venoz-karsilastirma',
        title: '3. Arteriyel (İskemik) Ülser ile Venöz (Staz) Ülser Karşılaştırması',
        summary:
          'Damar cerrahisi sınavlarında ve klinik vaka sunumlarında en sık sorulan ayırt edici bilgi, arteriyel ve venöz yetmezlik/ülserlerin bakımının birbirinin TAM TERSİ olmasıdır.',
        keyPoints: [
          'Kompresyon Çorabı Uyarısı: Venöz yetmezlikte/ülserde kompresyon çorabı tedavinin temelidir; ancak ABI < 0.80 (özellikle <0.50) olan ARTERİYEL hastada sıkı kompresyon çorabı bacağı tamamen kansız bırakıp gangrene götürür! Kompresyon başlamadan önce mutlaka ABI kontrol edilir.',
          'DVT (Derin Ven Trombozu) Yönetimi: Tek taraflı baldır çap artışı (>2–3 cm fark), ısı artışı, kızarıklık ve gerginlikte bacağa KESİNLİKLE masaj yapılmaz; yatak istirahati/elevasyon ve hekim istemiyle antikoagülan başlanır.'
        ],
        comparisonTable: {
          title: 'Arteriyel (PAH/ASO) ve Venöz Yetmezlik / Ülser Karşılaştırması',
          headers: ['Klinik Özellik', 'Arteriyel Yetmezlik / Ülser (PAH)', 'Venöz Yetmezlik / Ülser (KVY)'],
          rows: [
            ['Ülser Yerleşimi', 'Ayak parmak uçları, parmak araları, topuk ve lateral malleol (bası noktaları).', 'Medial malleol çevresi ("tozluk / gaiter" bölgesi).'],
            ['Yara Tabanı & Kenar', 'Keskin sınırlı ("zımba deliği gibi"), derin, soluk/siyah nekrotik, az akıntılı.', 'Düzensiz kenarlı, yüzeyel, kırmızı granülasyonlu, bol eksüdalı.'],
            ['Nabızlar & Cilt', 'Distal nabızlar zayıf veya YOK; cilt soğuk, soluk, parlak, tüysüz.', 'Distal nabızlar PALPABL (normal); cilt sıcak, ödemli, kahverengi hemosiderin lekeli.'],
            ['Ağrı & Bacak Pozisyonu', 'Şiddetli ağrı; bacak YUKARI kaldırınca artar, AŞAĞI sarkıtınca rahatlar.', 'Künt/ağırlık hissi; bacak ELEVE edilince ve kompresyonla rahatlar.'],
            ['Kompresyon Çorabı', 'KONTRENDİKE (ABI <0.80 ise gangren riski!).', 'TEDAVİNİN TEMELİ (venöz dönüşü destekler).']
          ]
        }
      },
      {
        id: 'sec-pah-egitim-buerger',
        title: '4. Yaşam Tarzı, Buerger-Allen Egzersizleri ve Diyabetik/İskemik Ayak Bakımı',
        summary:
          'Revaskülarizasyon yapılmış olsa dahi sigara içmeye devam eden hastalarda greft tıkanıklığı ve ampütasyon oranı 3–5 kat artar. Kalıcı başarı hasta eğitimiyle sağlanır.',
        keyPoints: [
          'Sigaranın Kesin Bırakılması: Nikotin güçlü vazokonstriksiyon yaparak kollateral damarları ve yeni grefti daraltır; sigara bırakma tedavisi tüm ilaçlardan daha etkilidir.',
          'Buerger-Allen Egzersizleri (Kollateral Geliştirme): (1) Sırtüstü bacaklar 45° yükseltilir ve ayaklar soluklaşana dek (~1–2 dk) ayak bileği hareket ettirilir; (2) Hasta yatak kenarına oturup bacakları aşağı sarkıtır, ayaklar pembeleşene dek (~2–3 dk) fleksiyon/ekstansiyon yapar; (3) Sırtüstü düz uzanıp 5 dk dinlenir. Günde 3–4 kez tekrarlanır.',
          'Güvenli Ayak Bakımı Altın Kuralları: Her gün ayna ile ayak tabanı kontrol edilir; ayaklar ılık suyla yıkanıp parmak araları tamponlayarak kurulanır (parmak arasına krem sürülmez — mantar riski!). Tırnaklar banyodan sonra DÜZ kesilir (köşeler yuvarlatılmaz). Yalınayak yürünmez; sıcak su torbası, ısıtıcı, nasır bandı ve dar ayakkabı YASAKTIR.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Normal ABI Değeri', value: '0.90 – 1.30', note: '<0.90 PAH tanısı; >1.30 kalsifiye arter (diyabet).' },
      { label: 'Kritik Ekstremite İskemisi', value: 'ABI ≤ 0.40', note: 'İstirahat ağrısı, iyileşmeyen ülser ve yüksek ampütasyon riski.' },
      { label: 'Akut İskemi Altın Süresi', value: 'İlk 6 saat', note: 'Greft trombozunda 6 saat geçerse geri dönüşümsüz nekroz gelişir.' },
      { label: 'Metformin + Kontrast Kuralı', value: '48 saat kesilir', note: 'Anjiyografi sonrası laktik asidoz ve nefropati önlemi.' },
      { label: 'Klodikasyo Yürüme Programı', value: 'Haftada ≥3 × 30–45 dk', note: 'Yürü–dinlen–yürü döngüsüyle kollateral dolaşım gelişir.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Etkisiz Periferik Doku Perfüzyonu',
        etiology: 'Aterosklerotik arteriyel daralma/tıkanma, vazospazm veya greft trombozu riski.',
        expectedOutcome: 'İşaretli distal nabızların Doppler ile alınması, ekstremitenin ılık-pembe kalması ve kapiller dolumun <3 sn olması.',
        interventions: [
          'Post-op ilk 24 saatte saatlik Doppler nabız, sıcaklık, renk, kapiller dolum ve 6P değerlendirmesi kaydedilir.',
          'Bypass sonrası diz/kalça >90° bükülmez, bacak kalp seviyesinin üstüne kaldırılmaz ve sıcak su torbası kullanılmaz.',
          'Antiagregan/antikoagülan tedavi, sigara bırakma danışmanlığı ve kontrollü yürüme/Buerger-Allen egzersizleri planlanır.'
        ]
      },
      {
        diagnosis: 'Deri / Doku Bütünlüğünde Bozulma Riski (İskemik Ülser ve Gangren)',
        etiology: 'Kronik arteriyel hipoperfüzyon, periferal nöropati ve travma/ısı yaralanması.',
        expectedOutcome: 'Ayak derisinin bütünlüğünün korunması, yeni ülser veya enfeksiyon bulgusu gelişmemesi.',
        interventions: [
          'Her gün parmak araları, topuk ve bası noktaları renk değişikliği, çatlak ve kızarıklık yönünden incelenir.',
          'Topuklar yatakta basıdan kurtarılır; hastaya dikişsiz çorap, geniş burunlu ayakkabı, düz tırnak kesimi ve ısıtıcı yasağı öğretilir.',
          'İskemik yara varsa aseptik pansuman yapılır ve ABI <0.80 iken kesinlikle kompresyon bandajı/çorabı uygulanmaz.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Akut Greft Trombozu / Akut Arteriyel Tıkanıklık (6P Acili)',
        earlySigns: 'Bypass yapılan bacakta ani şiddetli ağrı, solukluk, soğukluk, parestezi ve daha önce alınan Doppler nabzının kaybolması.',
        lateSigns: 'Motor güç kaybı (paralizi), ciltte mermerleşme/morarma ve sert baldır (geri dönüşümsüz iskemi).',
        immediateIntervention:
          'Dakikalar ekstremiteyi kurtarır! Derhal damar cerrahına haber verilir, bacak nötral/hafif aşağıda oda sıcaklığında korunur (ısıtma/elevasyon/masaj YASAK), IV Heparin ve acil embolektomi/greft revizyonu hazırlanır.'
      },
      {
        name: 'Reperfüzyon Kompartman Sendromu veya Retroperitoneal Hematom (PTA Sonrası)',
        earlySigns: 'Bypass sonrası bacakta giderek sertleşen ödem ve analjeziğe dirençli ağrı (kompartman) VEYA anjiyo sonrası ani sırt/böğür ağrısı + taşikardi + hipotansiyon (retroperitoneal kanama).',
        immediateIntervention:
          'Kompartmanda sıkı pansumanlar gevşetilir, ekstremite kalp seviyesinde tutulur ve acil fasyotomi hazırlanır; retroperitoneal kanamada çift geniş IV yol, kan hazırlığı ve acil BT/cerrahi bildirimi yapılır.'
      }
    ],
    examTips: [
      'Arteriyel vs. Venöz ülser karşılaştırması hem vaka sunumunda hem final sınavında en popüler tablodur: "Arteriyel = soğuk/soluk/parmak ucu/nabız yok/aşağı sarkıtınca rahatlar" vs. "Venöz = sıcak/kahverengi/medial malleol/nabız var/elevasyonla rahatlar".',
      'PAH hastasında 3 büyük YASAK: (1) Sıcak su torbası/ısıtıcı, (2) Bacağı kalp seviyesinin üstüne yükseltme, (3) ABI <0.80 iken sıkı kompresyon çorabı!',
      'Silostazol (Pletal) klodikasyo ilacıdır ancak kalp yetmezliğinde (EF düşük) KONTRENDİKEDİR!'
    ],
    quickCheck: {
      prompt: 'Femoro-popliteal bypass sonrası taburcu edilecek PAH hastasının eğitiminde aşağıdaki ifadelerden hangisi YANLIŞTIR?',
      options: [
        'Ayaklar üşüdüğünde dolaşımı artırmak için ayak altına sıcak su torbası konulabilir',
        'Sigarayı tamamen bırakmak greftin açık kalması için en önemli koruyucu adımdır',
        'Uzun süre dizleri keskin bükülü oturmak veya bacak bacak üstüne atmak grefti tıkayabilir',
        'Ayak tırnakları ılık banyodan sonra düz kesilmeli ve yalınayak yürünmemelidir'
      ],
      correctIndex: 0,
      rationale:
        'PAH hastalarında sıcak su torbası/elektrikli battaniye kesinlikle yasaktır; bozulmuş ısı duyusu nedeniyle ağır yanıklara yol açar ve dokunun O₂ tüketimini artırarak iskemiyi ağırlaştırır.'
    }
  },
  {
    id: 'konu-total-diz-protezi',
    chapterNumber: '11',
    title: 'Total Diz Protezi (TDP) Yapılan Hastanın Hemşirelik Bakımı',
    shortTitle: '13. Hafta · Total Diz Protezi (TDP)',
    subtitle:
      'Gonartroz ve diz artroplastisi, intraoperatif turnike ve kanama yönetimi, diz altına yastık KOYMAMA kuralı (0° tam ekstansiyon), CPM cihazı, kriyoterapi, peroneal sinir (düşük ayak) izlemi, DVT profilaksisi ve merdiven rehabilitasyonu.',
    examPeriod: 'final',
    weekLabel: '13. Hafta · 10.12.2026 · Taslak Sunum Yüklendi',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final',
    linkedPresentationId: 'sunum-tdp-final',
    readTimeMinutes: 10,
    seminarPrep: {
      weekNumber: 13,
      dateLabel: '10.12.2026',
      instructor: 'Prof. Dr. Özlem Bilik',
      presenters: 'Ayda Nur UÇAR',
      seminarFocus:
        'Total Diz Artroplastisi (TDP) geçiren hastada eklem sertliğini (artrofibrozis) ve fleksiyon kontraktürünü önleme (diz altı yastık yasağı!), CPM ve soğuk uygulama güvenliği, peroneal sinir muayenesi, DVT/PE önleme ve fonksiyonel diz açıklığı (0–90/120°) kazanımı.',
      mustWatchInPresentation: [
        'TDP ile TKP yastık farkı: TDP\'de DİZ ALTINA YASTIK KESİNLİKLE KONULMAZ (sadece ayak bileği/topuk altına ince destek konularak tam 0° ekstansiyon sağlanır!).',
        'Ameliyatta pnömatik turnike süresi (genellikle <90–120 dk) ve turnike açıldıktan sonraki gizli kanama/Hemovac dren + Traneksamik asit kullanımı.',
        'Peroneal sinir hasarı kontrolü: Hastanın ayak bileğini kendine çekebilmesi (dorsifleksiyon) ve ayak sırtında 1.–2. parmak arası duyusu (düşük ayak = acil bildirim!).',
        'Soğuk uygulama (kriyoterapi) süresi ve cilt koruması (havlu/bariyer üzerinden 15–20 dk, saat başı — direkt buz yanığı ve peroneal sinir donma hasarı önlemi!).',
        'CPM (Sürekli Pasif Hareket) cihazı kullanılıyorsa başlangıç açısı (genellikle 0–45°), günlük artış ve seans öncesi analjezi planlaması.',
        'Multimodal ağrı kontrolü (epidural/femoral sinir bloğu/adduktor kanal bloğu varsa motor blok nedeniyle düşme riski!).'
      ],
      expectedCaseDrugs: [
        'Enoksaparin Sodyum (Clexane SC) veya Rivaroksaban / Aspirin (DVT/PE profilaksisi — en az 14 gün)',
        'Traneksamik Asit (Transamin IV / eklem içi — kanama azaltma)',
        'Sefazolin (Eqizolin — profilaktik antibiyotik)',
        'Parasetamol (Parol IV) + Deksketoprofen / Diklofenak + Tramadol / Morfin PCA (multimodal analjezi)',
        'Bupivakain / Ropivakain (adduktor kanal veya femoral sinir bloğu — motor güç ve düşme izlemi!)',
        'Pantoprazol (mide koruyucu) ve Laktuloz (opioid kaynaklı konstipasyon önlemi)'
      ],
      assessmentScales: [
        '8 Parametreli Nörovasküler Tanılama (NVT — Peroneal Sinir Odaklı)',
        'Gonyometre ile Diz Eklem Hareket Açıklığı (ROM: 0° Ekstansiyon / ≥90° Fleksiyon)',
        'VAS / NRS Ağrı Skalası',
        'İtaki Düşme Riski Ölçeği (Sinir Bloğu Sonrası Kritik!)',
        'Braden Basınç Yarası & Wells DVT Skoru',
        'WOMAC Osteoartrit / Diz Fonksiyon İndeksi'
      ],
      likelyInstructorQuestions: [
        {
          question:
            'Prof. Dr. Özlem Bilik derste sorabilir: "TDP hastası dizinin arkası gerildiği için dizinin altına yastık istiyor. Neden koymazsınız ve yerine ne önerirsiniz?"',
          modelAnswer:
            'İki kritik nedeni vardır: (1) Diz altına yastık koymak dizi sürekli bükülü tutarak kalıcı DİZ FLEKSİYON KONTRAKTÜRÜ oluşturur (hasta bacağını tam düzleştiremez ve topallayarak yürür); (2) Diz arkasındaki popliteal vene doğrudan bası yaparak venöz stazı ve DVT/pulmoner emboli riskini belirgin artırır. Bunun yerine, sadece ayak bileği/topuk altına ince katlanmış bir havlu/rulo koyarak dizin tam 0° ekstansiyonda dinlenmesi sağlanır ve analjezi + 15–20 dk soğuk uygulama yapılır.'
        },
        {
          question:
            '"Adduktor kanal bloğu veya femoral sinir bloğu yapılmış TDP hastasını ilk kez ayağa kaldırırken nelere dikkat edersiniz?"',
          modelAnswer:
            'Bölgesel sinir blokları mükemmel ağrı kontrolü sağlarken kuadriseps kasında geçici MOTOR GÜÇ KAYBI (diz boşalması / buckling) yapabilir! Hastayı kaldırmadan önce mutlaka düz bacak kaldırma ve diz ekstansiyon kas gücü test edilir, ilk mobilizasyonda dizlik/iki kişi desteği ve yürüteç kullanılır, düşme önlemleri en üst düzeyde tutulur.'
        },
        {
          question:
            '"TDP sonrası peroneal sinir yaralanmasını nasıl test edersiniz ve hangi bulgular sizi alarma geçirir?"',
          modelAnswer:
            'Common peroneal sinir fibula başının hemen etrafından yüzeyel geçer; cerrahi ekartasyon, sıkı bandaj, ödem veya direkt buz basısından kolayca etkilenir. Muayenede hastadan ayak bileğini ve başparmağını kendine doğru çekmesi (DORSİFLEKSİYON) istenir ve ayak sırtı 1.–2. parmak arası duyusu kontrol edilir. Ayağı yukarı kaldıramama ("düşük ayak" / foot drop) veya dorsal uyuşma gelişirse sıkı bandajlar derhal gevşetilir, diz hafif fleksiyona/nötrale alınır ve ortopedi cerrahına acil bildirilir.'
        },
        {
          question:
            '"Total diz protezi olan hastanın taburculukta günlük aktiviteleri (sandalyeye oturma, merdiven çıkma) için ulaşması gereken hedef eklem açısı kaç derecedir?"',
          modelAnswer:
            'Düz yürüyüş için tam 0° ekstansiyon ve ~65° fleksiyon gerekirken, sandalyeye rahat oturup kalkmak ve merdiven inip çıkmak için en az 90°–110° diz fleksiyonu şarttır. Taburculuk öncesi genellikle ≥90° fleksiyon ve 0° tam ekstansiyon hedeflenir; bu açılar geç kalınırsa artrofibrozis (eklem donması) gelişir.'
        }
      ]
    },
    learningObjectives: [
      'Total Diz Protezi (TDP) endikasyonlarını, turnike/kanama yönetimini ve TKP ile temel bakım farklarını açıklayabilmek.',
      'Diz altına yastık koymama gerekçesini (fleksiyon kontraktürü ve popliteal ven basısı/DVT) ve 0° tam ekstansiyon hedefini savunabilmek.',
      'CPM cihazı, kriyoterapi (soğuk uygulama), kuadriseps egzersizleri ve bölgesel sinir bloğu sonrası güvenli mobilizasyonu yönetebilmek.',
      'Peroneal sinir hasarı (düşük ayak), DVT/PE, hemartroz ve periprostetik enfeksiyon bulgularını erken saptayabilmek.'
    ],
    sections: [
      {
        id: 'sec-tdp-temel-kanama',
        title: '1. Gonartroz, TDP Cerrahisi ve Perioperatif Kanama / Turnike Yönetimi',
        summary:
          'Total Diz Artroplastisi (TDP), ileri gonartroz (diz osteoartriti) veya romatoid artrit nedeniyle kıkırdağı tamamen aşınmış femur distal ucu, tibia platosu ve gerekirse patella eklem yüzeylerinin metal/polietilen protezle kaplanmasıdır.',
        keyPoints: [
          'Pnömatik Turnike ve Gizli Kan Kaybı: Ameliyat sırasında kansız alan sağlamak için uyluğa turnike uygulanabilir (genellikle <90–120 dk). Turnike indirildikten sonra kemik kesilerinden ciddi gizli kanama ve eklem içi hematom (hemartroz) gelişebilir; bu nedenle Traneksamik asit (IV/eklem içi), elastik kompresyon bandajı (Jones bandajı) ve gerekirse Hemovac dren kullanılır.',
          'Hemovac & Hb/Hct İzlemi: Drenaj miktarı ilk 24 saatte yakından izlenir (>100 ml/saat parlak kırmızı kanama alarmdır). Aşırı gergin, parlak ve şiddetli ağrılı diz şişliği eklem içi hemartroz göstergesidir.',
          'Bölgesel Sinir Bloğu Güvenliği: Günümüzde TDP ağrı yönetiminde femoral veya adduktor kanal bloğu sık kullanılır. Ağrı azalsa da kuadriseps zayıflığına bağlı DÜŞME riski yüksektir; hasta ayağa kalkmadan önce mutlaka motor güç kontrol edilir.'
        ]
      },
      {
        id: 'sec-tdp-ekstansiyon-cpm-buz',
        title: '2. Pozisyonlama Altın Kuralı, CPM Cihazı ve Kriyoterapi',
        summary:
          'TDP sonrası başarının anahtarı ilk günden itibaren hem tam 0° diz ekstansiyonunu korumak hem de ≥90–120° fleksiyon açısına ulaşmaktır. Eklem sertliği (artrofibrozis) gelişirse hasta anestezi altında manipülasyon gerektirebilir.',
        keyPoints: [
          'DİZ ALTINA YASTIK KOYMAMA KURALI: Hastanın dizi ağrıyı azaltmak için bükülü kalmak ister; ancak diz altına yastık koymak (1) Kalıcı diz fleksiyon kontraktürü geliştirir ve (2) Popliteal vene bası yaparak DVT riskini artırır! Bacak düz uzatılır; ödem için tüm bacak düz bir eğimle hafifçe yükseltilebilir veya tam ekstansiyonu desteklemek için yalnızca topuk/ayak bileği altına küçük bir rulo konulabilir.',
          'Kriyoterapi (Soğuk Uygulama): İlk 48–72 saatte ödemi, hemartrozu ve ağrıyı azaltmak için diz çevresine ciltle araya mutlaka ince havlu/bariyer konularak 15–20 dakika (saat başı veya 2 saatte bir) buz/soğuk jel uygulanır. Direkt cilde temas ettirilmez (soğuk yanığı ve lateral fibula başındaki peroneal sinirde nöropraksi riski!).',
          'CPM (Sürekli Pasif Hareket) Cihazı: Hekim istemine göre eklem yapışıklıklarını önlemek ve pasif fleksiyonu artırmak için kullanılır (tipik olarak 0–45° ile başlanır, hasta toleransına göre günlük ~10° artırılarak ≥90° hedeflenir). Seans 30 dk öncesinde analjezik verilir, bacak cihazda doğru hizalanır ve seans sonrası NVT kontrol edilir.'
        ],
        clinicalNote:
          'TKP ile TDP yastık kuralını asla karıştırmayın: TKP\'de bacaklar ARASINA abduksiyon yastığı ŞARTTIR; TDP\'de diz ALTINA yastık KESİNLİKLE YASAKTIR!'
      },
      {
        id: 'sec-tdp-rehab-egzersiz',
        title: '3. Kademeli Fizik Tedavi, Egzersizler ve Günlük Yaşam',
        summary:
          'TDP hastaları genellikle çimentolu fiksasyonla ameliyat edildiği için post-op 0.–1. günde yürüteçle tam veya tolere edebildiği kadar yük vererek mobilize edilir.',
        keyPoints: [
          '1. Gün Yatak İçi Egzersizleri: Saat başı ayak bileği pompalama (DVT önleme), kuadriseps sıkma (dizi yatağa doğru bastırıp 5 sn tutma — "quad sets"), gluteal sıkma ve yardımlı/aktif topuk kaydırma (heel slides — diz fleksiyonunu artırma).',
          'Düz Bacak Kaldırma (SLR): Kuadriseps gücü geri geldiğinde diz tam düzken bacağı 15–30 cm kaldırma çalışılır.',
          'Merdiven İnme-Çıkma Kuralı: Merdiven çıkarken önce SAĞLAM bacak basamağa çıkar, ardından ameliyatlı bacak yanına getirilir; inerken önce baston/yürüteç ve AMELİYATLI bacak indirilir, ardından sağlam bacak gelir.',
          'Uzun Dönem Aktivite Rehberi: Yürüyüş, yüzme ve sabit bisiklet (eklem açıklığını harika geliştirir!) önerilir; koşma, sıçrama, diz üstü çökme ve yüksek darbeli sporlar protez polietilenini aşındırdığı için önerilmez.'
        ],
        comparisonTable: {
          title: 'Total Diz Protezi (TDP) vs. Total Kalça Protezi (TKP) Hızlı Kıyaslama',
          headers: ['Parametre', 'Total Diz Protezi (TDP — 13. Hafta)', 'Total Kalça Protezi (TKP — 11. Hafta)'],
          rows: [
            ['Yastık Kuralı', 'Diz altına yastık YASAK (kontraktür + DVT!).', 'Bacaklar arasına abduksiyon yastığı ZORUNLU.'],
            ['En Tipik Mekanik Sorun', 'Eklem sertliği (artrofibrozis) ve fleksiyon kontraktürü.', 'Protez çıkığı (dislokasyon).'],
            ['Kritik Sinir Kontrolü', 'Common Peroneal Sinir (düşük ayak — dorsifleksiyon kaybı).', 'Siyatik ve Peroneal Sinir (düşük ayak + taban duyusu).'],
            ['Özel Yardımcı Cihaz', 'CPM cihazı, kriyoterapi/soğuk paket, yürüteç.', 'Abduksiyon yastığı, yükseltilmiş klozet, uzun saplı tutucu.']
          ]
        }
      },
      {
        id: 'sec-tdp-komplikasyon',
        title: '4. Peroneal Sinir, DVT/PE ve Periprostetik Enfeksiyon İzlemi',
        summary:
          'TDP sonrası en tehlikeli 3 komplikasyon venöz tromboemboli (DVT/PE), peroneal sinir felci ve derin protez enfeksiyonudur.',
        keyPoints: [
          'Peroneal Sinir Hasarı: Özellikle valgus diz deformitesi düzeltilen hastalarda sinir gerilmesi veya sıkı elastik bandaj basısı sonucu ayak bileği dorsifleksiyonu kaybolur. Sıkı bandaj derhal gevşetilmeli ve hekim bilgilendirilmelidir.',
          'DVT/PE Profilaksisi: Enoksaparin/oral antikoagülan/Aspirin + antiembolik çorap + aralıklı pnömatik kompresyon + erken mobilizasyon + ayak bileği pompalama (en az 10–14 gün, yüksek riskte 28–35 gün). Baldırda tek taraflı şişlik/hassasiyette masaj YASAKTIR.',
          'Periprostetik Enfeksiyon ve Yara İyileşmesi: Diz önündeki cilt ince ve gerilime açık olduğundan yara kenarı nekrozu/sızıntı yakından izlenir. 5 günden uzun süren persistan yara akıntısı, ateş >38°C, kızarıklık veya pürülan eksüda derhal ortopediye bildirilir; ömür boyu dental/invaziv işlem öncesi protez bilgisi paylaşılır.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Hedef Diz Ekstansiyonu', value: '0° (Tam Düz)', note: 'Diz altı yastık tam ekstansiyonu bozup kontraktür yapar.' },
      { label: 'Hedef Diz Fleksiyonu', value: '≥ 90° – 120°', note: 'Sandalyeye oturma ve merdiven için en az 90° şart.' },
      { label: 'Soğuk Uygulama Süresi', value: '15 – 20 dk / seans', note: 'Mutlaka araya havlu/bariyer koyarak (donma/sinir hasarı önlemi).' },
      { label: 'Turnike Güvenli Süresi', value: '< 90 – 120 dk', note: 'Uzarsa iskemi, sinir felci ve tromboz riski artar.' },
      { label: 'DVT Profilaksisi', value: 'En az 14 gün', note: 'Clexane/oral antikoagülan + mekanik profilaksi.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Fiziksel Mobilitede Bozulma ve Eklem Kontraktürü Riski',
        etiology: 'Diz artroplastisi sonrası cerrahi ağrı, ödem, sinir bloğu zayıflığı ve hatalı diz pozisyonu.',
        expectedOutcome: 'Taburculuk öncesi 0° tam ekstansiyon ve ≥90° diz fleksiyonu ile yürüteç kullanarak güvenli ambulasyon.',
        interventions: [
          'Diz altına kesinlikle yastık konulmaz; tam ekstansiyon için sadece topuk altına ince rulo destek verilebilir.',
          'Egzersiz/CPM seansından 30 dk önce multimodal analjezi uygulanır; ardından 15–20 dk bariyerli soğuk kompres yapılır.',
          'Saat başı ayak bileği pompalama, kuadriseps sıkma, topuk kaydırma ve sinir bloğu kontrolü sonrası yürüteçle mobilizasyon yaptırılır.'
        ]
      },
      {
        diagnosis: 'Periferik Nörovasküler Disfonksiyon Riski (Peroneal Sinir & DVT)',
        etiology: 'Cerrahi ekartasyon, sıkı bandaj/ödem basısı ve alt ekstremite venöz stazı.',
        expectedOutcome: 'Ayak bileği dorsifleksiyonunun 5/5 korunması, distal nabızların palpabl olması ve DVT gelişmemesi.',
        interventions: [
          'Her 8 parametreli NVT kontrolünde ayak bileği dorsifleksiyonu ve 1.–2. parmak arası dorsal duyu test edilir.',
          'Elastik bandajın fibula başı ve popliteal bölgede turnike etkisi yapmadığı kontrol edilir.',
          'Reçeteli DVT profilaksisi, antiembolik çorap ve günlük baldır çapı/ısı/hassasiyet takibi yapılır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Akut Peroneal Sinir Felci (Düşük Ayak)',
        earlySigns: 'Ayak bileğini ve başparmağı yukarı çekememe (dorsifleksiyon kaybı), 1.–2. parmak arası dorsal uyuşma/karıncalanma.',
        immediateIntervention:
          'Diz çevresindeki sıkı bandaj/kompresyon derhal gevşetilir, buz uygulaması durdurulur, diz hafif fleksiyona/nötrale alınır ve ortopedi cerrahına acil bildirim yapılır.'
      },
      {
        name: 'Pulmoner Emboli (PE) / Derin Ven Trombozu (DVT)',
        earlySigns: 'DVT: Tek taraflı baldır şişliği, ısı artışı, hassasiyet. PE: Ani dispne, takipne, batıcı göğüs ağrısı, taşikardi ve SpO₂ düşüşü.',
        immediateIntervention:
          'DVT\'de bacağa asla masaj yapılmaz! PE şüphesinde Semi-Fowler pozisyonu, yüksek akımlı O₂, sürekli monitörizasyon ve acil hekim/BT anjiyo + antikoagülan hazırlığı başlatılır.'
      }
    ],
    examTips: [
      'TDP sonrası "diz altına yastık KOYMAMA" kuralının 2 gerekçesini birlikte yazın: (1) Fleksiyon kontraktürü, (2) Popliteal vene bası → DVT!',
      'Peroneal sinir kontrolünü ("hastadan ayağını kendine doğru çekmesini/dorsifleksiyon istemek") mutlaka bakım planına ekleyin.',
      'Sinir bloğu (femoral/adduktor kanal) olan TDP hastasında ağrı yoktur ama kuadriseps zayıflığı nedeniyle DÜŞME riski çok yüksektir!'
    ],
    quickCheck: {
      prompt: 'Total Diz Protezi (TDP) sonrası 1. günde yapılan nörovasküler muayenede hastanın sağ ayak bileğini yukarı doğru çekemediği (dorsifleksiyon kaybı) ve ayak sırtında uyuşma olduğu fark ediliyor. İlk düşünülmesi gereken komplikasyon ve öncelikli eylem nedir?',
      options: [
        'Normal postoperatif ödem — diz altına iki yastık koyup ertesi gün tekrar bakmak',
        'Peroneal sinir basısı/hasarı (düşük ayak) — sıkı bandajı gevşetip derhal ortopedi hekimine bildirmek',
        'Kalça dislokasyonu — bacaklar arasına abduksiyon yastığı koymak',
        'Venöz yetmezlik — baldıra derin masaj uygulamak'
      ],
      correctIndex: 1,
      rationale:
        'Ayak bileği dorsifleksiyon kaybı (düşük ayak) ve ayak sırtı uyuşması common peroneal sinir basısı/yaralanması bulgusudur; sıkı bandaj gevşetilip derhal ortopedi cerrahına haber verilmelidir.'
    }
  },
  {
    id: 'konu-skolyoz-omurga-cerrahisi',
    chapterNumber: '12',
    title: 'Skolyoz ve Omurga (Spinal) Cerrahisi Yapılan Hastanın Hemşirelik Bakımı',
    shortTitle: '14. Hafta · Skolyoz & Omurga Cerrahisi',
    subtitle:
      'Cobb açısı (>40–45°) ve posterior spinal füzyon, pre-op SFT ve kan hazırlığı, kütük çevirme (log-rolling), saatlik motor/duyu/sfinkter nörolojik izlem, BLT yasağı, NSAİİ/sigaranın füzyonu bozması, BOS kaçağı, Kauda Ekina acili ve SMA sendromu.',
    examPeriod: 'final',
    weekLabel: '14. Hafta · 17.12.2026 · Taslak Sunum Yüklendi',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Nöroşirürji · Final',
    linkedPresentationId: 'sunum-skolyoz-final',
    readTimeMinutes: 11,
    seminarPrep: {
      weekNumber: 14,
      dateLabel: '17.12.2026',
      instructor: 'Prof. Dr. Özlem Bilik',
      presenters: 'Dilek GÜNDÜZ, Mevlüt Kerim ÖZTÜRK',
      seminarFocus:
        'Skolyoz / Posterior Spinal Enstrümantasyon & Füzyon uygulanan hastada pre-op pulmoner/nörolojik hazırlık, post-op log-rolling tekniği, saatlik motor-duyu-sfinkter takibi, BLT kısıtlaması, Kauda Ekina/BOS kaçağı/SMA sendromu erken tanısı ve adölesan beden imajı desteği.',
      mustWatchInPresentation: [
        'Hastanın eğrilik derecesi (Cobb açısı), skolyoz tipi (adölesan idiyopatik mi, konjenital mi, dejeneratif mi?) ve füzyon yapılan omurga segmentleri (örn. T4–L2).',
        'Pre-op Solunum Fonksiyon Testi (SFT) sonucu (torasik skolyozda restriktif solunum kısıtlılığı!) ve intraoperatif kan kaybı/otolog kan/cell-saver kullanımı.',
        'Post-op saatlik nörolojik izlem tablosu: Alt ekstremite kas gücü (0–5 skalası), dermatom duyusu, perianal duyu ve mesane/bağırsak kontrolü.',
        'Ağrı yönetiminde PCA / multimodal analjezi planı ve kemik füzyonunu (osteoblastik kaynamayı) bozduğu için NSAİİ\'lerden kaçınılıp kaçınılmadığı!',
        'Yatak içi çevirmede 2–3 kişiyle Log-Rolling (kütük çevirme) ve yataktan kalkarken BLT (Bending–Lifting–Twisting) yasağı eğitimi.',
        'Gastrointestinal izlem: Paralitik ileus bulguları ve skolyoz cerrahisine özgü inatçı safralı kusma (Superior Mezenterik Arter — SMA sendromu!).'
      ],
      expectedCaseDrugs: [
        'Morfin / Fentanil PCA veya Parasetamol (Parol IV) + Gabapentin (multimodal analjezi; füzyon için NSAİİ\'den kaçınılır!)',
        'Diazepam / Tiyokolşikosid / Siklobenzaprin (paraspinal kas spazmı için kas gevşetici)',
        'Sefazolin (cerrahi profilaksi) + Traneksamik Asit (intraoperatif kanamayı azaltma)',
        'Ondansetron / Metoklopramid (post-op bulantı-kusma)',
        'Laktuloz / Bisakodil (opioid kaynaklı kabızlık ve ıkınmayı önleme)',
        'Demir + Folik Asit (post-op anemi toparlanması)'
      ],
      assessmentScales: [
        'Cobb Açısı & Adam\'s Öne Eğilme Testi',
        'Alt Ekstremite Kas Gücü Skalası (0–5) & ASIA/Frankel Nörolojik Değerlendirme',
        'VAS / NRS Ağrı Skalası',
        'SRS-22 (Skolyoz Araştırma Derneği Yaşam Kalitesi/Beden İmajı Ölçeği)',
        'İtaki Düşme Riski & Braden Basınç Yarası Ölçeği',
        'Solunum Fonksiyon Testi (SFT — FVC / FEV₁)'
      ],
      likelyInstructorQuestions: [
        {
          question:
            'Prof. Dr. Özlem Bilik derste sorabilir: "Skolyoz füzyon ameliyatından sonra 5. günde zayıf adölesan hastanızda inatçı safralı kusma ve yemek sonrası epigastrik ağrı başladı. Aklınıza ilk hangi özgün komplikasyon gelir ve hemşirelik yönetimi nedir?"',
          modelAnswer:
            'Superior Mezenterik Arter (SMA) Sendromu (Alçı/Skolyoz Sendromu)! Skolyoz düzeltilip hastanın boyu birkaç santimetre uzadığında, abdominal aort ile superior mezenterik arter arasındaki açı daralır ve duodenumun 3. kısmını sıkıştırarak mekanik tıkanıklık oluşturur. Yönetim: Oral alım hemen kesilir (NPO), nazogastrik (NG) sonda ile mide dekompresyonu yapılır, IV sıvı-elektrolit (hipokalemi/alkaloz!) düzeltilir, hasta sol yan veya diz-göğüs/prone pozisyona alınır (damar açısını rahatlatır) ve gerekirse TPN/nazojenunal beslenme başlanır.'
        },
        {
          question:
            '"Spinal füzyon hastasında neden NSAİİ (İbuprofen, Diklofenak vb.) ve sigaradan kesinlikle kaçınılır?"',
          modelAnswer:
            'Kemik füzyonu (omurların birbirine kaynaması) 6–12 ay süren aktif bir osteoblastik inflamasyon ve kemik iyileşmesi sürecidir. NSAİİ\'ler prostaglandin sentezini baskılayarak osteoblast aktivitesini ve kemik kaynamasını (füzyonu) bozar, psödoartroz (kaynamama) ve vida gevşemesi riskini artırır. Nikotin/sigara da kemik mikrodolaşımını daraltarak kaynamama riskini 3–4 kat yükseltir.'
        },
        {
          question:
            '"Kütük çevirme (Log-Rolling) tekniğinin temel amacı nedir ve en az kaç kişiyle, nasıl uygulanır?"',
          modelAnswer:
            'Temel amaç, yeni yerleştirilen vida-rod sistemine ve henüz kaynamamış omurgaya torsiyon (burkulma) ve makaslama kuvveti binmesini önlemektir. En az 2–3 hemşire ile omuzlar, gövde ve pelvis aynı düzlemde tek parça (kütük) halinde 2 saatte bir çevrilir; yan yatışta bacaklar arasına yastık konularak pelvisin öne düşüp bel omurgasını burkması engellenir.'
        },
        {
          question:
            '"Spinal cerrahi sonrası drenden su gibi berrak sıvı gelmeye başladı ve hasta başını kaldırınca şiddetlenen, yatınca geçen baş ağrısı tarifliyor. Bu nedir ve ilk müdahale ne olmalıdır?"',
          modelAnswer:
            'Dura mater yırtığına bağlı BOS (Beyin Omurilik Sıvısı) kaçağıdır! Gazlı beze damlatıldığında ortası kanlı çevresi açık sarı halka (Halo belirtisi) ve yüksek glukoz saptanır. Hemşire derhal yatağı DÜZ (supin) konuma getirir, drende negatif vakum varsa (hekim istemiyle) vakumu kapatıp yerçekimine alır/klempler, öksürme/ıkınmayı önler, menenjit bulgularını (ateş, ense sertliği) izler ve cerraha acil bildirir.'
        }
      ]
    },
    learningObjectives: [
      'Skolyoz sınıflandırmasını, Cobb açısı tedavi eşiklerini (<25°, 25–40°, >40–45°) ve pre-op pulmoner/kan/psikososyal hazırlığı açıklayabilmek.',
      'Posterior spinal füzyon sonrası kütük çevirme (log-rolling), saatlik motor/duyu/sfinkter nörolojik izlem ve BLT koruma kurallarını uygulayabilmek.',
      'Epidural hematom / Kauda Ekina sendromu, BOS kaçağı ve Superior Mezenterik Arter (SMA) sendromu acil belirtilerini ve müdahalelerini tanımlayabilmek.',
      'Adölesan hastada TLSO korse bakımı, kemik füzyonunu koruma (NSAİİ ve sigara yasağı) ve beden imajı desteğini planlayabilmek.'
    ],
    sections: [
      {
        id: 'sec-skolyoz-siniflandirma-preop',
        title: '1. Skolyoz Tanımı, Cobb Açısı Eşikleri ve Preoperatif Hazırlık',
        summary:
          'Skolyoz, omurganın koronal planda >10° lateral eğriliği ve vertebral rotasyonudur. En sık formu Adölesan İdiyopatik Skolyoz (%80, kız çocuklarında ilerleme riski daha yüksek) olup, ileri torasik eğrilikler göğüs kafesini daraltarak kalp-akciğer fonksiyonlarını kısıtlar.',
        keyPoints: [
          'Cobb Açısına Göre Yönetim: <25° (periyodik radyolojik izlem ve fizik tedavi/Schroth egzersizleri), 25–40° büyümekte olan çocukta (TLSO/Boston korse ile ilerlemeyi durdurma), >40–45° (cerrahi: posterior spinal enstrümantasyon [pedikül vidası-rod] ve otogreft/allogreft kemik füzyonu).',
          'Pre-op Pulmoner ve Hematolojik Hazırlık: İleri torasik skolyoz restriktif akciğer hastalığı oluşturur; pre-op Solunum Fonksiyon Testi (SFT), derin solunum/triflo eğitimi ve gerekirse solunum fizyoterapisi yapılır. Geniş kemik yüzeyi nedeniyle 500–1500 ml kan kaybı olabileceğinden kan grubu/cross-match, otolog kan veya intraoperatif cell-saver hazırlanır.',
          'Bazal Nörolojik Kayıt & İntraoperatif Nöromonitörizasyon: Ameliyat öncesi iki taraflı alt ekstremite kas gücü (0–5), dermatom duyusu ve sfinkter durumu kayıt altına alınır. Cerrahi sırasında omurilik hasarını anlık yakalamak için SSEP/MEP nöromonitörizasyon (ve gerekirse Stagnara wake-up testi) kullanılır.',
          'Adölesan Psikososyal Hazırlık: Ergenlik dönemindeki hasta ameliyat izi, boy uzaması, akran ilişkileri ve okul devamsızlığı konusunda yoğun kaygı yaşar; açık, yargılayıcı olmayan iletişim ve aile katılımı sağlanır.'
        ],
        comparisonTable: {
          title: 'Skolyoz Tedavi Yaklaşımları (Cobb Açısına Göre)',
          headers: ['Cobb Açısı', 'Klinik Yaklaşım', 'Hemşirelik Odağı'],
          rows: [
            ['10° – 25°', 'Aktif izlem + postür/fizik tedavi (Schroth egzersizleri).', '6 ayda bir büyüme/eğrilik takibi ve okul çantası/ergonomi eğitimi.'],
            ['25° – 40° (Büyüme açık)', 'Ortez / TLSO Korse (günde 16–23 saat).', 'Korse altına dikişsiz pamuklu atlet, günlük cilt kontrolü, adölesan uyum desteği.'],
            ['> 40° – 45°', 'Posterior/Anterior Spinal Enstrümantasyon & Kemik Füzyonu.', 'SFT/kan hazırlığı, log-rolling, saatlik nöro-izlem, BLT yasağı ve SMA/BOS takibi.']
          ]
        }
      },
      {
        id: 'sec-spinal-postop-logroll',
        title: '2. Postoperatif Omurga Stabilizasyonu, Log-Rolling ve Saatlik Nörolojik İzlem',
        summary:
          'Spinal füzyon sonrası ilk 24–72 saatte iki yaşamsal hedef vardır: Omurga eksenini burkulmadan (torsiyon) korumak ve spinal kord basısına yol açabilecek epidural hematomu dakikalar içinde yakalamak.',
        keyPoints: [
          'Kütük Çevirme (Log-Rolling) Tekniği: Hasta yatakta tek başına dönmez. En az 2–3 hemşire ile omuzlar, gövde ve pelvis aynı düzlemde tek parça halinde 2 saatte bir çevrilir; yan yatışta dizler/bacaklar arasına yastık konularak bel omurgasının dönmesi önlenir.',
          'Saatlik Motor, Duyu ve Sfinkter Kontrolü: İlk 24 saatte saatlik olarak ayak bileği/parmak hareketleri (dorsifleksiyon & plantarfleksiyon), diz/kalça fleksiyon gücü (0–5), bacaklarda yeni uyuşma/karıncalanma ve perianal ("eyer") bölge duyusu ile idrar yapabilme izlenir.',
          'BLT Kısıtlaması (Bending – Lifting – Twisting): Kemik füzyonu oluşana kadar (ilk 6–12 hafta) belden öne eğilme, >2–4 kg kaldırma ve gövdeyi sağa-sola döndürme yasaktır. Yatak kenarından kalkarken önce yan kütük dönülür, bacaklar aşağı sarkıtılırken kollarla desteklenip gövde düz tek parça olarak kaldırılır.',
          'Ağrı ve Kemik Füzyonu Koruması: Post-op ağrı şiddetlidir (IV PCA, Parasetamol, Gabapentin, kas gevşetici). NSAİİ\'ler (İbuprofen, Diklofenak vb.) ve SİGARA kemik kaynamasını (osteoblastik füzyon) bozduğu için ilk 3–6 ay kaçınılır!'
        ],
        clinicalNote:
          'Spinal füzyon sonrası yeni gelişen bacak güçsüzlüğü + perianal/eyer bölgesinde uyuşma + idrar retansiyonu/inkontinansı = AKUT KAUDA EKİNA / EPİDURAL HEMATOM acilidir! Kalıcı felci önlemek için acil cerrahi dekompresyon gerekir.'
      },
      {
        id: 'sec-spinal-ozel-komp-sma-bos',
        title: '3. Özgün Komplikasyonlar: BOS Kaçağı, SMA Sendromu ve Paralitik İleus',
        summary:
          'Omurga cerrahisi sonrası nörolojik izlemin yanında dura mater yırtığına bağlı BOS kaçağı ve skolyoz düzeltmesine bağlı gastrointestinal tıkanıklıklar hayati önem taşır.',
        keyPoints: [
          'Dural Yırtık / BOS Sızıntısı: İnsizyondan veya drenden su gibi berrak/açık pembe sıvı gelmesi (gazlı bezde Halo belirtisi) ve başı kaldırınca şiddetlenip yatınca geçen ortostatik baş ağrısı ile tanınır. Yatak derhal DÜZ (supin) konuma getirilir, dren vakumu kapatılır (hekim istemiyle), öksürme/ıkınma önlenir ve menenjit belirtileri izlenir.',
          'Superior Mezenterik Arter (SMA) Sendromu (Skolyoz Cerrahisine Özgü!): Zayıf adölesanlarda eğrilik düzeltilip gövde uzadığında abdominal aort ile SMA arasındaki açı daralarak duodenumun 3. kısmını sıkıştırır. Post-op 3.–7. günlerde inatçı SAFRALI KUSMA, epigastrik ağrı/dolgunluk ve elektrolit bozukluğu gelişir. Tedavi: NPO + NG dekompresyon + IV sıvı/elektrolit + sol yan/diz-göğüs/prone pozisyon.',
          'Paralitik İleus ve Üriner Retansiyon: Retroperitoneal sinir irritasyonu ve yüksek opioidler bağırsak motilitesini yavaşlatır; bağırsak sesleri ve gaz çıkışı dönmeden katı gıda verilmez, Foley çekildikten sonra glob vezikale ve ilk 4–6 saat miksiyon kontrol edilir.'
        ]
      },
      {
        id: 'sec-spinal-korse-taburculuk',
        title: '4. TLSO Korse Bakımı, Solunum Fizyoterapisi ve Taburculuk Eğitimi',
        summary:
          'Torasik skolyoz ameliyatları sonrası atelektazi/pnömoni ve olası hemotoraks/pnömotoraks izlemi ile taburculuk sonrası okul/günlük yaşam dönüş planı özenle hazırlanır.',
        keyPoints: [
          'Solunum Bakımı: Her saat başı derin solunum, spirometre (triflo) ve yastıkla destekli öksürme yaptırılır; anterior/torasik yaklaşım yapıldıysa göğüs tüpü/sualtı drenaj izlenir.',
          'TLSO Korse Cilt Bakımı: Korse kullanılıyorsa altına mutlaka teri emen dikişsiz pamuklu atlet giyilir; her gün kemik çıkıntılar (iliyak krest, skapula, kaburgalar) kızarıklık açısından kontrol edilir; korse altına pudra, alkol veya yağlı losyon sürülmez.',
          'Okula ve Spora Dönüş: Genellikle 4–6 haftada okula kısmi dönüş (ağır sırt çantası yasak — tekerlekli çanta veya çift set kitap!), 3–6 ayda yüzme/yürüyüş, temaslı/darbeli sporlar için en az 6–12 ay (radyolojik füzyon onayı) beklenir.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Cerrahi Cobb Açısı Eşiği', value: '> 40 – 45°', note: 'İlerleyici eğrilik ve pulmoner kısıtlılıkta spinal füzyon.' },
      { label: 'Kütük Çevirme Sıklığı', value: 'Her 2 saatte (2–3 kişi)', note: 'Omuz–gövde–pelvis aynı düzlemde, torsiyonsuz.' },
      { label: 'BLT Kısıtlama Süresi', value: 'İlk 6 – 12 hafta', note: 'Öne eğilme, >2–4 kg kaldırma ve gövde burkma yasak.' },
      { label: 'Kemik Füzyonu Tamamlanma', value: '6 – 12 ay', note: 'NSAİİ ve sigara kaynamayı (osteoblastik füzyon) bozar!' },
      { label: 'SMA Sendromu Pik Zamanı', value: 'Post-op 3 – 7. gün', note: 'Zayıf adölesanda inatçı safralı kusma alarmı.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Spinal Nörovasküler Travma ve Kord Basısı Riski',
        etiology: 'Epidural hematom, spinal kord ödemi, enstrüman basısı veya omurga torsiyonu.',
        expectedOutcome: 'Alt ekstremite kas gücü (5/5), dermatom duyusu ve sfinkter fonksiyonlarının pre-op bazalde korunması.',
        interventions: [
          'İlk 24 saat saatlik alt ekstremite motor-duyu ve sfinkter/perianal duyu muayenesi yapılır.',
          'Tüm pozisyon değişimlerinde 2–3 kişiyle log-rolling uygulanır ve yan yatışta bacaklar arasına yastık yerleştirilir.',
          'Yeni başlayan bacak güçsüzlüğü, eyer anestezisi veya idrar/gaita inkontinansında acil cerrahi bildirim yapılır.'
        ]
      },
      {
        diagnosis: 'Sıvı Volüm Eksikliği ve Gastrointestinal Motilitede Bozulma Riski (SMA / İleus)',
        etiology: 'Skolyoz düzeltmesi sonrası duodenum basısı (SMA sendromu), retroperitoneal irritasyon ve opioid analjezi.',
        expectedOutcome: 'Bağırsak seslerinin dönmesi, kusma gelişmeden oral beslenmeye geçiş ve normal sıvı-elektrolit dengesi.',
        interventions: [
          'Her vardiyada 4 kadranda bağırsak sesleri, batın distansiyonu, bulantı ve kusma içeriği (safralı!) değerlendirilir.',
          'İnatçı safralı kusma gelişirse oral kesilir, NG dekompresyon, IV sıvı-potasyum ve sol yan/prone pozisyon uygulanır.',
          'AÇT, serum elektrolitleri (K⁺, Cl⁻) ve opioide bağlı konstipasyon için profilaktik yumuşatıcılar takip edilir.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Spinal Epidural Hematom / Akut Kauda Ekina Sendromu',
        earlySigns: 'Giderek şiddetlenen sırt/bel ağrısı, bacaklarda yeni uyuşma, ayak bileğini kaldıramama, perianal/eyer hissizliği ve idrar retansiyonu.',
        immediateIntervention:
          'KALICI FELCİ ÖNLEMEK İÇİN ACİL CERRAHİ GEREKİR! Derhal cerraha bildirilir, hasta NPO tutulur, sık nörolojik kayıt alınır ve acil MRG/dekompresyon hazırlanır.'
      },
      {
        name: 'Dural Yırtık / BOS Sızıntısı',
        earlySigns: 'İnsizyondan veya drenden berrak su gibi sıvı gelmesi (Halo belirtisi) ve ayağa kalkınca şiddetlenen, yatınca geçen baş ağrısı.',
        immediateIntervention:
          'Yatak derhal düz (supin) konuma alınır, dren vakumu hekim istemiyle kapatılır, ıkınma/öksürme önlenir, menenjit bulguları izlenir ve cerraha acil bildirilir.'
      },
      {
        name: 'Superior Mezenterik Arter (SMA) Sendromu',
        earlySigns: 'Skolyoz düzeltmesi sonrası inatçı safralı kusma, yemek sonrası karın ağrısı, kilo kaybı ve hızla gelişen hipokalemi/alkaloz.',
        immediateIntervention:
          'Oral beslenme durdurulur (NPO), NG sonda ile mide dekompresyonu sağlanır, IV sıvı/elektrolit başlanır ve sol yan veya diz-göğüs/prone pozisyon verilir.'
      }
    ],
    examTips: [
      'Skolyoz ameliyatı sonrası inatçı safralı kusma = Superior Mezenterik Arter (SMA) Sendromu (duodenumun 3. kısmı sıkışır) — finalde çok ayırt edici bir sorudur!',
      'Kemik füzyonu olan hastada NSAİİ ve SİGARA kaynamayı (osteoblastları) bozar; ağrı yönetiminde Parasetamol/PCA/Gabapentin tercih edilir.',
      'BOS kaçağında yatak DÜZ (supin) konuma alınır ve dren vakumu kapatılır; asla baş yükseltilmez!'
    ],
    quickCheck: {
      prompt: 'Posterior spinal füzyon uygulanan 15 yaşındaki skolyoz hastasında post-op 5. günde her yemekten sonra şiddetli epigastrik ağrı ve inatçı safralı kusma gelişiyor. En olası tanı ve öncelikli hemşirelik yaklaşımı hangisidir?',
      options: [
        'Normal post-op gastrit — hastaya daha fazla katı gıda yedirmek',
        'Superior Mezenterik Arter (SMA) Sendromu — NPO, NG dekompresyon, IV sıvı-elektrolit ve sol yan/prone pozisyon',
        'Malign hipertermi — IV Dantrolen uygulamak',
        'Protez dislokasyonu — bacaklar arasına abduksiyon yastığı koymak'
      ],
      correctIndex: 1,
      rationale:
        'Skolyozun cerrahi olarak düzeltilip boyun uzaması aort ile SMA arasındaki açıyı daraltarak duodenumu sıkıştırır (SMA sendromu). İnatçı safralı kusmada NPO, NG dekompresyon, IV sıvı-elektrolit ve sol yan/prone pozisyon uygulanır.'
    }
  },
  {
    id: 'konu-kalp-kapak-cerrahisi',
    chapterNumber: '13',
    title: 'Kalp Kapak Cerrahisi (Mitral / Aort Replasmanı) Yapılan Hastanın Hemşirelik Bakımı',
    shortTitle: '15. Hafta · Kalp Kapak Cerrahisi',
    subtitle:
      'Stenoz vs. yetmezlik hemodinamisi, Mekanik vs. Biyoprotez kapak, pre-op diş/endokardit taraması ve Warfarin köprüleme, post-op geçici epikardiyal pacemaker mikroşok güvenliği, kapak klik sesi/tamponad izlemi, hedef INR (2.5–3.5) ve ömür boyu endokardit profilaksisi.',
    examPeriod: 'final',
    weekLabel: '15. Hafta · 24.12.2026 · Ön Hazırlık',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji · KVC · Final',
    readTimeMinutes: 11,
    seminarPrep: {
      weekNumber: 15,
      dateLabel: '24.12.2026',
      instructor: 'Doç. Dr. Eda A. Kankaya',
      presenters: 'Heja ÖKTEN',
      seminarFocus:
        'Mitral/Aort Kapak Replasmanı (MVR/AVR) veya onarımı yapılan hastada mekanik vs. biyoprotez bakım farkları, KPB sonrası KVC yoğun bakım izlemi (CVP, K⁺, drenaj, geçici epikardiyal pacemaker güvenliği), ömür boyu Warfarin/INR eğitimi (K vitamini dengesi, YOAK yasağı) ve infektif endokardit profilaksisi.',
      mustWatchInPresentation: [
        'Hangi kapak (Mitral / Aort / Triküspit) ve hangi patoloji (Stenoz [darlık] mı, Regürjitasyon [yetmezlik] mi?) ile takılan protezin tipi (Mekanik mi, Biyoprotez mi?).',
        'Pre-op dönemde diş muayenesi / enfeksiyon odağı taraması ve kullanıyorsa Warfarin\'in kesilip Heparin/DMAH ile köprüleme süreci.',
        'Post-op geçici epikardiyal pacemaker telleri: çıplak elle dokunmama (mikroşok → VF riski!), kuru eldiven ve tel uçlarının izolasyonu.',
        'Mekanik kapakta düzenli metalik "klik" sesinin dinlenmesi (klik sesinin kaybolması/boğuklaşması = protez kapak trombozu alarmı!).',
        'Hedef INR değeri (Mitral mekanik 2.5–3.5 · Aort mekanik 2.0–3.0), K vitamini içeren yeşil yapraklı besinlerin tamamen yasaklanmayıp SABİT miktarda tüketilmesi ve Warfarin antidotu (K Vitamini + TDP/PCC).',
        'İnfektif endokardit profilaksisi (diş çekimi/diş eti kanatan dental işlemlerden 30–60 dk önce antibiyotik) ve Sternum 5K taburculuk kuralları.'
      ],
      expectedCaseDrugs: [
        'Warfarin Sodyum (Coumadin — mekanik kapakta ÖMÜR BOYU; YOAK/NOAC kontrendikedir!)',
        'Heparin (IV) veya Enoksaparin (Clexane SC — INR terapötik aralığa ulaşana dek köprüleme)',
        'Furosemid (Lasix — volüm yüklenmesi/akciğer ödemi kontrolü; K⁺ takibi şart!)',
        'Metoprolol (Beloc) / Amiodaron (Cordarone — post-op atriyal fibrilasyon/hız kontrolü)',
        'Potasyum Klorür (KCl replasmanı — KVC\'de hedef K⁺ 4.0–4.5 mEq/L)',
        'Amoksisilin (dental işlemler öncesi infektif endokardit profilaksisi) ve Sefazolin (cerrahi profilaksi)'
      ],
      assessmentScales: [
        'NYHA (New York Kalp Cemiyeti) Fonksiyonel Sınıf I–IV',
        'CHA₂DS₂-VASc (İnme/Emboli) ve HAS-BLED (Kanama Riski) Skorları',
        'INR Terapötik İzlem Takvimi',
        'Beck Triadı / Kardiyak Tamponad Değerlendirmesi',
        'VAS Ağrı, Braden ve İtaki Düşme Riski Ölçekleri',
        'GKS & Post-KPB Nörolojik/Deliryum (CAM-ICU) Değerlendirmesi'
      ],
      likelyInstructorQuestions: [
        {
          question:
            'Doç. Dr. Eda A. Kankaya derste sorabilir: "Mekanik kalp kapağı takılan hasta \'Ben artık yeni nesil kan sulandırıcı (Rivaroksaban/Apiksaban) içsem, her ay INR baktırmasam olur mu?\' diye soruyor. Nasıl yanıtlarsınız?"',
          modelAnswer:
            'KESİNLİKLE HAYIR! Mekanik kalp kapaklarında yeni nesil oral antikoagülanlar (YOAK/NOAC: Rivaroksaban, Apiksaban, Dabigatran, Edoksaban) yapılan klinik çalışmalarda hem kapak trombozu hem kanama oranlarını artırdığı için KESİN KONTRENDİKEDİR. Mekanik kapakta tek geçerli ve yaşam boyu zorunlu oral antikoagülan Warfarin (Coumadin)\'dir ve düzenli INR izlemi şarttır.'
        },
        {
          question:
            '"Kapak cerrahisi sonrası göğsünde geçici epikardiyal pacemaker telleri bulunan hastaya dokunurken hangi güvenlik kuralı hayat kurtarır?"',
          modelAnswer:
            'Mikroşok önleme kuralı! Epikardiyal teller doğrudan miyokarda bağlı olduğu için çok küçük (mikroamper) kaçak elektrik akımları bile doğrudan Ventriküler Fibrilasyon (VF) tetikleyebilir. Tel uçlarına ASLA çıplak elle dokunulmaz (her zaman kuru eldiven giyilir), kullanılmayan uçlar plastik kapak veya lastik eldiven parmağıyla izole edilip göğse bantlanır ve yatak çevresindeki elektrikli cihazların topraklaması kontrol edilir.'
        },
        {
          question:
            '"Warfarin kullanan hastaya ıspanak, brokoli, maydanoz gibi yeşil yapraklı sebzeleri tamamen yasaklamalı mıyız?"',
          modelAnswer:
            'Hayır, tamamen yasaklanmaz! K vitamini Warfarin\'in etkisini azaltıp INR\'yi düşürür (kapak pıhtısı riski!); ancak yeşil yapraklı sebzeler tamamen kesilirse bu kez hastanın dengesi bozulup INR aşırı yükselebilir. Doğru kanıta dayalı eğitim: K vitamininden zengin besinleri (ıspanak, brokoli, lahana, pazı, maydanoz, marul, yeşil çay) aşırıya kaçmadan her hafta SABİT ve TUTARLI miktarda tüketmektir.'
        },
        {
          question:
            '"Mekanik mitral kapaklı hastada 2 ay sonra normalde duyulan metalik \'klik\' sesi kayboldu, nefes darlığı başladı ve INR 1.3 ölçüldü. Ne gelişmiştir?"',
          modelAnswer:
            'Subterapötik INR (<2.0) nedeniyle PROTEZ KAPAK TROMBOZU gelişmiştir! Mekanik kapak yaprakçıkları pıhtı nedeniyle açılıp kapanamaz; metalik klik sesi kaybolur/boğuklaşır ve akut akciğer ödemi, kardiyojenik şok veya sistemik emboli (inme) gelişir. Acil O₂ + monitörizasyon + transözofageal ekokardiyografi (TEE) + IV Heparin ve acil trombolitik/cerrahi hazırlığı gerekir.'
        }
      ]
    },
    learningObjectives: [
      'Kapak darlığı (stenoz) ile yetmezliği (regürjitasyon) arasındaki hemodinamik farkları ve Mekanik vs. Biyoprotez kapak seçimini karşılaştırabilmek.',
      'Preoperatif enfeksiyon odağı (diş/diş eti) taraması ve Warfarin→Heparin/DMAH köprüleme protokolünü açıklayabilmek.',
      'Postoperatif KVC yoğun bakım izlemini (CVP, K⁺, drenaj/tamponad, geçici epikardiyal pacemaker mikroşok güvenliği ve mekanik klik sesi) yönetebilmek.',
      'Mekanik kapak hastasına hedef INR, K vitamini diyeti, kanama alarmı, YOAK yasağı ve infektif endokardit profilaksisi eğitimini verebilmek.'
    ],
    sections: [
      {
        id: 'sec-kapak-hemodinami-secim',
        title: '1. Kapak Patolojileri, Pre-op Hazırlık ve Mekanik vs. Biyoprotez Seçimi',
        summary:
          'Kalp kapakları daraldığında (stenoz) kalp boşluğu yüksek basınç yüküne karşı çalışır; tam kapanamadığında (yetmezlik/regürjitasyon) kan geriye kaçarak hacim yüklenmesi ve kalp yetmezliği oluşturur. Onarım (valvüloplasti) uygun değilse mekanik veya biyoprotez kapak replasmanı (veya yüksek riskli aort darlığında kateterle TAVI) uygulanır.',
        keyPoints: [
          'Pre-op Enfeksiyon Odağı Taraması (Hayati Kural!): Protez kapak üzerinde gelişen infektif endokarditin mortalitesi çok yüksektir. Elektif kapak cerrahisi öncesi mutlaka diş hekimi muayenesi yapılır; çürük dişler, diş eti apsesi, sinüzit ve idrar yolu enfeksiyonları tamamen tedavi edilmeden ameliyata alınmaz.',
          'Pre-op Antikoagülan Köprüleme: Hasta zaten Warfarin kullanıyorsa ameliyattan 3–5 gün önce kesilir; yüksek emboli riski (AF, eski mekanik kapak) varsa INR <1.5 olana kadar IV Heparin veya SC DMAH ile köprüleme yapılır.'
        ],
        comparisonTable: {
          title: 'Mekanik Kalp Kapağı ve Biyoprotez (Doku) Kapak Karşılaştırması',
          headers: ['Özellik', 'Mekanik Kapak (Karbon / Metal)', 'Biyoprotez / Doku Kapağı (Sığır / Domuz)'],
          rows: [
            ['Dayanıklılık', 'Çok uzun ömürlü (20–30+ yıl); genç hastalarda (<60–65 yaş) tercih edilir.', 'Kısıtlı ömür (10–15 yıl; yapısal dejenerasyon/kalsifikasyon); >65 yaş veya gebelik planlayanda tercih edilir.'],
            ['Antikoagülasyon', 'ÖMÜR BOYU Warfarin (Coumadin) ZORUNLU! (YOAK/NOAC kontrendikedir!)', 'İlk 3 ay antikoagülan/antiagregan; sinüs ritmindeyse ömür boyu Warfarin gerekmez.'],
            ['Hedef INR', 'Mitral mekanik: 2.5 – 3.5 · Aort mekanik: 2.0 – 3.0', 'Sinüs ritminde uzun dönem yüksek INR gerekmez.'],
            ['Oskültasyon & Risk', 'Metalik "klik" sesi duyulur; tromboemboli ve kanama riski yüksektir.', 'Sessiz çalışır; tromboz/kanama riski düşük ancak re-operasyon riski yüksektir.']
          ]
        }
      },
      {
        id: 'sec-kapak-postop-kvc',
        title: '2. Postoperatif KVC İzlemi ve Geçici Epikardiyal Pacemaker Güvenliği',
        summary:
          'Kapak cerrahisi kardiyopulmoner bypass (KPB) eşliğinde yapıldığından KABG ile benzer hemodinamik izlem gerektirir; ek olarak kapak halkasının AV düğüme komşuluğu nedeniyle iletim blokları ve aritmiler çok daha sıktır.',
        keyPoints: [
          'Geçici Epikardiyal Pacemaker Güvenliği (Mikroşok Önleme!): Kalp kasına doğrudan tutturulan geçici tel uçlarına ASLA çıplak elle dokunulmaz (kuru eldiven giyilir). Kullanılmayan tel uçları plastik koruyucu veya kuru eldiven parmağıyla izole edilip göğse bantlanır; pil seviyesi, hız (rate), enerji (mA) ve duyarlılık (sensitivity) ayarları her vardiyada kontrol edilir.',
          'Hemodinamik, Elektrolit ve Tamponad İzlemi: CVP (4–10 cmH₂O), saatlik idrar ≥30 ml/saat, serum K⁺ 4.0–4.5 mEq/L (hipokalemi aritmileri tetikler!) tutulur. Mediasten drenajı ilk saatlerde >100–200 ml/saat aktif kanama veya drenajın aniden durup Beck Triadı (hipotansiyon + yüksek CVP/boyun ven dolgunluğu + boğuk kalp sesleri) gelişmesi KARDİYAK TAMPONAD acilidir!',
          'Protez Kapak Sesi ve Nörolojik İzlem: Mekanik kapakta oskültasyonda düzenli metalik "klik" sesi doğrulanır. KPB ve kapak kireçlenmesi nedeniyle hava/kalsiyum/pıhtı embolisine bağlı inme riski yüksektir; sık GKS ve ekstremite motor gücü kontrol edilir.',
          'Sternotomi Koruması (Sternum 5K): 8–12 hafta >2–3 kg kaldırmama, yastıkla destekli öksürme, sternum korsesi, yataktan yan dönerek kalkma ve 6 hafta araç kullanmama.'
        ],
        clinicalNote:
          'Geçici epikardiyal pacemaker tellerinin izole edilmeden açık bırakılması veya ıslak/çıplak elle tutulması mikroşokla anında Ventriküler Fibrilasyona (VF) yol açabilir!'
      },
      {
        id: 'sec-kapak-warfarin-inr',
        title: '3. Ömür Boyu Warfarin (Coumadin), INR ve K Vitamini Eğitimi',
        summary:
          'Mekanik kapak hastalarının hayatta kalması ve inme/kanama yaşamaması, Warfarin dozunu doğru yönetmelerine ve ilaç/besin etkileşimlerini bilmelerine bağlıdır.',
        keyPoints: [
          'Doz ve İzlem Kuralları: İlaç her gün aynı saatte (tercihen akşam) alınır; doz unutulursa ertesi gün ASLA çift doz alınmaz. Taburculuk sonrası INR stabilleşene dek haftalık, sonra aylık kontrol edilir. Mekanik kapakta YOAK/NOAC (Rivaroksaban, Apiksaban, Dabigatran) KULLANILMAZ!',
          'K Vitamini Besin Dengesi: Ispanak, brokoli, lahana, pazı, maydanoz, marul, brüksel lahanası ve yeşil çay K vitamininden zengindir ve Warfarin\'in etkisini AZALTIP INR\'yi DÜŞÜRÜR (pıhtı riski!). Bu besinler tamamen yasaklanmaz, her hafta SABİT ve dengeli miktarda tüketilir.',
          'Kanama Önleme ve İlaç Etkileşimi: Yumuşak diş fırçası, elektrikli tıraş makinesi kullanılır; IM enjeksiyon, hekim onaysız Aspirin/NSAİİ, alkol ve bitkisel ürünler (sarımsak hapı, ginkgo biloba, ginseng, sarı kantaron) yasaktır. Diş eti/burun kanaması, kırmızı/çay rengi idrar (hematüri), siyah katran dışkı (melena), geniş morluklar veya ani şiddetli baş ağrısında acile başvurulur.',
          'Warfarin Antidotu: Hafif/orta yüksek INR\'de doz atlama veya oral/IV K Vitamini; yaşamı tehdit eden majör kanamada IV K Vitamini + Taze Donmuş Plazma (TDP) veya Protrombin Kompleks Konsantresi (PCC) uygulanır.'
        ]
      },
      {
        id: 'sec-kapak-endokardit',
        title: '4. İnfektif Endokardit Profilaksisi ve Yaşam Boyu Takip',
        summary:
          'Protez kalp kapağı taşıyan hastalar İnfektif Endokardit (IE) açısından en yüksek risk grubundadır; geçici bakteriyemi bile kapağa tutunarak ölümcül vejetasyonlar oluşturabilir.',
        keyPoints: [
          'Zorunlu Antibiyotik Profilaksisi: Diş çekimi, diş taşı temizliği, kanal tedavisi gibi diş etini kanatan tüm dental girişimlerden ve enfekte doku/solunum yolu işlemlerinden 30–60 dakika önce tek doz profilaktik antibiyotik (genellikle oral 2 g Amoksisilin; penisilin alerjisinde Klindamisin/Azitromisin) alınması zorunludur.',
          'Günlük Ağız Hijyeni: Profilaksiden bile önemli olan düzenli yumuşak fırçalama ve 6 ayda bir diş hekimi kontrolüdür; kronik diş eti kanaması günlük bakteriyemi kaynağıdır.',
          'Tıbbi Uyarı Kartı ve Endokardit Alarmı: Hasta üzerinde kapak modeli, seri numarası ve Warfarin bilgisini taşıyan tıbbi kartı daima yanında bulundurur. Açıklanamayan >3–5 gün süren ateş, üşüme-titreme, gece terlemesi, halsizlik veya yeni üfürümde kendi başına antibiyotik almadan (kan kültürünü bozar!) derhal kardiyolojiye başvurur.'
        ]
      }
    ],
    criticalNumbers: [
      { label: 'Mitral Mekanik Hedef INR', value: '2.5 – 3.5', note: '<2.0 kapak trombozu; >4.0 majör kanama riski.' },
      { label: 'Aort Mekanik Hedef INR', value: '2.0 – 3.0', note: 'Yüksek akım hızı nedeniyle mitralden hafif düşük hedef.' },
      { label: 'KVC Hedef Serum K⁺', value: '4.0 – 4.5 mEq/L', note: 'Kapak cerrahisi sonrası AF ve ventriküler aritmi önlemi.' },
      { label: 'Endokardit Profilaksisi', value: 'İşlemden 30–60 dk önce', note: 'Diş eti kanatan tüm dental girişimlerde zorunlu (örn. 2 g Amoksisilin).' },
      { label: 'Warfarin Antidotu', value: 'K Vitamini + TDP / PCC', note: 'Majör kanamada hızlı faktör replasmanı (TDP/PCC) gerekir.' }
    ],
    nandaCarePlans: [
      {
        diagnosis: 'Kardiyak Debide Azalma ve Aritmi Riski',
        etiology: 'Kapak replasmanı sonrası miyokardiyal ödem, iletim yolu (AV düğüm) irritasyonu, KPB etkisi veya tamponad.',
        expectedOutcome: 'Stabil sinüs ritmi/etkili pacing, MAP ≥65 mmHg, saatlik idrar ≥30 ml/saat ve normal mekanik kapak sesi.',
        interventions: [
          'Sürekli EKG monitörizasyonu yapılır; AV blok/bradikardide geçici epikardiyal pacemaker kuru eldivenle yönetilir.',
          'CVP, kan basıncı, saatlik idrar, serum K⁺/Mg⁺⁺ ve mediasten drenajı izlenir (Beck triadı kontrolü).',
          'Mekanik kapağın düzenli "klik" sesi her vardiyada dinlenir; sesin kaybolmasında acil bildirim yapılır.'
        ]
      },
      {
        diagnosis: 'Kanama, Tromboemboli ve İnfektif Endokardit Riski',
        etiology: 'Mekanik kalp kapağı varlığı, ömür boyu Warfarin tedavisi ve bakteriyemiye yatkınlık.',
        expectedOutcome: 'INR değerinin terapötik aralıkta (2.5–3.5) seyretmesi, kanama/emboli veya endokardit gelişmemesi.',
        interventions: [
          'Warfarin günlük aynı saatte alım, K vitamini sabit diyet, YOAK yasağı ve kanama belirtileri (hematüri, melena, epistaksis) öğretilir.',
          'Diş eti kanatan tüm dental işlemlerden 30–60 dk önce endokardit profilaksisi ve kapak uyarı kartı taşıma eğitimi verilir.',
          'Açıklanamayan ateşte hekim önerisi olmadan antibiyotik başlamaması (kan kültürü gerekliliği) vurgulanır.'
        ]
      }
    ],
    emergencies: [
      {
        name: 'Protez Kapak Trombozu',
        earlySigns: 'Mekanik kapağın normal "klik" sesinin kaybolması/boğuklaşması, ani dispne, ortopne, çarpıntı ve düşük INR (<2.0).',
        lateSigns: 'Akut akciğer ödemi, kardiyojenik şok veya sistemik arteriyel emboli (inme).',
        immediateIntervention:
          'Derhal kardiyoloji/KVC ekibine bildirilir, yüksek akımlı O₂ ve monitörizasyon başlanır, acil TEE (ekokardiyografi), IV Heparin ve trombolitik/acil cerrahi hazırlanır.'
      },
      {
        name: 'Warfarin Doz Aşımı / Majör Kanama',
        earlySigns: 'INR >4.5–5.0, hematüri, melena, hematemez, durmayan burun/diş eti kanaması veya ani baş ağrısı/bilinç değişikliği (intrakraniyal kanama!).',
        immediateIntervention:
          'Warfarin hemen kesilir, yaşam bulguları/Hb/INR izlenir, hekim istemiyle IV K Vitamini ve aktif majör kanamada Taze Donmuş Plazma (TDP) veya PCC uygulanır.'
      },
      {
        name: 'Kardiyak Tamponad (Erken Post-Op)',
        earlySigns: 'Mediasten drenajının aniden durması veya aşırı kanama ardından Beck Triadı (hipotansiyon + boyun ven dolgunluğu/yüksek CVP + boğuk kalp sesleri) ve nabız basıncında daralma.',
        immediateIntervention:
          'Dren pıhtısı kontrol edilir (sağma yapılmaz!), IV sıvı/inotrop desteği sağlanır ve acil sternotomi revizyonu / perikardiyosentez için KVC ekibi çağrılır.'
      }
    ],
    examTips: [
      'Mekanik kapak 4 değişmez sınav maddesi: (1) Ömür boyu Warfarin (YOAK kontrendike!), (2) Hedef INR (Mitral 2.5–3.5, Aort 2.0–3.0), (3) K vitamini yeşil sebzeler INR\'yi düşürür — sabit tüket, (4) Dental işlem öncesi endokardit profilaksisi!',
      'Geçici epikardiyal pacemaker tellerine asla çıplak elle dokunulmaz (mikroşok → Ventriküler Fibrilasyon).',
      'Mekanik kapakta "klik" sesinin kaybolması = Protez kapak trombozu acilidir!'
    ],
    quickCheck: {
      prompt: 'Mekanik mitral kapak replasmanı sonrası taburculuk eğitiminde aşağıdakilerden hangisi DOĞRUDUR?',
      options: [
        'Ispanak, brokoli ve maydanoz gibi K vitamini zengin besinler INR\'yi tehlikeli biçimde yükseltir',
        'Hedef INR 2.5–3.5 aralığındadır; Warfarin ömür boyu kullanılır ve diş çekimi öncesi endokardit profilaksisi gerekir',
        'INR takibi zor geliyorsa Warfarin yerine yeni nesil oral antikoagülan (Rivaroksaban) başlanabilir',
        'Açıklanamayan ateş olursa doktora gitmeden önce evde hazır antibiyotik içilmelidir'
      ],
      correctIndex: 1,
      rationale:
        'Mekanik mitral kapakta ömür boyu Warfarin kullanılır (hedef INR 2.5–3.5; YOAK kontrendikedir). K vitamini INR\'yi düşürür (yükseltmez). Dental işlemler öncesi endokardit profilaksisi zorunludur ve ateş halinde kan kültürü alınmadan antibiyotik başlanmaz.'
    }
  }
];
