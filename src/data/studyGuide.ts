import { CategoryId } from '../types/exam';

export interface ClassicDiagnosisTemplate {
  id: string;
  diagnosisTitle: string;
  whenAsked: string;
  targetOutcome: string;
  mustWriteSentences: string[];
  criticalNumbers: string[];
  commonMistakeToAvoid: string;
}

export interface CategoryTopicStudyGuide {
  id: string;
  categoryId: CategoryId;
  categoryName: string;
  title: string;
  subtitle: string;
  pathophysiologyAndConcept: string[];
  preOpGoldenRules: string[];
  postOpNursingCare: string[];
  redFlagsAndEmergencies: {
    complication: string;
    signs: string;
    immediateAction: string;
  }[];
  classicExamBlueprint: {
    questionPattern: string;
    howToAnswerStepByStep: string[];
  }[];
  mnemonics: {
    code: string;
    meaning: string;
    details: string[];
  }[];
}

export interface CriticalNumberReference {
  id: string;
  categoryId: CategoryId | 'genel_ilke';
  categoryLabel: string;
  parameter: string;
  normalOrTargetValue: string;
  criticalOrDangerLimit: string;
  examNote: string;
}

export const CLASSIC_EXAM_5_AXIS_FORMULA = [
  {
    step: '01',
    title: 'Pozisyon ve Fiziksel Güvenlik (1–2 Puan)',
    description:
      'Klasik sorularda ilk maddeye mutlaka hastanın yatış pozisyonunu ve anatomik koruma kuralını yazın.',
    examples: [
      'KİBA / Kraniyotomi / Tiroidektomi / Göğüs Cerrahisi / CABG → Baş 30–45° yükseltilir (Semi-Fowler), boyun nötral orta hatta tutulur.',
      'Kalça Protezi → Bacaklar abduksiyonda (arada abduksiyon yastığı), kalça fleksiyonu < 90°.',
      'Spinal / Vertebra Cerrahisi → Omurga ekseni bozulmadan kütük çevirme (log-rolling) tekniği.',
      'Eviserasyon → Dizler fleksiyonda düşük Fowler pozisyonu (karın içi basıncı azaltmak için).',
      'Kompartman Sendromu → Ekstremite kalp seviyesinde tutulur (kesinlikle kalp seviyesinin üzerine kaldırılmaz!).'
    ]
  },
  {
    step: '02',
    title: 'Yaşam Bulguları ve Özel Klinik İzlem (1–2 Puan)',
    description:
      'Yalnızca "yaşam bulguları izlenir" yazmak rubrikte eksik puan aldırır; o cerrahiye özgü spesifik bulguyu parantez içinde belirtin.',
    examples: [
      'Kardiyoloji / CABG → EKG ritim-ST segment analizi, CVP (4–10 cmH₂O), saatlik idrar (> 30 ml/saat / ≥ 0.5 ml/kg/saat).',
      'Nöroşirürji → Glaskow Koma Skalası (GKS), pupilla çapı/ışık refleksi (anizokori) ve Cushing Triadı (hipertansiyon + bradikardi + düzensiz solunum).',
      'Ortopedi / Alçı → 6P Nörovasküler izlem (Ağrı, Parestezi, Solukluk, Paralizi, Nabızsızlık, Soğukluk) ve kapiller dolum (< 2–3 sn).',
      'Tiroidektomi → Ses kısıklığı (laringeal sinir), yutkunma sıklığı/boyun çevresi (hematom), Chvostek ve Trousseau bulguları (hipokalsemi).'
    ]
  },
  {
    step: '03',
    title: 'Drenaj, Tüp, Kateter ve Sıvı Dengesi Sınırları (1–2 Puan)',
    description:
      'Rubrik anahtarlarında drenajın miktarı, rengi ve tehlike sınırı ayrı puan kalemidir. Mutlaka saatlik mililitre sınırını yazın.',
    examples: [
      'Göğüs Tüpü → Su altı drenaj şişesi göğüs seviyesinden 60–100 cm aşağıda tutulur, tidaling (osilasyon) ve hava kaçağı izlenir, saatlik > 100–150 ml kırmızı drenaj kanama (hemoraji) göstergesidir.',
      'TUR-P İrrigasyonu → 3 yollu Foley kateterden açık pembe drenaj hedeflenir; verilen irrigasyon sıvısı çıkan toplam sıvıdan çıkarılarak gerçek idrar hesaplanır.',
      'Kolostomi / İleostomi → Stoma parlak kırmızı-pembe ve nemli olmalı; adaptör stoma çapından 2–3 mm geniş kesilir, torba 1/3–1/2 dolunca boşaltılır.'
    ]
  },
  {
    step: '04',
    title: 'İlaç, Beslenme ve Solunum / Egzersiz Uygulamaları (1–2 Puan)',
    description:
      'Ameliyat öncesi/sonrası ilaç kesilme süreleri, spesifik antidotlar ve egzersizler her sınavda en az 2 soruda puan getirir.',
    examples: [
      'Solunum → Saat başı 10 kez derin solunum, öksürme (insizyon yeri küçük yastıkla desteklenerek) ve insentif spirometre (triflo) kullanımı.',
      'Antikoagülan / Antiagregan → Aspirin/Plavix 5–7 gün önce, Warfarin 3–5 gün önce kesilir; DMAH (Enoksaparin/Clexane) köprülemesi yapılır, son doz ameliyattan 12 saat önce verilir.',
      'Diyet → Dumping sendromunda az-sık (6 öğün), yemekle sıvı alınmaz (30–45 dk önce/sonra), karbonhidrat kısıtlanır; Warfarin kullananlarda K vitamini (yeşil yapraklılar) sabit/kısıtlı tutulur.'
    ]
  },
  {
    step: '05',
    title: 'Yatak Başı Acil Ekipman ve Taburculuk Kırmızı Bayrakları (1–2 Puan)',
    description:
      'Sorunun son maddesine yatak başında hazır bulundurulması gereken acil malzemeyi veya taburculuk kısıtlamasını eklemek cevabı tam puana tamamlar.',
    examples: [
      'Tiroidektomi Yatak Başı → Trakeostomi seti, aspiratör, oksijen ve IV %10 Kalsiyum Glukonat ampul hazır bulundurulur.',
      'Göğüs Tüpü Yatak Başı → 2 adet ucu korumalı klemp, steril vazelinli gazlı bez ve steril distile su / %0.9 NaCl bulundurulur.',
      'Sternotomi / Histerektomi Kısıtlaması → 6–8 hafta (sternotomide 8–12 hafta) > 2–3 kg ağırlık kaldırılmaz; histerektomide 6–8 hafta cinsel perhiz uygulanır.'
    ]
  }
];

export const CLASSIC_NANDA_TEMPLATES: ClassicDiagnosisTemplate[] = [
  {
    id: 'nanda-bilgi-eksikligi',
    diagnosisTitle: '1. "Bilgi Eksikliği" veya "Ameliyat Öncesi Hazırlık" Sorusu Geldiğinde',
    whenAsked:
      'Mitral kapak, CABG, Tiroidektomi, Kolostomi veya Ortopedi vakalarında "Ameliyat öncesi hazırlıkta yapılacak hemşirelik girişimlerini yazınız" sorulduğunda:',
    targetOutcome: 'Hastanın ameliyat öncesi fiziksel, yasal ve psikolojik hazırlığının eksiksiz tamamlanması.',
    mustWriteSentences: [
      'Açlık Süresi (ERAS Kuralı): Ameliyattan en az 6 saat önce katı gıdalar, 2 saat önce berrak sıvılar kesilerek NPO (oral alım stobu) sağlanır (bağırsak cerrahisinde hekim istemine göre 8–12 saat).',
      'Cilt ve Tüy Temizliği (CAEA Önleme): Ameliyat sabahı cerrahi bölgedeki tüyler kesinlikle jilet kullanılmadan, elektrikli makine (clipper) ile kısaltılır ve gece/sabah klorheksidinli antiseptik solüsyonla duş aldırılır.',
      'Solunum ve Egzersiz Eğitimi: Ameliyat sonrası atelektaziyi önlemek için derin solunum, insizyon yerini destekleyerek öksürme, insentif spirometre (triflo) ve yatak içi dönme/ayak bileği pompalama egzersizleri ameliyat öncesinde öğretilir ve uygulatılır.',
      'Yoğun Bakım ve Ekipman Bilgilendirmesi: Ameliyat sonrası uyanma ünitesi/yoğun bakımda karşılaşacağı endotrakeal tüp (konuşamayacağı ancak geçici olduğu), göğüs tüpü, idrar sondası, drenler ve monitör sesleri hakkında bilgi verilerek anksiyetesi azaltılır.',
      'Güvenli Cerrahi ve Kimlik Doğrulama: Aydınlatılmış onam kontrol edilir; takı, protez diş, lens, oje ve makyaj çıkarılır; cerrahi taraf işaretlemesi doğrulanır; profilaktik antibiyotik kesiden 30–60 dk önce uygulanır.'
    ],
    criticalNumbers: [
      '6 saat katı / 2 saat berrak sıvı açlığı',
      'Ameliyat sabahı elektrikli makine (clipper)',
      'Profilaktik antibiyotik: Kesiden 30–60 dk önce'
    ],
    commonMistakeToAvoid:
      '"Ameliyattan bir gece önce jiletle tıraş edilir" veya "24 saat aç bırakılır" yazmak güncel ERAS ve DSÖ kılavuzlarına aykırı olduğu için puan kırılmasına yol açar.'
  },
  {
    id: 'nanda-kanama-hipovolemi',
    diagnosisTitle: '2. "Kanama Riski" / "Sıvı Volüm Eksikliği" / "Kardiyak Debide Azalma" Sorulduğunda',
    whenAsked:
      'CABG, Aort Anevrizması, Tiroidektomi, Histerektomi, Ortopedi veya TUR-P sonrası kanama/şok/idrar azalması sorulduğunda:',
    targetOutcome: 'Hemodinamik stabilitenin korunması ve kanamanın erken saptanması.',
    mustWriteSentences: [
      'Yaşam Bulguları ve Şok İzlemi: Kan basıncı (hipotansiyon), nabız (taşikardi, filiform nabız), solunum sayısı ve kapiller dolum süresi (< 2 sn) ilk saatlerde 15 dakikada bir, stabil oldukça saatlik izlenir.',
      'Drenaj ve Pansuman Kontrolü: Göğüs tüpü veya cerrahi drenlerden gelen sıvının miktarı, rengi ve kıvamı saatlik kaydedilir (Göğüs tüpünden > 100–150 ml/saat parlak kırmızı drenaj veya 1–2 saatte bir pedi dolduran vajinal kanama aktif hemorajiyi gösterir).',
      'Gizli Kanama Kontrolü: Yalnızca pansumanın üst yüzeyine değil, yerçekimi etkisiyle kanın sızabileceği boyun arkası/ense (tiroidektomi), sırt/sakrum altı (abdominal/kalça cerrahisi) ve sıkboğaz/yutkunma hissi (tonsillektomi/tiroid) kontrol edilir.',
      'Saatlik İdrar Çıkışı ve CVP Takibi: Aldığı-çıkardığı (AÇT) sıvı dengesi ve saatlik idrar çıkışı (en az ≥ 30 ml/saat veya ≥ 0.5 ml/kg/saat) ile Santral Venöz Basınç (CVP: 4–10 cmH₂O) izlenir.',
      'Laboratuvar ve Transfüzyon Hazırlığı: Hemoglobin (Hb), Hematokrit (Hct), trombosit ve koagülasyon (INR, aPTT) değerleri izlenir; istemlenen IV kristalloid/kan ürünleri uygun protokolle uygulanır.'
    ],
    criticalNumbers: [
      'Saatlik idrar: ≥ 30 ml/saat (0.5 ml/kg/saat)',
      'Normal CVP: 4–10 cmH₂O (2–8 mmHg)',
      'Göğüs tüpü kanama uyarısı: > 100–150 ml/saat parlak kırmızı'
    ],
    commonMistakeToAvoid:
      'Sadece "pansuman kontrol edilir" yazıp bırakmayın; mutlaka "boyun arkası/yatak çarşafı sızıntı yönünden kontrol edilir" ve "saatlik drenaj miktarı kaydedilir" ifadelerini ekleyin.'
  },
  {
    id: 'nanda-enfeksiyon-riski',
    diagnosisTitle: '3. "Enfeksiyon Riski" (Cerrahi Alan, Göğüs Tüpü, Fiksatör, Kateter) Sorulduğunda',
    whenAsked:
      'Tüm cerrahi vakalarda yara yeri, sternotomi, eksternal fiksatör çivi dibi veya invaziv girişimlere bağlı enfeksiyon sorulduğunda:',
    targetOutcome: 'Cerrahi alan enfeksiyonunun (CAEA) ve sistemik sepsisin önlenmesi.',
    mustWriteSentences: [
      'Aseptik Teknik ve El Hijyeni: Tüm pansuman değişimleri, dren boşaltımları ve kateter bakımlarında cerrahi asepsi ilkelerine uyulur; işlem öncesi ve sonrası el hijyeni sağlanır.',
      'Lokal Enfeksiyon Bulguları (Celcius Bulguları): İnsizyon hattı ve kateter/çivi giriş yerleri kızarıklık (rubor), ısı artışı (kalor), şişlik/ödem (tumor), hassasiyet/ağrı (dolor) ve pürülan/kötü kokulu akıntı yönünden her vardiyada değerlendirilir.',
      'Sistemik ve Laboratuvar İzlemi: Vücut sıcaklığı (> 38°C ateş, özellikle post-op 3.–5. gün yara enfeksiyonu açısından), lökosit (WBC), CRP, prokalsitonin ve sedimantasyon değerleri takip edilir.',
      'Kapalı Drenaj Sistemlerinin Korunması: İdrar torbası mesane seviyesinin altında, göğüs drenaj şişesi göğüs seviyesinin altında tutulur; bağlantı yerlerinin ayrılması ve geriye sıvı kaçışı (reflü) önlenir.',
      'Beslenme ve Glisemik Kontrol: Yara iyileşmesini hızlandırmak için yüksek protein ve C vitamini içeren diyet desteklenir; diyabetik hastalarda kan şekeri < 180 mg/dL (normoglisemi) sınırında tutulur.'
    ],
    criticalNumbers: [
      'Ateş sınırı: > 38°C (İlk 48 saat: Atelektazi; 3–5. gün: İdrar yolu/Yara enfeksiyonu)',
      'Hedef perioperatif kan şekeri: < 180 mg/dL',
      'Normotermi: Vücut sıcaklığı > 36°C'
    ],
    commonMistakeToAvoid:
      'Eksternal fiksatör bakımında "tüm çiviler tek gazlı bezle silinir" veya "kabuklar koparılır" yazmayın; her çivi dibi AYRI steril gazlı bezle merkezden dışa silinir.'
  },
  {
    id: 'nanda-hava-yolu-solunum',
    diagnosisTitle: '4. "Etkisiz Solunum Örüntüsü" / "Gaz Değişiminde Bozulma" / "Hava Yolu Açıklığı" Sorulduğunda',
    whenAsked:
      'Göğüs cerrahisi (VATS/Torakotomi), Tiroidektomi, Üst abdominal cerrahi, CABG ve KİBA vakalarında:',
    targetOutcome: 'Hava yolu açıklığının sürdürülmesi, atelektazi ve hipokseminin önlenmesi.',
    mustWriteSentences: [
      'Pozisyonlama: Diyaframın aşağı inmesini kolaylaştırmak ve akciğer ekspansiyonunu artırmak için kontrendikasyon yoksa hastaya Semi-Fowler / Fowler (30–45°) pozisyonu verilir.',
      'Derin Solunum, Öksürme ve Spirometre: Uyanık olduğu her saat başı 10 kez derin solunum, insizyon bölgesini küçük bir yastıkla destekleyerek (splinting) öksürme ve insentif spirometre (triflo) egzersizi yaptırılır.',
      'Solunum Sesleri ve Oksijenizasyon İzlemi: Akciğer sesleri oskülte edilir (bazallerde solunum seslerinin azalması/ral/ronküs), solunum hızı/derinliği, SpO₂ (> %92–95; KOAH\'ta %88–92) ve arteriyel kan gazı (PaO₂, PaCO₂, pH) takip edilir.',
      'Etkin Analjezi ve Mobilizasyon: Ağrı nedeniyle yüzeyel solunumu (hipoventilasyonu) önlemek için solunum egzersizlerinden 30 dk önce analjezik uygulanır ve hasta en erken dönemde mobilize edilir.',
      'Sekresyon Yönetimi: Sekresyonların yumuşaması için yeterli hidrasyon ve nemlendirilmiş oksijen sağlanır; gerekirse mukolitik (Asist/NAC) ve bronkodilatör nebül tedavisi uygulanır.'
    ],
    criticalNumbers: [
      'Baş açısı: 30–45° Semi-Fowler',
      'Spirometre / Derin solunum: Saat başı 10 kez',
      'Hedef SpO₂: ≥ %94 (KOAH hastasında %88–92)'
    ],
    commonMistakeToAvoid:
      'Göğüs veya karın cerrahisinde ağrı kesici vermeden öksürme egzersizi yaptırmak hastanın ağrısını artırıp solunumunu yüzeyelleştirir; mutlaka "egzersiz öncesi analjezi sağlanır ve kesi yeri yastıkla desteklenir" yazın.'
  },
  {
    id: 'nanda-dvt-tromboemboli',
    diagnosisTitle: '5. "Periferik Doku Perfüzyonunda Bozulma" / "DVT ve Pulmoner Emboli Riski" Sorulduğunda',
    whenAsked:
      'Ortopedi (Kalça protezi, kırıklar), Pelvik/Jinekolojik cerrahi (Histerektomi), Uzun süren abdominal ve kardiyovasküler cerrahilerde:',
    targetOutcome: 'Venöz stazın önlenmesi, DVT ve pulmoner embolinin engellenmesi.',
    mustWriteSentences: [
      'Erken Mobilizasyon ve Yatak İçi Egzersizler: Venöz dönüşü hızlandırmak için hasta en erken dönemde ayağa kaldırılır; yatak içinde saat başı aktif/pasif ROM ve ayak bileği pompalama (dorsifleksiyon-plantarfleksiyon) egzersizleri yaptırılır.',
      'Mekanik Profilaksi: Antiembolik bası (varis) çorabı (günde 1–2 kez 20–30 dk çıkarılıp cilt kontrolü yapılarak) veya aralıklı pnömatik kompresyon cihazı uygulanır.',
      'Farmakolojik Profilaksi: Hekim istemine göre düşük molekül ağırlıklı heparin (DMAH — Enoksaparin/Clexane) subkutan yolla (göbek çevresinden, hava kilidi tekniğiyle, ovuşturulmadan) uygulanır.',
      'Venöz Basıyı Artıran Durumların Önlenmesi: Diz altı yastık konulmaz (popliteal venlere bası yapmaması için), yatak içinde bacak bacak üstüne atması ve uzun süre bacaklarını sarkıtarak oturması engellenir.',
      'DVT ve Pulmoner Emboli Bulgularının İzlemi: Baldırda tek taraflı şişlik (çevre farkı), kızarıklık, ısı artışı, hassasiyet ve ani başlayan dispne, takipne, batıcı göğüs ağrısı, taşikardi (Pulmoner Emboli) yönünden hasta izlenir; DVT şüphesinde ekstremiteye kesinlikle masaj yapılmaz.'
    ],
    criticalNumbers: [
      'Clexane uygulama yeri: Göbek deliğinden en az 5 cm uzakta, subkutan 90° (veya zayıfta 45°)',
      'Varis çorabı cilt kontrolü: Günde 1–2 kez 20–30 dk çıkarılır'
    ],
    commonMistakeToAvoid:
      'Baldır ağrısı olan hastada "bacağa masaj yapılır" veya "diz altına yastık desteklenir" yazmak kesinlikle yanlıştır (trombüsü koparıp pulmoner emboliye yol açar).'
  },
  {
    id: 'nanda-akut-agri',
    diagnosisTitle: '6. "Akut Ağrı" Tanısı ve Multimodal Ağrı Yönetimi Sorulduğunda',
    whenAsked:
      'Kırık cerrahisi, Torakotomi, Abdominal cerrahi veya Ortopedi vakalarında ağrı yönetimi sorulduğunda:',
    targetOutcome: 'Ağrı skorunun (VAS/NRS) < 3 düzeyine indirilmesi ve konforun sağlanması.',
    mustWriteSentences: [
      'Kapsamlı Ağrı Değerlendirmesi (PQRST ve Ölçek): Ağrının yeri, şiddeti (VAS / NRS 0–10 ölçeği), niteliği, başlangıcı, artıran-azaltan faktörler ve ağrıya eşlik eden fizyolojik bulgular (taşikardi, hipertansiyon, terleme) değerlendirilir.',
      'Farmakolojik (Multimodal) Analjezi: Hekim istemine göre opioid (örn. Contramal/Tramadol), NSAİİ (örn. Arveles/Deksketoprofen) veya Parasetamol kombinasyonları ağrı şiddetlenmeden düzenli saatlerde uygulanır.',
      'Non-Farmakolojik Yöntemler: Pozisyon değişimi, ekstremite elevasyonu (ödemi azaltmak için), uygun vakada soğuk uygulama, dikkati başka yöne çekme, müzik dinletisi, gevşeme ve derin nefes egzersizleri uygulanır.',
      'Aktivite Öncesi Pre-emptif Analjezi: Pansuman değişimi, derin solunum/öksürme egzersizi veya mobilizasyondan 30 dakika önce analjezik yapılarak hastanın işleme katılımı artırılır.',
      'Tedavi Etkinliği ve Yan Etki İzlemi: İlaç uygulamasından 30–60 dakika sonra ağrı skoru yeniden değerlendirilir; opioid alanlarda solunum depresyonu (< 10–12/dk), sedasyon, bulantı ve konstipasyon; NSAİİ alanlarda GİS kanama/mide irritasyonu izlenir.'
    ],
    criticalNumbers: [
      'Hedef ağrı skoru (VAS/NRS): ≤ 3 / 10',
      'İlaç sonrası yeniden değerlendirme: IV sonrası 15–30 dk, Oral/IM sonrası 30–60 dk',
      'Opioid solunum depresyonu sınırı: Solunum < 10–12/dk (Antidot: Nalokson)'
    ],
    commonMistakeToAvoid:
      'Alçılı hastada "narkotik analjeziğe rağmen geçmeyen ve pasif germeyle artan ağrı" varsa daha yüksek doz ağrı kesici verilmez; bu KOMPARTMAN SENDROMU\'nun en erken bulgusudur, derhal alçı gevşetilir ve hekime haber verilir.'
  }
];

export const CATEGORY_TOPIC_GUIDES: CategoryTopicStudyGuide[] = [
  {
    id: 'guide-kardiyoloji',
    categoryId: 'kardiyoloji',
    categoryName: 'Kardiyoloji (Kalp ve Damar Cerrahisi)',
    title: 'Kalp Kapak Cerrahisi, CABG (Koroner Bypass), Anevrizma ve Damar Cerrahisi (PAH/ASO) Bakımı',
    subtitle:
      'Kardiyopulmoner Bypass (KPB), Mekanik Kapak Warfarin Eğitimi, Sternotomi Koruma, Renal/Aort Anevrizması (G.Ö. Taslak) ve PAH/ASO Bakımı',
    pathophysiologyAndConcept: [
      'Koroner Arter Bypass Greft (CABG): Tıkalı koroner arterin distaline İnternal Mammarian Arter (LİMA), Radial Arter veya Safen Ven kullanılarak yeni kan akımı sağlanmasıdır.',
      'Kardiyopulmoner Bypass (KPB / Kalp-Akciğer Makinesi): Ameliyat sırasında kalp durdurulurken (kardiyopleji - yüksek potasyumlu soğuk solüsyon) dolaşım ve oksijenasyonu üstlenir. KPB sonrası sistemik inflamatuar yanıt (SIRS), koagülopati/trombositopeni, hemodilüsyon, üçüncü boşluğa sıvı kaçışı, hipotermi ve böbrek hipoperfüzyonu gelişebilir.',
      'Kalp Kapak Replasmanı (15. Hafta Final): Mekanik kapaklar dayanıklıdır ancak tromboemboli riski nedeniyle ömür boyu Warfarin (Coumadin, hedef INR 2.5–3.5) kullanımı gerektirir; biyoprotez (doku) kapaklarda tromboemboli riski düşüktür ancak ömrü 10–15 yıldır.',
      'Aort ve Renal Arter Anevrizması (10. Hafta Final — Hasta G.Ö. Taslak): Damar duvarının normal çapının ≥ 1.5 katı genişlemesidir (AAA ≥ 5.0–5.5 cm, Renal Arter Anevrizması ≥ 2.0 cm veya Fibromüsküler Displazi + malign HT/darlık eşliğinde cerrahi endikasyon). En korkulan komplikasyonu rüptür ve hipovolemik şoktur.',
      'Periferik Arter Hastalığı (PAH / ASO & Buerger — 12. Hafta Final): Alt ekstremite arterlerinde daralma/tıkanmaya bağlı aralıklı topallama (intermittan klodikasyon), istirahat ağrısı ve kritik iskemi (ABI < 0.90 tanısal, ≤ 0.40 kritik iskemi). Arteriyel ülser ayak parmaklarında/laterallerde zımba deliği gibi derin-soluk; venöz ülser medial malleolde yüzeyel-ödemlidir.'
    ],
    preOpGoldenRules: [
      'İlaç Kesilme Süreleri: Antiagreganlar (Aspirin/Coraspin, Klopidogrel/Plavix) ameliyattan 5–7 gün önce kesilir; Warfarin (Coumadin) 3–5 gün önce kesilip INR < 1.5 olana dek DMAH (Clexane) köprülemesi yapılır. Beta-blokerler (Beloc) ve statinler ameliyat sabahı bir yudum suyla devam ettirilir.',
      'Enfeksiyon Odaklarının Taranması: Kalp kapak cerrahisi öncesinde infektif endokardit riskini önlemek için diş çürükleri, İYE ve cilt enfeksiyonları mutlaka tedavi edilmelidir.',
      'Klorheksidinli Duş ve Tüy Temizliği: Ameliyat gecesi ve sabahı klorheksidin glukonat ile tüm vücut duşu aldırılır; göğüs ve safen ven alınacak bacak tüyleri ameliyat sabahı elektrikli makine ile temizlenir.',
      'Anevrizma Rüptür & Renal Koruma (G.Ö. Taslak): Pre-op sistolik KB 100–120 mmHg sınırında tutulur, ıkınma/stres/ani hipertansiyon önlenir, üre/kreatinin/eGFR ve nefrotoksik ilaç/kontrast koruyucu önlemler (ADQI/POQI GRADE 1A) uygulanır.',
      'Preoperatif Eğitim: Yoğun bakımda entübe uyanacağı (el işaretleriyle iletişim kuracağı), göğüs/mediasten tüpleri, arteriyel kateter, CVP kateteri ve idrar sondası olacağı anlatılır; triflo ve yastıkla göğsü destekleyerek öksürme öğretilir.'
    ],
    postOpNursingCare: [
      'Hemodinamik ve Renal İzlem: Sürekli EKG (aritmi, AF, ST-T değişikliği), invaziv arteriyel kan basıncı, CVP (normali 4–10 cmH₂O) ve saatlik idrar çıkışı (≥ 30 ml/saat veya ≥ 0.5 ml/kg/saat) izlenir. CABG sonrası oligüri (< 30 ml/saat) nedenleri: hipovolemi/kanama, düşük kardiyak debi, KPB etkisi/renal vazokonstriksiyon veya sonda tıkanıklığıdır.',
      'Elektrolit (Özellikle Potasyum) Kontrolü: KPB ve diüretik (Lasix) kullanımına bağlı hipokalemi veya hiperkalemi ölümcül ventriküler aritmilere yol açar; serum K⁺ düzeyi 4.0–4.5 mEq/L aralığında sıkı tutulur.',
      'Mediasten ve Göğüs Tüpü İzlemi: Drenaj saatlik ölçülür; > 100–150 ml/saat parlak kırmızı drenaj cerrahi kanamayı gösterir. Drenajın aniden kesilmesi, CVP artışı, hipotansiyon ve kalp seslerinin derinden gelmesi (Beck Triadı) KARDİYAK TAMPONAD bulgusudur!',
      'Sternumu (Göğüs Kemiğini) Koruma İlkeleri: 8–12 hafta boyunca > 2–3 kg ağırlık kaldırılmaz, öksürürken göğüs küçük yastıkla desteklenir, sternal korse/yelek kullanılır, yataktan kalkarken kollarla destek alınmaz (önce yan dönülüp bacaklar sarkıtılır), ilk 6–8 hafta araç kullanılmaz, sırtüstü yatılır.',
      'Safen Ven Greft Yeri (Bacak) ve PAH/ASO Ayak Bakımı: Safen ven grefti alınan bacak otururken elevasyona alınır; ancak PAH/ASO ve Buerger hastalarında ekstremite kalp seviyesinin ÜZERİNE kaldırılmaz (hafif aşağı/nötral pozisyon, Buerger-Allen egzersizleri), sıcak su torbası/ısıtıcı KESİNLİKLE YASAKTIR (yanık/gangren) ve sigara kesinlikle bırakılır!',
      'Renal Anevrizma Cerrahisi (Hasta G.Ö. Taslak) Bakımı: Lateks alerjisine karşı latekssiz bakım, 28F batın dreni ve Hgb/Hct ile anastomoz kanaması izlemi, saatlik idrar/üre-kreatinin (renal tromboz/ABH), NG sonda + bağırsak sesleri (ileus takibi) ve yüksek düşme riski (İtaki 12) önlemleri uygulanır.',
      'Warfarin (Coumadin) ve Beslenme Eğitimi: Mekanik kapak hastalarında hedef INR 2.5–3.5\'tir. K vitamini (ıspanak, brokoli, lahana, maydanoz, marul gibi koyu yeşil yapraklı sebzeler) Warfarin etkisini azaltıp INR\'yi düşürür (pıhtı riski!); bu besinler aşırı tüketilmemeli ve günlük miktarı sabit tutulmalıdır. Yumuşak diş fırçası, elektrikli tıraş makinesi kullanılmalı; epistaksis, hematüri, melena ve ekimoz izlenmelidir.'
    ],
    redFlagsAndEmergencies: [
      {
        complication: 'Kardiyak Tamponad (Mediasten Tüpü Tıkanması / Perikardiyal Kanama)',
        signs:
          'Beck Triadı: Hipotansiyon, Juguler Venöz Dolgunluk (CVP artışı > 12–15 cmH₂O), Kalp seslerinin derinden/boğuk gelmesi + Mediasten tüpü drenajının aniden durması, taşikardi ve pulsus paradoksus.',
        immediateAction:
          'Derhal hekime haber verilir, tüpte kıvrılma/pıhtı tıkanıklığı kontrol edilir, acil perikardiyosentez veya re-sternotomi hazırlığı yapılır (Antikoagülan/kanama kontrolü).'
      },
      {
        complication: 'Aort / Renal Arter Anevrizması Rüptürü (Yırtılması)',
        signs:
          'Ani başlayan yırtılır tarzda şiddetli sırt, böğür veya karın ağrısı, hematüri (renal anevrizmada), şiddetli hipotansiyon, taşikardi, soğuk-nemli cilt (hipovolemik şok), karında pulsatil kitle ve Hct düşüşü.',
        immediateAction:
          'Acil cerrahiye alınır, geniş çaplı çift IV damar yolu açılır, kan hazırlığı yapılır; rüptür öncesi dönemde ise kan basıncı (sistolik 100–120 mmHg) sıkı kontrol altında tutulur.'
      },
      {
        complication: 'Aort / Periferik Damar Cerrahisi Sonrası Greft Tıkanıklığı, Endoleak ve Akut İskemi (6P)',
        signs:
          'Alt ekstremitede nabızların (femoral, popliteal, dorsalis pedis, tibialis posterior) Doppler ile kaybolması, solukluk, soğukluk, şiddetli ağrı (ilk 6 saat kritik!); oligüri/anüri (renal arter etkilenimi); parapleji (spinal kord iskemisi).',
        immediateAction:
          'Saatlik periferik nabız (el Doppleri ile), ekstremite rengi/ısısı, motor-duyu ve saatlik idrar izlemi yapılır; bacak ısıtılmaz/eleve edilmez, nabız kaybında acil cerrahi/embolektomi bildirimi yapılır.'
      }
    ],
    classicExamBlueprint: [
      {
        questionPattern:
          'Soru Kalıbı 1: "Mekanik kapak takılan hastaya taburculukta Warfarin (Coumadin) ve beslenme konusunda neler öğretirsiniz?"',
        howToAnswerStepByStep: [
          '1. İlacı her gün aynı saatte almasını, hedef INR değerinin 2.5–3.5 olduğunu ve düzenli INR kontrolü yaptırması gerektiğini belirtin.',
          '2. K vitamininden zengin koyu yeşil yapraklı sebzelerin (ıspanak, brokoli, lahana, maydanoz) Warfarin etkisini azalttığını, bu nedenle kısıtlanması/sabit miktarda tüketilmesi gerektiğini yazın.',
          '3. Kanama belirtilerini (diş eti/burun kanaması, idrarda kan, siyah dışkı/melena, ciltte morarma) izlemesini ve hekime başvurmasını yazın.',
          '4. Yumuşak diş fırçası ve elektrikli tıraş makinesi kullanmasını, IM enjeksiyondan ve NSAİİ/Aspirin gibi ilaçları hekime danışmadan almaktan kaçınmasını ekleyin.',
          '5. Diş çekimi veya cerrahi işlem öncesi mekanik kapağı olduğunu ve Warfarin kullandığını mutlaka bildirmesini (endokardit profilaksisi ve ilaç ayarı için) yazın.'
        ]
      },
      {
        questionPattern:
          'Soru Kalıbı 2: "CABG sonrası saatlik idrar çıkışının < 30 ml/saat olmasının 5 nedenini ve Miyokard Doku Perfüzyonu girişimlerini yazınız."',
        howToAnswerStepByStep: [
          '1. İdrar Azalma Nedenleri (5 Madde): (a) Hipovolemi / Cerrahi kanama, (b) Düşük kardiyak debi / Kalp yetmezliği / Hipotansiyon, (c) Kardiyopulmoner bypass (KPB) etkisi ve renal hipoperfüzyon (ABY), (d) Üriner kateterin kıvrılması veya pıhtı ile tıkanması, (e) Vazokonstriktör ilaçlar ve üçüncü boşluğa sıvı kaçışı.',
          '2. Miyokard Perfüzyonu Girişimleri (5 Madde): (a) Sürekli EKG ve ST-T segment/aritmi izlemi, (b) Göğüs ağrısının PQRST ile değerlendirilmesi, (c) Kardiyak belirteçlerin (Troponin, CK-MB) ve elektrolitlerin (K⁺, Mg²⁺) takibi, (d) Oksijen desteği ve Semi-Fowler pozisyonu ile miyokard O₂ tüketiminin azaltılması, (e) İnotrop/vazodilatatör (Nitrogliserin) infüzyonları ve AÇT/CVP takibi.'
        ]
      }
    ],
    mnemonics: [
      {
        code: 'BECK TRİADI',
        meaning: 'Kardiyak Tamponadın 3 Klasik Bulgusu',
        details: [
          '1. Hipotansiyon (Arteriyel kan basıncı düşüşü)',
          '2. Juguler Venöz Dolgunluk (CVP yükselmesi)',
          '3. Kalp seslerinin derinden / boğuk gelmesi (+ Mediasten tüpü drenajının aniden kesilmesi)'
        ]
      },
      {
        code: 'STERNUM 5K',
        meaning: 'Sternotomi Sonrası Sternumun Açılmasını Önleme Kuralları',
        details: [
          '1. Kucakla (Öksürürken göğsü küçük yastıkla destekle)',
          '2. Korse tak (Sternal yelek/korse kullan)',
          '3. Kaldırma (8–12 hafta > 2–3 kg ağırlık kaldırma)',
          '4. Kollarla dayanma (Yataktan kalkarken kollarından güç alma)',
          '5. Kemer/Direksiyon yasağı (İlk 6–8 hafta araba kullanma, sırtüstü yat)'
        ]
      }
    ]
  },
  {
    id: 'guide-noroloji',
    categoryId: 'noroloji',
    categoryName: 'Nöroloji (Beyin ve Sinir Cerrahisi)',
    title: 'İntrakraniyal Cerrahi (Kraniyotomi), KİBA Yönetimi ve Spinal Cerrahi Bakımı',
    subtitle:
      'Monro-Kellie Doktrini, Kafa İçi Basınç Artışı (KİBA) Önleme, Cushing Triadı, Glaskow Koma Skalası (GKS) ve Kütük Çevirme (Log-Rolling)',
    pathophysiologyAndConcept: [
      'Monro-Kellie Doktrini: Kafatası sert ve kapalı bir kutudur; içinde beyin dokusu (%80), kan (%10) ve BOS (%10) bulunur. Bunlardan biri arttığında (ödem, hematom, tümör) kafa içi basınç (Normal KİB: 5–15 mmHg) artar. KİB ≥ 20 mmHg olması acil müdahale gerektirir.',
      'Serebral Perfüzyon Basıncı (SPB): SPB = Ortalama Arter Basıncı (OAB) - Kafa İçi Basınç (KİB). Normal SPB 60–100 mmHg\'dir; < 50 mmHg beyin iskemisine yol açar.',
      'Hiperkapni (PaCO₂ artışı): Karbondioksit en güçlü serebral vazodilatatördür! Solunum depresyonu veya hipoventilasyon PaCO₂\'yi artırarak beyin damarlarını genişletir ve KİBA\'yı şiddetlendirir.'
    ],
    preOpGoldenRules: [
      'Bazal Nörolojik Değerlendirme: Ameliyat sonrası karşılaştırma yapabilmek için GKS skoru, pupilla çapı ve ışık refleksi, dört ekstremite kas gücü ve konuşma yeteneği ameliyat öncesinde kaydedilir.',
      'Kafa İçi Basıncı Artıran Uygulamalardan Kaçınma: Preoperatif dönemde ıkınma, lavman (KİB\'i artırır!), aşırı sıvı yüklemesi ve sedatif/opioid (solunumu baskılayıp nörolojik muayeneyi maskeler) kullanımından kaçınılır.',
      'Antiepileptik ve Ozmotik Diüretik Hazırlığı: Nöbet profilaksisi (Fenitoin / Levetirasetam) ve beyin ödemini azaltmak için kortikosteroid (Deksametazon) veya Mannitol (%20) isteme göre uygulanır.'
    ],
    postOpNursingCare: [
      'Baş ve Boyun Pozisyonu (En Önemli Rubrik Maddesi!): Serebral venöz dönüşü kolaylaştırmak için yatak başı 30–45° yükseltilir; baş ve boyun nötral orta hatta tutulur (boyun fleksiyonu, ekstansiyonu veya rotasyonu juguler venlere bası yaparak KİBA\'yı artırır). Kalça fleksiyonu > 90° yapılmaz.',
      'Supratentoryal vs. İnfratentoryal Pozisyon Farkı: Supratentoryal cerrahide baş 30° yükseltilir; İnfratentoryal (beyincik/beyin sapı) cerrahide beyin sapı basısını önlemek için baş düz (yastıksız) ve yan yatış pozisyonunda tutulur. Kraniyektomide (kemik flebi çıkarılmışsa) hasta ameliyat edilen tarafa yatırılmaz.',
      'Solunum ve Aspirasyon Kuralları: Hipoksi (PaO₂ < 60 mmHg) ve hiperkapni (PaCO₂ > 45 mmHg) önlenir. Aspirasyon KİB\'i artırdığı için rutin yapılmaz; gerektiğinde işlem öncesi ve sonrası %100 O₂ ile hiperoksijenizasyon sağlanır ve her aspirasyon 10–15 saniyeyi geçmez.',
      'Valsalva Manevrasının Önlenmesi: Öksürme, hapşırma, ıkınma ve yatak içinde nefes tutarak dönme KİB\'i hızla yükseltir; hastaya dışkı yumuşatıcı (laksatif) verilir ve yatak içinde dönerken nefesini dışarı vermesi söylenir.',
      'Spinal (Vertebra / Disk) Cerrahi Bakımı: Yatak düz tutulur, omurga ekseni bozulmadan en az 2 kişiyle kütük çevirme (log-rolling) tekniğiyle pozisyon verilir; alt ekstremite motor/duyu kontrolü, glob vezikale ve pansumanda berrak BOS sızıntısı (Halo belirtisi) izlenir.'
    ],
    redFlagsAndEmergencies: [
      {
        complication: 'Kafa İçi Basınç Artışı (KİBA) ve Beyin Herniasyonu',
        signs:
          'En erken bulgu: Bilinç düzeyinde (GKS) gerileme, huzursuzluk/konfüzyon. Geç bulgu (Cushing Triadı): Sistolik hipertansiyon (nabız basıncı genişlemesi) + Bradikardi + Düzensiz solunum (Cheyne-Stokes/Biot). Ayrıca fışkırır tarzda (projektil) kusma, şiddetli baş ağrısı ve tek taraflı dilate/ışığa yanıtsız pupilla (anizokori).',
        immediateAction:
          'Baş 30° nötral orta hatta alınır, hava yolu/oksijenizasyon sağlanır, hekim istemiyle %20 Mannitol (filtreli setle, kristalleşme kontrol edilerek ve saatlik idrar izlenerek) veya hipertonik salin uygulanır.'
      },
      {
        complication: 'BOS Fistülü / Rinore / Otore (Kafa Tabanı veya Dural Yırtık)',
        signs:
          'Burundan veya kulaktan berrak, su gibi sıvı gelmesi; gazlı bez üzerinde ortası kanlı çevresi sarımsı halka (Halo / Hedef tahtası belirtisi) ve sıvıda glukoz (Dextrostix) pozitifliği.',
        immediateAction:
          'Burun/kulak kesinlikle tamponlanmaz, hasta sümkürtülmez, nazogastrik sonda veya nazotrakeal aspirasyon ASLA uygulanmaz! Steril ped sadece akıntıyı emmesi için dışarıdan gevşekçe tutulur, baş yükseltilir.'
      },
      {
        complication: 'Diabetes İnsipidus (Hipofiz / Kafa İçi Cerrahi Sonrası ADH Eksikliği)',
        signs:
          'Saatlik > 200–250 ml çok açık renkli (su gibi) poliüri, idrar dansitesinin < 1005 olması, serum sodyumunun yükselmesi (hipernatremi) ve şiddetli susuzluk.',
        immediateAction:
          'Saatlik AÇT, idrar dansitesi ve serum sodyumu izlenir; hipovolemik şoku önlemek için sıvı replasmanı ve istemlenen Desmopressin (vazopressin) uygulanır.'
      }
    ],
    classicExamBlueprint: [
      {
        questionPattern:
          'Soru Kalıbı 1: "İntrakraniyal cerrahi sonrası KİBA\'yı önlemeye yönelik hemşirelik girişimlerini (6 madde) ve KİBA belirtilerini yazınız."',
        howToAnswerStepByStep: [
          '1. Pozisyon: Yatak başı 30–45° yükseltilir, baş ve boyun nötral orta hatta tutulur (juguler venöz dönüşü sağlamak için).',
          '2. Solunum: Hipoksi ve hiperkapni (serebral vazodilatasyon yapar) önlenir; aspirasyon süresi < 10–15 sn tutulur ve öncesinde %100 O₂ verilir.',
          '3. Valsalva Önleme: Ikınma, öksürme ve nefes tutma engellenir; konstipasyon için dışkı yumuşatıcı verilir, kalça fleksiyonu > 90° yapılmaz.',
          '4. Sıvı, Sıcaklık ve Çevre: Aşırı sıvı yüklenmesinden kaçınılır, hipertermi (beyin metabolizmasını artırır) önlenir, sakin/loş ortam sağlanarak nöbet ve ajitasyon engellenir.',
          '5. KİBA Belirtileri: En erken belirti bilinç düzeyi (GKS) değişimidir; baş ağrısı, fışkırır tarzda kusma, pupilla anizokorisi/ışık refleksi kaybı ve geç dönemde Cushing Triadı (Hipertansiyon + Bradikardi + Düzensiz solunum) görülür.'
        ]
      }
    ],
    mnemonics: [
      {
        code: 'CUSHING TRİADI',
        meaning: 'KİBA ve Beyin Sapı Basısının 3 Geç Bulgusu (Şokun Tam Tersi!)',
        details: [
          '1. Sistolik Hipertansiyon ve Genişlemiş Nabız Basıncı (Hipovolemik şokta ise hipotansiyon vardır!)',
          '2. Bradikardi (Hipovolemik şokta ise taşikardi vardır!)',
          '3. Düzensiz Solunum (Cheyne-Stokes veya Biot solunumu)'
        ]
      },
      {
        code: 'GKS 4-5-6',
        meaning: 'Glaskow Koma Skalası Puan Dağılımı (Min: 3, Maks: 15, ≤ 8: Koma/Entübasyon)',
        details: [
          'Göz Açma (4 Puan): Spontan (4), Sözlü uyaranla (3), Ağrılı uyaranla (2), Yanıt yok (1)',
          'Sözel Yanıt (5 Puan): Oryante (5), Konfüze (4), Uygunsuz kelimeler (3), Anlamsız sesler (2), Yanıt yok (1)',
          'Motor Yanıt (6 Puan): Emirlere uyuyor (6), Ağrıyı lokalize ediyor (5), Ağrıdan çekiyor (4), Dekortike fleksiyon (3), Deserebre ekstansiyon (2), Yanıt yok (1)'
        ]
      }
    ]
  },
  {
    id: 'guide-ortopedi',
    categoryId: 'ortopedi',
    categoryName: 'Ortopedi ve Travmatoloji',
    title: 'Kalça & Diz Protezi, Ampütasyon (O.K.), Skolyoz, Kırık/Alçı, Kompartman ve Yağ Embolisi',
    subtitle:
      'TKP/TDP Kuralları, Ampütasyon Güdük & Fantom Bakımı (Final), Skolyoz/Log-Rolling (Final), 6P Nörovasküler Değerlendirme ve S.S. Çoklu Travma Vakası',
    pathophysiologyAndConcept: [
      'Kırık İyileşme Evreleri (4 Evre): 1. Hematom (İnflamasyon - ilk 24–72 saat) → 2. Fibrokartilajinöz (Yumuşak/Granülasyon) Kallus (3. gün – 2. hafta) → 3. Kemik (Sert/Ossifikasyon) Kallus (3.–6. hafta) → 4. Remodeling (Yeniden Şekillenme - aylar/yıllar).',
      'Kompartman Sendromu: Kapalı kas fasyası içinde ödem/kanama veya sıkı alçıya bağlı doku basıncının artarak kapiller perfüzyonu bozmasıdır. Müdahale edilmezse 4–8 saat içinde geri dönüşümsüz kas-sinir nekrozu (Volkmann iskemik kontraktürü) gelişir.',
      'Yağ Embolisi Sendromu (FES): Uzun kemik (femur, tibia) ve pelvis kırıkları veya kalça protezi sonrası kemik iliğindeki yağ globüllerinin dolaşıma katılıp akciğer, beyin ve cilt kapillerlerini tıkamasıdır (ilk 24–72 saatte gelişir).',
      'Ampütasyon & Güdük İyileşmesi (9. Hafta Final — Hasta O.K.): İskelet kasının sıcak iskemi sınırı 4–6 saattir; MESS ≥ 7 puan (O.K.\'de 9) ampütasyon gerektirir; seviyenin iyileşmesi için TcPO₂ ≥ 40 mmHg olmalıdır. Fantom ekstremite ağrısı psikolojik değil gerçek nörolojik/kortikal yeniden yapılanmaya bağlıdır.',
      'Total Diz Protezi (13. Hafta Final) & Skolyoz / Omurga Cerrahisi (14. Hafta Final): TDP\'de hedef 0° tam ekstansiyon ve ≥ 90–110° fleksiyondur (diz altı yastık fleksiyon kontraktürü yaptığı için YASAKTIR). Skolyozda Cobb açısı ≥ 40–45° cerrahi (Posterior Spinal Enstrümantasyon + füzyon) endikasyonudur.'
    ],
    preOpGoldenRules: [
      'Erken İmmobilizasyon ve Traksiyon İlkeleri: Kırık uçlarının damar/sinir yaralanması ve yağ embolisi yapmasını önlemek için kırık hattının alt ve üst eklemini içine alacak şekilde atelleme yapılır. Traksiyonda ağırlıklar asla yere değmemeli, serbest sallanmalı ve hekim izni olmadan kaldırılmamalıdır.',
      'Nörovasküler Bazal Kayıt: Ameliyat veya alçı/redüksiyon öncesi ve hemen sonrasında ekstremitenin 6P nörovasküler durumu ve kapiller dolumu karşılaştırmalı olarak değerlendirilir (TDP\'de ortak peroneal sinir / ayak bileği dorsifleksiyonu ayrıca kontrol edilir).',
      'DVT ve Enfeksiyon Profilaksisi: Ortopedik cerrahi (özellikle kalça/diz protezi ve pelvis kırıkları) en yüksek DVT riskli cerrahidir; DMAH (Clexane/Oksapar) ve profilaktik antibiyotik (Sefazolin/Cezol) uygulanır; protez öncesi diş/idrar enfeksiyon odakları mutlaka temizlenir.'
    ],
    postOpNursingCare: [
      'Kalça Protezi (TKP — 11. Hafta Final) Çıkığını (Dislokasyon) Önleme Kuralları: (1) Kalça fleksiyonu 90°\'yi geçmemeli (öne eğilip ayakkabı/çorap giymemeli, alçak koltuğa oturmamalı), (2) Bacaklar abduksiyonda tutulmalı ve bacaklar arasına abduksiyon yastığı konulmalı, (3) Bacak bacak üstüne atılmamalı (adduksiyon yasağı) ve içe/dışa aşırı döndürülmemeli (rotasyon yasağı), (4) Yükseltilmiş tuvalet/klozet aparatı kullanılmalı, (5) Protez çıkığı belirtileri: Kalçada ani şiddetli ağrı, ekstremitede kısalma ve dış rotasyon deformitesi.',
      'Total Diz Protezi (TDP — 13. Hafta Final) Bakımı: Diz fleksiyon kontraktürünü önlemek için DİZ ALTINA ASLA YASTIK KONULMAZ (destek sadece ayak bileği/topuk altına konur, 0° ekstansiyon korunur). İlk 48–72 saat kriyoterapi (15–20 dk buz), hekim istemine göre CPM veya aktif fleksiyon (≥ 90°), kuadriseps izometrik egzersizleri ve ortak peroneal sinir (düşük ayak) kontrolü yapılır.',
      'Ampütasyon (O.K. Vakası — 9. Hafta Final) Bakımı: Yatak başında CERRAHİ TURNİKE hazır bulundurulur! İlk 24–48 saat hafif elevasyon sonrası 48. SAATTE YASTIK KALDIRILIR ve 3.–4. günden itibaren günde 2–3 kez 20–30 dk PRONE (yüzüstü) pozisyon verilir (kontraktür önleme). 10 cm elastik bandajla SEKİZ (8) sargı yapılır, 6–8 saatte bir 15–20 dk havalandırılır; fantom ağrıda Ayna Terapisi + mobilizasyondan 30 dk önce analjezik uygulanır. Geçici protez 6–8. hafta, kalıcı protez 10–12. hafta!',
      'Skolyoz / Posterior Spinal Enstrümantasyon (14. Hafta Final) Bakımı: Omurga eksenini korumak için 2–3 kişiyle KÜTÜK ÇEVİRME (log-rolling), saatlik 4 ekstremite motor/duyu ve sfinkter (cauda equina) takibi, yara yerinde berrak BOS sızıntısı (Halo) izlemi, TLSO korse altında pamuklu atlet ve korse/düzeltme sonrası gelişebilen Superior Mezenterik Arter (SMA) Sendromu (safralı kusma/distansiyon) takibi yapılır.',
      'Alçılı Ekstremite & Eksternal Fiksatör (S.S. Vakası) Bakımı: Alçı kuruyana kadar avuç içi ile tutulur; her bir fiksatör çivi dibi AYRI steril gazlı bezle merkezden dışa silinir, kabuklar koparılmaz, ekstremite fiksatör çerçevesinden tutularak kaldırılmaz.'
    ],
    redFlagsAndEmergencies: [
      {
        complication: 'Akut Kompartman Sendromu (Ortopedinin En Önemli Acili!)',
        signs:
          '6P Bulguları: 1. Pain (En erken bulgu: Pasif germeyle şiddetlenen ve narkotik analjeziğe yanıt vermeyen orantısız ağrı), 2. Paresthesia (Uyuşma/karıncalanma), 3. Pallor (Solukluk), 4. Paralysis (Hareket kaybı), 5. Pulselessness (Nabız kaybı - geç bulgu!), 6. Poikilothermia (Soğukluk).',
        immediateAction:
          'Derhal hekime haber verilir, sıkı alçı/bandaj gevşetilir veya ikiye kesilir (bivalving), ekstremite KALP SEVİYESİNDE tutulur (kesinlikle kalp seviyesinin üzerine kaldırılmaz, soğuk uygulanmaz!), acil FASYOTOMİ ameliyatına hazırlanır.'
      },
      {
        complication: 'Yağ Embolisi Sendromu (FES - İlk 24–72 Saat)',
        signs:
          'Klasik Triad: 1. Solunum yetmezliği (Ani dispne, takipne, hipoksemi, taşikardi), 2. Nörolojik bulgular (Huzursuzluk, konfüzyon, ajitasyon, deliryum - beyin hipoksisine bağlı), 3. Peteşiyal döküntü (Boyun, ön göğüs duvarı, aksilla ve konjonktivada basmakla solmayan kırmızı-mor noktacıklar).',
        immediateAction:
          'Kırık ekstremite hareket ettirilmez, yüksek akımlı oksijen/mekanik ventilasyon desteği başlanır, Semi-Fowler pozisyonu verilir ve sıvı-hemodinami izlenir.'
      },
      {
        complication: 'Ampütasyon Güdük Masif Kanaması & Skolyozda Nörolojik Defisit / SMA Sendromu',
        signs:
          'Ampütasyonda pansumandan hızla yayılan fışkırır parlak kırmızı kanama ve şok; Skolyozda bacaklarda yeni güçsüzlük/uyuşma, idrar/gaita inkontinansı (epidural hematom) veya yemek sonrası bol safralı kusma (SMA sendromu).',
        immediateAction:
          'Ampütasyonda yatak başı CERRAHİ TURNİKE / direkt steril bası uygulanır ve cerrah çağrılır; Skolyozda acil nöroşirürji/ortopedi bildirimi yapılır, SMA şüphesinde oral kesilip NG dekompresyon ve sol yan/diz-göğüs pozisyonu verilir.'
      }
    ],
    classicExamBlueprint: [
      {
        questionPattern:
          'Soru Kalıbı 1: "Total kalça protezi uygulanan hastada protez çıkığını (dislokasyon) ve DVT\'yi önlemeye yönelik girişimleri yazınız."',
        howToAnswerStepByStep: [
          '1. Çıkık Önleme (5 Madde): (a) Kalça fleksiyonunun 90°\'yi geçmemesi, (b) Bacakların abduksiyonda tutulması ve yatakta bacaklar arasına abduksiyon yastığı konulması, (c) Bacak bacak üstüne atılmaması (adduksiyon) ve iç rotasyon yapılmaması, (d) Yükseltilmiş klozet adaptörü ve yüksek sandalye kullanılması, (e) Öne eğilerek yerden eşya almama / çorap giymeme eğitimi.',
          '2. DVT Önleme (4 Madde): (a) DMAH (Clexane) profilaksisi, (b) Antiembolik varis çorabı / pnömatik kompresyon, (c) Saat başı ayak bileği pompalama (dorsifleksiyon-plantarfleksiyon) ve kuadriseps-gluteal izometrik egzersizler, (d) Erken mobilizasyon ve yeterli hidrasyon.'
        ]
      },
      {
        questionPattern:
          'Soru Kalıbı 2: "Alçılı ekstremitede nörovasküler değerlendirme (6P) parametrelerini ve kompartman sendromu geliştiğinde yapılacakları yazınız."',
        howToAnswerStepByStep: [
          '1. 6P Parametreleri: Pain (pasif germeyle artan ve analjeziğe dirençli ağrı - en erken bulgu), Paresthesia (duyu kaybı/uyuşma), Pallor (solukluk ve kapiller dolum > 3 sn), Paralysis (motor kayıp), Pulselessness (nabızsızlık - geç bulgu), Poikilothermia (soğukluk).',
          '2. Kompartman Sendromu Girişimi: Sıkı alçı/bandaj derhal gevşetilir (bivalv), ekstremite kalp seviyesine indirilir (arteriyel perfüzyonu bozmamak için yukarı kaldırılmaz!), buz uygulanmaz ve hasta acil fasyotomi için hazırlanır.'
        ]
      }
    ],
    mnemonics: [
      {
        code: '6P BULGUSU',
        meaning: 'Kompartman Sendromu ve Nörovasküler Değerlendirme',
        details: [
          '1. Pain (Pasif germeyle artan, analjeziğe dirençli AĞRI — En erken bulgu!)',
          '2. Paresthesia (Uyuşma / Karıncalanma — Erken sinir iskemisi)',
          '3. Pallor (Solukluk / Kapiller dolum uzaması > 3 sn)',
          '4. Paralysis (Parmakları hareket ettirememe / Motor kayıp)',
          '5. Pulselessness (Periferik nabız kaybı — Geç bulgu!)',
          '6. Poikilothermia (Ekstremitenin soğuk olması)'
        ]
      },
      {
        code: 'FES TRİADI',
        meaning: 'Yağ Embolisi Sendromunun 3 Klasik Bulgusu (24–72. Saat)',
        details: [
          '1. Akciğer: Ani dispne, takipne, hipoksemi (ARDS tablosu)',
          '2. Beyin: Konfüzyon, huzursuzluk, ajitasyon, bilinç değişikliği',
          '3. Cilt: Boyun, ön göğüs, aksilla ve konjonktivada PETEŞİYAL DÖKÜNTÜ'
        ]
      }
    ]
  },
  {
    id: 'guide-genel-cerrahi',
    categoryId: 'genel_cerrahi',
    categoryName: 'Genel Cerrahi, Göğüs Cerrahisi, Üroloji ve Ameliyathane',
    title: 'Tiroidektomi, Göğüs Tüpü, Mastektomi, Stoma, Gastrektomi, TUR-P, Eviserasyon ve Ameliyathane',
    subtitle:
      'Hipokalsemi (Chvostek/Trousseau), Sualtı Kapalı Drenaj, Lenfödem, Dumping Sendromu, TUR Sendromu, Güvenli Cerrahi ve PICO',
    pathophysiologyAndConcept: [
      'Tiroidektomi Komplikasyonları: (1) Paratiroid bezlerinin hasarı/çıkarılması → Akut Hipokalsemi ve Tetani (Chvostek ve Trousseau pozitifliği, laringospazm), (2) Rekürren Laringeal Sinir hasarı → Tek taraflıysa ses kısıklığı, çift taraflıysa vokal kord paralizisi ve akut üst hava yolu obstrüksiyonu (stridor), (3) Hematom → Trakea basısı ve boğulma, (4) Tiroid Fırtınası (Krizi) → Yüksek ateş (> 39°C), şiddetli taşikardi (> 140/dk), ajitasyon/deliryum.',
      'Sualtı Kapalı Göğüs Drenajı (VATS / Torakotomi): Plevral boşluktaki hava (pnömotoraks - 2. İKA) veya sıvı/kanı (hemotoraks - 5.–6. İKA) tek yönlü su kilidiyle dışarı alıp negatif intraplevral basıncı yeniden sağlayarak akciğeri ekspanse etmektir.',
      'Dumping Sendromu (Gastrektomi Sonrası): Mide rezervuarının kaybı sonucu hiperosmolar besinlerin hızla jejunuma geçerek damar içinden bağırsak lümenine sıvı çekmesi (Erken Dumping: yemekten 15–30 dk sonra kramp, diyare, taşikardi, terleme) ve aşırı insülin salınımı (Geç Dumping: yemekten 2–3 saat sonra reaktif hipoglisemi).',
      'TUR Sendromu (Prostat Cerrahisi): Mesane irrigasyon sıvısının açık prostatik venöz sinüslerden dolaşıma emilmesiyle gelişen dilüsyonel hiponatremi (Na⁺ < 125 mEq/L), hipervolemi, hipertansiyon, bradikardi, bulantı ve beyin ödemi/konfüzyon tablosudur.'
    ],
    preOpGoldenRules: [
      'Hipertiroidi (Tiroidektomi) Hazırlığı: Tiroid fırtınasını önlemek için hasta ameliyata mutlaka ÖTİROİD (normal T3, T4) durumda alınmalıdır; antitiroid ilaçlar (Propiltiyourasil/PTU, Metimazol), taşikardi için Beta-bloker (Propranolol) ve bezin kanlanmasını azaltmak için ameliyattan 10–14 gün önce Lugol (iyot) solüsyonu (pipetle, süt/meyve suyuyla) verilir.',
      'Stoma Yeri İşaretlemesi: Kolostomi/ileostomi açılacak hastada ameliyat öncesinde hastanın oturur, ayakta ve yatar pozisyonlarında görebileceği, kemer hattı ve cilt katlantılarından uzak stoma yeri işaretlenir.',
      'ERAS ve Kanıta Dayalı Hazırlık: 6 saat katı / 2 saat berrak sıvı açlığı, ameliyat sabahı elektrikli makine ile tüy temizliği, kesiden 30–60 dk önce profilaktik antibiyotik ve perioperatif normotermi (> 36°C).'
    ],
    postOpNursingCare: [
      'Tiroidektomi Bakımı: Yatak başında TRAKEOSTOMİ SETİ, oksijen, aspiratör ve IV %10 KALSİYUM GLUKONAT bulundurulur. Baş 30–45° Semi-Fowler pozisyonuna alınır, boyun kum torbası/yastıklarla desteklenerek hiperekstansiyon ve ani hareket önlenir. Kanama için pansumanın yanı sıra boyun arkası/ense ve yutkunma hissi kontrol edilir.',
      'Göğüs Tüpü Bakımı (Altın Kurallar): (1) Drenaj şişesi daima göğüs seviyesinden 60–100 cm aşağıda tutulur, (2) Su sütununda nefes alıp vermekle sıvının inip çıkması (Tidaling / Osilasyon) normaldir; durması ya akciğerin tamamen ekspanse olduğunu ya da tüpün tıkandığını/kıvrıldığını gösterir, (3) Su altı şişesinde aralıklı kabarcık normaldir ancak SÜREKLİ HAVA KABARCIĞI sistemde veya akciğerde hava kaçağı olduğunu gösterir, (4) Tüp nakil sırasında ASLA klemplenmez (basınçlı/tansiyon pnömotoraks riski!), (5) Tüp sağılmaz (milking/stripping yapılmaz).',
      'Mastektomi + Aksiller Lenf Nodu Diseksiyonu (Lenfödem Önleme): Ameliyatlı koldan ASLA tansiyon ölçülmez, kan alınmaz, IV kateter/enjeksiyon yapılmaz! Kol yastıkla kalp seviyesinin üzerinde desteklenir; dar kıyafet/takı takılmaz, o kolla ağır taşınmaz, yanık ve kesiklerden korunur (bahçe/mutfak işlerinde eldiven), el topu sıkma ve duvar tırmanma egzersizleri yapılır.',
      'Kolostomi / İleostomi Bakımı: Sağlıklı stoma parlak kırmızı-pembe ve nemlidir (mor/siyah/koyu renk = iskemi/nekroz!). Adaptör stoma çapından 2–3 mm (1/8 inç) geniş kesilir; peristomal cilt ılık suyla temizlenip kurulanır; torba 1/3 veya 1/2\'si dolduğunda boşaltılır; gaz ve kokuyu azaltmak için sakız, gazlı içecek, lahana, fasulye, yumurta, balık kısıtlanır; yoğurt, ayran ve maydanoz önerilir.',
      'Gastrektomi (Dumping Sendromu) Beslenme Eğitimi: Az ve sık (günde 6 öğün) beslenilir; yemeklerle birlikte sıvı alınmaz (sıvılar yemekten 30–45 dk önce veya sonra içilir); basit karbonhidratlar/şekerli gıdalar kısıtlanır, yüksek protein ve orta yağlı diyet verilir; yemekten sonra 20–30 dk sol yan/yarı yatar pozisyonda istirahat edilir; B12 vitamini (intrinsik faktör kaybı nedeniyle) parenteral takip edilir.',
      'Ameliyathane Güvenliği: DSÖ Güvenli Cerrahi Kontrol Listesi 3 aşaması: (1) Sign-in (Anestezi verilmeden önce), (2) Time-out (Cerrahi kesi öncesi), (3) Sign-out (Ameliyathaneden çıkmadan önce). Cerrahi sayım 4 kez yapılır (Ameliyat öncesi, boşluk içinde boşluk kapatılırken, fasya/yara kapatılırken, cilt kapatılırken). Steril önlüğün sadece ön yüzünde belden omuz/koltuk altına kadar olan alan ve kollar steril kabul edilir; steril masa sadece masa üst yüzeyi hizasında sterildir.'
    ],
    redFlagsAndEmergencies: [
      {
        complication: 'Göğüs Tüpünün Göğüs Duvarından Çıkması vs. Şişeden Ayrılması',
        signs:
          'Durum A: Tüp hastanın göğüs duvarından tamamen çıktı. Durum B: Tüp drenaj şişesinden ayrıldı veya şişe kırıldı.',
        immediateAction:
          'Durum A (Göğüsten Çıkarsa): Kesi yeri derhal steril vazelinli gazlı bez ile 3 TARAFI FLASTERLENİP 1 TARAFI AÇIK bırakılacak şekilde (tek yönlü valf: nefes verirken hava çıkar, alırken girmez) kapatılır. Durum B (Şişe Kırılır/Ayrılırsa): Tüpün açık ucu derhal 2 cm derinlikte STERİL DİSTİLE SU / %0.9 NaCl içine daldırılır (geçici su kilidi).'
      },
      {
        complication: 'Yara Açılması (Dehissens) ve Eviserasyon (Organların Dışarı Çıkması)',
        signs:
          'Post-op 5.–10. günlerde öksürme/ıkınma sonrası yara yerinde "bir şey koptu" hissi, pansumandan bol pembe-somon renkli (seröanjinöz) sıvı gelmesi ve bağırsakların dışarı çıkması.',
        immediateAction:
          '1. Hastaya derhal DİZLER FLEKSİYONDA DÜŞÜK FOWLER pozisyonu verilir (karın duvarı gerginliğini azaltmak için), 2. Dışarı çıkan organlar STERİL ILIK %0.9 NaCl İLE ISLATILMIŞ KOMPRESLERLE örtülür, 3. Organlar kesinlikle karın içine itilmez, 4. Hasta NPO tutulur, IV yol açılır ve acil ameliyathaneye hazırlanır.'
      },
      {
        complication: 'Tiroidektomi Sonrası Hipokalsemik Tetani ve Laringospazm',
        signs:
          'Ağız çevresi, dudaklar ve parmak uçlarında uyuşma/karıncalanma, Chvostek bulgusu (kulak önü fasiyal sinire vurulunca yüz kaslarında seğirme), Trousseau bulgusu (tansiyon manşonu sistolik basıncın üzerinde 3 dk şişirilince karpal spazm / ebe eli), stridor.',
        immediateAction:
          'Hekim istemiyle yavaş IV %10 Kalsiyum Glukonat (EKG monitörizasyonu altında ve damar dışına ekstravaze olmamasına dikkat edilerek) uygulanır; hava yolu açıklığı korunur.'
      }
    ],
    classicExamBlueprint: [
      {
        questionPattern:
          'Soru Kalıbı 1: "Göğüs tüpü (sualtı kapalı drenaj) olan hastanın bakım ilkelerini ve tüp çıktığında yapılacak acil girişimi yazınız."',
        howToAnswerStepByStep: [
          '1. Seviye ve Pozisyon: Drenaj şişesi daima göğüs seviyesinden 60–100 cm aşağıda dik tutulur; hastaya Semi-Fowler (30–45°) pozisyon verilir.',
          '2. Su Sütunu İzlemi: Solunumla su sütunundaki dalgalanma (tidaling/osilasyon) izlenir; sürekli hava kabarcığı varsa hava kaçağı yönünden değerlendirilir.',
          '3. Drenaj ve Klemp Yasağı: Saatlik drenaj miktarı (> 100–150 ml/saat = hemoraji) izlenir; tüp nakil sırasında asla klemplenmez ve sağılmaz.',
          '4. Acil Müdahale: Tüp göğüsten çıkarsa 3 tarafı flasterli steril vazelinli gazlı bezle kapatılır; şişe kırılırsa tüp ucu steril suya/SF içine daldırılır.'
        ]
      },
      {
        questionPattern:
          'Soru Kalıbı 2: "Tiroidektomi sonrası gelişebilecek 3 temel komplikasyonu, belirtilerini ve yatak başında bulundurulacak malzemeleri yazınız."',
        howToAnswerStepByStep: [
          '1. Hipokalsemi (Tetani): Paratiroid hasarına bağlı ağız/parmak uyuşması, Chvostek ve Trousseau pozitifliği → Tedavi: IV %10 Kalsiyum Glukonat.',
          '2. Rekürren Laringeal Sinir Hasarı: Tek taraflıysa ses kısıklığı, çift taraflıysa stridor ve akut solunum tıkanıklığı → Hastayla her 1–2 saatte kısa konuşturularak ses tonu kontrol edilir.',
          '3. Hematom / Kanama: Trakeaya bası yaparak boğulmaya yol açar → Pansuman, boyun arkası/ense sızıntısı ve yutkunma hissi izlenir.',
          '4. Yatak Başı Malzemeleri: Steril trakeostomi seti, oksijen, aspiratör ve %10 Kalsiyum Glukonat ampul.'
        ]
      }
    ],
    mnemonics: [
      {
        code: 'PICO FORMÜLÜ',
        meaning: 'Kanıta Dayalı Hemşirelikte Klinik Araştırma Sorusu Bileşenleri',
        details: [
          'P (Patient / Problem): Hasta grubu veya klinik sorun (Örn: Abdominal cerrahi geçiren yetişkin hastalar)',
          'I (Intervention): İncelenen hemşirelik girişimi (Örn: Erken mobilizasyon veya sakız çiğneme)',
          'C (Comparison): Karşılaştırma / Standart bakım grubu (Örn: Rutin klinik bakım)',
          'O (Outcome): Beklenen klinik sonuç (Örn: Paralitik ileus süresi veya bağırsak seslerinin başlama zamanı)'
        ]
      },
      {
        code: 'CHVOSTEK vs TROUSSEAU',
        meaning: 'Tiroidektomi Sonrası Hipokalsemi (Tetani) Muayene Bulguları',
        details: [
          'Chvostek (Cheek = Yanak): Kulak önünden fasiyal sinire parmakla vurulduğunda aynı taraf yüz/dudak kaslarında seğirme olması.',
          'Trousseau (Tansiyon Manşonu): Kola tansiyon manşonu bağlanıp sistolik basıncın 20 mmHg üzerine şişirilerek 3 dk beklendiğinde el bileği ve parmaklarda "Ebe Eli" (karpal spazm) gelişmesi.'
        ]
      }
    ]
  },
  {
    id: 'guide-kadin-dogum',
    categoryId: 'kadin_dogum',
    categoryName: 'Kadın Doğum (Jinekolojik Cerrahi)',
    title: 'Total Abdominal Histerektomi (TAH), Ooferektomi ve Pelvik Cerrahi Bakımı',
    subtitle:
      'Vajinal Hemoraji İzlemi, Üriner Retansiyon / Üreter Yaralanması, Pelvik DVT Önleme ve Cerrahi Menopoz Taburculuk Eğitimi',
    pathophysiologyAndConcept: [
      'Total Abdominal Histerektomi (TAH): Uterusun ve serviksin karın kesisiyle çıkarılmasıdır. Bilateral Salpingo-Ooferektomi (BSO) eklenirse her iki over ve tuba da çıkarılır.',
      'Cerrahi Menopoz: Premenopozal kadında her iki overin (ooferektomi) çıkarılmasıyla östrojenin aniden düşmesi sonucu şiddetli vazomotor semptomlar (ateş basması, gece terlemesi), vajinal kuruluk, duygudurum değişimi ve uzun dönemde osteoporoz/kardiyovasküler risk artışı gelişir.',
      'Pelvik Anatomik Komşuluk Riski: Uterus, mesane ve üreterlerle çok yakın komşuluktadır; ameliyat sırasında mesane atonisi (üriner retansiyon) veya üreter bağlanması/yaralanması gelişebilir.'
    ],
    preOpGoldenRules: [
      'Mesane ve Bağırsak Boşaltımı: Pelvik alanı rahat görmek ve mesane/bağırsak yaralanmasını önlemek için ameliyat öncesi Foley kateter takılır ve isteme göre bağırsak hazırlığı yapılır.',
      'Tromboemboli (DVT) Hazırlığı: Litotomi pozisyonu ve pelvik venöz pleksus manipülasyonu DVT riskini çok artırır; ameliyat öncesi antiembolik çorap giydirilir ve DMAH profilaksisi planlanır.',
      'Psikososyal Destek ve Beden İmajı: Uterus/over kaybının kadınlık algısı, doğurganlık ve cinsel yaşam üzerindeki etkileri konusunda hastanın duygularını ifade etmesine olanak tanınır.'
    ],
    postOpNursingCare: [
      'Vajinal Kanama ve Hemoraji İzlemi: Perineal ped takibi yapılır; normalde az miktarda seröz/pembe-kahverengi akıntı beklenir. 1–2 saat içinde 1 pedi tamamen dolduran parlak kırmızı kanama vajinal kaf kanaması (hemoraji) göstergesidir.',
      'Üriner Sistem ve Glob Vezikale Takibi: Saatlik idrar çıkışı (≥ 30 ml/saat), idrar rengi (hematüri) ve yan/böğür ağrısı (üreter ligasyonu/hasarı!) izlenir. Foley kateter çekildikten sonra ilk 4–6 saat içinde spontan idrar yapıp yapmadığı ve suprapubik distansiyon (glob vezikale) kontrol edilir.',
      'Gastrointestinal ve Solunum Bakımı: Paralitik ileus ve gaz sancısını önlemek için bağırsak sesleri dinlenir, erken mobilizasyon sağlanır; karın kesisi yastıkla desteklenerek solunum egzersizi yaptırılır.',
      'Taburculuk Eğitimi (Sınavda Kesin Sorulan Maddeler!): (1) Vajinal kaf iyileşmesi için 6–8 hafta CİNSEL PERHİZ (cinsel ilişki yasağı), (2) 6–8 hafta vajinal duş yapmama, tampon kullanmama ve küvete/havuza/denize girmeme (ayakta duş alınabilir), (3) 6–8 hafta > 3–4 kg ağırlık kaldırmama ve ağır ev işi/egzersiz yapmama, (4) Kegel (pelvik taban) egzersizleri, (5) Cerrahi menopozda kalsiyum + D vitamini desteği ve HRT eğitimi.'
    ],
    redFlagsAndEmergencies: [
      {
        complication: 'Üreter Yaralanması / Ligasyonu veya Vezikovajinal Fistül',
        signs:
          'Saatlik idrar çıkışında ani azalma (oligüri/anüri), tek taraflı şiddetli böğür/lomber ağrı, ateş veya vajinadan sürekli idrar sızması.',
        immediateAction:
          'Saatlik AÇT, kostovertebral açı hassasiyeti ve kreatinin izlenir; bulgu saptandığında derhal cerraha bildirilir.'
      },
      {
        complication: 'Vajinal Kaf Hemorajisi veya Kaf Eviserasyonu',
        signs:
          '1–2 saatte bir pedi tamamen dolduran parlak kırmızı vajinal kanama, pıhtı gelmesi, taşikardi, hipotansiyon veya ıkınma/erken cinsel ilişki sonrası vajinadan bağırsak ansının çıkması.',
        immediateAction:
          'Hasta sırtüstü/Trendelenburg pozisyonuna alınır, yaşam bulguları izlenir, çift damar yolu açılır ve acil cerrahi onarım için hazırlanır.'
      }
    ],
    classicExamBlueprint: [
      {
        questionPattern:
          'Soru Kalıbı 1: "Total Abdominal Histerektomi + Bilateral Ooferektomi geçiren hastanın post-op bakımı ve taburculuk eğitimini yazınız."',
        howToAnswerStepByStep: [
          '1. Kanama İzlemi: Perineal ped kontrolü (1–2 saatte 1 pedi dolduran parlak kırmızı kanama = hemoraji) ve batın insizyonu izlemi.',
          '2. Üriner İzlem: Kateter çekildikten sonra 4–6 saat içinde miksiyon kontrolü, glob vezikale ve üreter yaralanması (böğür ağrısı, hematüri, oligüri) takibi.',
          '3. DVT Önleme: Pelvik cerrahiye bağlı yüksek DVT riski nedeniyle erken mobilizasyon, varis çorabı ve diz altı yastık konulmaması.',
          '4. Taburculuk Kısıtlamaları (6–8 Hafta): Cinsel ilişki yasağı, vajinal tampon/duş/küvet yasağı, ağır kaldırmama ve Kegel egzersizleri.',
          '5. Cerrahi Menopoz: Ateş basması, gece terlemesi ve osteoporoz riski için kalsiyum/D vitamini ve hormon replasman tedavisi bilgilendirmesi.'
        ]
      }
    ],
    mnemonics: [
      {
        code: '6–8 HAFTA 4Y',
        meaning: 'Histerektomi Sonrası 6–8 Haftalık Taburculuk Yasakları',
        details: [
          '1. Yatak/Cinsel Perhiz (6–8 hafta cinsel ilişki yasağı)',
          '2. Yıkanma (Küvet, havuz, deniz ve vajinal duş yasağı — sadece ayakta duş)',
          '3. Yabancı Cisim (Vajinal tampon kullanmama — hijyenik ped kullanılır)',
          '4. Yük Kaldırma (> 3–4 kg ağırlık kaldırma ve ıkınma yasağı)'
        ]
      }
    ]
  },
  {
    id: 'guide-cocuk-cerrahisi',
    categoryId: 'cocuk_cerrahisi',
    categoryName: 'Çocuk Cerrahisi',
    title: 'Özofagus Atrezisi / Trakeoözofageal Fistül (TÖF), Pilor Stenozu ve Pediatrik Perioperatif İlkeler',
    subtitle:
      'TÖF 3C Bulgusu, Pilor Stenozu Projektil Kusma & Zeytin Kitlesi, Pediatrik 6-4-2 Açlık Kuralı, 4-2-1 Sıvı Hesabı ve Termoregülasyon',
    pathophysiologyAndConcept: [
      'Özofagus Atrezisi ve Trakeoözofageal Fistül (TÖF): Özofagusun mideye ulaşmadan kör bir kese (poş) şeklinde sonlanması ve trakea ile özofagus arasında anormal fistül bağlantısı olmasıdır (En sık tip: Üst özofagus kör poş, alt özofagus trakeaya fistüllü - %85).',
      'Hipertrofik Pilor Stenozu: Midenin çıkışındaki pilor sfinkter kasının hipertrofisi sonucu mide boşalımının tıkanmasıdır. Genellikle 2–8 haftalık bebeklerde beslenme sonrası SAFRASIZ, FIŞKIRIR TARZDA (PROJEKTİL) kusma ve mide asidi (HCl) kaybına bağlı HİPOKLOREMİK HİPOKALEMİK METABOLİK ALKALOZ ile seyreder.',
      'Pediatrik Fizyolojik Farklılıklar: Bebeklerin vücut yüzey alanı/ağırlık oranı geniştir, cilt altı kahverengi yağ dokusu azdır ve titreme mekanizması gelişmemiştir; bu nedenle ameliyatta HİPOTERMİ ve HİPOGLİSEMİ riski çok yüksektir.'
    ],
    preOpGoldenRules: [
      'Pediatrik Açlık Süreleri (6-4-2 Kuralı): Uzamış açlık çocuklarda hızla hipoglisemi ve dehidratasyon yapar! Bu nedenle ameliyat öncesi: Katı gıda ve formül mama 6 SAAT, Anne sütü 4 SAAT, Berrak sıvı (su, elma suyu) 2 SAAT önce kesilir.',
      'TÖF\'lü Yenidoğanda Acil Pre-op Bakım: Oral beslenme DERHAL KESİLİR (NPO)! Mide sıvısının fistülden akciğere reflüsünü önlemek için bebek başı 30–45° yükseltilmiş pozisyonda yatırılır ve üst özofagus poşundaki tükürük birikimi sürekli/aralıklı çift lümenli (Replogle) kateterle aspire edilir.',
      'Pilor Stenozunda Cerrahi Öncesi Altın Kural: Piloromiyotomi (Ramstedt) ameliyatı acil değildir! Önce IV %0.45/%0.9 NaCl + Dekstroz ve Potasyum (idrar çıkışı görüldükten sonra!) ile dehidratasyon ve metabolik alkaloz düzeltilir, ardından ameliyata alınır.'
    ],
    postOpNursingCare: [
      'Termoregülasyon (Hipotermi Önleme): Ameliyathane sıcaklığı yükseltilir, bebek radyant ısıtıcı / küvöz altında tutulur, başlık (en fazla ısı kaybı baştan olur!) giydirilir, ısıtılmış IV sıvılar ve yıkama solüsyonları kullanılır.',
      'Holliday-Segar (4-2-1) Saatlik İdame Sıvı Hesabı: İlk 10 kg için 4 ml/kg/saat + İkinci 10 kg için 2 ml/kg/saat + 20 kg üzerindeki her kg için 1 ml/kg/saat (Örn: 25 kg çocuk = 40 + 20 + 5 = 65 ml/saat). Mikrodamlalık/infüzyon pompası zorunludur; bebeklerde saatlik idrar çıkışı ≥ 1–2 ml/kg/saat olmalıdır.',
      'TÖF Ameliyatı Sonrası Bakım: Anastomoz hattını korumak için boyun hiperekstansiyona getirilmez; aspirasyon kateteri sadece işaretlenen uzunluk kadar (anastomoz dikişlerine değmeyecek şekilde!) ilerletilir; emzik verilmez; göğüs tüpünden tükürük veya mama gelmesi ANASTOMOZ KAÇAĞI göstergesidir!',
      'Yaşa Uygun Ağrı Ölçeği: Yenidoğanda NIPS, 2 ay–7 yaş arası sözel ifade edemeyen çocukta FLACC (Yüz, Bacaklar, Aktivite, Ağlama, Teselli), > 3 yaşta Wong-Baker Yüzler Ölçeği kullanılır.'
    ],
    redFlagsAndEmergencies: [
      {
        complication: 'TÖF\'te Aspirasyon Pnömonisi ve Anastomoz Kaçağı',
        signs:
          'Pre-op 3C Bulgusu: Coughing (Öksürük), Choking (Boğulma), Cyanosis (Siyanoz) + Ağızdan bol köpüklü tükürük gelmesi ve NG sondanın mideye ilerletilememesi. Post-op: Göğüs tüpünden tükürük/süt gelmesi, ateş, takipne.',
        immediateAction:
          'Oral alım kesilir, baş 30–45° yükseltilir, üst poş aspire edilir ve solunum desteği sağlanır.'
      },
      {
        complication: 'Pilor Stenozunda Ağır Dehidratasyon ve Hipokalemik Alkaloz',
        signs:
          'Beslenme sonrası safrasız fışkırır tarzda kusma, kusma sonrası bebeğin tekrar aç olup emmek istemesi, sağ üst kadranda zeytin (olive) kitlesi, batında soldan sağa peristaltizm dalgaları, fontanel çöküklüğü ve oligüri.',
        immediateAction:
          'NG sonda ile mide dekompresyonu, IV sıvı-elektrolit (NaCl + KCl) replasmanı ile elektrolit dengesi düzeltildikten sonra cerrahiye (Piloromiyotomi) alınır.'
      }
    ],
    classicExamBlueprint: [
      {
        questionPattern:
          'Soru Kalıbı 1: "Trakeoözofageal Fistül (TÖF) ve Pilor Stenozu olan bebeklerin klinik bulgularını ve ameliyat öncesi/sonrası hemşirelik bakımını karşılaştırınız."',
        howToAnswerStepByStep: [
          '1. TÖF Bulguları: 3C bulgusu (Öksürük, Boğulma, Siyanoz), ağızdan bol köpüklü sekresyon ve NG sondanın mideye ilerletilememesi.',
          '2. TÖF Bakımı: Derhal NPO, baş 30–45° elevasyon, üst özofagus poşunun sürekli aspirasyonu; post-op boyun hiperekstansiyonundan kaçınma ve sadece işaretli mesafeye kadar aspirasyon.',
          '3. Pilor Stenozu Bulguları: Safrasız fışkırır tarzda (projektil) kusma, sağ üst kadranda zeytin (olive) kitlesi ve hipokloremik hipokalemik metabolik alkaloz.',
          '4. Pilor Stenozu Bakımı: Ameliyat öncesi mutlaka IV sıvı-elektrolit ile dehidratasyon ve alkalozun düzeltilmesi; post-op baş elevasyonu ve kademeli berrak sıvı/anne sütü başlanması.'
        ]
      }
    ],
    mnemonics: [
      {
        code: '3C BULGUSU',
        meaning: 'Trakeoözofageal Fistül (TÖF) Klasik Yenidoğan Triadı',
        details: [
          '1. Coughing (İlk beslenmede ani öksürük)',
          '2. Choking (Boğulma / Tıkanma hissi)',
          '3. Cyanosis (Emme sırasında gelişen siyanoz / morarma)'
        ]
      },
      {
        code: '6 - 4 - 2 KURALI & 4 - 2 - 1 KURALI',
        meaning: 'Pediatrik Pre-op Açlık Süreleri ve Saatlik İdame Sıvı Formülü',
        details: [
          'Açlık (6-4-2): Katı Gıda / Formül Mama = 6 Saat | Anne Sütü = 4 Saat | Berrak Sıvı = 2 Saat',
          'Saatlik Sıvı (4-2-1): İlk 10 kg × 4 ml + İkinci 10 kg × 2 ml + Kalan kg × 1 ml (Saatlik idame sıvı hızı)'
        ]
      }
    ]
  }
];

export const CRITICAL_NUMBERS_TABLE: CriticalNumberReference[] = [
  {
    id: 'num-01',
    categoryId: 'genel_ilke',
    categoryLabel: 'Genel Pre-op / ERAS',
    parameter: 'Yetişkin Ameliyat Öncesi Açlık Süresi',
    normalOrTargetValue: 'Katı gıda: 6 saat · Berrak sıvı: 2 saat',
    criticalOrDangerLimit: 'Bağırsak cerrahisi / gastroparezide: 8–12 saat',
    examNote: 'ERAS protokolüne göre 24 saat açlık yanlış kabul edilir; 6 saat katı / 2 saat berrak sıvı yazılmalıdır.'
  },
  {
    id: 'num-02',
    categoryId: 'cocuk_cerrahisi',
    categoryLabel: 'Çocuk Cerrahisi',
    parameter: 'Pediatrik Açlık Süresi (6-4-2 Kuralı)',
    normalOrTargetValue: 'Katı/Mama: 6 saat · Anne sütü: 4 saat · Berrak sıvı: 2 saat',
    criticalOrDangerLimit: 'Uzamış açlıkta hipoglisemi ve dehidratasyon gelişir',
    examNote: 'Bebeklerde anne sütü 4 saat, berrak sıvı 2 saat önce kesilir.'
  },
  {
    id: 'num-03',
    categoryId: 'genel_ilke',
    categoryLabel: 'Ameliyathane & KDH',
    parameter: 'Profilaktik Antibiyotik Zamanlaması',
    normalOrTargetValue: 'Cerrahi kesiden 30–60 dakika önce IV',
    criticalOrDangerLimit: 'Vankomisin / Florokinolon: Kesiden 60–120 dk önce',
    examNote: 'Cerrahi alan enfeksiyonunu (CAEA) önlemede Düzey I kanıttır.'
  },
  {
    id: 'num-04',
    categoryId: 'genel_ilke',
    categoryLabel: 'Ameliyathane & KDH',
    parameter: 'Perioperatif Vücut Sıcaklığı (Normotermi)',
    normalOrTargetValue: '≥ 36.0 °C (Aktif sıcak hava üflemeli ısıtma ile)',
    criticalOrDangerLimit: '< 36.0 °C (Perioperatif Hipotermi)',
    examNote: 'Hipotermi koagülopatiyi (kanamayı), CAEA riskini ve anesteziden uyanma süresini artırır.'
  },
  {
    id: 'num-05',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji / CABG',
    parameter: 'Santral Venöz Basınç (CVP)',
    normalOrTargetValue: '4 – 10 cmH₂O (veya 2 – 8 mmHg)',
    criticalOrDangerLimit: '< 4 cmH₂O: Hipovolemi · > 10–12 cmH₂O: Hipervolemi / Kalp Yetmezliği / Tamponad',
    examNote: 'Mekanik kapak ve CABG vakalarında sağ ventrikül dolum basıncını ve sıvı volümünü gösterir.'
  },
  {
    id: 'num-06',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji / Kapak',
    parameter: 'Mekanik Kalp Kapağında Hedef INR (Warfarin)',
    normalOrTargetValue: 'INR: 2.5 – 3.5 (Normal sağlıklı bireyde: 0.8 – 1.2)',
    criticalOrDangerLimit: 'INR < 2.0: Kapak trombozu/emboli · INR > 4.0: Ciddi kanama riski (Antidot: K Vitamini / TDP)',
    examNote: 'K vitamini içeren koyu yeşil yapraklı sebzeler INR\'yi düşürür.'
  },
  {
    id: 'num-07',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji / Pre-op',
    parameter: 'Antikoagülan ve Antiagregan Kesilme Süreleri',
    normalOrTargetValue: 'Aspirin / Klopidogrel (Plavix): 5–7 gün · Warfarin: 3–5 gün · YOAK: 24–48 saat',
    criticalOrDangerLimit: 'Son DMAH (Clexane) dozu ameliyattan 12 saat önce verilir',
    examNote: 'Düşük EF veya kapak hastasında ilaç kesildiğinde DMAH (Clexane) ile köprüleme yapılır.'
  },
  {
    id: 'num-08',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji / Genel',
    parameter: 'Minimum Saatlik İdrar Çıkışı',
    normalOrTargetValue: 'Yetişkin: ≥ 30 ml/saat (≥ 0.5 ml/kg/saat) · Bebek: ≥ 1–2 ml/kg/saat',
    criticalOrDangerLimit: '< 30 ml/saat (Oligüri — Böbrek hipoperfüzyonu / Hipovolemi / Düşük debi)',
    examNote: 'CABG ve Aort cerrahisi sonrası böbrek perfüzyonunun en pratik göstergesidir.'
  },
  {
    id: 'num-09',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Göğüs & Kalp Cerrahisi',
    parameter: 'Göğüs Tüpü (Sualtı Drenaj) Hemoraji Sınırı ve Şişe Seviyesi',
    normalOrTargetValue: 'Şişe göğüs seviyesinden 60–100 cm aşağıda · Su kilidi 2 cm derinlikte',
    criticalOrDangerLimit: '> 100 – 150 ml/saat parlak kırmızı drenaj = Aktif Kanama (Hemoraji)',
    examNote: 'Su sütununda solunumla dalgalanma = Tidaling; Sürekli kabarcık = Hava kaçağı.'
  },
  {
    id: 'num-10',
    categoryId: 'noroloji',
    categoryLabel: 'Nöroloji / KİBA',
    parameter: 'Kafa İçi Basınç (KİB) ve Baş Elevasyon Açısı',
    normalOrTargetValue: 'Normal KİB: 5–15 mmHg · Yatak başı: 30–45° nötral orta hat',
    criticalOrDangerLimit: 'KİB ≥ 20 mmHg (Patolojik KİBA) · Aspirasyon süresi: Maksimum 10–15 saniye',
    examNote: 'Boyun fleksiyonu/rotasyonu juguler veni sıkıştırıp KİBA yapar; kalça fleksiyonu < 90° olmalıdır.'
  },
  {
    id: 'num-11',
    categoryId: 'noroloji',
    categoryLabel: 'Nöroloji / GKS',
    parameter: 'Glaskow Koma Skalası (GKS)',
    normalOrTargetValue: 'Maksimum (Tam Bilinç): 15 Puan (Göz: 4, Sözel: 5, Motor: 6)',
    criticalOrDangerLimit: '≤ 8 Puan: Koma (Entübasyon endikasyonu) · Minimum: 3 Puan (0 puan yoktur!)',
    examNote: 'GKS skorunda ≥ 2 puanlık düşüş nörolojik kötüleşmenin en erken uyarısıdır.'
  },
  {
    id: 'num-12',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi / Kalça Protezi',
    parameter: 'Kalça Protezi Maksimum Fleksiyon Açısı ve Pozisyon',
    normalOrTargetValue: 'Kalça fleksiyonu < 90° · Bacaklar abduksiyonda (Abduksiyon yastığı ile)',
    criticalOrDangerLimit: '> 90° fleksiyon, adduksiyon (bacak bacak üstüne atma) ve iç rotasyon = Çıkık (Dislokasyon)',
    examNote: 'Alçak koltuğa oturmama ve yükseltilmiş tuvalet adaptörü kullanma zorunludur.'
  },
  {
    id: 'num-13',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi / Stoma',
    parameter: 'Stoma Adaptör Kesim Payı ve Torba Boşaltma Sınırı',
    normalOrTargetValue: 'Adaptör stoma çapından 2–3 mm (1/8 inç) geniş · Stoma rengi parlak kırmızı/pembe',
    criticalOrDangerLimit: 'Torba 1/3 veya 1/2 dolunca boşaltılır · Soluk/mor/siyah stoma = İskemi/Nekroz',
    examNote: 'Torba fazla dolarsa ağırlıkla adaptörü ciltten ayırır ve sızıntı/cilt tahrişi yapar.'
  },
  {
    id: 'num-14',
    categoryId: 'kadin_dogum',
    categoryLabel: 'Kadın Doğum / Histerektomi',
    parameter: 'Histerektomi Sonrası Kanama ve Taburculuk Kısıtlaması',
    normalOrTargetValue: 'Kateter çekildikten sonra 4–6 saat içinde miksiyon · 6–8 hafta cinsel perhiz',
    criticalOrDangerLimit: '1–2 saat içinde 1 pedi tamamen dolduran parlak kırmızı kanama = Hemoraji',
    examNote: '6–8 hafta vajinal tampon, vajinal duş, küvet/havuz ve ağır kaldırma yasaktır.'
  },
  {
    id: 'num-15',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Klinik Ölçekler',
    parameter: 'Braden Bası Yarası ve İtaki Düşme Riski Ölçekleri',
    normalOrTargetValue: 'Braden > 18: Risk yok · İtaki < 5: Düşük düşme riski',
    criticalOrDangerLimit: 'Braden ≤ 12: Yüksek bası yarası riski · İtaki ≥ 5: Yüksek düşme riski (Dört yapraklı yonca)',
    examNote: 'Vize vaka sunumlarında (S.S. ve Z.K. vakaları) her iki ölçek de sorulmaktadır.'
  },
  {
    id: 'num-16',
    categoryId: 'genel_ilke',
    categoryLabel: 'Anestezi & PACU (Ayılma)',
    parameter: 'Modifiye Aldrete Derlenme (Uyanma) Skoru',
    normalOrTargetValue: 'Toplam 10 Puan (5 kriter × 0–2 puan) · Taburculuk hedefi: ≥ 9 Puan',
    criticalOrDangerLimit: '< 8–9 Puan: Hasta PACU (Ayılma Ünitesi)\'ndan servise çıkarılamaz',
    examNote: '5 Kriter: Aktivite, Solunum, Dolaşım (Kan Basıncı), Bilinç ve Oksijen Satürasyonu (SpO₂).'
  },
  {
    id: 'num-17',
    categoryId: 'genel_ilke',
    categoryLabel: 'Anestezi Acilleri',
    parameter: 'Malign Hipertermi (Dantrolen Dozu ve Soğutma Sınırı)',
    normalOrTargetValue: 'Antidot: İV Dantrolen Sodyum (2.5 mg/kg) · 38.0 °C\'de aktif soğutma durdurulur',
    criticalOrDangerLimit: 'En erken bulgu: ETCO₂ artışı + Masseter spazmı · Ateş 41–43 °C\'ye çıkabilir (Geç bulgu!)',
    examNote: 'İnhalasyon anestezikleri (Sevofluran vb.) ve Süksinilkolin tetikler; %100 O₂ başlanır.'
  },
  {
    id: 'num-18',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final (Ampütasyon)',
    parameter: 'Ampütasyon Karar Eşikleri (MESS, Sıcak İskemi, TcPO₂)',
    normalOrTargetValue: 'MESS 3–6 (yaşayabilir) · TcPO₂ ≥ 40 mmHg (iyileşme sınırı)',
    criticalOrDangerLimit: 'MESS ≥ 7 (O.K.\'de 9 = Ampütasyon!) · Sıcak iskemi > 4–6 saat (geri dönüşsüz kas nekrozu)',
    examNote: '9. Hafta Final (O.K.): ABI < 0.50 yüksek ampütasyon riski; yatak başında cerrahi turnike zorunludur.'
  },
  {
    id: 'num-19',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final (Ampütasyon)',
    parameter: 'Güdük Yastık Sınırı, Sekiz (8) Sargı & Protez Takvimi',
    normalOrTargetValue: '10 cm elastik bandaj (8 sargı) · 6–8 saatte 15–20 dk havalandırma · Geçici 6–8 hf / Kalıcı 10–12 hf',
    criticalOrDangerLimit: '48. SAATTEN SONRA güdük altı yastık YASAK (fleksiyon kontraktürü!)',
    examNote: '3–4. günden itibaren günde 2–3 kez 20–30 dk Prone; mobilizasyondan 30 dk önce analjezik (Berger 2024).'
  },
  {
    id: 'num-20',
    categoryId: 'kardiyoloji',
    categoryLabel: 'KVC · Final (Anevrizma)',
    parameter: 'Anevrizma Cerrahi Çap Eşikleri & Pre-Op Tansiyon Hedefi',
    normalOrTargetValue: 'Pre-op Sistolik KB: 100–120 mmHg · Post-op saatlik idrar ≥ 30 ml/saat',
    criticalOrDangerLimit: 'AAA ≥ 5.0–5.5 cm · Renal Arter Anevrizması ≥ 2.0 cm (veya FMD/darlık/gebelik)',
    examNote: '10. Hafta Final (G.Ö. Taslak): %75 asemptomatik; ani yan/karın ağrısı + hematüri + şok = rüptür acili!'
  },
  {
    id: 'num-21',
    categoryId: 'kardiyoloji',
    categoryLabel: 'KVC · Final (PAH / ASO)',
    parameter: 'Periferik Arter Hastalığı ABI & Akut İskemi Süresi',
    normalOrTargetValue: 'Normal ABI: 0.90–1.30 (Kalsifik damarda > 1.30)',
    criticalOrDangerLimit: 'PAH < 0.90 · Kritik Ekstremite İskemisi ≤ 0.40 · Akut Arter Tıkanıklığı < 6 saat',
    examNote: '12. Hafta Final (PAH/ASO): Ekstremite yukarı kaldırılmaz, sıcak su torbası yasaktır, sigara kesinlikle bırakılır.'
  },
  {
    id: 'num-22',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final (TDP)',
    parameter: 'Total Diz Protezi (TDP) Eklem Açıları & Kriyoterapi',
    normalOrTargetValue: 'Hedef: 0° tam ekstansiyon + ≥ 90–110° fleksiyon · Buz uygulaması 15–20 dk',
    criticalOrDangerLimit: 'Diz altı yastık YASAK (fleksiyon kontraktürü) · Düşük ayak = Ortak peroneal sinir hasarı!',
    examNote: '13. Hafta Final (TDP): Destek yalnızca ayak bileği altına konur; DVT profilaksisi ve erken mobilizasyon şarttır.'
  },
  {
    id: 'num-23',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Final (Skolyoz)',
    parameter: 'Skolyoz Cobb Açısı & Post-Op Spinal Güvenlik Sınırları',
    normalOrTargetValue: '< 20° izlem · 20–40° korse (TLSO) · Log-rolling (2–3 kişi, omurga ekseni düz)',
    criticalOrDangerLimit: '≥ 40–45° cerrahi (PSE/Füzyon) · Yemek sonrası safralı kusma = SMA Sendromu!',
    examNote: '14. Hafta Final (Skolyoz): İlk 24–48 saat saatlik motor/duyu/sfinkter takibi; berrak akıntıda Halo testi.'
  }
];

export interface PostOpTimelineItem {
  period: string;
  wCode: string;
  primaryCause: string;
  clinicalSigns: string;
  nursingInterventions: string;
}

export interface VizeTopicComplicationGroup {
  id: string;
  topicTitle: string;
  caseReference: string;
  categoryId: CategoryId;
  examPeriod?: 'vize' | 'final';
  complications: {
    name: string;
    timingAndCause: string;
    clinicalFindings: string;
    nursingManagement: string;
  }[];
}

export interface AnesthesiaComplicationCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    complication: string;
    triggerOrMechanism: string;
    earlyAndClassicSigns: string;
    emergencyAndNursingAction: string;
  }[];
}

export interface AnesthesiaAntidoteItem {
  drugGroupOrCondition: string;
  agents: string;
  specificAntidote: string;
  nursingNote: string;
}

export const POSTOP_FEVER_TIMELINE_5W: PostOpTimelineItem[] = [
  {
    period: 'İlk 0 – 24 Saat (Ameliyat Günü)',
    wCode: 'İnflamatuar Yanıt / Kanama / Anestezi',
    primaryCause:
      'Cerrahi travmaya sistemik yanıt, Kanama / Hipovolemik Şok, Malign Hipertermi veya Atelektazi başlangıcı',
    clinicalSigns:
      '37.5–38°C hafif ateş (doku travması); Taşikardi + Hipotansiyon + Soğuk terleme + Drenaj > 100–150 ml/saat (Hemoraji)',
    nursingInterventions:
      '15 dk–1 saatlik yaşam bulgusu, drenaj ve gizli sızıntı izlemi, saatlik idrar (≥ 30 ml/saat) ve derin solunum egzersizi.'
  },
  {
    period: 'Post-Op 24 – 48. Saat (1. – 2. Gün)',
    wCode: '1. W — WIND (Akciğer / Atelektazi)',
    primaryCause:
      'Atelektazi ve Pnömoni (Ameliyat sonrası İLK 48 SAATTEKİ ATEŞİN EN SIK NEDENİ!)',
    clinicalSigns:
      '> 38°C ateş, takipne, dispne, taşikardi, akciğer bazallerinde solunum seslerinin azalması veya raller, SpO₂ düşüşü.',
    nursingInterventions:
      'Semi-Fowler (30–45°) pozisyonu, saat başı 10 kez derin solunum, kesi yerini yastıkla destekleyerek öksürme, triflo ve erken mobilizasyon.'
  },
  {
    period: 'Post-Op 48 – 72. Saat (2. – 3. Gün)',
    wCode: '2. W — WATER (Üriner Sistem) & FES',
    primaryCause:
      'Üriner Kateter (Foley) İlişkili İdrar Yolu Enfeksiyonu (İYE), IV Kateter Flebiti ve Ortopedide Yağ Embolisi Sendromu (24–72. saat)',
    clinicalSigns:
      'Ateş, dizüri, bulanık/kötü kokulu idrar, suprapubik hassasiyet; IV giriş yerinde kızarıklık/ağrı; FES\'te hipoksemi + konfüzyon + peteşi.',
    nursingInterventions:
      'Foley kateterin en erken dönemde çekilmesi, perine hijyeni, idrar torbasının mesane seviyesinin altında tutulması, bol sıvı alımı.'
  },
  {
    period: 'Post-Op 3. – 5. Gün',
    wCode: '3. W — WOUND (Cerrahi Alan Enfeksiyonu) & İleus',
    primaryCause:
      'Cerrahi Alan (Yara Yeri) Enfeksiyonu (CAEA), Anastomoz Kaçağı veya Paralitik İleus',
    clinicalSigns:
      'Yara yerinde kızarıklık, ısı artışı, ödem, zonklayıcı ağrı, pürülan akıntı ve ateş; batında distansiyon ve gaz-gaita çıkaramama.',
    nursingInterventions:
      'Aseptik pansuman, yara kültürü alınması, WBC/CRP takibi, diyabetikte kan şekeri (< 180 mg/dL) kontrolü, erken mobilizasyon.'
  },
  {
    period: 'Post-Op 5. – 10. Gün',
    wCode: '4. W — WALKING (DVT / Pulmoner Emboli) & Eviserasyon',
    primaryCause:
      'Derin Ven Trombozu (DVT), Pulmoner Emboli (PE) ve Yara Açılması (Dehissens / Eviserasyon - 5.–10. gün)',
    clinicalSigns:
      'Baldırda tek taraflı şişlik, ısı artışı, ağrı (DVT); ani dispne, batıcı göğüs ağrısı, taşikardi, hemoptizi (PE); yaradan pembe-somon sıvı gelişi (Dehissens).',
    nursingInterventions:
      'DMAH (Clexane), varis çorabı, ayak bileği pompalama egzersizi; eviserasyonda dizler fleksiyonda düşük Fowler ve steril ılık %0.9 NaCl kompres.'
  },
  {
    period: 'Post-Op > 7. Gün',
    wCode: '5. W — WONDER DRUGS (İlaç Ateşi & Derin Abse)',
    primaryCause:
      'Antibiyotik/ilaç ateşi, İntraabdominal abse veya Antibiyotik ilişkili C. difficile diyare/koliti',
    clinicalSigns:
      'Uzamış bacaklı (hektik) ateş, eozinofili, döküntü veya sulu-kötü kokulu diyare.',
    nursingInterventions:
      'Hekim istemiyle kültürlerin yenilenmesi, ilaç revizyonu ve sıvı-elektrolit dengesinin korunması.'
  }
];

export const VIZE_POSTOP_COMPLICATIONS: VizeTopicComplicationGroup[] = [
  {
    id: 'vize-komp-tiroid',
    topicTitle: '1. Tiroidektomi (Endokrin Cerrahi) Post-Op Komplikasyonları',
    caseReference: 'Vize Sunumu 1 · Ç.E. Vakası (Total Tiroidektomi)',
    categoryId: 'genel_cerrahi',
    complications: [
      {
        name: 'Kanama ve Boyun Hematomu (Akut Trakeal Bası)',
        timingAndCause: 'İlk 12–24 saat içinde tiroid yatağındaki zengin arteriyel/venöz damarlardan sızıntı.',
        clinicalFindings:
          'Boyunda şişlik/gerginlik, pansumanın dar gelmesi, boğulma hissi, sık yutkunma, stridor, dispne; kan yerçekimiyle boyun arkasına/enseye sızabilir.',
        nursingManagement:
          'Baş 30–45° Semi-Fowler tutulur; pansumanın üstü yanında mutlaka BOYUN ARKASI VE YASTIK kontrol edilir; trakea basısı varsa dikişlerin/klipslerin acil açılması için hekime haber verilir ve yatak başında steril trakeostomi seti bulundurulur.'
      },
      {
        name: 'Rekürren ve Süperior Laringeal Sinir Hasarı',
        timingAndCause:
          'Ameliyat sırasında sinirin kesilmesi, gerilmesi veya ödem/hematom basısı.',
        clinicalFindings:
          'Tek taraflı Rekürren hasar: Ses kısıklığı / çatallanması. Çift taraflı Rekürren hasar: Vokal kordların orta hatta kapanması → Akut stridor, afoni ve ASFFİKSİ (Boğulma!). Süperior dal hasarı: Ses çabuk yorulur, tiz ses çıkarılamaz ve sıvı yutarken aspirasyon gelişir.',
        nursingManagement:
          'Hasta uyandıktan sonra her 1–2 saatte bir kısa konuşturularak ("Adınız ne?" vb.) ses tonu değerlendirilir; yatak başında trakeostomi seti, oksijen ve aspiratör hazır tutulur.'
      },
      {
        name: 'Akut Hipokalsemi ve Tetani (Paratiroid Hasarı)',
        timingAndCause:
          'Post-op 24–72. saatlerde paratiroid bezlerinin yanlışlıkla çıkarılması, travmatize olması veya ödemi sonucu PTH düşüşü.',
        clinicalFindings:
          'En erken belirti: Ağız çevresi (perioral), dudaklar, el ve ayak parmak uçlarında uyuşma/karıncalanma (parestezi). Muayene: Chvostek pozitifliği (fasiyal sinire vurulunca yüz seğirmesi) ve Trousseau pozitifliği (tansiyon manşonu şişirilince ebe eli / karpal spazm). İleri evrede laringospazm, nöbet ve EKG\'de QT uzaması.',
        nursingManagement:
          'Serum Ca²⁺ düzeyi izlenir; yatak başında hazır bulundurulan IV %10 Kalsiyum Glukonat EKG monitörizasyonu altında yavaşça uygulanır (damar dışına kaçmamasına dikkat edilir, doku nekrozu yapar!).'
      },
      {
        name: 'Tiroid Fırtınası (Tirotoksik Kriz)',
        timingAndCause:
          'Hipertiroidili hastanın ötiroid hale getirilmeden ameliyata alınması veya cerrahi manipülasyonla kana aşırı T3/T4 salınımı (İlk 6–18 saat).',
        clinicalFindings:
          'Çok yüksek ateş (> 39–41°C), şiddetli taşikardi (> 140/dk) ve atriyal fibrilasyon, aşırı terleme, ajitasyon, deliryum, kusma ve yüksek debili kalp yetmezliği.',
        nursingManagement:
          'Soğutma önlemleri (soğuk uygulama, Parasetamol — Aspirin serbest T4\'ü artırdığı için KESİNLİKLE VERİLMEZ!), %100 O₂, IV sıvı, PTU (Propiltiyourasil), İyot (Lugol) ve Beta-bloker (Propranolol) uygulanır.'
      }
    ]
  },
  {
    id: 'vize-komp-gogus',
    topicTitle: '2. Göğüs Cerrahisi (VATS / Wedge Rezeksiyon / Torakotomi) Post-Op Komplikasyonları',
    caseReference: 'Vize Sunumu 2 · A.G.S. Vakası (Sol VATS + Wedge Rezeksiyon + Sualtı Kapalı Drenaj)',
    categoryId: 'genel_cerrahi',
    complications: [
      {
        name: 'Atelektazi ve Pnömoni',
        timingAndCause:
          'Torakotomi/VATS ağrısı nedeniyle hastanın derin nefes alamaması, öksürememesi ve KOAH zemininde mukus tıkacı (İlk 24–48 saat).',
        clinicalFindings:
          'Ateş (> 38°C), takipne, dispne, SpO₂ düşüşü, oskültasyonda bazallerde solunum seslerinin azalması ve raller.',
        nursingManagement:
          'Solunum egzersizinden 30 dk önce analjezik uygulanır, kesi yeri yastıkla desteklenerek öksürtülür, saat başı 10 kez triflo kullandırılır, mukolitik (Asist) ve bronkodilatör nebül verilir, erken mobilize edilir.'
      },
      {
        name: 'Tansiyon (Basınçlı) Pnömotoraks',
        timingAndCause:
          'Göğüs tüpünün yanlışlıkla klemplenmesi, kıvrılması veya pıhtıyla tıkanması sonucu plevral boşluktaki havanın dışarı çıkamayıp kalp ve sağlam akciğeri sıkıştırması.',
        clinicalFindings:
          'Ani şiddetli dispne, siyanoz, trakeanın sağlam tarafa kayması (deviasyon), juguler venöz dolgunluk, şiddetli hipotansiyon (obstrüktif şok) ve etkilenen tarafta solunum seslerinin tamamen kaybolması.',
        nursingManagement:
          'Göğüs tüpündeki klemp/kıvrılma DERHAL AÇILIR! Tüp asla nakil sırasında klemplenmez. Tüp tıkalıysa acil iğne dekompresyonu (2. İKA midklavikular hat) veya yeni tüp için hekime haber verilir.'
      },
      {
        name: 'Uzamış Hava Kaçağı ve Bronkoplevral Fistül',
        timingAndCause:
          'Wedge rezeksiyon/lobektomi stapler hattından veya bronş güdüğünden plevral boşluğa hava sızması.',
        clinicalFindings:
          'Sualtı drenaj şişesinde sadece öksürürken değil, hem inspiryum hem ekspiryumda SÜREKLİ HAVA KABARCIĞI (fokurdama) görülmesi; pembe köpüklü balgam ve ani öksürük.',
        nursingManagement:
          'Kaçağın hasta kaynaklı mı yoksa bağlantı yerlerinden mi olduğunu anlamak için bağlantı noktaları kontrol edilir; tüp uzun süre klemplenmez ve hekime bildirilir.'
      },
      {
        name: 'Cilt Altı (Subkutan) Amfizemi',
        timingAndCause:
          'Plevral boşluktaki havanın göğüs tüpü kenarından cilt altı dokulara (göğüs duvarı, boyun ve yüze) sızması.',
        clinicalFindings:
          'Göğüs ve boyun cildine dokunulduğunda "karda yürüme sesi / çıtırtı" (krepitasyon) hissedilmesi, boyun ve göz kapaklarında şişme.',
        nursingManagement:
          'Cilt altı amfizeminin sınırları tükenmez kalemle çizilerek saatlik genişleyip genişlemediği (ve hava yolu basısı yapıp yapmadığı) izlenir; göğüs tüpü açıklığı kontrol edilir.'
      },
      {
        name: 'Masif Hemotoraks',
        timingAndCause:
          'İnterkostal arterlerden veya akciğer parankiminden post-op kanama.',
        clinicalFindings:
          'Göğüs tüpünden saatte > 100–150 ml parlak kırmızı ve sıcak kan gelmesi, hipotansiyon, taşikardi, Hb/Hct düşüşü.',
        nursingManagement:
          'Saatlik drenaj kaydedilir, tüp kesinlikle klemplenmez, IV sıvı/kan transfüzyonu hazırlığı yapılır ve acil re-torakotomi/VATS için cerraha haber verilir.'
      }
    ]
  },
  {
    id: 'vize-komp-ortopedi',
    topicTitle: '3. Kırık Cerrahisi, Alçı/Atel ve Çoklu Travma Post-Op Komplikasyonları',
    caseReference: 'Vize Sunumu 3 · S.S. Vakası (Çoklu Kırık, Alçı/Atel, Eksternal Fiksatör ve Kalça Cerrahisi)',
    categoryId: 'ortopedi',
    complications: [
      {
        name: 'Akut Kompartman Sendromu (Erken Dönem - İlk 24–48 Saat)',
        timingAndCause:
          'Kapalı kas fasyası içinde kırık hematomu/ödem veya dıştan sıkı alçı/bandaj nedeniyle doku basıncının artarak mikrodolaşımı durdurması.',
        clinicalFindings:
          '6P Bulguları: 1. Pain (En erken bulgu: Pasif germeyle şiddetlenen ve narkotik analjeziğe yanıt vermeyen ağrı), 2. Paresthesia (Uyuşma), 3. Pallor (Solukluk), 4. Paralysis (Hareket kaybı), 5. Pulselessness (Nabızsızlık - geç bulgu), 6. Poikilothermia (Soğukluk). Gecikirse Volkmann iskemik kontraktürü ve rabdomiyoliz/ABY gelişir.',
        nursingManagement:
          'Sıkı alçı/bandaj derhal gevşetilir veya ikiye kesilir (bivalving); ekstremite KALP SEVİYESİNDE tutulur (asla kalp seviyesinin üzerine kaldırılmaz ve buz uygulanmaz!); acil FASYOTOMİ ameliyatına hazırlanır.'
      },
      {
        name: 'Yağ Embolisi Sendromu (FES - Erken Dönem 24–72. Saat)',
        timingAndCause:
          'Uzun kemik (femur, tibia), pelvis veya çoklu kırıklarda kemik iliğindeki yağ damlacıklarının dolaşıma geçip akciğer ve beyin kapillerlerini tıkaması.',
        clinicalFindings:
          'Klasik Triad: (1) Ani dispne, takipne, hipoksemi (ARDS), (2) Konfüzyon, huzursuzluk, ajitasyon (beyin hipoksisi), (3) Boyun, ön göğüs duvarı, aksilla ve konjonktivada PETEŞİYAL DÖKÜNTÜ.',
        nursingManagement:
          'Kırık ekstremitenin erken ve tam immobilizasyonu sağlanır, yüksek akımlı O₂ / mekanik ventilasyon desteği verilir, Semi-Fowler pozisyonu ve sıvı dengesi izlenir.'
      },
      {
        name: 'Derin Ven Trombozu (DVT) ve Pulmoner Emboli (PE)',
        timingAndCause:
          'İmmobilizasyon, venöz staz, damar endotel hasarı ve hiperkoagülabilite (Virchow Triadı).',
        clinicalFindings:
          'DVT: Baldırda tek taraflı şişlik (çevre artışı), ısı artışı, kızarıklık ve hassasiyet. PE: Ani batıcı göğüs ağrısı, dispne, takipne, taşikardi, hemoptizi ve desatürasyon.',
        nursingManagement:
          'DMAH (Enoksaparin/Clexane), antiembolik varis çorabı/pnömatik kompresyon, saat başı ayak bileği pompalama egzersizi, erken mobilizasyon; DVT şüphesinde bacağa ASLA masaj yapılmaz.'
      },
      {
        name: 'Alçı Sendromu (Superior Mezenterik Arter Sendromu)',
        timingAndCause:
          'Gövde veya kalça spika alçısı uygulanan hastalarda duodenumun 3. kıtasının sıkışması sonucu gelişen mekanik obstrüksiyon.',
        clinicalFindings:
          'Şiddetli karın ağrısı, batında distansiyon, inatçı bulantı ve safralı kusma.',
        nursingManagement:
          'Alçının karın bölgesine pencere açılır (gevşetilir), NG sonda ile mide dekompresyonu sağlanır, hasta yüzüstü/sol yan pozisyona alınır.'
      },
      {
        name: 'Geç Dönem Kırık Komplikasyonları (Kaynama Sorunları ve AVN)',
        timingAndCause:
          'Yetersiz immobilizasyon, enfeksiyon, sigara, ileri yaş, diyabet veya kemik başı kanlanmasının bozulması.',
        clinicalFindings:
          'Delayed Union: Kaynamanın normal sürede olmaması (gecikmesi). Non-union: Kaynamanın tamamen durması ve yalancı eklem (psödoartroz) oluşması. Malunion: Kırık uçlarının yanlış/açılı kaynaması (deformite). Avasküler Nekroz (AVN): Femur başı veya skafoid kırığında kemik dokusunun kanlanamayıp ölmesi.',
        nursingManagement:
          'Kemik iyileşmesi için yeterli protein, kalsiyum, D ve C vitamini desteği, sigaranın bıraktırılması, hekim izni olmadan erken yük verilmemesi ve çivi dibi enfeksiyonunun (osteomiyelit) önlenmesi.'
      }
    ]
  },
  {
    id: 'vize-komp-cabg',
    topicTitle: '4. CABG ve Açık Kalp Cerrahisi Post-Op Komplikasyonları',
    caseReference: 'Vize Sunumu 4 · Z.K. Vakası (CABG × 3, EF %25, KPB ve Mediasten/Toraks Tüpü)',
    categoryId: 'kardiyoloji',
    complications: [
      {
        name: 'Kardiyak Tamponad (En Ölümcül Erken Mekanik Komplikasyon!)',
        timingAndCause:
          'Mediasten tüpünün pıhtı ile tıkanması veya perikardiyal boşluğa hızlı kanama sonucu kalbin sıkışıp diyastolde dolamaması.',
        clinicalFindings:
          'Beck Triadı: (1) Arteriyel Hipotansiyon, (2) Juguler Venöz Dolgunluk ve CVP yükselmesi (> 12–15 cmH₂O), (3) Kalp seslerinin derinden/boğuk gelmesi + Mediasten tüpü drenajının ANİDEN KESİLMESİ, taşikardi ve pulsus paradoksus.',
        nursingManagement:
          'Mediasten tüpü açıklığı kontrol edilir, derhal cerraha haber verilir, acil yatak başı perikardiyosentez veya re-sternotomi hazırlığı yapılır (bu tabloda inotrop/sıvı tek başına yetmez, mekanik bası kaldırılmalıdır!).'
      },
      {
        name: 'Düşük Kardiyak Debi Sendromu ve Miyokard İskemisi',
        timingAndCause:
          'Pre-op düşük EF (%25), miyokardiyal stunning (sersemleme), greft spazmı/trombozu veya hipovolemi/hipotermi.',
        clinicalFindings:
          'Hipotansiyon (Sistolik < 90 mmHg), saatlik idrar çıkışının < 30 ml/saat (oligüri) olması, soğuk-soluk-siyanotik ekstremiteler, zayıf periferik nabızlar, EKG\'de ST-T değişikliği ve Troponin artışı.',
        nursingManagement:
          'Sürekli EKG ve invaziv arteriyel basınç izlemi, CVP takibi, istemlenen inotrop (Dobutamin, Dopamin, Noradrenalin) veya vazodilatatör (Nitrogliserin) infüzyonu, normoterminin sağlanması.'
      },
      {
        name: 'Postoperatif Aritmiler (Atriyal Fibrilasyon ve Ventriküler Aritmiler)',
        timingAndCause:
          'Elektrolit dengesizliği (özellikle Hipokalemi K⁺ < 3.5 mEq/L ve Hipomagnezemi), perikardiyal inflamasyon ve KPB etkisi.',
        clinicalFindings:
          'Post-op 2.–4. günlerde en sık Atriyal Fibrilasyon (AF - düzensiz nabız, çarpıntı); hipokalemi varlığında ölümcül Ventriküler Taşikardi (VT) veya Ventriküler Fibrilasyon (VF).',
        nursingManagement:
          'Sürekli telemetri/EKG izlemi, serum potasyum düzeyinin 4.0–4.5 mEq/L aralığında tutulması (Lasix alanlarda sıkı K⁺ takibi!), Beta-bloker (Beloc) veya Amiodaron uygulanması.'
      },
      {
        name: 'Post-KPB Koagülopati ve Cerrahi Kanama (Heparin Rebound)',
        timingAndCause:
          'KPB sırasında verilen yüksek doz Heparin\'in yeniden dolaşıma salınması (Heparin rebound), trombosit yıkımı, hipotermi veya anastomoz sızıntısı.',
        clinicalFindings:
          'Göğüs/mediasten tüplerinden saatte > 100–150 ml parlak kırmızı drenaj, ACT/aPTT uzaması, hipotansiyon ve taşikardi.',
        nursingManagement:
          'Saatlik drenaj takibi, hastanın ısıtılması (hipotermi pıhtılaşmayı bozar!), Heparin etkisi sürüyorsa spesifik antidotu olan PROTAMİN SÜLFAT\'ın yavaş IV uygulanması, TDP/trombosit/eritrosit replasmanı.'
      },
      {
        name: 'Akut Böbrek Yetmezliği (ABY) ve Sternum Enfeksiyonu (Mediastinit)',
        timingAndCause:
          'KPB süresinin uzaması ve düşük debiye bağlı renal hipoperfüzyon; diyabet ve uygunsuz göğüs hareketlerine bağlı sternum dehissensi.',
        clinicalFindings:
          'ABY: Saatlik idrar < 30 ml/saat, üre/kreatinin ve potasyum artışı. Mediastinit: Göğüs kemiğinde hareketlilik/"klik" sesi, pürülan akıntı ve yüksek ateş.',
        nursingManagement:
          'Saatlik AÇT, böbrek perfüzyonunun korunması; sternum için 8–12 hafta > 2–3 kg kaldırmama, sternal korse ve öksürürken göğsü yastıkla destekleme.'
      }
    ]
  },
  {
    id: 'vize-komp-ameliyathane',
    topicTitle: '5. Ameliyathane ve İntraoperatif Döneme Özgü Komplikasyonlar',
    caseReference: 'Vize Sunumu 5 · Ameliyathane Hemşireliği, Pozisyonlama ve Kanıta Dayalı Hemşirelik',
    categoryId: 'genel_cerrahi',
    complications: [
      {
        name: 'Perioperatif İstem Dışı Hipotermi (< 36.0 °C)',
        timingAndCause:
          'Soğuk ameliyathane ortamı, anesteziklerin termoregülasyonu baskılaması, açık vücut boşlukları ve soğuk IV/yıkama sıvıları.',
        clinicalFindings:
          'Vücut sıcaklığının < 36°C olması, uyanma döneminde şiddetli titreme (oksijen tüketimini %400 artırır!), koagülopati/kanama artışı, anestezik ilaçların etkisinin uzaması ve Cerrahi Alan Enfeksiyonu (CAEA) riskinin 3 kat artması.',
        nursingManagement:
          'Aktif sıcak hava üflemeli ısıtma battaniyesi (Bair Hugger), ısıtılmış IV ve irrigasyon sıvıları kullanımı, açıkta kalan vücut yüzeylerinin örtülmesi.'
      },
      {
        name: 'Cerrahi Pozisyona Bağlı Periferik Sinir Hasarları ve Bası Yaraları',
        timingAndCause:
          'Genel anestezi altında koruyucu refleksleri kaybolmuş hastada uygunsuz açı ve desteksiz kemik çıkıntıları.',
        clinicalFindings:
          'Supine\'de kolun > 90° açılması → Brakiyal pleksus felci; Dirsek basısı → Ulnar sinir hasarı; Litotomide üzengi/bacaklık basısı → Ortak peroneal sinir hasarı (Düşük ayak / Foot drop!); Prone pozisyonunda → Göz (retinal arter) basısı ve körlük.',
        nursingManagement:
          'Kol abduksiyonu < 90° ve avuç içi yukarı (supinasyon) tutulur; litotomide her iki bacak aynı anda kaldırılıp indirilir ve fibula başı silikon pedle desteklenir.'
      },
      {
        name: 'Elektrocerrahi (Koter) Yanıkları ve Cerrahi Yangın',
        timingAndCause:
          'Monopolar koter topraklama (nötr) plağının tam yapışmaması veya Cerrahi Yangın Üçgeni (Koter + Alkol bazlı antiseptik + Oksijen).',
        clinicalFindings:
          'Topraklama plağı altında veya hastanın metal masa/EKG elektroduna temas eden bölgelerinde derin termal yanık; örtülerin alev alması.',
        nursingManagement:
          'Nötr plak kılsız, kuru, yara/skar/metal protez olmayan geniş kas dokusu (uyluk/kalça) üzerine tam temasla yapıştırılır; alkol bazlı cilt antiseptiği tamamen kuruyana kadar (en az 3 dk) örtü örtülmez ve koter kullanılmaz.'
      }
    ]
  },
  {
    id: 'final-komp-amputasyon',
    topicTitle: '6. Ampütasyon Cerrahisi (Transtibial / Diz Altı) Post-Op Komplikasyonları',
    caseReference: '9. Hafta Final · O.K. Vakası (Sol Diz Altı Ampütasyon — ASY & Akut İskemi)',
    categoryId: 'ortopedi',
    examPeriod: 'final',
    complications: [
      {
        name: 'Güdükten Masif Arteriyel Hemoraji ve Hematom',
        timingAndCause:
          'İlk 24–48 saatte büyük damar ligasyonunun gevşemesi veya üçlü antitrombotik (Oksapar + Coraspin + Pletal) tedavinin kanama eğilimini artırması.',
        clinicalFindings:
          'Pansumandan hızla yayılan parlak kırmızı fışkırır kanama, drenaj artışı, taşikardi, hipotansiyon, güdükte gerginlik ve Hgb/Hct düşüşü.',
        nursingManagement:
          'Yatak başında mutlaka CERRAHİ TURNİKE bulundurulur! Kanamada steril direkt bası / proksimale turnike uygulanır, güdük eleve edilir, ilk 4 saat saatte bir DEÜ NVT takibi yapılır ve acilen cerraha haber verilir.'
      },
      {
        name: 'Kalça ve Diz Fleksiyon Kontraktürü',
        timingAndCause:
          '48. saatten sonra güdük altında yastık bırakılması, güdüğün yatak/sandalye kenarından sarkıtılması ve hareketsizlik.',
        clinicalFindings:
          'Eklemde ekstansiyon kaybı, kalça/dizin bükülü kalması ve proteze uyumun imkânsızlaşması.',
        nursingManagement:
          'İlk 24–48 saat hafif elevasyon sonrası 48. SAATTE YASTIK KESİNLİKLE KALDIRILIR. Post-op 3.–4. günden itibaren günde 2–3 kez 20–30 dk YÜZÜSTÜ (PRONE) pozisyon verilir ve aktif egzersiz yaptırılır.'
      },
      {
        name: 'Fantom Ekstremite Ağrısı, Nöroma ve Güdük Enfeksiyonu / Dehissens',
        timingAndCause:
          'Kesilen periferik sinirlerin kortikal yeniden yapılanması (nöropatik ağrı), diyabet/iskemi veya sıkı/yanlış bandajlama.',
        clinicalFindings:
          'Olmayan ayakta yanma, batma, kramp veya elektrik çarpması hissi (gece yataktan kalkıp düşme riski!); güdükte kızarıklık, pürülan akıntı veya "armut güdük" ödemi.',
        nursingManagement:
          'Fantom ağrının gerçek nörolojik durum olduğu açıklanır; farmakoterapi + AYNA TERAPİSİ (Mirror Therapy) ve mobilizasyondan 30 dk önce analjezik uygulanır. 10 cm bandajla SEKİZ (8) sargı yapılır, 6–8 saatte bir 15–20 dk havalandırılır.'
      }
    ]
  },
  {
    id: 'final-komp-anevrizma-damar',
    topicTitle: '7. Anevrizma (Renal/Aort) & Periferik Damar Cerrahisi (PAH/ASO) Komplikasyonları',
    caseReference: '10. Hafta Final (G.Ö. Taslak · Renal Arter Anevrizması) & 12. Hafta Final (PAH/ASO)',
    categoryId: 'kardiyoloji',
    examPeriod: 'final',
    complications: [
      {
        name: 'Anevrizma Rüptürü, Anastomoz Kanaması ve Endoleak',
        timingAndCause:
          'Pre-op kontrolsüz hipertansiyon (SKB > 120 mmHg) veya post-op damar sütür hattı/EVAR greft sızıntısı.',
        clinicalFindings:
          'Ani şiddetli yan/bel/karın ağrısı, hematüri, 28F batın dreninde parlak kırmızı kanama artışı, hipotansiyon, taşikardi, Hgb/Hct düşüşü ve hemorajik şok.',
        nursingManagement:
          'Pre-op SKB 100–120 mmHg tutulur; post-op sık vital/dren/karın çevresi izlemi, geniş çift IV yol ve kan ürünü hazırlığı yapılır; ani hipotansiyonda acil cerrahi bildirim yapılır.'
      },
      {
        name: 'Akut Böbrek Hasarı (ABH) ve Renal Arter Trombozu',
        timingAndCause:
          'Renal arter klempleme süresi, kontrast nefropatisi, intraoperatif hipotansiyon veya rekonstrüksiyon hattında tromboz (Choksi 2023: Açık %7, EVAR %4.9).',
        clinicalFindings:
          'Saatlik idrar çıkışının < 30 ml/saat (< 0.5 ml/kg/saat) olması, serum üre/kreatinin artışı, eGFR düşüşü, hiperkalemi ve sıvı yüklenmesi.',
        nursingManagement:
          'Saatlik AÇT ve Foley idrar izlemi (ADQI/POQI GRADE 1A), günlük üre/kreatinin/eGFR/potasyum takibi, nefrotoksik ajanlardan (NSAİİ, aminoglikozid) kaçınma ve böbrek perfüzyonunun (OAB) korunması.'
      },
      {
        name: 'Greft Tıkanıklığı / Akut Ekstremite İskemisi (6P) ve Paralitik İleus',
        timingAndCause:
          'Bypass greftinde tromboz/emboli veya median laparotomi + opioid kullanımına bağlı bağırsak motilitesinin durması (G.Ö.: bağırsak sesi 0/0/0/0).',
        clinicalFindings:
          'Ekstremitede 6P bulguları ve Doppler nabız kaybı (ilk 6 saat kritik!); batında distansiyon, gaz-gaita çıkışı olmaması ve bulantı/kusma.',
        nursingManagement:
          'Saatlik Doppler nabız + renk/ısı/duyu kontrolü (bacak ısıtılmaz, sıcak su torbası yasak, kalp seviyesinden yukarı kaldırılmaz!); ileusta NG dekompresyon, oral stop, erken mobilizasyon ve elektrolit (K⁺) takibi.'
      }
    ]
  },
  {
    id: 'final-komp-protez-skolyoz',
    topicTitle: '8. Total Kalça/Diz Protezi (TKP/TDP) & Skolyoz/Omurga Cerrahisi Komplikasyonları',
    caseReference: '11. Hafta Final (TKP) · 13. Hafta Final (TDP) · 14. Hafta Final (Skolyoz / PSE)',
    categoryId: 'ortopedi',
    examPeriod: 'final',
    complications: [
      {
        name: 'Total Kalça Protezi Dislokasyonu (Çıkık) & Total Diz Protezi Fleksiyon Kontraktürü',
        timingAndCause:
          'TKP\'de kalçanın > 90° fleksiyona getirilmesi, bacak bacak üstüne atma (adduksiyon) veya iç rotasyon; TDP\'de diz altına yastık konulması.',
        clinicalFindings:
          'TKP çıkığında ani şiddetli kalça ağrısı, ameliyatlı bacakta kısalma ve dış rotasyon + tıklama sesi. TDP kontraktüründe 0° tam ekstansiyon kaybı ve topallama.',
        nursingManagement:
          'TKP\'de bacak arası ABDUKSİYON YASTIĞI, max 90° fleksiyon ve yüksek klozet. TDP\'de DİZ ALTI YASTIK YASAK (sadece ayak bileği altına destek), buz (15–20 dk) ve erken ekstansiyon/fleksiyon egzersizleri.'
      },
      {
        name: 'Ortak Peroneal Sinir Hasarı (Düşük Ayak) & Periprostetik Enfeksiyon / DVT',
        timingAndCause:
          'TDP/TKP ameliyatında sinir traksiyonu veya fibula başına bası; protezlerde yüksek tromboemboli ve derin enfeksiyon riski.',
        clinicalFindings:
          'Ayak bileğini dorsifleksiyona getirememe (düşük ayak) ve ayak sırtında uyuşma; tek taraflı baldır şişliği/ısı artışı (DVT); eklemde ateş/pürülan akıntı.',
        nursingManagement:
          'Post-op her kontrolde ayak bileği dorsifleksiyonu ve 1.–2. parmak arası duyu değerlendirilir; DMAH (Clexane), varis çorabı, saat başı ayak bileği pompalama ve sıkı aseptik pansuman uygulanır.'
      },
      {
        name: 'Spinal Kord Basısı / BOS Kaçağı & Superior Mezenterik Arter (SMA) Sendromu (Skolyoz)',
        timingAndCause:
          'Skolyoz vidalama (PSE) sonrası epidural hematom/vida malpozisyonu, dural yırtık veya omurga uzamasına bağlı duodenumun aort-SMA arasında sıkışması.',
        clinicalFindings:
          'Alt ekstremitede yeni güçsüzlük/his kaybı, idrar-gaita inkontinansı; pansumanda Halo bulgulu berrak BOS sızıntısı; yemek sonrası bol safralı fışkırır kusma ve epigastrik distansiyon (SMA).',
        nursingManagement:
          'Omurga ekseni korunarak KÜTÜK ÇEVİRME (log-rolling), saatlik motor/duyu/sfinkter izlemi; nörolojik defisitte acil cerrahi bildirim; SMA\'da oral stop, NG sonda ve sol yan / diz-göğüs pozisyonu.'
      }
    ]
  },
  {
    id: 'final-komp-kapak',
    topicTitle: '9. Kalp Kapak Cerrahisi (Mitral / Aort Replasmanı) Post-Op Komplikasyonları',
    caseReference: '15. Hafta Final · Mekanik / Biyoprotez Kapak Cerrahisi & Warfarin Yönetimi',
    categoryId: 'kardiyoloji',
    examPeriod: 'final',
    complications: [
      {
        name: 'Kapak Trombozu, Sistemik Tromboemboli ve Warfarin Kanaması',
        timingAndCause:
          'Mekanik kapaklarda INR\'nin hedefin (< 2.5) altına düşmesi (K vitamini dalgalanması/ilaç aksatma) veya aşırı yükselmesi (INR > 4.0).',
        clinicalFindings:
          'Subterapötik INR: Ani nörolojik defisit (inme), mekanik kapak "klik" sesinin kaybolması ve ani dispne. Yüksek INR: Epistaksis, hematüri, melena, diş eti kanaması ve intrakraniyal kanama.',
        nursingManagement:
          'Hedef INR 2.5–3.5 sıkı izlemi, K vitaminli yeşil yapraklı sebzelerin sabit tutulması, düzenli saatte Warfarin alımı; aşırı doz/kanamada K Vitamini + TDP ve acil hekim bildirimi.'
      },
      {
        name: 'İnfektif Endokardit (Prostetik Kapak Endokarditi)',
        timingAndCause:
          'Diş çekimi, invaziv ürolojik/GİS işlemleri veya kateter enfeksiyonlarına bağlı bakteriyeminin yapay kapak üzerinde vejetasyon oluşturması.',
        clinicalFindings:
          'Açıklanamayan inatçı ateş, üşüme-titreme, yeni/değişen kalp üfürümü, splinter hemoraji, Osler nodülleri ve halsizlik.',
        nursingManagement:
          'Tüm diş ve invaziv işlemler öncesi hekime mekanik/biyoprotez kapak bildirimi ve antibiyotik profilaksisi, ağız hijyeni (yumuşak fırça), aseptik kateter bakımı ve erken ateş bildirim eğitimi.'
      },
      {
        name: 'Atriyal Fibrilasyon, AV İletim Bloğu (Pacemaker İhtiyacı) ve Düşük Kardiyak Debi',
        timingAndCause:
          'Kapak anülüsüne (özellikle aort/mitral) komşu iletim yollarında ödem/travma ve KPB sonrası elektrolit dengesizliği.',
        clinicalFindings:
          'EKG\'de P dalgası kaybı/düzensiz RR (AF), şiddetli bradikardi/tam AV blok, hipotansiyon, CVP artışı ve saatlik idrar < 30 ml/saat.',
        nursingManagement:
          'Sürekli EKG ve epikardiyal geçici pacemaker teli/pil kontrolü, serum K⁺ (4.0–4.5 mEq/L) ve Mg²⁺ replasmanı, saatlik AÇT ve sternotomi 5K koruma kuralları.'
      }
    ]
  }
];

export const ANESTHESIA_COMPLICATIONS: AnesthesiaComplicationCategory[] = [
  {
    id: 'anes-genel-solunum',
    title: '1. Genel Anesteziye Özgü Hava Yolu ve Solunum Komplikasyonları',
    subtitle:
      'Ekstübasyon ve Ayılma Ünitesi (PACU) Döneminde En Sık Görülen Akut Solunum Acilleri',
    items: [
      {
        complication: 'Dil Geriye Kaçması (Üst Hava Yolu Obstrüksiyonunun En Sık Nedeni!)',
        triggerOrMechanism:
          'Genel anesteziklerin ve kas gevşeticilerin etkisiyle farenks ve dil kaslarının tonusunu kaybederek hipofarenksi kapatması.',
        earlyAndClassicSigns:
          'Horlama tarzı gürültülü solunum, burun kanadı solunumu, interkostal/suprasternal çekilmeler, paradoksal göğüs-karın hareketi ve SpO₂ düşüşü.',
        emergencyAndNursingAction:
          '1. Baş-geri çene-yukarı (Head-tilt / Chin-lift) veya Çene itme (Jaw-thrust - boyun travması varsa) manevrası uygulanır, 2. Orofaringeal veya nazofaringeal airway yerleştirilir, 3. Kontrendikasyon yoksa baş yana çevrilir (Recovery pozisyonu) ve %100 O₂ verilir.'
      },
      {
        complication: 'Laringospazm (Akut Vokal Kord Spazmı)',
        triggerOrMechanism:
          'Yüzeyel anestezi sırasında ekstübasyon yapılması veya farenksteki kan, tükürük, kusmuk sekresyonlarının vokal kordları irrite etmesi.',
        earlyAndClassicSigns:
          'Kısmi spazmda tiz sesli İNSPİRATUAR STRİDOR ("ötme sesi"); tam spazmda ise göğüs hareketi çabasına rağmen HİÇ HAVA GİRİŞ-ÇIKIŞI OLMAMASI (sessiz göğüs), hızla gelişen siyanoz ve bradikardi.',
        emergencyAndNursingAction:
          '1. Farenksteki sekresyonlar nazikçe aspire edilir, 2. Jaw-thrust manevrası ile yüz maskesinden %100 O₂ ile SÜREKLİ POZİTİF BASINÇ (CPAP / Ambu) uygulanır, 3. Açılmazsa hekim istemiyle küçük doz Propofol veya Süksinilkolin verilerek yeniden entübe edilir.'
      },
      {
        complication: 'Bronkospazm (Alt Hava Yolu Spazmı)',
        triggerOrMechanism:
          'Özellikle KOAH, astım veya sigara öyküsü olan hastalarda (Vize A.G.S. ve Z.K. vakaları!) trakeal tüp irritasyonu, aspirasyon veya histamin salıcı ilaçlar.',
        earlyAndClassicSigns:
          'EKSPİRATUAR WHEEZİNG (Hışıltılı solunum), uzamış ekspiryum süresi, dispne, taşikardi, havayolu basıncı artışı ve hiperkapni.',
        emergencyAndNursingAction:
          '%100 O₂ verilir, yatak başı yükseltilir, kısa etkili Beta-2 agonist (Salbutamol/Ventolin) ve antikolinerjik (İpratropium) nebül ile IV kortikosteroid (Metilprednizolon/Dekort) uygulanır.'
      },
      {
        complication: 'Aspirasyon Pnömonisi (Mendelson Sendromu)',
        triggerOrMechanism:
          'Preoperatif açlık süresine uyulmaması, acil cerrahi, gebelik veya ileus nedeniyle mide içeriğinin (pH < 2.5 ve hacim > 25 ml) akciğerlere kaçması.',
        earlyAndClassicSigns:
          'Ağızda mide içeriği görülmesi, ani bronkospazm, öksürük, siyanoz, taşikardi, akciğer ödemi ve ARDS.',
        emergencyAndNursingAction:
          'Hasta derhal baş-aşağı (Trendelenburg) ve sağ yan pozisyona alınır, ağız ve farenks hızla aspire edilir, entübasyon ve pozitif basınçlı %100 O₂ desteği sağlanır.'
      },
      {
        complication: 'Rezidüel Kürarizasyon (Kas Gevşetici Etkisinin Uzaması) ve Hipoventilasyon',
        triggerOrMechanism:
          'Ameliyatta kullanılan nöromüsküler blokerlerin (Roküronyum vb.) veya opioidlerin hipotermi, böbrek/karaciğer yetmezliği nedeniyle tam yıkılamaması.',
        earlyAndClassicSigns:
          'Hastanın başını yataktan 5 saniye boyunca kaldıramaması, dilini dışarı çıkaramaması, el sıkma gücünün çok zayıf olması, sığ/yüzeyel solunum ve PaCO₂ artışı.',
        emergencyAndNursingAction:
          'Solunum desteklenir, hasta ısıtılır ve hekim istemiyle spesifik antidotlar uygulanır: Roküronyum için Sugammadeks (Bridion) veya Neostigmin + Atropin; Opioid için Nalokson; Benzodiazepin için Flumazenil.'
      }
    ]
  },
  {
    id: 'anes-malign-hipertermi',
    title: '2. Malign Hipertermi (Anestezinin En Ölümcül Farmakogenetik Acili!)',
    subtitle:
      'İnhalasyon Anestezikleri ve Süksinilkolin Tetiklemesi, Erken Bulgular ve Dantrolen Sodyum Yönetimi',
    items: [
      {
        complication: 'Malign Hipertermi (MH) Krizi',
        triggerOrMechanism:
          'Genetik yatkınlığı (RYR1 reseptör mutasyonu) olan bireylerde uçucu İNHALASYON ANESTEZİKLERİ (Sevofluran, İzofluran, Desfluran, Halotan) ve depolarizan kas gevşetici SÜKSİNİLKOLİN verilmesiyle iskelet kası hücre içine kontrolsüz Kalsiyum (Ca²⁺) salınımı.',
        earlyAndClassicSigns:
          'EN ERKEN BULGULAR: (1) Açıklanamayan End-Tidal CO₂ (ETCO₂) artışı (hiperkapni), (2) Masseter (çene) kas spazmı ve jeneralize kas rijiditesi, (3) Açıklanamayan sinüs taşikardisi ve takipne. GEÇ BULGULAR: Vücut sıcaklığının her 5 dakikada 1°C artarak 41–43°C\'ye ulaşması (Ateş GEÇ bulgudur!), rabdomiyoliz, kola rengi koyu idrar (miyoglobinüri), şiddetli hiperkalemi (aritmi) ve kombine metabolik + respiratuar asidoz.',
        emergencyAndNursingAction:
          '1. Tetikleyici inhalasyon anesteziği ve Süksinilkolin DERHAL KESİLİR, %100 O₂ ile yüksek akımlı hiperventilasyon başlanır.\n2. SPESİFİK ANTİDOT: İV DANTROLEN SODYUM (2.5 mg/kg başlangıç dozu, yalnızca koruyucu içermeyen steril distile su ile sulandırılır!).\n3. AKTİF SOĞUTMA: +4°C soğuk %0.9 NaCl IV infüzyonu, boyun/aksilla/kasık bölgelerine buz paketleri, soğuk mide/rektum lavajı (Hipotermiyi önlemek için vücut sıcaklığı 38.0°C\'ye indiğinde aktif soğutma DURDURULUR!).\n4. Hiperkalemi ve asidoz için IV Sodyum Bikarbonat, İnsülin + Dekstroz; miyoglobinürik böbrek yetmezliğini önlemek için Furosemid/Mannitol ile idrar çıkışı ≥ 2 ml/kg/saat tutulur.'
      }
    ]
  },
  {
    id: 'anes-spinal-epidural',
    title: '3. Spinal ve Epidural (Rejyonel / Nöroaksiyel) Anesteziye Özgü Komplikasyonlar',
    subtitle:
      'Spinal Baş Ağrısı (PDPH), Sempatik Blokaj Hipotansiyonu, Total Spinal Blok, Glob Vezikale ve Epidural Hematom',
    items: [
      {
        complication: 'Spinal Sonrası Baş Ağrısı (Post-Dural Ponksiyon Baş Ağrısı - PDPH)',
        triggerOrMechanism:
          'Spinal iğnenin dura materde açtığı delikten BOS sızmaya devam etmesi sonucu kafa içi BOS basıncının düşmesi ve hasta ayağa kalktığında beyin zarlarının gerilmesi (Genellikle post-op 24–48. saatte başlar, genç hastalarda ve kalın iğnede sık).',
        earlyAndClassicSigns:
          'OTURMAKLA VE AYAĞA KALKMAKLA ŞİDDETLENEN, DÜZ (SIRTÜSTÜ) YATMAKLA AZALAN VEYA GEÇEN çift taraflı frontal/oksipital zonklayıcı baş ağrısı, ense sertliği, fotofobi, bulantı ve kulak çınlaması.',
        emergencyAndNursingAction:
          '1. Yatak başı düz (0–15°) pozisyonda yatak istirahati sağlanır.\n2. BOS üretimini artırmak için bol oral ve IV sıvı (hidrasyon) verilir.\n3. Serebral vazokonstriksiyon için kafeinli içecekler (kahve/çay) ve kafeinli analjezikler (Parasetamol + Kafein) verilir.\n4. 48–72 saatte geçmeyen dirençli vakalarda hastanın kendi venöz kanının (15–20 ml) epidural aralığa enjekte edildiği EPİDURAL KAN YAMASI (Blood Patch) uygulanır.'
      },
      {
        complication: 'Sempatik Blokaja Bağlı Hipotansiyon ve Bradikardi',
        triggerOrMechanism:
          'Spinal/epidural anestezide sempatik sinir liflerinin bloke olması sonucu arteriyol ve venüllerde vazodilatasyon, periferik kan göllenmesi ve kalbe venöz dönüşün (preload) azalması; blok T1–T4 kardiyoakseleratör liflere ulaşırsa şiddetli bradikardi.',
        earlyAndClassicSigns:
          'Sistolik kan basıncının bazal değerin > %20\'si kadar düşmesi (< 90 mmHg), baş dönmesi, bulantı-kusma (serebral hipoperfüzyonun ilk habercisi!), terleme ve bradikardi (< 50/dk).',
        emergencyAndNursingAction:
          '1. İşlem öncesi 500–1000 ml IV kristalloid (%0.9 NaCl / Ringer Laktat) ile SIVI YÜKLEMESİ (Preloading) yapılır.\n2. Hipotansiyon gelişirse bacaklar yükseltilir, hızlı IV sıvı ve vazopressör (EFEDRİN veya Fenilefrin) uygulanır.\n3. Bradikardi gelişirse IV ATROPİN uygulanır ve %100 O₂ verilir.'
      },
      {
        complication: 'Total (Yüksek) Spinal Blok',
        triggerOrMechanism:
          'Spinal aralığa yüksek hacimli/barisiteli lokal anestezik verilmesi veya hastanın işlem sonrası hemen aşırı Trendelenburg pozisyonuna alınmasıyla ilacın servikal omurilik (C3–C5 frenik sinir) ve beyin sapına yükselmesi.',
        earlyAndClassicSigns:
          'Üst ekstremitelerde (ellerde/kollarda) uyuşma ve güçsüzlük, fısıltıyla konuşma / nefes darlığı hissi, ardından APNE (solunum durması), derin hipotansiyon, bradikardi ve bilinç kaybı.',
        emergencyAndNursingAction:
          'Derhal %100 O₂ ile maske ventilasyonu ve endotrakeal entübasyon uygulanır; hızlı IV sıvı, Atropin ve Efedrin/Adrenalin ile dolaşım desteklenir.'
      },
      {
        complication: 'Üriner Retansiyon (Glob Vezikale)',
        triggerOrMechanism:
          'Sakral parasempatik liflerin (S2–S4) blokajının en son ortadan kalkması nedeniyle detrusor kasının kasılamaması ve hastanın mesane doluluğunu hissedememesi.',
        earlyAndClassicSigns:
          'Ameliyat sonrası veya sonda çekildikten sonra 6–8 saat geçmesine rağmen idrar yapamama, suprapubik bölgede dolgunluk/ağrı, huzursuzluk ve taşikardi.',
        emergencyAndNursingAction:
          'Aldığı-çıkardığı takibi, suprapubik palpasyon; hasta idrar yapamıyorsa mahremiyet sağlanması, su sesi dinletilmesi, perineye ılık su dökülmesi; yanıt yoksa aseptik teknikle geçici/kalıcı üriner kateterizasyon.'
      },
      {
        complication: 'Epidural Hematom ve Epidural Abse (Nöroşirürji Acili!)',
        triggerOrMechanism:
          'Antikoagülan (Clexane, Heparin, Warfarin) kullanan hastada epidural/spinal girişim yapılması veya kateterin uygunsuz zamanda çekilmesiyle omurilik kanalına kanama ve bası.',
        earlyAndClassicSigns:
          'Blok etkisi geçmesi gereken sürede geçmeyen veya yeniden başlayan ŞİDDETLİ SIRT/BEL AĞRISI, bacaklarda ilerleyici motor güç kaybı (paraparezi/parapleji), duyu kaybı ve idrar-gaita kaçırma.',
        emergencyAndNursingAction:
          'ALTIN KURAL: DMAH (Clexane) profilaksisi alan hastada son dozdan EN AZ 12 SAAT geçmeden spinal/epidural kateter takılmaz ve çekilmez; kateter çekildikten sonra yeni doz için en az 4 saat beklenir! Bulgu gelişirse acil MR çekilir ve 6–8 saat içinde acil laminektomi/dekompresyon yapılır.'
      }
    ]
  },
  {
    id: 'anes-lokal-ve-pacu',
    title: '4. Lokal Anestezik Sistemik Toksisitesi (LAST) ve PACU (Ayılma Ünitesi) Komplikasyonları',
    subtitle:
      'LAST (%20 Lipid Antidotu), PONV (Bulantı-Kusma), Postoperatif Titreme, Emergence Deliryumu ve Modifiye Aldrete Skoru',
    items: [
      {
        complication: 'Lokal Anestezik Sistemik Toksisitesi (LAST)',
        triggerOrMechanism:
          'Bölgesel/lokal anestezi (Lidokain, Bupivakain, Prilokain) uygulanırken iğnenin yanlışlıkla damar içine girmesi veya maksimum dozun aşılması.',
        earlyAndClassicSigns:
          'İLK BELİRTİLER (Santral Sinir Sistemi Eksitasyonu): Ağız çevresi ve dilde uyuşma, ağızda METALİK TAT, kulak çınlaması (tinnitus), baş dönmesi, konuşma bozukluğu, kas seğirmeleri ve TONİK-KLONİK NÖBET (Konvülziyon). İLERİ EVRE: Solunum durması, ağır bradikardi, ventriküler aritmi ve kardiyak arrest.',
        emergencyAndNursingAction:
          '1. Lokal anestezik enjeksiyonu derhal durdurulur (bu yüzden enjeksiyon öncesi mutlaka aspirasyon yapılır!).\n2. %100 O₂ ile hava yolu güvenceye alınır, nöbet için Benzodiazepin (Midazolam) verilir.\n3. SPESİFİK ANTİDOT: %20 İNTRAVENÖZ LİPİD EMÜLSİYONU (Lipid Rescue - lokal anesteziği dokudan bağlayarak çeker) uygulanır.'
      },
      {
        complication: 'Postoperatif Bulantı ve Kusma (PONV)',
        triggerOrMechanism:
          'İnhalasyon anestezikleri, opioidler (Contramal/Morfin), laparoskopik/jinekolojik/kulak/şaşılık cerrahisi, hipotansiyon veya erken hareket.',
        earlyAndClassicSigns:
          'Öğürme, bulantı ve kusma → Aspirasyon pnömonisi, dikiş hattında gerilme/yara açılması (eviserasyon), KİBA, göz içi basınç artışı ve tiroidektomi/boyun cerrahisinde hematom riskini artırır.',
        emergencyAndNursingAction:
          'Bilinci tam açılmamış hastada aspirasyonu önlemek için baş yana çevrilir, ağız içi aspire edilir, böbrek küvet bulundurulur, derin nefes aldırılır ve istemlenen antiemetik (Ondansetron / Metoklopramid) uygulanır.'
      },
      {
        complication: 'Emergence Deliryumu (Uyanma Ajitasyonu) vs. Hipoksi Ayırımı',
        triggerOrMechanism:
          'Ayılma ünitesinde hastanın anesteziden uyanırken oryantasyon bozukluğu, ajitasyon, bağırma ve kateterlerini çekme girişimi göstermesi.',
        earlyAndClassicSigns:
          'SINAV TUZAĞI: Ameliyattan yeni çıkan hastada gelişen huzursuzluk ve ajitasyonun BİRİNCİL NEDENİ aksi kanıtlanana kadar HİPOKSİ (Oksijen düşüklüğü) veya DOLU MESANE (Glob Vezikale)\'dir!',
        emergencyAndNursingAction:
          'Hastaya hemen sedatif/opioid VERİLMEZ! Önce: (1) SpO₂ ve hava yolu (Hipoksi/Hiperkapni), (2) Mesane distansiyonu (Foley sonda kıvrılması / Glob vezikale), (3) Şiddetli ağrı veya sıkı alçı/pansuman, (4) Hipoglisemi ve Hipotansiyon kontrol edilir; yatak kenarlıkları kaldırılarak güvenlik sağlanır.'
      },
      {
        complication: 'PACU Taburculuk Kriterleri ve Modifiye Aldrete Skoru',
        triggerOrMechanism:
          'Hastanın Anestezi Sonrası Bakım Ünitesi (PACU / Ayılma Ünitesi)\'nden klinik servise güvenli şekilde devredilmesi için değerlendirilen 5 parametreli ölçek.',
        earlyAndClassicSigns:
          '5 Parametre (Her biri 0, 1 veya 2 puan; Maksimum = 10 Puan):\n1. Aktivite (4 ekstremiteyi hareket ettirme = 2 pn)\n2. Solunum (Derin nefes alıp öksürebilme = 2 pn)\n3. Dolaşım / Kan Basıncı (Pre-op değerin ±%20 sınırında = 2 pn)\n4. Bilinç (Tam uyanık / seslenince uyanıyor = 2 pn)\n5. Oksijen Satürasyonu (Oda havasında SpO₂ > %92 = 2 pn).',
        emergencyAndNursingAction:
          'Hastanın servise çıkarılabilmesi için Modifiye Aldrete Skorunun EN AZ ≥ 9 PUAN olması, hava yolunun açık olması, pansumanında aktif kanama olmaması ve ağrı/bulantısının kontrol altında olması gerekir.'
      }
    ]
  }
];

export const ANESTHESIA_ANTIDOTES_TABLE: AnesthesiaAntidoteItem[] = [
  {
    drugGroupOrCondition: 'Malign Hipertermi Krizi',
    agents: 'Sevofluran, İzofluran, Desfluran, Halotan + Süksinilkolin',
    specificAntidote: 'Dantrolen Sodyum (İV 2.5 mg/kg)',
    nursingNote: 'İskelet kasından Ca²⁺ salınımını durdurur; steril distile su ile sulandırılır, 38°C\'ye kadar aktif soğutma yapılır.'
  },
  {
    drugGroupOrCondition: 'Opioid (Narkotik Analjezik) Doz Aşımı / Solunum Depresyonu',
    agents: 'Morfin, Fentanil, Remifentanil, Petidin (Meperidin), Tramadol (Contramal)',
    specificAntidote: 'Nalokson (Narcan)',
    nursingNote: 'Solunum sayısı < 10–12/dk olduğunda verilir; yarı ömrü kısa olduğu için yeniden sedasyon/solunum depresyonu yönünden izlenir.'
  },
  {
    drugGroupOrCondition: 'Benzodiazepin (Sedatif) Doz Aşımı',
    agents: 'Midazolam (Dormicum), Diazepam, Lorazepam',
    specificAntidote: 'Flumazenil (Anexate)',
    nursingNote: 'Sedasyon ve solunum depresyonunu hızla geri çevirir; nöbet eşiğine dikkat edilir.'
  },
  {
    drugGroupOrCondition: 'Non-Depolarizan Kas Gevşeticiler (Rezidüel Kürarizasyon)',
    agents: 'Roküronyum (Esmeron), Veküronyum (Steroid yapılılar) / Atraküryum',
    specificAntidote: 'Sugammadeks (Bridion) veya Neostigmin + Atropin',
    nursingNote: 'Neostigmin bradikardi ve sekresyon artışı yaptığı için mutlaka antikolinerjik (Atropin) ile birlikte verilir!'
  },
  {
    drugGroupOrCondition: 'Lokal Anestezik Sistemik Toksisitesi (LAST)',
    agents: 'Bupivakain (Marcaine), Lidokain (Aritmal/Jetokain), Prilokain',
    specificAntidote: '%20 İntravenöz Lipid Emülsiyonu',
    nursingNote: 'Ağızda metalik tat, kulak çınlaması, nöbet ve kardiyak arrest geliştiğinde uygulanır.'
  },
  {
    drugGroupOrCondition: 'Standart Heparin (UFH) Doz Aşımı / KPB Sonrası Kanama',
    agents: 'İntravenöz Heparin (Kardiyopulmoner Bypass sonrası)',
    specificAntidote: 'Protamin Sülfat',
    nursingNote: 'Hızlı IV verilirse şiddetli hipotansiyon ve anafilaksi yapar; yavaş IV infüzyonla uygulanır (aPTT/ACT izlenir).'
  },
  {
    drugGroupOrCondition: 'Warfarin (Coumadin) Doz Aşımı / Yüksek INR Kanaması',
    agents: 'Warfarin Sodyum (Oral Antikoagülan)',
    specificAntidote: 'K1 Vitamini (Fitomenadion) + Acil kanamada Taze Donmuş Plazma (TDP) / PCC',
    nursingNote: 'INR > 4.0 ve aktif kanama varsa K vitamini ve pıhtılaşma faktörleri (TDP) uygulanır.'
  },
  {
    drugGroupOrCondition: 'Parasetamol (Asetaminofen) Toksisitesi',
    agents: 'Parol, Perfalgan (Yüksek doz > 4 g/gün)',
    specificAntidote: 'N-Asetilsistein (NAC / Asist)',
    nursingNote: 'Karaciğer nekrozunu önler; aynı zamanda göğüs cerrahisinde mukolitik (balgam sökücü) olarak kullanılır.'
  }
];

