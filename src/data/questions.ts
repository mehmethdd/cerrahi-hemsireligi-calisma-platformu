import { CategoryMeta, ExamQuestion } from '../types/exam';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'kardiyoloji',
    name: 'Kardiyoloji',
    shortName: 'Kardiyoloji',
    description:
      'Koroner Arter Bypass Greft (CABG), Mitral ve Mekanik Kapak Cerrahisi, Warfarin (Coumadin) Yönetimi, Torasik/Abdominal Aort Anevrizması, Buerger Hastalığı ve Miyokard Perfüzyonu soruları.',
    clinicalScope: 'Kalp ve Damar Cerrahisi Hemşireliği'
  },
  {
    id: 'noroloji',
    name: 'Nöroloji',
    shortName: 'Nöroloji',
    description:
      'Kafa Travması, Kraniotomi, Kafa İçi Basınç Artışı Sendromu (KİBAS), Posterior Spinal Enstrümantasyon (PSE), Dermatom Alanları (T12, L1-L5) ve Spinal Anestezi Komplikasyonları soruları.',
    clinicalScope: 'Beyin, Sinir ve Spinal Cerrahi Hemşireliği'
  },
  {
    id: 'ortopedi',
    name: 'Ortopedi',
    shortName: 'Ortopedi',
    description:
      'Total Kalça Protezi (TKP), Total Diz Protezi (TDP), Diz Altı ve Parmak Amputasyonu, Güdük Bakımı, Fantom Ağrısı, Fraktür ve Alçı Bakımı, Kompartman Sendromu ve ARİF Kol Koruma soruları.',
    clinicalScope: 'Ortopedi ve Travmatoloji Hemşireliği'
  },
  {
    id: 'genel_cerrahi',
    name: 'Genel Cerrahi',
    shortName: 'Genel Cerrahi',
    description:
      'Tiroidektomi (MNG), Kolorektal Cerrahi (LAR ve Kolostomi/Stoma), Göğüs Cerrahisi (Lobektomi ve Göğüs Tüpü), Yara İyileşmesi, Cerrahi Stres Yanıtı, ERAS ve Ameliyathane Hasta Güvenliği soruları.',
    clinicalScope: 'Endokrin, Göğüs, Kolorektal ve Perioperatif Cerrahi'
  },
  {
    id: 'kadin_dogum',
    name: 'Kadın Doğum',
    shortName: 'Kadın Doğum',
    description:
      'Pelvik ve Jinekolojik Cerrahide ERAS Protokolleri, Üriner Kateter ve Tromboemboli Yönetimi, Kadın Hastalarda Perioperatif Hazırlık ve Postoperatif Mobilizasyon soruları.',
    clinicalScope: 'Jinekolojik, Pelvik ve Obstetrik Cerrahi Bakım'
  },
  {
    id: 'cocuk_cerrahisi',
    name: 'Çocuk Cerrahisi',
    shortName: 'Çocuk Cerrahisi',
    description:
      'Adölesan ve Pediatrik Skolyoz Cerrahisi (16 Yaş Posterior Spinal Enstrümantasyon Olgu Soruları), Pediatrik Nörovasküler İzlem, Fiziksel Harekette Bozulma ve Aile Odaklı Taburculuk Eğitimi.',
    clinicalScope: 'Pediatrik ve Adölesan Cerrahi Hemşireliği'
  }
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  // ============================================================================
  // 1. KARDİYOLOJİ (KALP VE DAMAR CERRAHİSİ)
  // ============================================================================
  {
    id: 'kard-01',
    code: 'KARD-01',
    categoryId: 'kardiyoloji',
    subCategory: 'Mitral Kapak Cerrahisi & Preoperatif Hazırlık',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Bahar Ara Sınav (Olgu 7 - Soru 20)',
    pdfPages: [3, 23],
    points: 5,
    caseContext:
      'Olgu 7: Hastanız 64 yaşında ve kadındır. Hastanıza mitral kapak yetmezliği nedeniyle kapak cerrahisi yapılacaktır. Hastanız size ameliyat ile ilgili sorular sormaktadır.',
    title: 'Mitral Kapak Cerrahisi Öncesi Bilgi Eksikliği ve Hazırlık Girişimleri',
    questionText:
      'Hastanızda "Bilgi Eksikliği" hemşirelik tanısı alırsınız. Bu tanıda mitral kapak ameliyatına özgü ameliyat öncesi hazırlığında yapılacak hemşirelik girişimlerinden beş tanesini yazınız. (5 pn)',
    options: [
      {
        id: 'a',
        text: 'Ameliyattan 24 saat önce katı ve sıvı tüm gıdaların kesilmesi, tüy temizliğinin bir gün önce jiletle yapılması'
      },
      {
        id: 'b',
        text: 'En az 6 saat katı / 2 saat berrak sıvı açlığı, ameliyat sabahı elektrikli makine ile tüy temizliği, klorheksidinli duş, derin solunum/spirometre eğitimi ve yoğun bakım (entübasyon, göğüs tüpü, monitörizasyon) sürecinin açıklanması'
      },
      {
        id: 'c',
        text: 'Ameliyat öncesi hastaya rutin yüksek doz sedatif verilmesi ve yoğun bakım detaylarının anksiyete yaratmaması için gizlenmesi'
      },
      {
        id: 'd',
        text: 'Ameliyattan 3 gün önce oral beslenmenin kesilerek parenteral beslenmeye geçilmesi ve lavman uygulanması'
      },
      {
        id: 'e',
        text: 'Sadece imza alınması ve solunum egzersizlerinin ameliyat sonrasına bırakılması'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Kalp kapak cerrahisi öncesi "Bilgi Eksikliği" tanısında; ERAS ilkelerine uygun açlık süresi (minimum 6 saat katı, 2 saat berrak sıvı), ameliyattan hemen önce elektrikli makine (clipper) ile tüy temizliği, klorheksidin/sabun ile duş, genel anestezi ve sternotomi sonrası atelektaziyi önlemek için derin solunum ve teşvik spirometresi eğitimi ile yoğun bakım süreci (entübasyon, göğüs tüpü, sonda, monitör) hakkında bilgilendirme yapılması esastır.',
    officialAnswer:
      '1) Ameliyattan minimum 6 saat önce katı gıda, 2 saat önce berrak sıvı alımı kısıtlanır. 2) Genel anestezi alacağı için ameliyat öncesi derin solunum, öksürük egzersizleri ve spirometre kullanımı öğretilir. 3) Ameliyat öncesi gece/sabah sabun veya klorheksidin ile duş alması ve tüy kesiminin ameliyatтан 2 saat önce elektrikli makine ile yapılacağı açıklanır. 4) Ameliyat sonrası göğüs tüpü, sternal insizyon ve drenler hakkında bilgi verilir. 5) Yoğun bakım süreci, entübasyon, idrar sondası ve monitörizasyon anlatılarak anksiyetesi azaltılır.',
    rubricItems: [
      {
        id: 'kard-01-r1',
        criteria: 'Ameliyat öncesi açlık süresinin (min. 6 saat katı, 2 saat berrak sıvı) açıklanması',
        points: 1
      },
      {
        id: 'kard-01-r2',
        criteria: 'Derin solunum, öksürük egzersizleri ve teşvik spirometresi kullanımının öğretilmesi',
        points: 1
      },
      {
        id: 'kard-01-r3',
        criteria: 'Cilt hazırlığı: Klorheksidin/sabun ile duş ve elektrikli makine ile tüy temizliği bilgisi',
        points: 1
      },
      {
        id: 'kard-01-r4',
        criteria: 'Ameliyat sonrası sternal insizyon ve göğüs tüpü/drenler hakkında bilgilendirme yapılması',
        points: 1
      },
      {
        id: 'kard-01-r5',
        criteria: 'Yoğun bakım süreci, monitörizasyon ve sonda hakkında bilgi verilerek anksiyetenin azaltılması',
        points: 1
      }
    ],
    keywords: ['mitral kapak', 'bilgi eksikliği', 'kalp cerrahisi', 'preoperatif hazırlık', 'olgu 7']
  },
  {
    id: 'kard-02',
    code: 'KARD-02',
    categoryId: 'kardiyoloji',
    subCategory: 'Mekanik Kapak & Antikoagülan (Warfarin / Coumadin) Eğitimi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 17 & 21)',
    pdfPages: [22, 26, 59],
    points: 8,
    caseContext:
      'Hastanız mitral kapak değişimi ameliyatının 2. günü servis izlemine çıkarılmıştır. Sternumda insizyon yeri, iki tane göğüs tüpü ve bir santral kateteri bulunmaktadır. Tedavisinde warfarin (Coumadin) tablet vardır.',
    title: 'Mekanik Kapak Sonrası Warfarin (Coumadin), Hedef INR, K Vitamini Beslenme ve Santral Kateter Bakımı',
    questionText:
      'Mekanik kapak uygulanan hastanın; a) Antikoagülan kullanım süresi ve hedef INR aralığını (2 pn), b) Santral kateter pansumanı ve Warfarin etki mekanizmasını, c) Taburculuk eğitiminde Warfarin ve K vitamini beslenme içeriğini açıklayınız. (Toplam 8 pn - Orijinal Rubrik)',
    options: [
      {
        id: 'a',
        text: '6 ay süreyle Aspirin kullanılır, hedef INR 1.0-1.5 arasıdır; yeşil yapraklı sebzeler serbestçe bol miktarda tüketilmelidir'
      },
      {
        id: 'b',
        text: 'Ömür boyu Warfarin (Coumadin) kullanılır, hedef INR 2-3 (veya 2.5-3.5) olmalıdır; ilaç her gün aynı saatte alınmalı, unutulursa ertesi gün çift doz alınmamalı ve yüksek K vitamini içeren gıdalara (lahana, ıspanak, pazı, maydanoz, brokoli, yeşil çay) dikkat edilmelidir'
      },
      {
        id: 'c',
        text: '1 yıl süreyle Warfarin kullanılır, ilaç sadece tok karnına alınabilir ve unutulan doz ertesi sabah iki tablet olarak alınmalıdır'
      },
      {
        id: 'd',
        text: 'Ömür boyu Enoksaparin kullanılır, K vitamini içeren besinler pıhtılaşmayı azalttığı için günde 3 porsiyon ıspanak ve lahana önerilir'
      },
      {
        id: 'e',
        text: 'Santral kateter pansumanı 15 günde bir değiştirilir ve Warfarin Faktör Xa üzerinden etki gösterir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Resmi sınav rubriğine (Sayfa 22, 26, 59) göre: Mekanik kapak hastalarında ömür boyu Warfarin (Coumadin) kullanılır ve hedef INR 2-3 aralığıdır. Karaciğerde K vitaminine bağımlı pıhtılaşma faktörlerini (II, VII, IX, X) inhibe eder. Her gün aynı saatte aç/tok alınabilir, unutulursa kesinlikle ertesi gün iki doz alınmamalıdır. Yüksek doz K vitamini içeren gıdalar (lahana, ıspanak, pazı, maydanoz, semizotu, kıvırcık, marul, leblebi, karaciğer, yeşil çay, brokoli) ilacın etkisini azaltır.',
    officialAnswer:
      'Süre ve İlaç: Ömür boyu Warfarin (COUMADİN). Hedef INR: 2-3. Etki Mekanizması: Karaciğerde K vitaminine bağımlı pıhtılaşma faktörlerinin (II, VII, IX, X) sentezini inhibe eder. Santral Kateter: Steril gazlı bezle 48 saatte bir, şeffaf örtüyle 7 günde bir (veya ıslandığında/kirlendiğinde) değiştirilir. Taburculuk Eğitimi: 1) Aç veya tok alınabilir. 2) Her gün aynı saatte 1 tablet alınmalıdır. 3) Unutulursa kesinlikle ertesi gün iki doz alınmamalıdır. 4) Yüksek K vit. içeren gıdalar (lahana, ıspanak, pazı, maydanoz, semizotu, kıvırcık, marul, leblebi, karaciğer, yeşil çay, brokoli, brüksel lahanası, şalgam) kısıtlanmalı/dengeli alınmalıdır. 5) Kızılcık şerbeti, greyfurt, sarı kantaron ve alkolden kaçınılmalıdır.',
    rubricItems: [
      {
        id: 'kard-02-r1',
        criteria: 'Süre ve ilaç: Ömür boyu Warfarin (Coumadin) ve Hedef INR: 2-3 yazılması',
        points: 2
      },
      {
        id: 'kard-02-r2',
        criteria: 'Santral kateter pansumanının gazlı bezle 48 saatte, şeffaf örtüyle 7 günde bir steril değiştirilmesi',
        points: 1
      },
      {
        id: 'kard-02-r3',
        criteria: 'Warfarin etki mekanizması: Karaciğerde K vitaminine bağımlı faktörleri (II, VII, IX, X) inhibe etmesi',
        points: 1
      },
      {
        id: 'kard-02-r4',
        criteria: 'Her gün aynı saatte alınması ve unutulursa ertesi gün kesinlikle iki doz alınmaması',
        points: 2
      },
      {
        id: 'kard-02-r5',
        criteria: 'Yüksek/orta/düşük K vitamini içeren besinlerin (lahana, ıspanak, maydanoz, brokoli, yeşil çay vb.) ve etkileşimlerin açıklanması',
        points: 2
      }
    ],
    keywords: ['warfarin', 'coumadin', 'INR', 'mekanik kapak', 'K vitamini', 'santral kateter']
  },
  {
    id: 'kard-03',
    code: 'KARD-03',
    categoryId: 'kardiyoloji',
    subCategory: 'Koroner Arter Bypass (CABG) & Sternum Koruma',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav / Final (Soru 15 & 19)',
    pdfPages: [2, 24, 31],
    points: 5,
    caseContext:
      'Açık kalp cerrahisi yöntemi ile Koroner Arter Bypass Greft (CABG) ameliyatı olan Hasan Bey kliniğe alınmıştır.',
    title: 'Açık Kalp Cerrahisi Sonrası Sternumun Açılmasını (Dehissens) Önleme Girişimleri',
    questionText:
      'Açık kalp cerrahisi yöntemi ile koroner arter bypass ameliyatı olan hastanıza klinikte sternumunun açılmasını önlemeye yönelik yapacağınız hemşirelik girişimlerinden beş tanesini yazınız. (5 pn)',
    options: [
      {
        id: 'a',
        text: 'Yataktan kalkarken tek koluyla yatak kenarından güç alması ve günde 3 kez yüzüstü yatması'
      },
      {
        id: 'b',
        text: 'Yatarken/kalkarken kollarından ve dirseklerinden destek almaması, yatak ucundaki çekme ipinden iki eliyle eşit güç vererek dik doğrulması, öksürürken göğüs yastığı/korsesi ile sternumu desteklemesi, ağır kaldırmaması ve konstipasyondan kaçınması'
      },
      {
        id: 'c',
        text: 'Sternum kaynamasını hızlandırmak için ilk 1. günden itibaren 5 kg dambıl ile üst ekstremite egzersizi yapılması'
      },
      {
        id: 'd',
        text: 'Öksürük refleksini baskılamak için hastaya derin solunum egzersizi yaptırılmaması'
      },
      {
        id: 'e',
        text: 'Yataktan kalkarken hastanın koltuk altlarından çekilerek kaldırılması'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Median sternotomi sonrası sternumun açılmasını (sternal dehissens) önlemek için hasta yatarken/kalkarken kollarına ve dirseklerine yüklenmemeli, yatak ucundaki çekme ipinden iki eliyle eşit güç vererek ve gövdesini dik tutarak kalkmalı, öksürürken/hareket ederken göğüs korsesi veya kalp yastığı ile insizyonu desteklemeli, ilk 6-8 hafta ağırlık kaldırmamalı ve ıkınmayı önlemek için lifli beslenmelidir.',
    officialAnswer:
      '1) Yatarken, kalkarken ve otururken kollarından ve dirseklerinden destek almaması söylenir. 2) Yatak ucunda bulunan çekme ipinden iki eline eşit yük verip vücudunu dik tutarak doğrulması sağlanır. 3) Öksürürken ve hareket ederken insizyon yeri göğüs yastığı veya göğüs korsesi (6-8 hafta) ile desteklenir. 4) Yatakta ve yatak dışında göğsünü zorlayacak ani rotasyon ve ağır kaldırma hareketlerinden kaçınılır. 5) Konstipasyon ve ıkınmayı (göğüs içi basınç artışını) önlemek için lifli gıdalarla beslenmesi sağlanır.',
    rubricItems: [
      {
        id: 'kard-03-r1',
        criteria: 'Yatarken, kalkarken ve otururken kollarından ve dirseklerinden destek almaması',
        points: 1
      },
      {
        id: 'kard-03-r2',
        criteria: 'Yatak ucundaki çekme ipinden iki eline eşit yük vererek ve gövdesini dik tutarak kalkması',
        points: 1
      },
      {
        id: 'kard-03-r3',
        criteria: 'Öksürürken/hareket ederken sternumun göğüs yastığı veya göğüs korsesi ile desteklenmesi',
        points: 1
      },
      {
        id: 'kard-03-r4',
        criteria: 'Göğsü zorlayacak ani hareketlerden ve ağırlık kaldırmaktan (ilk 6-8 hafta) kaçınması',
        points: 1
      },
      {
        id: 'kard-03-r5',
        criteria: 'Ikınma ve göğüs içi basıncı artırmamak için konstipasyonun (lifli diyetle) önlenmesi',
        points: 1
      }
    ],
    keywords: ['sternum', 'açık kalp cerrahisi', 'CABG', 'göğüs korsesi', 'çekme ipi']
  },
  {
    id: 'kard-04',
    code: 'KARD-04',
    categoryId: 'kardiyoloji',
    subCategory: 'Koroner Arter Bypass (CABG) & Postoperatif Oligüri',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Olgu 8 - Soru 18)',
    pdfPages: [31],
    points: 2,
    caseContext:
      'OLGU 8: Hasan Bey’in koroner arter hastalığı nedeniyle kalp damar cerrahisi kliniğine yatışı yapılmıştır. CABG ameliyatı sonrası birinci günde saatlik idrar miktarını 30 cc/saatin altında olduğunu kaydettiniz ve hekimine haber verdiniz.',
    title: 'CABG Ameliyatı Sonrası Saatlik İdrar Miktarının Azalma (< 30 cc/saat) Nedenleri',
    questionText:
      'Koroner Arter Bypass Greft ameliyatı yapılan hastanızın ameliyat sonrası 1. günde saatlik idrar miktarının 30 cc/saatin altında olmasının nedenlerinden ikisini yazınız. (2 pn - Orijinal Rubrik)',
    options: [
      {
        id: 'a',
        text: 'Düşük Kardiyak Output (Düşük CO), Hipovolemi ve Akut Renal Yetmezlik'
      },
      {
        id: 'b',
        text: 'Hipervolemi, Hipertansiyon ve Diabetes İnsipidus'
      },
      {
        id: 'c',
        text: 'Oksijen satürasyonunun %98 olması ve hastanın Semi-Fowler pozisyonunda yatması'
      },
      {
        id: 'd',
        text: 'Antiembolik çorap giyilmesi ve teşvik spirometresi kullanılması'
      },
      {
        id: 'e',
        text: 'Kardiyak debinin artması ve glomerüler filtrasyon hızının yükselmesi'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Sayfa 31’deki resmi rubrikte belirtildiği üzere; açık kalp cerrahisi (CABG) sonrası saatlik idrar çıkışının 30 cc/saatin altına düşmesinin (oligüri) temel nedenleri: 1) Düşük Kardiyak Output (Düşük CO / pompa yetersizliği), 2) Hipovolemi (kanama veya yetersiz sıvı replasmanı), 3) Renal Yetmezliktir (KPB sürecine bağlı renal hipoperfüzyon).',
    officialAnswer:
      'Resmi Rubrik: 1) Düşük CO (Kardiyak Output / Kalp Debisi düşüklüğü), 2) Hipovolemi, 3) Renal yetmezlik. (Her doğru neden 1 puandır).',
    rubricItems: [
      {
        id: 'kard-04-r1',
        criteria: 'Düşük CO (Kardiyak Output / Kalp debisi azalması) veya Hipovolemi yazılması',
        points: 1
      },
      {
        id: 'kard-04-r2',
        criteria: 'Renal yetmezlik (Akut böbrek hasarı / renal hipoperfüzyon) yazılması',
        points: 1
      }
    ],
    keywords: ['CABG', 'idrar miktarı', 'oligüri', 'düşük CO', 'hipovolemi', 'renal yetmezlik']
  },
  {
    id: 'kard-05',
    code: 'KARD-05',
    categoryId: 'kardiyoloji',
    subCategory: 'Koroner Arter Hastalığı & Miyokard Doku Perfüzyonu',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 9, 14 & 20)',
    pdfPages: [21, 31, 58, 74, 77],
    points: 7,
    caseContext:
      'Hastanız 67-69 yaşındadır ve göğüs ağrısı, nefes darlığı, çarpıntı gibi şikayetleri vardır. Koroner arter hastalığı tanısı ile kalp damar cerrahisi servisinde yatmaktadır.',
    title: 'Miyokard Doku Perfüzyonunda Bozulma (Riski) Tanısına Yönelik Hemşirelik Girişimleri',
    questionText:
      'Bakım verdiğiniz hastanız için "Miyokard doku perfüzyonunda bozulma (riski)" hemşirelik tanısına yönelik uygulayacağınız hemşirelik girişimlerini yazınız. (7 pn - Orijinal Rubrik)',
    options: [
      {
        id: 'a',
        text: 'Hastaya hızlı yürüme egzersizleri yaptırılır, SpO2 %85 altına düşmedikçe oksijen verilmez ve düz (supine) yatırılır'
      },
      {
        id: 'b',
        text: 'Göğüste huzursuzluk/ağrıyı hemen bildirmesi söylenir, istirahate alınarak miyokard iş yükü azaltılır, hipoksemi bulguları izlenir, SpO2 <%93 olduğunda O2 başlanır, ritim/periferik nabızlar ve serum elektrolitleri (potasyum, magnezyum) takip edilir'
      },
      {
        id: 'c',
        text: 'Sadece sabah-akşam tansiyon ölçülür ve sıvı kısıtlaması kaldırılarak günde 4 litre izotonik infüzyonu yapılır'
      },
      {
        id: 'd',
        text: 'Hastaya Valsalva manevrası yaptırılarak koroner kan akımı artırılır'
      },
      {
        id: 'e',
        text: 'Miyokard oksijenlenmesini artırmak için hastaya soğuk duş aldırılır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 31’deki resmi rubrikte yer alan 6 temel girişim: 1) Göğüste oluşabilecek herhangi bir huzursuzluk/ağrı durumunda hemen haber vermesi söylenir. 2) Hipoksemi belirti ve bulguları (huzursuzluk, dispne, konfüzyon, aritmi, siyanoz) ve deri gözlemlenir. 3) Oksijen satürasyonu %93’ün altına düştüğünde hekime bildirilerek oksijen tedavisine başlanır. 4) İstirahate alınır, miyokard iş yükü azaltılır (Semi-Fowler pozisyonu). 5) Ritim ve periferik nabızlar takip edilir. 6) Disritmiye neden olacak serum elektrolit değerleri (potasyum, magnezyum) izlenir.',
    officialAnswer:
      '1) Göğüste oluşabilecek herhangi bir huzursuzluk/ağrı durumunda hemen haber vermesi konusunda bilgilendirilir. 2) Hipoksemi belirti ve bulguları (huzursuzluk, dispne, konfüzyon, aritmi, siyanoz) ve deri (ısı, renk, nem, kapiller dolum <3 sn) gözlemlenir. 3) Oksijen satürasyonu %93’ün altına düştüğünde hekime bildirilerek O2 tedavisine başlanır. 4) İstirahate alınır, aktif hareketlerden kaçınılarak miyokard iş yükü azaltılır. 5) Ritim ve periferik nabızlar takip edilir. 6) Disritmiye neden olacak serum elektrolit değerleri (potasyum, magnezyum) izlenir.',
    rubricItems: [
      {
        id: 'kard-05-r1',
        criteria: 'Göğüste oluşabilecek ağrı veya huzursuzluk durumunda hemen haber vermesi konusunda bilgilendirilmesi',
        points: 1
      },
      {
        id: 'kard-05-r2',
        criteria: 'Hipoksemi belirti/bulgularının (huzursuzluk, dispne, konfüzyon, aritmi, siyanoz) ve derinin gözlemlenmesi',
        points: 1
      },
      {
        id: 'kard-05-r3',
        criteria: 'Oksijen satürasyonu %93’ün altına düştüğünde hekime bildirilerek O2 tedavisine başlanması',
        points: 2
      },
      {
        id: 'kard-05-r4',
        criteria: 'Hastanın yatak istirahatine alınması ve miyokard iş yükünün azaltılması',
        points: 1
      },
      {
        id: 'kard-05-r5',
        criteria: 'Kardiyak ritim, periferik nabızlar ve serum elektrolit değerlerinin (potasyum, magnezyum) izlenmesi',
        points: 2
      }
    ],
    keywords: ['miyokard doku perfüzyonu', 'koroner arter', 'SpO2 %93', 'potasyum', 'magnezyum', 'hipoksemi']
  },
  {
    id: 'kard-06',
    code: 'KARD-06',
    categoryId: 'kardiyoloji',
    subCategory: 'Torasik ve Abdominal Aort Anevrizması & Preoperatif İlaçlar',
    questionFormat: 'tablo_sorusu',
    examSource: 'DEÜ Hemşirelik Fak. Bahar Ara Sınav (Olgu 4 - Soru 8, 12 & 13)',
    pdfPages: [21, 58, 74, 77],
    points: 10,
    caseContext:
      'Olgu 4: Sırt ağrısı, halsizlik, çabuk yorulma şikayetleriyle başvuran hastaya Torasik Aort Anevrizması (veya Abdominal Aort Anevrizması) tanısı konmuş ve ameliyat için kliniğe yatışı yapılmıştır. Hastanın Gut, KBY, Hipertansiyon, Aortik Kapak Yetmezliği tanıları vardır; Coumadin, Concor, Adenuric, Colchicum, Prednol ve Lercadip kullanmaktadır.',
    title: 'Aort Anevrizması Ameliyat Öncesi İlaç Kesilme Süreleri ve Anevrizma Rüptürünü Önleme Girişimleri',
    questionText:
      'a) Ameliyat öncesi hastanızın ilaçlarından hangileri ne zaman kesilmelidir? (6 pn) b) Torasik/Abdominal Aort Anevrizması olan hastanın ameliyat öncesi anevrizma rüptürünü önlemeye yönelik yapacağınız girişimleri yazınız. (4 pn)',
    options: [
      {
        id: 'a',
        text: 'Coumadin ameliyat sabahı kesilir; hastaya derin öksürük ve ıkınma egzersizleri yaptırılır'
      },
      {
        id: 'b',
        text: 'Warfarin (Coumadin) ameliyattan 4-5 gün önce kesilir; rüptürü önlemek için göğüs/karın içi basıncı artıran durumlardan (ıkınma, Valsalva, şiddetli öksürük) kaçınılır, lifli diyet verilir, kan basıncı kontrol altında tutulur, sigara yasaklanır ve sırtta/göğüste ani yırtıcı ağrı takip edilir'
      },
      {
        id: 'c',
        text: 'Tüm antihipertansif ilaçlar ameliyattan 7 gün önce kesilir ve anevrizma kesesi günde 4 kez derin palpasyonla muayene edilir'
      },
      {
        id: 'd',
        text: 'Coumadin kesilmez, hastaya kabızlık için hiçbir önlem alınmaz'
      },
      {
        id: 'e',
        text: 'Sadece ağrı kesici verilir ve hastanın günde 1 paket sigara içmesine izin verilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Aort anevrizması cerrahisi öncesi Warfarin (Coumadin) kanama riskini önlemek için 4-5 gün önce kesilir (DMAH ile köprülenir). Rüptürü önlemek için: 1) Göğüs/karın içi basıncı artıran durumlardan (ıkınma, Valsalva manevrası, şiddetli öksürük, ağır kaldırma) kaçınılır, konstipasyon için lifli gıda verilir. 2) Antihipertansif tedavi düzenlenerek kan basıncı kontrol altında tutulur. 3) Sırtta, göğüste veya karında ani başlayan şiddetli yırtıcı ağrı (rüptür belirtisi) ve Hb/Htc düşüşü yakından izlenir. 4) Aktif ve pasif sigara dumanından uzak tutulur, karın bölgesine derin palpasyon yapılmaz.',
    officialAnswer:
      'a) İlaç Kesilme Süreleri (6 pn): Varfarin (Coumadin): 4-5 gün önce kesilir. Bisoprolol (Concor): 1-2 gün önce / kardiyak protokole göre değerlendirilir. Febuksostat (Adenuric) & Kolşisin (Colchicum): 1 gün (ameliyat öncesi gece) önce kesilir. Metilprednisolon (Prednol): 1 gün (önceki gece) önce. Lerkadipin (Lercadip): 1 gün önce / kesilmez. b) Anevrizma Rüptürünü Önleme Girişimleri (4 pn): 1) Göğüs/karın içi basıncı artıran davranışlardan (ıkınma, kahkaha, Valsalva manevrası) kaçınılır, konstipasyonu önlemek için lifli diyet verilir. 2) Antihipertansif ilaçları düzenlenerek tansiyon kontrol altında tutulur. 3) Sırtta/göğüste ani şiddetli yırtıcı tarzda ağrı ve morluk gelişirse hemen bildirmesi istenir; Hb ve Htc takip edilir. 4) Aktif ve pasif sigara maruziyeti kesinlikle önlenir.',
    rubricItems: [
      {
        id: 'kard-06-r1',
        criteria: 'Varfarin (Coumadin) kesilme süresinin (4-5 gün önce) ve diğer ilaçların doğru belirtilmesi',
        points: 4
      },
      {
        id: 'kard-06-r2',
        criteria: 'Göğüs/karın içi basıncı artıran durumlardan (ıkınma, Valsalva) kaçınılması ve lifli beslenme',
        points: 2
      },
      {
        id: 'kard-06-r3',
        criteria: 'Kan basıncının kontrol altında tutulması, Hb/Htc izlemi ve sigara bulunan ortamdan uzak durulması',
        points: 2
      },
      {
        id: 'kard-06-r4',
        criteria: 'Sırtta ve göğüste ani gelişen yırtıcı tarzda şiddetli ağrının (rüptür bulgusu) hemen bildirilmesi',
        points: 2
      }
    ],
    keywords: ['aort anevrizması', 'rüptür', 'coumadin', 'valsalva', 'yırtıcı ağrı', 'olgu 4']
  },
  {
    id: 'kard-07',
    code: 'KARD-07',
    categoryId: 'kardiyoloji',
    subCategory: 'CABG Safen Ven Grefti & Antiembolik Çorap Eğitimi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Sınav Sorusu (Soru 11 & 12)',
    pdfPages: [50, 68],
    points: 8,
    caseContext:
      'Koroner arter bypass ameliyatı olan hastanızın sağ safen veni greft için kullanılmıştır. Hastanızın antiembolik çorap giymesi önerilmiştir.',
    title: 'Safen Ven Grefti Sonrası Antiembolik Çorap Kullanımı ve Yaşam Tarzı Değişiklikleri Taburculuk Eğitimi',
    questionText:
      'a) Hastanızın antiembolik çorabı kullanım nedenini ve çorabı nasıl kullanması gerektiğini yazınız (3 pn). b) Taburculuk eğitiminde yaşam tarzı değişiklikleri ile ilgili vereceğiniz eğitim içeriğini yazınız (5 pn).',
    options: [
      {
        id: 'a',
        text: 'Antiembolik çorap bacaklar sarkıtıldıktan sonra giyilir ve 24 saat hiç çıkarılmaz; taburculukta ağır sporlar önerilir'
      },
      {
        id: 'b',
        text: 'DVT ve venöz stazı önlemek için kullanılır; sabah yataktan kalkmadan önce bacaklar 15-20 dk elevasyona alındıktan sonra giyilir ve gece yatarken çıkarılır; taburculukta tuzdan/yağdan fakir lifli diyet, hafif yürüyüşler, alafranga tuvalet ve ağır kaldırmama önerilir'
      },
      {
        id: 'c',
        text: 'Çorap sadece yürürken takılır, yatakta çıkarılır; diyette bol tuz ve katı yağ tüketilir'
      },
      {
        id: 'd',
        text: 'Çorap arteriyel kan akımını azaltmak için 2 beden küçük seçilir'
      },
      {
        id: 'e',
        text: 'Safen ven alınan bacağa sıcak su torbası uygulanır ve bacak bacak üstüne atarak oturulur'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Safen ven grefti alınan CABG hastalarında antiembolik çorap, periferik damarlarda venöz stazı, ödemi ve Derin Ven Trombozu (DVT) riskini önlemek için kullanılır. Çorap hastanın bacak ölçüsüne uygun olmalı, sabah yataktan kalkmadan önce bacaklar 15-20 dk elevasyona alındıktan sonra giyilmeli ve gece yatarken çıkarılmalıdır.',
    officialAnswer:
      'a) Antiembolik Çorap (3 pn): Kullanım nedeni: Periferik damarlarda venöz stazı ve DVT riskini önlemek. Kullanım şekli: Hastanın ölçüsüne uygun olmalı; bacaklar yatakta iken 15-20 dk elevasyona alınıp yataktan kalkmadan önce giyilmeli, sadece gece yatarken çıkarılmalıdır. b) Yaşam Tarzı Değişiklikleri (5 pn): 1) İlk 6 hafta yara ve kemik iyileşmesi için hafif yürüyüşler yapılmalı, ağır egzersizden kaçınılmalı. 2) Tuzdan ve doymuş yağdan fakir, lifli gıdalar tercih edilmeli (konstipasyon önlenmeli). 3) Alafranga tuvalet kullanılmalı. 4) İnsizyon bölgesi korunmalı, yataktan kalkarken çekme ipinden destek alınmalı. 5) Sigara ve alkolden uzak durulmalı.',
    rubricItems: [
      {
        id: 'kard-07-r1',
        criteria: 'Antiembolik çorap kullanım nedeni: Venöz dönüşü desteklemek ve DVT riskini önlemek',
        points: 1
      },
      {
        id: 'kard-07-r2',
        criteria: 'Kullanım şekli: Uygun ölçüde olması, yatakta bacaklar 15 dk elevasyona alındıktan sonra giyilmesi, yatarken çıkarılması',
        points: 2
      },
      {
        id: 'kard-07-r3',
        criteria: 'Tuzdan ve kolesterolden fakir, liften zengin diyet ve konstipasyonun önlenmesi',
        points: 2
      },
      {
        id: 'kard-07-r4',
        criteria: 'İlk 6 hafta ağır egzersiz ve yük kaldırmaktan kaçınılması, kademeli hafif yürüyüşler',
        points: 2
      },
      {
        id: 'kard-07-r5',
        criteria: 'Alafranga tuvalet kullanımı ve sternal/safen insizyon bölgesinin korunması',
        points: 1
      }
    ],
    keywords: ['antiembolik çorap', 'safen ven', 'DVT', 'CABG taburculuk', 'yaşam tarzı']
  },
  {
    id: 'kard-08',
    code: 'KARD-08',
    categoryId: 'kardiyoloji',
    subCategory: 'Periferik Vasküler Cerrahi & Buerger Hastalığı',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Bahar Ara Sınav (Olgu 8 - Soru 22)',
    pdfPages: [26, 59],
    points: 4,
    caseContext:
      'Olgu 8: Hastanız 28 yaşında ve erkektir. Sol ayak parmağında gelişen nekroza bağlı amputasyon nedeniyle kliniğinde yatmaktadır. Hastanızın Buerger hastalığı ve sigara kullanımı vardır.',
    title: 'Buerger Hastalığında Periferik Doku Perfüzyonunda Bozulma Tanısı, Etyolojisi ve Girişimleri',
    questionText:
      'Ameliyat öncesi bakımında hastaya "Periferik doku perfüzyonunda bozulma" tanısı koydunuz. Bu tanıya yönelik etyolojik faktörü veya tanımlayıcı özelliği (1 pn) ve üç hemşirelik girişimini (3 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'Etyoloji: Sigara kullanımı ve Buerger hastalığı; Girişimler: NVT takibi (renk, ısı, kapiller dolum, periferik nabızlar), ekstremitenin travmadan korunup ılık tutulması, bacak bacak üstüne atılmaması ve ROM egzersizleri'
      },
      {
        id: 'b',
        text: 'Etyoloji: Yaşlılık; Girişimler: Ayağa doğrudan kaynar su torbası konulması ve sıkı bandaj yapılması'
      },
      {
        id: 'c',
        text: 'Etyoloji: Hipertansiyon; Girişimler: Ekstremiteye buz uygulanması ve dar çorap giydirilmesi'
      },
      {
        id: 'd',
        text: 'Etyoloji: Obezite; Girişimler: Bacakların sürekli kalp seviyesinin 50 cm üzerinde dikey tutulması'
      },
      {
        id: 'e',
        text: 'Etyoloji: Hipotiroidi; Girişimler: Günde 5 adet sigara kısıtlaması ile nikotin devamlılığı'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Buerger hastalığı (Tromboanjiitis obliterans) özellikle genç erkek sigara içicilerinde küçük ve orta çaplı arter/venlerin inflamatuar tıkanıklığıdır. Etyolojik faktör/tanımlayıcı özellik: Sigara kullanımı, Buerger hastalığı ve sol ayak parmağında gelişen nekrozdur. Hemşirelik girişimleri: 1) Siyanoz, solukluk, soğukluk, kapiller dolum ve periferik nabızlar (NVT) açısından değerlendirilir. 2) Ekstremite ılık ve bağımsız tutulur, travmadan korunur. 3) Bacak bacak üstüne atılmaması, sigaranın kesinlikle bırakılması ve dolaşımı artırmak için Buerger-Allen / ROM egzersizleri öğretilir.',
    officialAnswer:
      'Etyoloji / Tanımlayıcı Özellik (1 pn): Hastanın sigara kullanımı, Buerger hastalığı ve sol ayak parmağında gelişen nekroz. Hemşirelik Girişimleri (3 pn): 1) Siyanoz, solukluk, soğukluk, kapiller dolum ve periferik nabızlar yönünden nörovasküler (NVT) takip yapılır. 2) Ekstremite bağımsız ve ılık tutulur, basıdan korunur. 3) Bacak bacak üstüne atılmaması (var olan hasarı artıracağı) söylenir, dolaşımın artırılması için ROM egzersizleri ve sigaranın bırakılması sağlanır.',
    rubricItems: [
      {
        id: 'kard-08-r1',
        criteria: 'Etyoloji / Tanımlayıcı özellik: Sigara kullanımı, Buerger hastalığı ve ayak parmağında nekroz yazılması',
        points: 1
      },
      {
        id: 'kard-08-r2',
        criteria: 'Nörovasküler takip (NVT: renk/siyanoz, ısı, kapiller dolum, periferik nabızlar) yapılması',
        points: 1
      },
      {
        id: 'kard-08-r3',
        criteria: 'Ekstremitenin ılık tutulması ve bacak bacak üstüne atılmaması konusunda eğitim verilmesi',
        points: 1
      },
      {
        id: 'kard-08-r4',
        criteria: 'Dolaşımı artırmak için ROM egzersizleri öğretilmesi ve sigaranın kesinlikle bırakılması',
        points: 1
      }
    ],
    keywords: ['buerger hastalığı', 'periferik doku perfüzyonu', 'sigara', 'nekroz', 'NVT']
  },

  // ============================================================================
  // 2. NÖROLOJİ (BEYİN, SİNİR VE SPİNAL CERRAHİ)
  // ============================================================================
  {
    id: 'noro-01',
    code: 'NÖRO-01',
    categoryId: 'noroloji',
    subCategory: 'Kafa Travması, KİBAS & Bilişsel-Algısal Düzeyde Bozulma',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Olgu 4 - Soru 3 & 8)',
    pdfPages: [27, 45, 65],
    points: 6,
    caseContext:
      'OLGU 4: Ahmet Bey 58 yaşında ve inşaatta çalışırken 2 metre yükseklikten düşme sonucu acil servise getirilmiştir. Radyolojik incelemeler sonrasında T12-L1-L2 arası fraktür ve sağ lateral oksipital bölgede 4 cm laserasyon saptanmıştır. Ameliyat öncesi dönemde Ahmet Bey’in görme bozukluğu, ajitasyonu, baş ağrısı ve bilinç düzeyinde değişiklik olduğunu tespit ettiniz.',
    title: 'Kafa Travması Sonrası KİBAS Riski ve Bilişsel-Algısal Düzeyde Bozulma Girişimleri',
    questionText:
      'Hastanıza yönelik alacağınız öncelikli hemşirelik tanısı (2 pn) ve buna yönelik hemşirelik girişimlerinizden dört tanesini (4 pn) yazınız. (Orijinal Rubrik - Sayfa 27, 45, 65)',
    options: [
      {
        id: 'a',
        text: 'Tanı: Bilişsel-algısal düzeyde bozulma / KİBAS riski; Girişimler: GKS, pupil eşitliği/ışık reaksiyonu ve yaşam bulguları izlenir, baş 30° Semi-Fowler pozisyonuna alınarak boyun fleksiyon/rotasyonu engellenir, Mannitol tedavisinde AÇT ve serum sodyum/osmolaritesi izlenir, servikal boyunluğun venöz dönüşü engellememesine dikkat edilir'
      },
      {
        id: 'b',
        text: 'Tanı: Uyku örüntüsünde bozulma; Girişimler: Hasta Trendelenburg (baş aşağı) pozisyonuna alınır ve bol hipotonik sıvı yüklenir'
      },
      {
        id: 'c',
        text: 'Tanı: Beslenmede dengesizlik; Girişimler: Hastanın boynu 90 derece fleksiyona getirilir ve sık sık öksürtülür'
      },
      {
        id: 'd',
        text: 'Tanı: Sosyal izolasyon; Girişimler: Pupil kontrolü yapılmaz ve boyunluk çok sıkı bağlanır'
      },
      {
        id: 'e',
        text: 'Tanı: Deri bütünlüğünde bozulma; Girişimler: Kafa içi basıncı artırmak için Valsalva manevrası yaptırılır'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Sayfa 45 ve 65’teki resmi rubriğe göre: Sağ lateral oksipital laserasyon sonrası görme bozukluğu, ajitasyon, baş ağrısı ve bilinç değişikliği gelişen hastada öncelikli tanı "Bilişsel-algısal düzeyde bozulma" ve "KİBAS (Kafa İçi Basınç Artışı) Riski"dir. Girişimler: 1) Yaşam bulguları, bilinç düzeyi, SpO2, Glasgow Koma Skoru (GKS), pupillerin eşitliği, boyu ve ışığa reaksiyonu izlenir. 2) Baş 30° yükseltilir; başın yana, öne, arkaya fleksiyon/ekstansiyon/rotasyonu kafa içi basıncı artıracağı için engellenir. 3) Mannitol (ozmotik diüretik) veriliyorsa aldığı-çıkardığı, serum sodyum ve osmolaritesi izlenir. 4) Servikal boyunluk venöz akışı engelleyip KİBAS’ı artırabileceğinden kontrol edilir. 5) Görme kaybı, derinlik algısı, okuma ve motor beceriler değerlendirilir.',
    officialAnswer:
      'Hemşirelik Tanısı (2 pn): Bilişsel-algısal düzeyde bozulma / KİBAS Riski. Girişimler (4 pn - Orijinal Rubrik): 1) Yaşam bulguları, bilinç düzeyi, O2 satürasyonu, kardiyak ritim, Glasgow Koma Skoru, pupillerin eşitliği, boyu ve ışığa reaksiyonu izlenir. 2) Baş 30° Semi-Fowler pozisyonuna alınır; başın fleksiyon, ekstansiyon ve rotasyonu KİBAS’ı artıracağı için engellenir. 3) Mannitol kullanımında sıvı-elektrolit dengesi (AÇT), serum sodyum ve serum osmolaritesi izlenir. 4) Servikal boyunluk venöz akışı engelleyip KİBAS’ı artırabileceğinden değerlendirilir. 5) Görme kaybı, derinlik algısı, nesneleri tanıma ve motor beceriler izlenir.',
    rubricItems: [
      {
        id: 'noro-01-r1',
        criteria: 'Hemşirelik Tanısı: Bilişsel-algısal düzeyde bozulma veya KİBAS Riski yazılması',
        points: 2
      },
      {
        id: 'noro-01-r2',
        criteria: 'Yaşam bulguları, bilinç düzeyi, Glasgow Koma Skoru (GKS) ve pupil ışık reaksiyonunun izlenmesi',
        points: 1
      },
      {
        id: 'noro-01-r3',
        criteria: 'Yatak başının 30° yükseltilmesi ve baş-boyun fleksiyon/ekstansiyon/rotasyonunun engellenmesi',
        points: 1
      },
      {
        id: 'noro-01-r4',
        criteria: 'Mannitol tedavisinde AÇT (aldığı-çıkardığı), serum sodyum ve serum osmolaritesinin izlenmesi',
        points: 1
      },
      {
        id: 'noro-01-r5',
        criteria: 'Servikal boyunluğun venöz akışı engelleme durumunun ve görme/motor fonksiyonların değerlendirilmesi',
        points: 1
      }
    ],
    keywords: ['KİBAS', 'bilişsel algısal', 'Glasgow Koma Skoru', 'mannitol', 'pupil', 'kafa travması']
  },
  {
    id: 'noro-02',
    code: 'NÖRO-02',
    categoryId: 'noroloji',
    subCategory: 'Spinal Füzyon & Dermatom Alanları (T12, L1-L2, L3-L5)',
    questionFormat: 'tablo_sorusu',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 9 & 15)',
    pdfPages: [48, 65, 70, 78],
    points: 4,
    caseContext:
      'Spinal füzyon / Posterior Spinal Enstrümantasyon (PSE) ameliyatı yapılan hastanızın T12 ve L1-L2 (veya L1-L5) dermatom alanlarını düşünerek nörolojik değerlendirme yapmaktasınız.',
    title: 'Spinal Cerrahi Sonrası T12 ve L1-L2 Dermatom Alanları Fonksiyon Değerlendirmesi',
    questionText:
      'Spinal füzyon ameliyatı yapılan hastanın T12 ve L1-L2 dermatom alanlarını düşünerek ameliyat sonrası değerlendirmeniz gereken duyu ve motor fonksiyonları açıklayınız. (4 pn - Orijinal Rubrik Sayfa 48)',
    options: [
      {
        id: 'a',
        text: 'T12: Omuz abduksiyonu ve el parmakları duyusu; L1-L2: Boyun fleksiyonu ve yutkunma refleksi'
      },
      {
        id: 'b',
        text: 'T12: Kasık ortası/pubis duyusu, öksürmeye yardımcı abdominal kaslar, bağırsak/mesane kontrolü ve perine hissi; L1-L2: Kalça/kasık ve iç uyluk bölgesinde ağrı-sıcaklık-dokunma-titreşim hissi, diz ekstansiyonu ve ayak bileği inversiyon motor kontrolü'
      },
      {
        id: 'c',
        text: 'T12: Sadece görme keskinliği; L1-L2: Dirsek ekstansiyonu ve el bileği fleksiyonu'
      },
      {
        id: 'd',
        text: 'T12 ve L1-L2 dermatomları sadece üst ekstremiteyi innerve ettiği için bacak muayenesine gerek yoktur'
      },
      {
        id: 'e',
        text: 'Sadece kan basıncı ve ateş ölçümü dermatom değerlendirmesi için yeterlidir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 48’deki resmi rubrik tablosuna göre: L1-L2 Dermatom Alanı: 1) Kalça ve kasık bölgesindeki ağrı, sıcaklık artışı, dokunma ve titreşimi hissetme durumu değerlendirilir, ayak bileği inversiyon motor kontrolü yapılır. 2) İç uyluk bölgesindeki ağrı, sıcaklık, dokunma ve titreşim hissi değerlendirilir, diz ekstansiyon motor fonksiyonları kontrol edilir. T12 Dermatom Alanı: 1) Kasık ortası ve pubis bölgesindeki ağrı, sıcaklık, dokunma ve titreşim hissi değerlendirilir. 2) Öksürmeye yardımcı abdominal kasların değerlendirmesi yapılır. 3) Bağırsak ve mesane kontrolü yapılır. 4) Perine bölgesinin his durumu değerlendirilir.',
    officialAnswer:
      'L1-L2 Dermatomu (2 pn): 1) Kalça, kasık ve iç uyluk bölgesindeki ağrı, sıcaklık artışı, dokunma ve titreşimi hissetme durumu değerlendirilir. 2) Diz ekstansiyon ve ayak bileği inversiyon motor fonksiyonları kontrol edilir. T12 Dermatomu (2 pn): 1) Kasık ortası ve pubis bölgesindeki ağrı, sıcaklık, dokunma ve titreşim hissi değerlendirilir. 2) Öksürmeye yardımcı abdominal kaslar değerlendirilir. 3) Bağırsak ve mesane (üriner) kontrolü yapılır. 4) Perine bölgesinin his durumu değerlendirilir.',
    rubricItems: [
      {
        id: 'noro-02-r1',
        criteria: 'L1-L2: Kalça, kasık ve iç uyluk bölgesinde ağrı, sıcaklık, dokunma ve titreşim hissinin değerlendirilmesi',
        points: 1
      },
      {
        id: 'noro-02-r2',
        criteria: 'L1-L2: Diz ekstansiyonu ve ayak bileği inversiyon motor fonksiyonlarının kontrol edilmesi',
        points: 1
      },
      {
        id: 'noro-02-r3',
        criteria: 'T12: Kasık ortası/pubis duyusu ve öksürmeye yardımcı abdominal kasların değerlendirilmesi',
        points: 1
      },
      {
        id: 'noro-02-r4',
        criteria: 'T12 / L5: Bağırsak ve mesane (üriner sistem) kontrolü ile perine bölgesi his durumunun değerlendirilmesi',
        points: 1
      }
    ],
    keywords: ['dermatom', 'T12', 'L1-L2', 'spinal füzyon', 'PSE', 'mesane kontrolü']
  },
  {
    id: 'noro-03',
    code: 'NÖRO-03',
    categoryId: 'noroloji',
    subCategory: 'Posterior Spinal Füzyon / Enstrümantasyon (PSE)',
    questionFormat: 'tablo_sorusu',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 10, 11 & 16)',
    pdfPages: [4, 16, 19, 37, 47, 48, 53, 61],
    points: 12,
    caseContext:
      'Posterior spinal füzyon / enstrümantasyon (PSE) ameliyatı yapılan hastanızın 0. gün öncelikli tanıları ve taburculuk eğitimi planlanmaktadır.',
    title: 'Posterior Spinal Enstrümantasyon (PSE) 0. Gün Hemşirelik Tanıları ve Kapsamlı Taburculuk Eğitimi',
    questionText:
      'a) Ameliyat sonrası 0. gün posterior spinal füzyon ameliyatına özgü öncelikli iki hemşirelik tanısını gerekçelerine göre yazınız (4 pn - Sayfa 19, 48). b) Taburculuk eğitiminde beslenme, hareket, banyo ve tuvalet içeriğini yazınız (8-12 pn - Sayfa 4, 16, 37, 47, 53).',
    options: [
      {
        id: 'a',
        text: 'Tanılar: Sinir-damar hasarı riski (omurilik sıkışması/pedikül vida basısı) ve Solunum örüntüsünde bozulma riski (akciğer ekspansiyonunda azalma); Taburculuk: Rulo (kütük) tekniğiyle dönme, 30 dk’dan fazla aynı pozisyonda oturmama, 2-3 kg’dan fazla ağırlık kaldırmama, alafranga tuvalet kullanımı, dikiş sonrası spinal hattı keselemeden banyo ve protein/kalsiyum/C vitamini/liften zengin beslenme'
      },
      {
        id: 'b',
        text: 'Tanılar: İshal ve Hipertermi; Taburculuk: Alaturka tuvalet kullanılması ve ilk hafta 10 kg ağırlık kaldırılarak bel kaslarının güçlendirilmesi'
      },
      {
        id: 'c',
        text: 'Taburculukta hastanın öne doğru 90 derece eğilerek yerden eşya alması ve günde 3 saat hareketsiz oturması önerilir'
      },
      {
        id: 'd',
        text: 'Banyo sırasında spinal insizyon hattının sert lifle keselenmesi ve korse içerisine hiçbir kıyafet giyilmemesi söylenir'
      },
      {
        id: 'e',
        text: 'Kemik kaynaması 3 günde tamamlandığı için 1. haftada tüm sporlara izin verilir'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Sayfa 19’daki resmi rubriğe göre 0. gün öncelikli tanılar: 1) Sinir-Damar Hasarı Riski (fark edilmemiş omurilik sıkışması, pediküler vidaların/rodların kanal içine yönelmesi veya aşırı düzeltmeye bağlı omurilik dolaşımının bozulması), 2) Solunum Örüntüsünde Bozulma Riski (akciğere bası ve solunum kas gücünde azalma). Taburculuk eğitiminde (Sayfa 16, 37, 47): Rulo (log-roll) tekniğiyle dönme, belde aşırı fleksiyon ve rotasyondan kaçınma, 30 dk’dan fazla aynı pozisyonda oturmama, 2-3 kg’dan fazla ağırlık kaldırmama, korse içine pamuklu atlet giyme, alafranga tuvalet kullanma, dikiş alındıktan sonra spinal hattı keselemeden banyo yapma ve protein/kalsiyum/D-C vitamini/çinko/liften zengin beslenme yer alır.',
    officialAnswer:
      'a) 0. Gün Tanılar ve Gerekçeleri (4 pn): 1) Sinir Damar Hasarı Riski: Fark edilmemiş omurilik sıkışması, pediküler vidaların/çengel ve rodların omurilik kanalına yönelmesi ve omurilik dolaşımının bozulması. 2) Solunum Örüntüsünde Bozulma Riski: Akciğere bası, genişleme kapasitesinde ve solunum kas gücünde azalma. b) Taburculuk Eğitimi (8 pn): 1) Beslenme: Kemik/yara iyileşmesi için protein, kalsiyum, C/D vit., çinko ve konstipasyon için lifli gıda + bol sıvı. 2) Hareket: Yatakta rulo (kütük) tekniğiyle dönülür, yataktan kalkarken kol ve bacaklardan destek alınır. 3) 30 dk’dan fazla aynı pozisyonda oturulmaz, 2-3 kg’dan fazla ağırlık (sırt çantası dahil) kaldırılmaz. 4) İlk 6-8 hafta öne eğilme (fleksiyon) ve rotasyondan kaçınılır; korse içine pamuklu atlet giyilir. 5) Alafranga tuvalet kullanılır; dikişler alındıktan sonra spinal hat keselenmeden duş alınır.',
    rubricItems: [
      {
        id: 'noro-03-r1',
        criteria: '0. Gün Tanı 1: Sinir-Damar Hasarı Riski ve gerekçesi (omurilik sıkışması, vida/rod basısı, iskemi)',
        points: 2
      },
      {
        id: 'noro-03-r2',
        criteria: '0. Gün Tanı 2: Solunum Örüntüsünde Bozulma Riski ve gerekçesi (akciğer kapasitesi ve kas gücü azalması)',
        points: 2
      },
      {
        id: 'noro-03-r3',
        criteria: 'Beslenme: Protein, kalsiyum, C/D vitamini, çinko ve konstipasyon için lifli gıda/bol sıvı tüketimi',
        points: 2
      },
      {
        id: 'noro-03-r4',
        criteria: 'Hareket/Postür: Rulo tekniğiyle dönme, 30 dk’dan fazla oturmama, 2 kg’dan ağır kaldırmama, eğilmeme',
        points: 3
      },
      {
        id: 'noro-03-r5',
        criteria: 'Banyo/Tuvalet/Korse: Alafranga tuvalet, dikiş sonrası spinal hattı keselemeden banyo, korse altına pamuklu giysi',
        points: 3
      }
    ],
    keywords: ['posterior spinal enstrümantasyon', 'PSE', 'sinir damar hasarı', 'rulo tekniği', 'taburculuk']
  },
  {
    id: 'noro-04',
    code: 'NÖRO-04',
    categoryId: 'noroloji',
    subCategory: 'Spinal Anestezi & Nöroaksiyel Komplikasyonlar',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Sınav Sorusu (Olgu 2 - Soru 13)',
    pdfPages: [50, 68],
    points: 4,
    caseContext:
      'Olgu 2: Hastanız Ali Bey 63 yaşında ve DM hastasıdır. Sağ alt ekstremitesindeki nekrotik açık yara nedeniyle Ortopedi ve Travmatoloji servisine yatışı yapılmış olup hastanıza spinal anestezi ile diz altı ampütasyon yapılmıştır.',
    title: 'Spinal Anestezi Sonrası 0. Günde İzlenmesi Gereken Komplikasyonlar',
    questionText:
      'Hastanızda ameliyat sonrası 0. günde izlemeniz gereken spinal anestezi komplikasyonlarından dört tanesini yazınız. (4 pn)',
    options: [
      {
        id: 'a',
        text: 'Spinal baş ağrısı, Hipotansiyon/Bradikardi, Üriner retansiyon (glob vezikale) ve Nörolojik komplikasyonlar (parestezi / motor blok uzaması / yüksek spinal blok)'
      },
      {
        id: 'b',
        text: 'Hipertiroidi, Katarakt, Akut Kolesistit ve Karaciğer Sirozu'
      },
      {
        id: 'c',
        text: 'Ses kısıklığı (rekürren laringeal sinir hasarı) ve Hipokalsemi'
      },
      {
        id: 'd',
        text: 'Sadece omuz çıkığı ve el bileği karpal tünel sendromu'
      },
      {
        id: 'e',
        text: 'Spinal anestezinin hiçbir sistemik veya nörolojik komplikasyonu yoktur'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Spinal anestezi sonrası 0. günde izlenmesi gereken başlıca komplikasyonlar: 1) Spinal baş ağrısı (dura ponksiyonu sonrası BOS sızıntısına bağlı), 2) Hipotansiyon ve bradikardi (sempatik blokaja bağlı vazodilatasyon), 3) Üriner retansiyon / Glob vezikale (mesane tonusunun geç dönmesi), 4) Nörolojik komplikasyonlar (alt ekstremitelerde duyu/motor kaybın uzaması, epidural hematom), bulantı-kusma ve solunum depresyonudur.',
    officialAnswer:
      '1) Spinal baş ağrısı (Post-dural ponksiyon baş ağrısı). 2) Hipotansiyon ve bradikardi (sempatik blokaja bağlı). 3) Üriner retansiyon (idrar yapamama / glob vezikale). 4) Nörolojik komplikasyonlar (his/hareket kaybının uzaması, parestezi), bulantı-kusma ve solunum depresyonu.',
    rubricItems: [
      {
        id: 'noro-04-r1',
        criteria: 'Spinal baş ağrısı (BOS sızıntısına bağlı baş ağrısı) izlemi',
        points: 1
      },
      {
        id: 'noro-04-r2',
        criteria: 'Hipotansiyon ve bradikardi (hemodinamik değişiklikler) izlemi',
        points: 1
      },
      {
        id: 'noro-04-r3',
        criteria: 'Üriner retansiyon (mesane distansiyonu / idrar çıkışı) izlemi',
        points: 1
      },
      {
        id: 'noro-04-r4',
        criteria: 'Nörolojik komplikasyonlar (motor/duyu bloğun gerilemesi, parestezi) ve solunum izlemi',
        points: 1
      }
    ],
    keywords: ['spinal anestezi', 'spinal baş ağrısı', 'hipotansiyon', 'üriner retansiyon', 'nörolojik izlem']
  },

  // ============================================================================
  // 3. ORTOPEDİ (ORTOPEDİ VE TRAVMATOLOJİ CERRAHİSİ)
  // ============================================================================
  {
    id: 'orto-01',
    code: 'ORTO-01',
    categoryId: 'ortopedi',
    subCategory: 'Total Kalça Protezi (TKP) & Dislokasyon Önleme',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav / Final (Olgu 5 - Soru 7, 16 & 17)',
    pdfPages: [2, 24, 62, 80],
    points: 15,
    caseContext:
      'Olgu 5: Sağ femur fraktürü ile ortopedi servisinde yatan Ayşe Hanım, Total Kalça Protezi (TKP) ameliyatı sonrası ortopedi kliniğine getirilmiştir.',
    title: 'Total Kalça Protezi (TKP) Sonrası Pozisyon, 5 Komplikasyon ve Dislokasyon Önleme Taburculuk Eğitimi',
    questionText:
      'a) Ayşe Hanım’a ameliyat sonrası hangi pozisyonu verdiğinizi ve nedenini yazınız (5 pn). b) TKP sonrası en sık görülen komplikasyonlardan beş tanesini yazınız (5 pn). c) Taburculuk eğitiminde ameliyat olan kalçasının addüksiyonun ve iç/dışa rotasyonunun önlemesine yönelik dikkat edilmesi gereken beş girişimi yazınız (5 pn).',
    options: [
      {
        id: 'a',
        text: 'Pozisyon: Yan yatış ve bacakları çaprazlama; Eğitim: Kalçayı 120 derece bükerek alçak tabureye oturma ve alaturka tuvalet kullanma'
      },
      {
        id: 'b',
        text: 'Pozisyon: Supine/Semi-Fowler pozisyonunda bacaklar arasına abduksiyon yastığı koyma (dislokasyonu önlemek için); Komplikasyonlar: Dislokasyon, DVT/emboli, enfeksiyon, sinir-damar hasarı, basınç yarası; Eğitim: Kalçayı >90° fleksiyona getirmeme, bacak bacak üstüne atmama, alafranga tuvalet kullanma, merdiven çıkarken önce sağlam bacak / inerken önce koltuk değneği ve ameliyatlı bacak'
      },
      {
        id: 'c',
        text: 'Pozisyon: Yüzüstü (prone) pozisyonu; Eğitim: Merdiven çıkarken önce ameliyatlı bacağın atılması'
      },
      {
        id: 'd',
        text: 'Pozisyon: Trendelenburg; Eğitim: Ameliyatlı kalça üzerine yatılması ve bağdaş kurulması'
      },
      {
        id: 'e',
        text: 'TKP sonrası dislokasyon riski olmadığı için hiçbir hareket kısıtlaması uygulanmaz'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'TKP sonrası hasta sırtüstü (supine) veya Semi-Fowler pozisyonunda yatırılır ve bacaklar arasına abduksiyon yastığı konularak bacaklar hafif abduksiyonda tutulur (dislokasyonu, ağrıyı ve ödemi önlemek için). En sık 5 komplikasyon: Protez dislokasyonu, DVT/tromboemboli, enfeksiyon, sinir-damar yaralanması, basınç yarası. Taburculuk eğitiminde (Sayfa 62, 80): Kalça 90°’den fazla fleksiyona getirilmemeli, bacak bacak üstüne atılmamalı, iç/dış rotasyon yapılmamalı, alafranga tuvalet ve tutunma barı kullanılmalı, merdiven çıkarken önce sağlam bacak sonra ameliyatlı bacak, inerken önce koltuk değneği/ameliyatlı bacak sonra sağlam bacak indirilmelidir.',
    officialAnswer:
      'a) Pozisyon ve Gerekçe (5 pn): Sırtüstü (supine) veya Semi-Fowler pozisyonu verilir, bacakları arasına abduksiyon yastığı konulur. Gerekçe: Protezin yerinden çıkmasını (dislokasyonu) önlemek, ağrı ve ödemi azaltmak. b) 5 Komplikasyon (5 pn): 1) Protez dislokasyonu, 2) DVT / Damar tıkanıklığı, 3) Enfeksiyon, 4) Sinir-damar yaralanması, 5) Basınç yarası. c) Dislokasyon Önleme Taburculuk Eğitimi (5 pn): 1) Kalça >90° fleksiyona getirilmemeli (öne eğilmemeli, alçak koltuğa oturulmamalı). 2) Bacak bacak üstüne atılmamalı, yatarken bacak arasına yastık konmalı. 3) Merdiven çıkarken önce sağlam sonra ameliyatlı bacak; inerken önce ameliyatlı bacak sonra sağlam bacak kullanılmalı. 4) Alafranga tuvalet ve yükseltici kullanılmalı, klozet yanında destek barı olmalı.',
    rubricItems: [
      {
        id: 'orto-01-r1',
        criteria: 'Pozisyon ve gerekçe: Sırtüstü/Semi-Fowler + bacaklar arasına abduksiyon yastığı (dislokasyonu önlemek için)',
        points: 5
      },
      {
        id: 'orto-01-r2',
        criteria: 'TKP sonrası 5 komplikasyon: Dislokasyon, DVT, Enfeksiyon, Sinir-damar yaralanması, Basınç yarası',
        points: 5
      },
      {
        id: 'orto-01-r3',
        criteria: 'Kalçanın 90°’den fazla fleksiyona getirilmemesi ve bacak bacak üstüne atılmaması (addüksiyon/rotasyon yasağı)',
        points: 2
      },
      {
        id: 'orto-01-r4',
        criteria: 'Merdiven inip çıkma kuralı (çıkarken önce sağlam, inerken önce ameliyatlı bacak/değnek)',
        points: 2
      },
      {
        id: 'orto-01-r5',
        criteria: 'Alafranga tuvalet ve oturup kalkarken tutunma/destek barı kullanılması',
        points: 1
      }
    ],
    keywords: ['total kalça protezi', 'TKP', 'dislokasyon', 'abduksiyon yastığı', '90 derece fleksiyon']
  },
  {
    id: 'orto-02',
    code: 'ORTO-02',
    categoryId: 'ortopedi',
    subCategory: 'Total Diz Protezi (TDP) & Postoperatif Bakım',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 2, 10, 12, 13, 16 & 19)',
    pdfPages: [3, 11, 23, 40, 52, 56],
    points: 12,
    caseContext:
      'Sol dizinde gonartroz tanısı sonrası Total Diz Protezi (TDP) ameliyatı uygulanan Ali Bey / Semra Hanım derlenme biriminden servise getirilmiştir.',
    title: 'Total Diz Protezi (TDP) Sonrası Pozisyon, Dislokasyon Önleme, Elevasyon/Buz Gerekçesi ve Beslenme Eğitimi',
    questionText:
      'a) TDP sonrası protez dislokasyonunu ve kontraktürü önlemeye yönelik pozisyon verirken dikkat etmeniz gereken 3 girişimi yazınız (3 pn - Orijinal Rubrik Sayfa 40, 52). b) Elevasyon ve buz uygulamasının gerekçesini açıklayınız (5 pn - Sayfa 11, 56). c) Taburculuk eğitiminde beslenmeye yönelik 3 bilgi yazınız (3 pn - Sayfa 40).',
    options: [
      {
        id: 'a',
        text: 'Dizin tam altına yüksek yastık konularak diz 90 derece fleksiyonda tutulur ve sıcak su torbası uygulanır'
      },
      {
        id: 'b',
        text: 'Diz ekstansiyonda tutulacak şekilde baldır/topuk altına yastık konularak bacak kalçadan itibaren hafif elevasyona alınır, ayak tabanı düşmemesi için desteklenir; elevasyon ödemi önler, buz vazokonstriksiyonla inflamasyon ve ağrıyı azaltır; beslenmede lifli gıda (konstipasyon için), kalsiyum ve yüksek protein önerilir'
      },
      {
        id: 'c',
        text: 'Ameliyatlı bacak yataktan aşağı sarkıtılır ve hastaya düşük proteinli diyet verilir'
      },
      {
        id: 'd',
        text: 'Ameliyat sonrası hemen ameliyatlı bacağa tam yük verdirilerek zıplama egzersizi yaptırılır'
      },
      {
        id: 'e',
        text: 'Buz uygulaması vazodilatasyon yaparak kanamayı artırmak amacıyla uygulanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 40 ve 52’deki resmi rubriğe göre TDP sonrası pozisyon: 1) Fleksiyon kontraktürünü önlemek amacıyla diz ekstansiyonda tutulur (diz altı boşlukta kalacak şekilde baldır altına yastık yerleştirilir). 2) Bacağın kalçadan itibaren hafifçe elevasyonu sağlanır. 3) Ayak tabanının düşmemesi (düşük ayak) için ayak tabanı yastık, kum torbası ya da splintlerle desteklenir. Elevasyon ödem oluşumunu engeller; buz uygulaması vazokonstriksiyon yaparak inflamasyonu, şişliği ve ağrıyı azaltır. Beslenmede lifli gıdalar (konstipasyonu önlemek için), kalsiyum (süt, yoğurt, peynir) ve yara iyileşmesi için protein ağırlıklı diyet önerilir.',
    officialAnswer:
      'a) TDP Pozisyon Rubriği (3 pn - Sayfa 52): 1) Fleksiyon kontraktürünü önlemek için diz ekstansiyonda tutulur, baldır altına yastık yerleştirilir (1 pn). 2) Bacağın kalçadan itibaren hafifçe elevasyonu sağlanır (1 pn). 3) Ayak tabanının düşmemesi için ayağın altı yastık, kum torbası veya splintle desteklenir (1 pn). b) Elevasyon ve Buz (5 pn): Elevasyon (2 pn): Venöz dönüşü sağlayıp bölgede ödem oluşmasını engellemek. Buz (3 pn): Vazokonstriksiyon ile inflamasyonu yavaşlatıp şişliği ve ağrıyı azaltmak. c) Beslenme Eğitimi (3 pn): 1) Konstipasyonu önlemek için lifli gıdalar, 2) Kemik sağlığı için kalsiyum içeren besinler (süt, yoğurt, peynir), 3) Yara iyileşmesi için proteinden zengin beslenme.',
    rubricItems: [
      {
        id: 'orto-02-r1',
        criteria: 'Bacağın kalçadan itibaren hafif elevasyona alınması ve diz ekstansiyonda kalacak şekilde baldır/bacak altına yastık konulması',
        points: 2
      },
      {
        id: 'orto-02-r2',
        criteria: 'Ayak tabanının düşmemesi (foot drop önleme) için ayağın altının yastık/kum torbası/splintle desteklenmesi',
        points: 2
      },
      {
        id: 'orto-02-r3',
        criteria: 'Elevasyon gerekçesi: Bölgede ödem oluşmasını engellemek ve venöz dönüşü kolaylaştırmak',
        points: 2
      },
      {
        id: 'orto-02-r4',
        criteria: 'Buz uygulaması gerekçesi: Vazokonstriksiyon ile inflamasyonu yavaşlatmak, şişliği ve ağrıyı azaltmak',
        points: 3
      },
      {
        id: 'orto-02-r5',
        criteria: 'Taburculuk beslenme: Lifli gıdalar (konstipasyon için), kalsiyum ve proteinden zengin beslenme',
        points: 3
      }
    ],
    keywords: ['total diz protezi', 'TDP', 'ekstansiyon', 'elevasyon', 'buz uygulaması', 'ayak tabanı desteği']
  },
  {
    id: 'orto-03',
    code: 'ORTO-03',
    categoryId: 'ortopedi',
    subCategory: 'Amputasyon, Preoperatif İlaçlar, Güdük Bakımı & Fantom Ağrısı',
    questionFormat: 'tablo_sorusu',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav (Olgu 3 - Soru 14, 15, 16, 17 & 23)',
    pdfPages: [1, 5, 11, 35, 36, 56],
    points: 15,
    caseContext:
      'Olgu 3: Hastanız Ali Bey 63 yaşında, koroner arter, hipotiroidi ve DM hastasıdır. Sağ alt ekstremitesindeki nekrotik açık yara nedeniyle genel anestezi ile diz altı ampütasyon yapılmasına karar verilmiştir. Düzenli olarak Ecopirin, Euthyrox, Trajenta, Oksapar ve ameliyat günü Cezol 1000 mg IV kullanmaktadır.',
    title: 'Diz Altı Amputasyon İlaç Yönetimi, Kontraktür Önleme, Güdük Bakımı ve Fantom Ağrısı',
    questionText:
      'a) Ecopirin, Euthyrox, Trajenta, Oksapar ve Cezol ilaçlarının kullanılma nedenlerini ve kesilme/uygulanma zamanlarını yazınız (10 pn - Sayfa 1, 5). b) Kontraktür gelişme riskini önleme, güdük bölgesi taburculuk bakımı ve fantom ağrısı girişimlerini yazınız (Sayfa 1, 11, 56).',
    options: [
      {
        id: 'a',
        text: 'Ecopirin ameliyat sabahı verilir, Euthyrox 1 hafta önce kesilir; güdük altına sürekli yüksek yastık konulur ve güdük alkolle silinir'
      },
      {
        id: 'b',
        text: 'Ecopirin 4-5 (5-7) gün önce kesilir, Euthyrox kesilmez, Trajenta ameliyat öncesi gece kesilip insüline geçilir, Oksapar DVT profilaksisi içindir, Cezol ameliyattan 30-60 dk önce profilaktik verilir; güdük her gün ılık sabunlu suyla yıkanıp kurulanır, alkol/krem sürülmez, kontraktürü önlemek için ROM egzersizi ve düz/prone pozisyon verilir, fantom ağrısında ayna terapisi uygulanır'
      },
      {
        id: 'c',
        text: 'Cezol diyabet ilacıdır ve ameliyattan 3 gün sonra başlanır; fantom ağrısı psikolojik olduğu için hastaya ağrısının gerçek olmadığı söylenir'
      },
      {
        id: 'd',
        text: 'Oksapar tiroid ilacıdır; güdük bölgesi sürekli fleksiyonda bükülü tutulur'
      },
      {
        id: 'e',
        text: 'Amputasyon sonrası protez hemen 1. günde takılır ve dikişler alınmadan banyo yaptırılır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Amputasyon vakasında (Sayfa 1, 5, 11, 35, 56): 1) Ecopirin (antitrombotik/antiagregan) kanama riskine karşı 4-5 (5-7) gün önce kesilir. 2) Euthyrox (hipotiroidi ilacı) kesilmez. 3) Trajenta (oral antidiyabetik) ameliyat öncesi gece kesilir, ameliyat günü kristalize/nötralize insülin protokolüne geçilir. 4) Oksapar (DMAH - Faktör Xa inhibitörü) DVT profilaksisi için kullanılır. 5) Cezol (Sefazolin - beta-laktam antibiyotik) cerrahi profilaksi için operasyondan 30-60 dk önce IV uygulanır. Güdük bakımında: Her gün ılık sabunlu suyla yıkanıp kurulanır, alkol bazlı krem sürülmez, kızarıklık/ödem kontrol edilir, güdük düz tutulur (fleksiyon kontraktürünü önlemek için) ve 6-8 hafta sonra iyileşince proteze geçilir. Fantom ağrısında ayna terapisi, masaj ve analjezik uygulanır.',
    officialAnswer:
      'a) İlaç Tablosu: Ecopirin: Antitrombotik/pıhtılaşmayı önler (KAH), 4-5 gün önce kesilir. Euthyrox: Hipotiroidi/tiroid hormonu, kesilmez. Trajenta: Oral antidiyabetik, ameliyattan önceki gece kesilir ve insüline geçilir. Oksapar: DMAH (Faktör Xa inhibitörü), DVT profilaksisi için kullanılır. Cezol: Beta-laktam antibiyotik, operasyondan 30-60 dk önce cerrahi profilaksi olarak uygulanır. b) Kontraktür ve Güdük Bakımı: ROM egzersizleri ve erken mobilizasyon yapılır, otururken/yatarken güdük düz tutulur (fleksiyon önlenir). Dikişler alındıktan sonra güdük her gün ılık sabunlu suyla yıkanıp kurulanır, alkol bazlı krem sürülmez, kızarıklık/his açısından değerlendirilir. Fantom ağrısında ağrının normal olduğu açıklanır, ayna terapisi ve analjezik uygulanır.',
    rubricItems: [
      {
        id: 'orto-03-r1',
        criteria: 'Ecopirin (antitrombotik, 4-5 gün önce kesilir) ve Euthyrox (hipotiroidi ilacı, kesilmez) bilgisi',
        points: 3
      },
      {
        id: 'orto-03-r2',
        criteria: 'Trajenta (OAD, önceki gece kesilir/insüline geçilir), Oksapar (DMAH/DVT profilaksisi) ve Cezol (30-60 dk önce antibiyotik profilaksisi)',
        points: 3
      },
      {
        id: 'orto-03-r3',
        criteria: 'Kontraktür önleme: Ayak-bacak ROM egzersizleri, güdüğün düz tutulması (fleksiyonun önlenmesi) ve erken mobilizasyon',
        points: 3
      },
      {
        id: 'orto-03-r4',
        criteria: 'Güdük bakımı: Ilık sabunlu suyla yıkayıp kurulama, alkol bazlı krem sürmeme, kızarıklık/ödem/his kontrolü, 6-8 hafta sonra protez',
        points: 3
      },
      {
        id: 'orto-03-r5',
        criteria: 'Fantom ağrısı ve 0. gün tanıları (Ağrı, Kanama riski, Periferik doku perfüzyonunda bozulma) ve ayna terapisi',
        points: 3
      }
    ],
    keywords: ['amputasyon', 'güdük bakımı', 'fantom ağrısı', 'kontraktür', 'ecopirin', 'oksapar', 'cezol']
  },
  {
    id: 'orto-04',
    code: 'ORTO-04',
    categoryId: 'ortopedi',
    subCategory: 'Fraktür, Alçı Bakımı, Enoksaparin & Kompartman Sendromu',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Olgu 3 - Soru 6, 8, 9, 10, 11, 12, 13 & 17)',
    pdfPages: [4, 6, 10, 17, 18, 25, 34, 37, 38, 69, 71, 76],
    points: 15,
    caseContext:
      'OLGU 3: Hatice Hanım sağ humerus fraktürü nedeniyle tam alçıya alınmış / Hasan Bey sol malleol fraktürü nedeniyle ayağından dizine kadar alçıya alınmış ve tedavisinde Enox (Enoksaparin) 0.4 ml yer almaktadır. Alçı sonrası hastada parestezi (uyuşukluk/hissizlik), analjezikle geçmeyen ağrı, solukluk, paralizi ve periferal nabzında azalma saptadınız.',
    title: 'Alçı Bakımı, Kompartman Sendromu Resmi Rubriği, Enoksaparin ve Buz Uygulaması Fizyopatolojisi',
    questionText:
      'a) Parestezi, ağrı, solukluk, paralizi ve nabızda azalma olan hastada hangi komplikasyon gelişmiştir ve dikkat etmeniz gereken 5 girişim nedir? (7 pn - Orijinal Rubrik Sayfa 34, 38). b) Normal alçılı hastada bakım, Enox 0.4 ml etki mekanizması ve normal post-op ağrıda buz uygulamasının fizyopatolojisini açıklayınız (Sayfa 6, 10, 69).',
    options: [
      {
        id: 'a',
        text: 'Kompartman sendromu geliştiğinde ekstremite kalp seviyesinin çok üzerine kaldırılır ve üzerine buz torbası konularak alçı daha sıkı sarılır'
      },
      {
        id: 'b',
        text: 'Komplikasyon: Kompartman Sendromu; Girişimler: Ağrı ve NVT değerlendirmesi yapılır, sargı/atel/alçı gevşetilir veya çıkarılır, ekstremite KALP SEVİYESİNDE tutulur, vazokonstriksiyonu ve iskemiyi şiddetlendireceği için SOĞUK UYGULAMADAN KAÇINILIR, hipotansiyon önlenir ve Mannitol uygulanır'
      },
      {
        id: 'c',
        text: 'Komplikasyon: Hipokalsemi; Girişimler: Hastaya kalsiyum glukonat verilir ve alçı içine kaşıma çubuğu sokulur'
      },
      {
        id: 'd',
        text: 'Enoksaparin K vitaminini aktive ederek pıhtı oluşumunu hızlandırır'
      },
      {
        id: 'e',
        text: 'Alçılı hastada parmakların soğuk, mor ve hareketsiz olması normal iyileşme bulgusudur'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 34 ve 38’deki resmi cevap anahtarı rubriğine göre: Alçı sonrası 6P bulguları (parestezi, ağrı, solukluk, paralizi, nabızda azalma) **Kompartman Sendromu** göstergesidir! Resmi rubrikteki kritik kurallar: 1) Ağrı ve NVT tanılaması yapılır (sağlam ekstremite ile karşılaştırılır, 1. ve 2. parmak arası ile ayak tabanı his kontrolü, dorsifleksiyon/plantar fleksiyon kontrolü). 2) Sargı, atel, alçı gevşetilir/çıkarılır. 3) Ekstremite **kalp seviyesinde** tutulur (yukarı kaldırılmaz!). 4) **Soğuk uygulama vazokonstriksiyona neden olacağı için kompartman sendromunu şiddetlendirecektir; bu nedenle soğuk uygulamadan kaçınılmalıdır!** 5) Mannitol ödemi ve serbest radikalleri gidererek basıncı düşürür; hipotansiyon iskemiyi artıracağından kan basıncı normal düzeyde tutulur. (Not: Kompartman sendromu OLMAYAN normal post-op alçı/ödemde ise ilk 48-72 saat elevasyon ve vazokonstriksiyonla ödem/ağrıyı azaltmak için buz uygulanır; Enox ise Faktör Xa’yı inhibe ederek DVT’yi önler).',
    officialAnswer:
      'a) Kompartman Sendromu Resmi Rubriği (Sayfa 34): Komplikasyon: Kompartman sendromu (2 pn). Girişimler (5 pn): 1) Ağrı değerlendirmesi ve NVT tanılaması yapılmalıdır (etkilenen ekstremite diğer ekstremite ile karşılaştırılır, parmakları saatte 2-3 kez hareket ettirmesi istenir). 2) Ekstremitenin kalp seviyesinde olması, arteriyel ve ven basıncının azalmasını sağlayarak ödemin azalmasına yardımcı olmaktadır. 3) Sargı, atel, alçı gevşetilir/çıkarılır. 4) Soğuk uygulama vazokonstriksiyona neden olacağı için kompartman sendromu şiddetlenecektir; bu nedenle soğuk uygulamadan kaçınılmalıdır. 5) Mannitol tedavisi uygulanır ve hipotansiyon iskemiyi artıracağından kan basıncı normal düzeyde tutulur. b) Enox (Enoksaparin): Faktör Xa’yı inhibe ederek toplardamarlarda pıhtı (DVT) oluşumunu engeller. c) Normal Ağrıda Buz Fizyopatolojisi: Damarlarda vazokonstriksiyon yaparak kan akımını ve ödemi azaltır, ödemin sinir uçlarına yaptığı basıyı düşürerek ağrıyı azaltır.',
    rubricItems: [
      {
        id: 'orto-04-r1',
        criteria: 'Komplikasyon: Kompartman Sendromu / Sinir-damar hasarı (Nörovasküler disfonksiyon) yazılması',
        points: 3
      },
      {
        id: 'orto-04-r2',
        criteria: 'NVT (Nörovasküler takip: 1-2. parmak arası duyu, dorsifleksiyon/plantar fleksiyon, kapiller dolum) ve ağrı değerlendirmesi',
        points: 3
      },
      {
        id: 'orto-04-r3',
        criteria: 'Sıkan sargı, atel veya alçının gevşetilmesi/çıkarılması ve hekime haber verilmesi',
        points: 3
      },
      {
        id: 'orto-04-r4',
        criteria: 'Kompartman sendromunda ekstremitenin KALP SEVİYESİNDE tutulması ve SOĞUK UYGULAMADAN KAÇINILMASI (vazokonstriksiyon iskemiyi artırır), normotansiyon ve Mannitol izlemi',
        points: 3
      },
      {
        id: 'orto-04-r5',
        criteria: 'Enoksaparin (Faktör Xa inhibisyonu ile DVT önleme) ve normal post-op ödemde buzun vazokonstriksiyonla ödem basısını azaltma mekanizması',
        points: 3
      }
    ],
    keywords: ['kompartman sendromu', 'alçı bakımı', 'enoksaparin', 'NVT', 'buz fizyopatolojisi', 'mannitol']
  },
  {
    id: 'orto-05',
    code: 'ORTO-05',
    categoryId: 'ortopedi',
    subCategory: 'Humerus Fraktürü & ARİF Kol Koruma Taburculuk Eğitimi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 7)',
    pdfPages: [30, 45],
    points: 7,
    caseContext:
      'Sağ humerus fraktürü nedeniyle Açık Redüksiyon İnternal Fiksasyon (ARİF) ameliyatı yapılan Fatma Hanım taburcu edilecektir.',
    title: 'ARİF (Açık Redüksiyon İnternal Fiksasyon) Sonrası Ameliyatlı Kolu Korumaya Yönelik Taburculuk Eğitimi',
    questionText:
      'Açık Redüksiyon İnternal Fiksasyon (ARİF) ameliyatı yapılan Fatma Hanım’ın taburculuk eğitiminde ameliyat olan kolunu korumaya yönelik dikkat etmesi gerekenlerden yedi tanesini yazınız. (7 pn - Orijinal Rubrik Sayfa 30 ve 45)',
    options: [
      {
        id: 'a',
        text: 'Yataktan kalkarken ameliyatlı kol kullanılır, kıyafet giyerken önce sağlam kol giyilir ve uyurken kol askısı çıkarılır'
      },
      {
        id: 'b',
        text: 'Kalkarken sağlam kol kullanılır, 4-6 hafta ağırlık kaldırılmaz, 30-60 dk dinlenme molası verilir, geniş kıyafetler tercih edilir, üst giyilirken ÖNCE AMELİYATLI KOL sonra sağlam kol (çıkarılırken tam tersi) uygulanır, 4 haftaya kadar kol askısı takılır (egzersizde çıkarılır, uyurken çıkarılmaz ve kol altına yastık konur), erken dönemde pasif EHA ve sarkaç egzersizleri yapılır'
      },
      {
        id: 'c',
        text: 'Ameliyatlı kol 6 ay boyunca hiç hareket ettirilmez ve dar kıyafetlerle sabitlenir'
      },
      {
        id: 'd',
        text: 'Üst çıkarılırken önce ameliyatlı kol çıkarılır ve ilk hafta 10 kg ağırlık taşınır'
      },
      {
        id: 'e',
        text: 'Kol askısı sadece egzersiz yaparken takılır, gün içinde ve uyurken çıkarılır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 30 ve 45’teki resmi cevap anahtarı rubriğinde yer alan 8 madde (her biri 1 puan, 7 tanesi 7 tam puan): 1) Yataktan ya da koltuktan kalkarken ameliyatlı kolu kullanılmamalıdır, diğer (sağlam) kolu kullanılmalıdır. 2) Kırık olan kolu ile 4-6 hafta boyunca ağırlık kaldırmamalıdır. 3) Fiziksel olarak yorulacağı işleri yaparken 30-60 dk dinlenme molası vermelidir. 4) Kolunu zorlayacak dar kıyafetler yerine geniş kıyafetler giymelidir. 5) Hekimin istemi doğrultusunda birkaç günden 4 haftaya kadar kol askısının takılması gereklidir; kol askısı gün içerisinde egzersizler sırasında çıkarılmalıdır. 6) İlk birkaç hafta uyurken kolun altına yastık koyulmalı ve uyurken kol askısı çıkarılmamalıdır. 7) Erken dönemde el, bilek, dirsek, boyun pasif EHA ve sarkaç egzersizleri kolu zorlamadan yapılmalıdır. 8) Üst giyilirken önce ameliyatlı kol daha sonra sağlam kol kıyafete geçirilmeli; üst çıkarılırken ise tam tersi yapılmalıdır.',
    officialAnswer:
      'Resmi Rubrik (Sayfa 30 & 45): 1) Yataktan/koltuktan kalkarken ameliyatlı kol kullanılmamalı, diğer kol kullanılmalıdır. 2) Kırık kol ile 4-6 hafta boyunca ağırlık kaldırılmamalıdır. 3) Yorulacağı işleri yaparken 30-60 dk dinlenme molası vermelidir. 4) Dar kıyafetler yerine geniş kıyafetler giymelidir. 5) Birkaç günden 4 haftaya kadar kol askısı takılmalı, gün içinde egzersiz sırasında çıkarılmalıdır. 6) İlk birkaç hafta uyurken kol altına yastık koyulmalı ve uyurken kol askısı çıkarılmamalıdır. 7) Erken dönemde el, bilek, dirsek, boyun pasif EHA ve sarkaç egzersizleri kolu zorlamadan yapılmalıdır. 8) Üst giyilirken önce ameliyatlı kol sonra sağlam kol; çıkarılırken tam tersi (önce sağlam, sonra ameliyatlı kol) yapılmalıdır.',
    rubricItems: [
      {
        id: 'orto-05-r1',
        criteria: 'Yataktan/koltuktan kalkarken ameliyatlı kolun kullanılmaması ve 4-6 hafta ağırlık kaldırılmaması',
        points: 2
      },
      {
        id: 'orto-05-r2',
        criteria: 'Yorucu işlerde 30-60 dk dinlenme molası verilmesi ve dar kıyafet yerine geniş kıyafet giyilmesi',
        points: 1
      },
      {
        id: 'orto-05-r3',
        criteria: 'Üst giyinirken önce ameliyatlı kol sonra sağlam kol; çıkarırken önce sağlam kol sonra ameliyatlı kol kuralı',
        points: 2
      },
      {
        id: 'orto-05-r4',
        criteria: 'Kol askısının 4 haftaya kadar takılması (egzersizde çıkarılması, uyurken çıkarılmaması ve kol altına yastık konması)',
        points: 1
      },
      {
        id: 'orto-05-r5',
        criteria: 'Erken dönemde el, bilek, dirsek, boyun pasif EHA ve sarkaç egzersizlerinin kolu zorlamadan yapılması',
        points: 1
      }
    ],
    keywords: ['ARİF', 'humerus fraktürü', 'kol askısı', 'sarkaç egzersizi', 'giyinme kuralı']
  },
  {
    id: 'orto-06',
    code: 'ORTO-06',
    categoryId: 'ortopedi',
    subCategory: 'Ortopedik Cerrahide C-Kollu Skopi & Radyasyon Güvenliği',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Final Cevap Anahtarı (Olgu 1 - Soru 1)',
    pdfPages: [9, 28, 32, 41, 44, 52, 54, 63],
    points: 5,
    caseContext:
      'OLGU 1: Sol dizinde şiddetli ağrı, yürüyememe şikayeti ile hastaneye başvuran Ali Bey’e gonartroz tanısı sonrası total diz protezi ameliyatı sırasında C-kollu skopi görüntüleme cihazı kullanılmıştır.',
    title: 'Ameliyathanede C-Kollu Skopi Kullanımında Çalışan Sağlığı ve Radyasyon Güvenliği Önlemleri',
    questionText:
      'a) Aşağıdakilerden hangisi sağlık çalışanlarının radyasyon güvenliği ile ilgili almaları gereken önlemlerden değildir? (Sayfa 9, 28, 32, 44, 63) b) Ameliyathanede C-kollu skopi kullanımında çalışan sağlığı açısından dikkat edilmesi gereken beş koruyucu girişimi yazınız. (5 pn - Orijinal Final Cevap Anahtarı Sayfa 41, 52, 54)',
    options: [
      {
        id: 'a',
        text: 'Kurşun önlük giymek'
      },
      {
        id: 'b',
        text: 'Eldiven giymek (Standart cerrahi/muayene eldiveni radyasyondan korumaz)'
      },
      {
        id: 'c',
        text: 'Tiroid koruyucu kullanmak'
      },
      {
        id: 'd',
        text: 'Fiziksel olarak uzaklaşmak ve kontrol kabinleri oluşturmak'
      },
      {
        id: 'e',
        text: 'Gereksiz çekimlerin engellenmesi ve dozimetre takibi yapılması'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Çoktan seçmeli sınav sorusunda (Sayfa 9, 28, 32, 44, 63) radyasyon güvenliği önlemlerinden olmayan şık "b) Eldiven giymek"tir. Sayfa 41, 52 ve 54’teki Final Cevap Anahtarı Rubriğine göre C-kollu skopi kullanımında çalışan sağlığı için koruyucu girişimler: 1) Öncelikle tüm ameliyathane ekibi bilgilendirilmelidir. 2) Işın kaynağı hastaya uygun/en yakın konumda tutulmalıdır. 3) Periyodik bakımları düzenli yapılan skopi cihazları kullanılmalıdır. 4) Kontrol kabinleri ve tavana süspanse şeffaf koruyucular oluşturulmalıdır. 5) Dozimetre takibi yapılmalıdır. 6) Kişisel koruyucu donanımlar (kurşun önlük, tiroid koruyucu, kurşun gözlük) standartlara uygun kullanılmalı ve rutin hasar takibi yapılmalıdır. 7) Çalışanların periyodik muayenelerine lens (göz) muayenesi eklenmelidir.',
    officialAnswer:
      'Çoktan Seçmeli Cevap: b) Eldiven giymek. Klasik Rubrik (Sayfa 41, 52, 54): 1) Tüm ameliyathane ekibi bilgilendirilmelidir. 2) Işın kaynağı hastaya en yakın durumda tutulmalıdır. 3) Periyodik bakımları düzenli yapılan skopi cihazları kullanılmalıdır. 4) Kontrol kabinleri ve tavana süspanse şeffaf koruyucular kullanılmalıdır. 5) Dozimetre takibi yapılmalıdır. 6) Kişisel koruyucu donanımlar (kurşun önlük, tiroid koruyucu) kullanılmalı ve rutin hasar takibi yapılmalıdır. 7) Floroskopik incelemelere aktif katılanların sağlık kontrollerine lens (göz) muayenesi eklenmelidir.',
    rubricItems: [
      {
        id: 'orto-06-r1',
        criteria: 'Tüm ameliyathane ekibinin bilgilendirilmesi ve gereksiz çekimlerin engellenmesi',
        points: 1
      },
      {
        id: 'orto-06-r2',
        criteria: 'Kişisel koruyucu donanımlar (kurşun önlük, tiroid koruyucu, gözlük) ve tavana süspanse şeffaf koruyucu kullanımı',
        points: 1
      },
      {
        id: 'orto-06-r3',
        criteria: 'Düzenli dozimetre takibi ve periyodik sağlık kontrollerine lens (göz) muayenesinin eklenmesi',
        points: 1
      },
      {
        id: 'orto-06-r4',
        criteria: 'Kontrol kabinleri oluşturulması ve fiziksel mesafe kuralına dikkat edilmesi',
        points: 1
      },
      {
        id: 'orto-06-r5',
        criteria: 'Periyodik bakımları düzenli yapılan skopi cihazlarının kullanılması ve ışın kaynağının doğru konumlandırılması',
        points: 1
      }
    ],
    keywords: ['radyasyon güvenliği', 'C-kollu skopi', 'dozimetre', 'kurşun önlük', 'tiroid koruyucu', 'lens muayenesi']
  },

  // ============================================================================
  // 4. GENEL CERRAHİ (ENDOKRİN, GÖĞÜS, KOLOREKTAL, YARA & PERİOPERATİF)
  // ============================================================================
  {
    id: 'gen-01',
    code: 'GEN-01',
    categoryId: 'genel_cerrahi',
    subCategory: 'Endokrin Cerrahisi: Tiroidektomi & Hipokalsemi',
    questionFormat: 'coktan_secmeli',
    examSource: 'DEÜ Hemşirelik Fak. Bütünleme Sınavı (Soru 3)',
    pdfPages: [9, 28, 57],
    points: 2,
    caseContext:
      'Tiroidektomi yapılan hastanız ameliyat sonrası dönemde ellerde uyuşma, karıncalanma ve kalp çarpıntısı olduğunu ifade etti.',
    title: 'Tiroidektomi Sonrası Ellerde Uyuşma ve Karıncalanma (Hipokalsemi Komplikasyonu)',
    questionText:
      'Tiroidektomi yapılan hastanız ellerde uyuşma, karıncalanma ve kalp çarpıntısı olduğunu ifade etti. Hastanızda ameliyata bağlı hangi komplikasyonun geliştiğini düşünürsünüz? (2 pn)',
    options: [
      { id: 'a', text: 'Hipokalemi' },
      { id: 'b', text: 'Hipotiroidi' },
      { id: 'c', text: 'Hiperkalemi' },
      { id: 'd', text: 'Hipokalsemi' },
      { id: 'e', text: 'Hiperkalsemi' }
    ],
    correctOptionId: 'd',
    explanation:
      'Total tiroidektomi sırasında paratiroid bezlerinin travmatize olması, ödemi veya yanlışlıkla çıkarılması sonucunda parathormon (PTH) seviyesi düşer ve "Hipokalsemi" gelişir. Hipokalseminin erken belirtileri parmak uçlarında ve ağız çevresinde uyuşma, karıncalanma (parestezi), kas krampları, tetani (Chvostek ve Trousseau bulguları) ve kalp çarpıntısı/QT uzamasıdır.',
    officialAnswer:
      'Doğru Seçenek: d) Hipokalsemi. (Paratiroid bezlerinin etkilenmesine bağlı serum kalsiyum düzeyinin düşmesi sonucu nöromüsküler irritabilite, ellerde uyuşma ve karıncalanma görülür).',
    rubricItems: [
      {
        id: 'gen-01-r1',
        criteria: 'Hipokalsemi komplikasyonunun doğru tespit edilmesi ve Chvostek/Trousseau/kalsiyum takibi',
        points: 2
      }
    ],
    keywords: ['tiroidektomi', 'hipokalsemi', 'uyuşma', 'karıncalanma', 'paratiroid']
  },
  {
    id: 'gen-02',
    code: 'GEN-02',
    categoryId: 'genel_cerrahi',
    subCategory: 'Endokrin Cerrahisi: Tiroidektomi Pozisyon & Kanama İzlemi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav / Bütünleme (Olgu 1 - Soru 4, 5, 6 & 7)',
    pdfPages: [7, 14, 20, 29, 51, 55, 57, 62, 66, 72, 73, 80],
    points: 10,
    caseContext:
      'Olgu 1: Multinodüler guatr (MNG) tanısı olan Fatma Hanım’a total tiroidektomi ameliyatı uygulanmış ve bir adet hemovak dreni bulunmaktadır. Ameliyat sonrası 0. günde hastanızın sık sık yutkunduğunu gözlemlediniz.',
    title: 'Total Tiroidektomi ERAS Hazırlığı, Post-op Pozisyon ve Sık Yutkunma (Kanama) Girişimleri',
    questionText:
      'a) Tiroidektomi ERAS hazırlığını (açlık, tüy temizliği, premedikasyon, profilaksi, bağırsak temizliği) yazınız (5 pn). b) Fatma Hanım’ı yatağa aldıktan sonra pozisyon verirken nelere dikkat etmelisiniz? (2 pn). c) 0. günde "sık sık yutkunma" hangi komplikasyonu gösterir ve 4 hemşirelik girişiminiz nedir? (6 pn)',
    options: [
      {
        id: 'a',
        text: 'Pozisyon: Düz sırtüstü ve boyun hiperekstansiyonda; Sık yutkunma normaldir, sıcak çay içirilir'
      },
      {
        id: 'b',
        text: 'Pozisyon: Semi-Fowler (baş-boyun yastıkla desteklenir, fleksiyon/hiperekstansiyondan ve ani hareketten kaçınılır); Sık yutkunma: Kanama (İç kanama/hematom riski); Girişimler: Hemovak drenaj miktarı/rengi, pansuman ve ense arkası kanama kontrolü, sık yaşam bulgusu/SpO2 ve solunum (trakeal bası) takibi, Hb/Htc izlemi ve hekime haber verilmesi'
      },
      {
        id: 'c',
        text: 'Pozisyon: Trendelenburg; Sık yutkunma: Hipotiroidi krizini gösterir ve hemovak dren klemplenir'
      },
      {
        id: 'd',
        text: 'ERAS protokolüne göre tiroidektomi öncesi 3 gün lavman yapılır ve jiletle boyun tıraş edilir'
      },
      {
        id: 'e',
        text: 'Hemovak dren ekstremitelerin üstüne asılarak yerçekimine karşı yükseltilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Total tiroidektomi sonrası hasta Semi-Fowler (30-45°) pozisyonuna alınır, baş-boyun yastıkla desteklenerek boynun fleksiyon ve hiperekstansiyonundan kaçınılır, hareket ederken boyun iki elle desteklenir. 0. günde "sık sık yutkunma" cerrahi bölgeden farenks arkasına sızan **Kanama (iç kanama / hematom riski)** belirtisidir! Girişimler: 1) Hemovak drenden gelen miktar, renk (ilk saat >100-300 cc, 24 saatte >500 cc olmamalı) ve kıvam izlenir. 2) İnsizyon pansumanı ve kanın yerçekimiyle sızabileceği ense/boyun arkası kontrol edilir. 3) Hematomun trakeaya bası yapıp hava yolunu tıkama riskine karşı solunum (stridor, dispne) ve vital bulgular sık takip edilir. 4) Hb/Htc ve kalsiyum değerleri izlenir, hekime bildirilir.',
    officialAnswer:
      'a) ERAS Hazırlığı: Gece yarısı 800 ml, 2-3 saat önce 400 ml karbonhidratlı sıvı; jilet kullanılmaz; rutin sedatif premedikasyon ve mekanik bağırsak temizliği önerilmez. b) Pozisyon (2 pn): Semi-Fowler pozisyonu verilir, baş ve boyun yastıkla desteklenir, boyun fleksiyon ve hiperekstansiyonundan kaçınılır, hareket ettirirken boyun iki elle desteklenir, dren korunur. c) Sık Yutkunma Komplikasyonu ve Girişimler (6 pn): Komplikasyon: Kanama (İç kanama riski). Girişimler: 1) Hemovak dren miktarı, rengi ve kıvamı takip edilir. 2) Yara yeri pansumanı ve boyun/ense arkası kanama açısından kontrol edilir. 3) Vital bulgular (TA, nabız, solunum) ilk saat 15 dk, sonra 30 dk ve saatlik izlenir. 4) Trakeaya kan/hematom basısı ve aspirasyon riski açısından solunum değerlendirilir, Hb/Htc bakılır ve hekime haber verilir.',
    rubricItems: [
      {
        id: 'gen-02-r1',
        criteria: 'ERAS: Açlık (6 saat katı/2 saat berrak sıvı), tüy temizliği (jilet kullanmama), premedikasyon ve bağırsak temizliği',
        points: 2
      },
      {
        id: 'gen-02-r2',
        criteria: 'Pozisyon: Semi-Fowler, baş-boyun desteklenmesi, fleksiyon/hiperekstansiyondan kaçınma ve boynu iki elle destekleme',
        points: 2
      },
      {
        id: 'gen-02-r3',
        criteria: 'Sık yutkunma komplikasyonu: Kanama / İç kanama riski yazılması',
        points: 2
      },
      {
        id: 'gen-02-r4',
        criteria: 'Hemovak drenin (miktar, renk, kıvam) ve insizyon/ense arkası pansumanının kanama yönünden izlenmesi',
        points: 2
      },
      {
        id: 'gen-02-r5',
        criteria: 'Yaşam bulguları, solunum yolu açıklığı (trakeal hematom basısı), Hb/Htc takibi ve hekime bildirilmesi',
        points: 2
      }
    ],
    keywords: ['tiroidektomi', 'MNG', 'sık yutkunma', 'kanama riski', 'hemovak dren', 'semi-fowler']
  },
  {
    id: 'gen-03',
    code: 'GEN-03',
    categoryId: 'genel_cerrahi',
    subCategory: 'Göğüs (Toraks) Cerrahisi: Göğüs Tüpü Kontrolü & Komplikasyonlar',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav & Resmi Rubrik (Olgu 2 / Olgu 4 - Soru 6, 7, 8, 14, 18, 19 & 21)',
    pdfPages: [1, 10, 12, 14, 17, 25, 33, 64, 71, 73],
    points: 15,
    caseContext:
      'Olgu 2 / Olgu 4: Şeyma Hanım 10 ay önce sürekli öksürük, göğüs ve sırt ağrısı ile başvurmuş ve akciğer kanseri tanısı konmuştur. VATS / Torakotomi ile lobektomi uygulanan hastaya 8. interkostal aralıktan göğüs tüpü takılmıştır.',
    title: 'Göğüs Tüpünün Çalışma Kontrolü, Bakım İlkeleri, 3 Komplikasyon/Gerekçesi ve Mobilizasyon',
    questionText:
      'a) Hastanın göğüs tüpünün çalışıp çalışmadığını nasıl kontrol edersiniz? (5 pn - Sayfa 10, 14, 25). b) Göğüs tüpü bakımında komplikasyon gelişme riskini önlemeye yönelik 5 girişim yazınız (5 pn - Sayfa 10, 12, 17). c) Göğüs tüpüne bağlı gelişebilecek 3 komplikasyonu gerekçesiyle açıklayınız (6 pn - Sayfa 33) ve mobilizasyon kurallarını belirtiniz (Sayfa 64).',
    options: [
      {
        id: 'a',
        text: 'Göğüs tüpü şişesi yatak seviyesinin üzerine asılır ve hasta yürürken tüp klemplenir'
      },
      {
        id: 'b',
        text: 'Çalışma kontrolü: Su altı drenaj borusunda solunumla sıvının ileri-geri dalgalanması (osilasyon/tidaling) ve öksürükle kontrol edilir; Bakım: Şişe daima bel/göğüs hizasının altında tutulur, tüp kıvrılmaz ve ASLA klemplenmez, saatlik drenaj (>100-200 cc/saat kanama) ve cilt altı amfizemi (krepitasyon) izlenir; Mobilizasyonda önce yatak kenarında oturtulup baş dönmesi kontrol edilir ve şişe bel altında taşınır'
      },
      {
        id: 'c',
        text: 'Su altı drenaj şişesindeki su her saat boşaltılarak kuru bırakılır'
      },
      {
        id: 'd',
        text: 'Saatte 400 cc parlak kırmızı drenaj gelmesi normal plevral sıvı olarak değerlendirilir'
      },
      {
        id: 'e',
        text: 'Tüp yerinden çıkarsa açık bırakılarak hastanın derin nefes alması istenir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Göğüs tüpü soruları sınavda en sık çıkan konulardandır (Sayfa 1, 10, 12, 14, 17, 25, 33, 64, 71, 73): 1) Tüpün çalışıp çalışmadığı: Hastaya derin nefes aldırılır/öksürtülür, su altı drenajındaki cam boruda sıvının solunumla aşağı-yukarı dalgalanma (osilasyon / tidaling) hareketi yapıp yapmadığına bakılır, akciğer sesleri dinlenir. 2) Bakım ve Komplikasyon Önleme: Şişe daima göğüs/bel seviyesinin altında tutulur (geri kaçışı önlemek için), tüp hattı düz tutulur ve kıvrılmaz, tüp ASLA klemplenmez (tansiyon pnömotoraks yapar), su altı drenaj seviyesi ve hava kabarcığı kontrol edilir, saatte >100-200 cc (veya günde >500 cc) kırmızı drenaj varsa kanama yönünden hekime bildirilir, tüp giriş yeri cilt altı amfizemi (çıtırtı/krepitasyon) ve enfeksiyon açısından değerlendirilir. 3) Mobilizasyon (Sayfa 64): Şişe bel hizasından aşağıda tutulur, insizyon desteklenir, önce yatakta oturtulup baş dönmesi kontrol edilir, tüpün bulunduğu taraftan kaldırılır ve tüpün gerilmemesine dikkat edilir.',
    officialAnswer:
      'a) Çalışma Kontrolü (5 pn): Su altı drenaj hattında solunumla ve öksürtmeyle dalgalanma (osilasyon) hareketi olup olmadığına bakılır, bağlantı noktaları, kabarcık varlığı ve akciğer sesleri kontrol edilir. b) Bakım ve Komplikasyon Önleme (5 pn): 1) Drenaj şişesi daima bel hizasından aşağıda tutulur. 2) Tüp hattı düz tutulur, kıvrılmaz ve asla klemplenmez. 3) Drenaj miktarı ve rengi izlenir (saatte >100-200 cc ise kanama düşünülür). 4) Tüpün cilt giriş yeri kapalı pansumanla korunur, cilt altı amfizemi ve enfeksiyon açısından izlenir. 5) Derin solunum ve spirometre egzersizleri yaptırılır. c) 3 Komplikasyon: 1) Tansiyon pnömotoraks (tüpün klemplenmesi/tıkanması), 2) Cilt altı amfizemi (havanın cilt altına sızması), 3) Enfeksiyon/Ampiyem ve Atelektazi (sıvının geri kaçması / yetersiz ekspansiyon).',
    rubricItems: [
      {
        id: 'gen-03-r1',
        criteria: 'Çalışma kontrolü: Su altı drenaj borusunda solunumla/öksürükle dalgalanma (osilasyon) hareketi ve akciğer sesleri kontrolü',
        points: 3
      },
      {
        id: 'gen-03-r2',
        criteria: 'Drenaj şişesinin daima bel/göğüs hizasının altında tutulması, hattın kıvrılmaması ve ASLA klemplenmemesi',
        points: 3
      },
      {
        id: 'gen-03-r3',
        criteria: 'Drenaj miktarı/rengi takibi (saatte >100-200 cc veya günde >500 cc aktif kanama uyarısı) ve su seviyesi kontrolü',
        points: 3
      },
      {
        id: 'gen-03-r4',
        criteria: 'Tüp giriş yerinde cilt altı amfizemi (krepitasyon/çıtırtı), enfeksiyon ve hava kaçağı (kabarcıklanma) izlemi',
        points: 3
      },
      {
        id: 'gen-03-r5',
        criteria: 'Mobilizasyon: Önce yatakta oturtup baş dönmesi kontrolü, tüp tarafında destekleyerek ve şişeyi bel altında tutarak yürütme',
        points: 3
      }
    ],
    keywords: ['göğüs tüpü', 'lobektomi', 'osilasyon', 'tansiyon pnömotoraks', 'cilt altı amfizemi', 'mobilizasyon']
  },
  {
    id: 'gen-04',
    code: 'GEN-04',
    categoryId: 'genel_cerrahi',
    subCategory: 'Göğüs Cerrahisi: Lobektomi Sonrası Etkisiz Hava Yolu Temizliği',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Olgu 4 / Olgu 6 - Soru 9, 13 & 18)',
    pdfPages: [12, 18, 33, 38, 76],
    points: 7,
    caseContext:
      'OLGU 6: Akciğer kanseri nedeniyle lobektomi uygulanan Şeyma Hanım’a göğüs tüpü takılmıştır. Ameliyat sonrası 1./3. günde hasta etkin öksürememekte, solunum sesi hırıltılıdır, sekresyonlarını atamamakta ve spirometre kullanımında maksimum volüm 750 ml’dir.',
    title: 'Lobektomi Sonrası Etkin Öksürememe ve Hırıltılı Solunumda Öncelikli Hemşirelik Tanısı ve Girişimleri',
    questionText:
      'Hastanıza yönelik alacağınız öncelikli hemşirelik tanınızı (2 pn) ve uygulayacağınız hemşirelik girişimlerinden beş tanesini (5 pn) yazınız. (Orijinal Rubrik Sayfa 33 ve 38)',
    options: [
      {
        id: 'a',
        text: 'Tanı: Etkisiz hava yollarını temizlemede yetersizlik; Girişimler: Akciğer sesleri ve solunum sayısı/ritmi/derinliği değerlendirilir, Semi-Fowler pozisyonu verilir, göğüs insizyonu desteklenerek önce DSÖ (Derin Solunum ve Öksürük) sonra sırt masajı (taputman) yapılır, saatte 10-15 kez teşvik spirometresi kullandırılır, bol sıvı alımı ve istemdeki mukolitik (Muconex) uygulanır'
      },
      {
        id: 'b',
        text: 'Tanı: Sıvı volüm fazlalığı; Girişimler: Hastanın sıvı alımı tamamen kesilir ve sırtüstü düz yatırılır'
      },
      {
        id: 'c',
        text: 'Tanı: Yutma bozukluğu; Girişimler: Öksürük refleksini susturmak için kodein verilir'
      },
      {
        id: 'd',
        text: 'Tanı: Beden imajında bozulma; Girişimler: Spirometre kullanımı haftada 1 kez ile sınırlandırılır'
      },
      {
        id: 'e',
        text: 'Tanı: Konstipasyon; Girişimler: Göğüs insizyonuna bastırılmadan hastanın tek başına öksürmesi beklenir'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Sayfa 33 ve 38’deki resmi rubriğe göre: Etkin öksüremeyen ve hırıltılı solunumu olan lobektomi hastasında öncelikli tanı **"Etkisiz hava yollarını temizlemede yetersizlik" (Hava yolu açıklığını sürdürmede yetersizlik / Solunum fonksiyonunda etkisizlik)** tanısıdır. Resmi rubrik girişimleri: 1) Akciğer sesleri dinlenir; solunum sayısı, ritmi, derinliği değerlendirilir. 2) Hastaya Semi-Fowler pozisyonu verilir. 3) Yeterli sıvı alımının sekresyonları çıkarmadaki önemi anlatılır, sıvı kısıtlaması yoksa bol su içmesi söylenir. 4) Hasta saatte 10-15 kez teşvik spirometresi kullanması için desteklenir. 5) Göğüs insizyonu desteklenerek önce Derin Solunum ve Öksürük (DSÖ) egzersizleri, sonra sırt masajı (taputman) yapılır. 6) Odanın havalandırılması sağlanır ve doktor istemindeki mukolitik (Muconex) verilir.',
    officialAnswer:
      'Resmi Rubrik (Sayfa 33 & 38): Tanı (2 pn): Etkisiz hava yollarını temizlemede yetersizlik. Girişimler (5 pn): 1) Akciğer sesleri dinlenir; solunum sayısı, ritmi, derinliği değerlendirilir. 2) Hastaya Semi-Fowler pozisyonu verilir. 3) Göğüs insizyonu desteklenerek önce Derin Solunum ve Öksürük (DSÖ) egzersizleri, sonra sırt masajı (taputman) yapılır. 4) Hastanın saatte 10-15 kez spirometreyi kullanması sağlanır. 5) Sıvı kısıtlaması yoksa sekresyonları yumuşatmak için bol su içmesi söylenir, oda havalandırılır ve istemdeki mukolitik (Muconex) verilir.',
    rubricItems: [
      {
        id: 'gen-04-r1',
        criteria: 'Hemşirelik Tanısı: Etkisiz hava yollarını temizlemede yetersizlik / Hava yolu açıklığını sürdürmede yetersizlik',
        points: 2
      },
      {
        id: 'gen-04-r2',
        criteria: 'Akciğer seslerinin dinlenmesi ve solunum sayısı, ritmi, derinliği ile SpO2’nin değerlendirilmesi',
        points: 1
      },
      {
        id: 'gen-04-r3',
        criteria: 'Hastaya Semi-Fowler pozisyonu verilmesi ve odanın havalandırılması',
        points: 1
      },
      {
        id: 'gen-04-r4',
        criteria: 'Göğüs insizyonu desteklenerek Derin Solunum ve Öksürük (DSÖ) egzersizleri ve sırt masajı (taputman) yapılması',
        points: 2
      },
      {
        id: 'gen-04-r5',
        criteria: 'Saatte 10-15 kez teşvik spirometresi kullanımı, bol sıvı alımı ve istemdeki mukolitik (Muconex) uygulanması',
        points: 1
      }
    ],
    keywords: ['etkisiz hava yolu temizliği', 'DSÖ', 'spirometre', 'taputman', 'muconex', 'lobektomi']
  },
  {
    id: 'gen-05',
    code: 'GEN-05',
    categoryId: 'genel_cerrahi',
    subCategory: 'Kolorektal Cerrahi: LAR, Karbonhidrat Yüklemesi & Stoma Yeri İşaretleme',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav (Olgu 4 - Soru 4)',
    pdfPages: [27],
    points: 10,
    caseContext:
      'Olgu 4: Bilal Bey (75 yaşında), bir yıldır devam eden kalem gibi ince dışkılama ve hematokezya yakınmaları ile başvurmuştur. Evre 3 (T3N1M0) Rektum adenokarsinom tanısı sonrası geçici kolostomi açılması planlanarak LAR (Low Anterior Rezeksiyon) + kolorektal anastomoz ameliyatı yapılmıştır.',
    title: 'Rektum Kanseri (LAR + Kolostomi) Ameliyat Öncesi Karbonhidrat Yüklemesi ve Stoma Yeri İşaretlenmesi',
    questionText:
      'Bilal Bey’e kanıta dayalı öneriler kapsamında yapacağınız; a) Ameliyat öncesi açlık ve karbonhidrat yüklemesi (6 pn), b) Stoma yeri işaretlenmesi (4 pn) hemşirelik girişimlerini yazınız.',
    options: [
      {
        id: 'a',
        text: 'Ameliyat öncesi 24 saat tam aç bırakılır ve stoma yeri ameliyat masasında hasta uyuduktan sonra göbek deliğinin içine işaretlenir'
      },
      {
        id: 'b',
        text: 'Ameliyat öncesi gece yarısına kadar 800 ml, ameliyattan 2-3 saat öncesine kadar 400 ml karbonhidratlı sıvı verilir (cerrahi stresi ve insülin direncini azaltıp kalış süresini kısaltmak için); stoma yeri ameliyattan 1 gün önce hasta ayakta/otururken/yatarken değerlendirilerek hastanın görebileceği düz cilt alanına işaretlenir ve stoma eğitimi verilir'
      },
      {
        id: 'c',
        text: 'Ameliyattan 1 saat önce yağlı katı yemek yedirilir ve stoma yeri kemer çizgisinin tam üzerine işaretlenir'
      },
      {
        id: 'd',
        text: 'Karbonhidrat yüklemesi insülin direncini artırmak için yapılır'
      },
      {
        id: 'e',
        text: 'Stoma eğitimi hasta taburcu olduktan 1 ay sonra başlanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Kolorektal cerrahide (LAR + geçici kolostomi) ERAS kanıta dayalı önerilerine göre: 1) Ameliyat öncesi açlık ve karbonhidrat yüklemesi (6 pn): Gece yarısına kadar 800 ml, ameliyattan 2-3 saat öncesine kadar 400 ml karbonhidratlı berrak sıvı verilir. Bu uygulama cerrahi stresi ve postoperatif insülin direncini azaltır, iyilik halini artırır ve hastanede kalış süresini kısaltır. 2) Stoma yeri işaretlenmesi (4 pn): Ameliyattan önce stomanın açılacağı bölge temizlenir, hasta yatarken/otururken/ayakta değerlendirilerek rektus kası üzerinden hastanın rahatça görebileceği ve cilt katlantılarından/kemer hattından uzak bir noktaya işaretlenir; hasta ve yakınlarına stoma bakımı eğitimi verilir.',
    officialAnswer:
      'a) Ameliyat Öncesi Açlık ve Karbonhidrat Yüklemesi (6 pn): 1) Ameliyat öncesi gece yarısına kadar 800 ml karbonhidratlı sıvı alınır. 2) Ameliyattan 2-3 saat öncesine kadar 400 ml karbonhidratlı sıvı yüklenir. 3) Ameliyat sonrasında cerrahi stresi ve insülin direncini azaltmak, hastanın iyilik halini düzenlemek ve hastanede kalış süresini kısaltmak amacıyla yapılır. b) Stoma Yeri İşaretlenmesi (4 pn): 1) Ameliyat öncesinde (bir gün öncesinden) stoma açılacak kolonda/karın bölgesinde işaretleme yapılır. 2) İşaretleme yapılırken hastanın stoma yerini kendi gözüyle görebilmesi, cilt katlantısı ve kemer çizgisinden uzak olması değerlendirilir. 3) Hasta ve yakınlarına ameliyat öncesi stoma eğitimi ve bakım bilgisi kazandırılır.',
    rubricItems: [
      {
        id: 'gen-05-r1',
        criteria: 'Ameliyat öncesi gece 800 ml ve ameliyattan 2-3 saat öncesine kadar 400 ml karbonhidratlı sıvı verilmesi',
        points: 3
      },
      {
        id: 'gen-05-r2',
        criteria: 'Karbonhidrat yüklemesinin gerekçesi: Cerrahi stresi ve insülin direncini azaltmak, hastanede kalış süresini kısaltmak',
        points: 3
      },
      {
        id: 'gen-05-r3',
        criteria: 'Stoma yerinin ameliyat öncesinde (yatarken/otururken/ayakta) hastanın görebileceği düz alana işaretlenmesi',
        points: 2
      },
      {
        id: 'gen-05-r4',
        criteria: 'Ameliyat öncesinde hasta ve yakınlarına stoma bakımı eğitimi verilmesi',
        points: 2
      }
    ],
    keywords: ['kolostomi', 'stoma yeri işaretleme', 'karbonhidrat yüklemesi', 'LAR', 'rektum kanseri']
  },
  {
    id: 'gen-06',
    code: 'GEN-06',
    categoryId: 'genel_cerrahi',
    subCategory: 'Yara İyileşmesi Fizyopatolojisi: İnflamasyon Evresi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Soru 2, 4, 5 & 10)',
    pdfPages: [4, 17, 37, 43, 46, 57, 71],
    points: 7,
    caseContext:
      'Hastanızın ameliyat sonrası 1. günde bakımını yürütmektesiniz. Vücut sıcaklığını 37.8°C olarak ölçtünüz. Pansuman değişimi sırasında yara/güdük bölgesinde kızarıklık ve hafif bir ödem gözlemlediniz.',
    title: 'Ameliyat Sonrası 1. Günde 37.8°C Ateş, Kızarıklık ve Hafif Ödem: Yara İyileşmesi İnflamasyon Süreci Rubriği',
    questionText:
      'a) Hemşire olarak hastanızın 1. gündeki bu bulgularını (37.8°C sıcaklık, yara yerinde kızarıklık ve hafif ödem) nasıl yorumlarsınız? (2 pn). b) Bu bulguların oluş mekanizmasını (yara iyileşmesi inflamasyon sürecindeki 5 aşamayı) açıklayınız. (5 pn - Orijinal Rubrik Sayfa 43 ve 46)',
    options: [
      {
        id: 'a',
        text: 'Cerrahi alan enfeksiyonu ve sepsis gelişmiştir; derhal yara dikişleri sökülmeli ve yüksek doz vankomisin başlanmalıdır'
      },
      {
        id: 'b',
        text: 'Yorum: Normal yara iyileşmesinin İnflamasyon (Yangı) sürecidir (1-6. günler, enfeksiyon değildir); Mekanizma: 1) Vazokonstriksiyon (ilk 5-10 dk hemostaz), 2) Damarsal vazodilatasyon (mast hücrelerinden histamin salınımı ile ısı artışı ve kızarıklık), 3) Damar geçirgenliğinde artış (plazmanın dokuya geçişi ile ödem ve ağrı), 4) Pıhtı/fibrin oluşması, 5) Hücresel olarak polimorfonükleer lökosit (nötrofil) ve makrofaj göçü (fagositoz ve fibroblast uyarımı)'
      },
      {
        id: 'c',
        text: 'Yara iyileşmesinin matürasyon (olgunlaşma) evresidir ve kollajen yıkımı tamamlanmıştır'
      },
      {
        id: 'd',
        text: 'Malign hipertermi gelişmiştir, hastaya dantrolen sodyum uygulanmalıdır'
      },
      {
        id: 'e',
        text: 'Yara yerinde nekroz ve gangren geliştiğini gösterir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 43 ve 46’daki resmi rubriğe göre: Ameliyat sonrası 1. günde 37.8°C vücut sıcaklığı, yara yerinde kızarıklık ve hafif ödem enfeksiyon değil, yara iyileşmesinin 1-6. günlerinde görülen fizyolojik **İnflamasyon Süreci**dir (2 puan). Oluş mekanizması (5 puan - her aşama 1 puan): 1) Vazokonstriksiyon (5-10 dk içinde kan kaybını engeller, hipoksi/laktik asit makrofajları uyarır), 2) Damarsal vazodilatasyon (mast hücrelerinden histamin salınır -> bölgede ısı artışı ve kırmızı renk değişikliği/kızarıklık olur), 3) Damar geçirgenliğinde değişmeler ve kan akımının artması (plazmanın dokulara geçmesiyle ödem oluşur, ödem sinir uçlarına bası yaparak ağrı oluşturur), 4) Pıhtı oluşması (trombositler ve fibrin kümeleri hemostaz sağlar), 5) Polimorfonükleer lökositler (nötrofiller, monositler -> makrofajlara dönüşerek fagositoz/debritman yapar ve fibroblast oluşumunu uyarır).',
    officialAnswer:
      'Resmi Rubrik (Sayfa 43 & 46): a) Yorum (2 pn): Yara iyileşme mekanizmasındaki normal İnflamasyon süreci (enfeksiyon belirtisi değildir). b) Oluş Mekanizması (5 pn): 1) Vazokonstriksiyon: İlk 5-10 dk kan kaybını engeller, hipoksi makrofajları uyarır (1 pn). 2) Damarsal vazodilatasyon: Mast hücrelerinden histamin salınır, bölgede ısı artışı (37.8°C) ve kızarıklık oluşur (1 pn). 3) Damar geçirgenliğinde değişmeler ve kan akımının artması: Plazmanın dokulara geçmesiyle ödem ve sinir uçlarına bası sonucu ağrı oluşur (1 pn). 4) Pıhtı oluşması: Trombositler ve fibrin ile hemostaz sağlanır (1 pn). 5) Polimorfonükleer lökositler: Nötrofiller ve makrofajlar ölü dokuları fagosite eder ve fibroblast oluşumunu uyarır (1 pn).',
    rubricItems: [
      {
        id: 'gen-06-r1',
        criteria: 'Yorum: Yara iyileşmesindeki normal İnflamasyon (Yangı) süreci olduğunun (enfeksiyon olmadığının) belirtilmesi',
        points: 2
      },
      {
        id: 'gen-06-r2',
        criteria: '1) Vazokonstriksiyon (ilk 5-10 dk kan kaybını önleme) ve 2) Damarsal vazodilatasyon (histamin salınımı -> ısı artışı ve kızarıklık)',
        points: 2
      },
      {
        id: 'gen-06-r3',
        criteria: '3) Damar geçirgenliğinde artış (plazmanın dokuya geçişi -> ödem ve sinir uçlarına bası ile ağrı)',
        points: 1
      },
      {
        id: 'gen-06-r4',
        criteria: '4) Pıhtı (fibrin) oluşması ve hemostazın sağlanması',
        points: 1
      },
      {
        id: 'gen-06-r5',
        criteria: '5) Hücresel yanıt: Lökositlerin (nötrofil, monosit/makrofaj) göçü, fagositoz ve fibroblast/endotel uyarımı',
        points: 1
      }
    ],
    keywords: ['yara iyileşmesi', 'inflamasyon süreci', 'vazodilatasyon', 'histamin', 'makrofaj', '37.8']
  },
  {
    id: 'gen-07',
    code: 'GEN-07',
    categoryId: 'genel_cerrahi',
    subCategory: 'Cerrahi Stres Yanıtı & Nöroendokrin Tepki Mekanizması',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Resmi Rubrik (Olgu 5 / Olgu 6 - Soru 11, 14 & 18)',
    pdfPages: [3, 19, 23, 42, 70, 78],
    points: 8,
    caseContext:
      'OLGU 5: Asiye Hanım’a total kalça protezi (veya PSE/TDP) ameliyatı yapılması için yatışı yapılmıştır. Ameliyat günü Asiye Hanım’ın kan şekeri 160-210 mg/dl, nabzı 120/dk, kan basıncı 140/90 - 202/112 mmHg’dır. Cildi soğuk ve soluktur.',
    title: 'Ameliyat Günü Kan Şekeri, Kan Basıncı, Taşikardi ve Soğuk-Soluk Cildin Cerrahi Stres Mekanizmasıyla Açıklanması',
    questionText:
      'Asiye Hanım’ın ameliyat gününe ait belirti ve bulgularını (kan şekeri yüksekliği, kan basıncı yüksekliği, taşikardi, cildin soğuk ve soluk olması) cerrahi stres (nöroendokrin) mekanizmasına göre açıklayınız. (8 pn - Orijinal Rubrik Sayfa 19 ve 42)',
    options: [
      {
        id: 'a',
        text: 'Parasempatik sinir sistemi aktivasyonu ile insülin artar, periferik vazodilatasyon olur ve kalp hızı yavaşlar'
      },
      {
        id: 'b',
        text: 'Cerrahi stresle sempatoadrenal (epinefrin/norepinefrin) ve HPA aksı (ACTH-kortizol, ADH, Renin-Anjiotensin-Aldosteron) uyarılır: 1) Kortizol/epinefrin ve glikoneogenez ile kan şekeri yükselir, 2) Norepinefrin vazokonstriksiyonu + RAAS/ADH su-tuz tutulumu ile kan basıncı yükselir, 3) Epinefrin Beta-1 uyarısı ile taşikardi gelişir, 4) Periferik vazokonstriksiyon nedeniyle cilt soğuk ve soluk olur'
      },
      {
        id: 'c',
        text: 'Tiroid hormonlarının ani kesilmesine bağlı miksödem koması gelişmiştir'
      },
      {
        id: 'd',
        text: 'Böbreklerden aşırı sodyum ve su atılımına bağlı hipovolemik şok tablosudur'
      },
      {
        id: 'e',
        text: 'Histamin deşarjına bağlı anafilaktik reaksiyon gelişmiştir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 19 ve 42’deki resmi rubriğe (Şekil 2-1: Bedenin stresörlere nöroendokrin tepkisi) göre puanlama 4x2 = 8 puandır: 1) Kan şekeri yüksekliği (2 pn): Hipotalamus-ön hipofiz-ACTH uyarısıyla adrenal korteksten glukokortikoidler (kortizol) ve adrenal medulladan epinefrin salgılanır; protein katabolizması ve glikoneogenez artar, kan şekeri yükselir. 2) Kan basıncı yüksekliği (2 pn): Sempatoadrenal medüller tepkiyle norepinefrin periferik vazokonstriksiyon yapar; ayrıca böbrek kan akımı azalmasıyla Renin -> Anjiotensin I -> Anjiotensin II (vazokonstriksiyon), Aldosteron (Na+ ve su tutulumu) ve arka hipofizden ADH (su tutulumu, kan volümü artışı) salgılanarak kan basıncı yükselir. 3) Taşikardi (2 pn): Epinefrin kalpteki Beta-1 reseptörleri uyararak miyokard kontraktilitesini ve kalp hızını artırır. 4) Cildin soğuk ve soluk olması (2 pn): Norepinefrin ve anjiotensin II etkisiyle cilt damarlarında periferik vazokonstriksiyon gelişir.',
    officialAnswer:
      'Resmi Rubrik (Sayfa 19 & 42): 1) Kan şekeri yüksekliğine yönelik mekanizma (2 pn): Ön hipofizden ACTH -> adrenal korteksten glukokortikoidler (kortizol) ve epinefrin artışı ile glikoneogenez ve protein katabolizması artar, kan şekeri yükselir. 2) Kan basıncı yüksekliğine yönelik mekanizma (2 pn): Norepinefrin ile periferik vazokonstriksiyon + Renin-Anjiotensin II-Aldosteron (Na+ ve su tutulumu) ve arka hipofizden ADH salınımı ile kan volümü ve kan basıncı artar. 3) Taşikardiye yönelik mekanizma (2 pn): Adrenal medulladan salgılanan epinefrin miyokard kontraktilitesini ve kalp atım hızını artırır. 4) Cildinin soğuk ve soluk olmasına yönelik mekanizma (2 pn): Norepinefrin etkisiyle periferik vazokonstriksiyon gelişmesi sonucu cilt kan akımı azalır.',
    rubricItems: [
      {
        id: 'gen-07-r1',
        criteria: 'Kan şekeri yüksekliği mekanizması: ACTH -> Glukokortikoidler (kortizol) ve epinefrin ile glikoneogenez artışı',
        points: 2
      },
      {
        id: 'gen-07-r2',
        criteria: 'Kan basıncı yüksekliği mekanizması: Norepinefrin vazokonstriksiyonu + Renin-Anjiotensin-Aldosteron ve ADH ile su/tuz tutulumu',
        points: 2
      },
      {
        id: 'gen-07-r3',
        criteria: 'Taşikardi mekanizması: Sempatik uyarı ve epinefrinin miyokard kontraktilitesini/kalp hızını artırması',
        points: 2
      },
      {
        id: 'gen-07-r4',
        criteria: 'Cildin soğuk ve soluk olması mekanizması: Norepinefrine bağlı periferik vazokonstriksiyon',
        points: 2
      }
    ],
    keywords: ['cerrahi stres', 'nöroendokrin tepki', 'kortizol', 'epinefrin', 'norepinefrin', 'RAAS', 'ADH']
  },
  {
    id: 'gen-08',
    code: 'GEN-08',
    categoryId: 'genel_cerrahi',
    subCategory: 'Perioperatif Bakım: JCI 2011 & AORN Hasta Güvenliği Hedefleri',
    questionFormat: 'coktan_secmeli',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav / Final / Bütünleme (Soru 2 & 3)',
    pdfPages: [8, 9, 13, 15, 28, 32, 39, 44, 60, 63, 79],
    points: 5,
    caseContext:
      'Joint Commission International (JCI) 2011 Uluslararası Hasta Güvenliği Hedefleri ve AORN (Association of periOperative Registered Nurses) ameliyathane hasta güvenliği ilkeleri.',
    title: 'JCI 2011 ve AORN Ameliyathane Hasta Güvenliği Hedefleri',
    questionText:
      'Aşağıdakilerden hangisi Joint Commission International (JCI) 2011 Hasta Güvenliği Hedefleri’nden biri DEĞİLDİR? (2 pn - Sayfa 9, 28, 32, 44, 63) (Ayrıca JCI/AORN 5 temel hasta güvenliği hedefini rubrikten inceleyiniz - Sayfa 15, 39)',
    options: [
      { id: 'a', text: 'Basınç yarası / Düşmelerin önlenmesi' },
      { id: 'b', text: 'Yanlış taraf cerrahisi (Doğru yer, doğru işlem, doğru hasta cerrahisi)' },
      { id: 'c', text: 'Cerrahi duman (JCI 2011 Hasta Güvenliği Hedefleri arasında yer almaz)' },
      { id: 'd', text: 'Düşme sonucu oluşabilecek zarar riskinin azaltılması' },
      { id: 'e', text: 'Sağlık profesyonelleri arasında etkili iletişim ve doğru kimlik tanımlaması' }
    ],
    correctOptionId: 'c',
    explanation:
      'Sayfa 9, 28, 32, 44 ve 63’teki sınav kağıtlarında tam puan alan doğru seçenek "c) Cerrahi duman"dır (Not: Sayfa 44’teki kağıtta a şıkkı işaretlenmiş ancak resmi JCI 6 uluslararası hedefi: 1. Hasta kimliğinin doğru tanımlanması, 2. Etkili iletişimin geliştirilmesi, 3. Yüksek riskli ilaçların güvenliği, 4. Doğru yer/doğru işlem/doğru hasta cerrahisi, 5. Enfeksiyon riskinin azaltılması, 6. Düşme/basınç yarası riskinin azaltılmasıdır; Cerrahi duman çalışan güvenliği konusudur). Sayfa 39’daki resmi rubrikte ise ameliyathane hasta güvenliği koruyucu girişimleri: Hasta kimliğinin doğru tanımlanması, güvenli anestezi, etkili iletişim, yüksek riskli ilaç güvenliği, güvenli cerrahi, cerrahi alan enfeksiyonlarının önlenmesi, düşmelerin, basınç yaralarının ve cerrahi yanıkların önlenmesidir.',
    officialAnswer:
      'Çoktan Seçmeli Cevap: c) Cerrahi duman. Klasik Rubrik (Sayfa 15 & 39): 1) Hasta kimliğinin doğru tanımlanması, 2) Güvenli anestezinin sağlanması, 3) Sağlık profesyonelleri arasındaki etkili iletişim, 4) Yüksek riskli ilaçların güvenliğinin iyileştirilmesi, 5) Güvenli cerrahinin (doğru hasta, doğru taraf, yabancı cisim unutulmaması) sağlanması, 6) Cerrahi alan enfeksiyonlarının önlenmesi, 7) Düşmelerin, basınç yaralarının ve cerrahi kaynaklı yanıkların önlenmesi.',
    rubricItems: [
      {
        id: 'gen-08-r1',
        criteria: 'Hasta kimliğinin doğru tanımlanması ve sağlık profesyonelleri arasında etkili iletişim',
        points: 1
      },
      {
        id: 'gen-08-r2',
        criteria: 'Güvenli cerrahinin (doğru taraf, doğru işlem, yabancı cisim unutulmaması) ve güvenli anestezinin sağlanması',
        points: 1
      },
      {
        id: 'gen-08-r3',
        criteria: 'Yüksek riskli ilaçların güvenliğinin iyileştirilmesi',
        points: 1
      },
      {
        id: 'gen-08-r4',
        criteria: 'Cerrahi alan enfeksiyonlarının önlenmesi',
        points: 1
      },
      {
        id: 'gen-08-r5',
        criteria: 'Düşmelerin, basınç yaralarının ve cerrahi kaynaklı yanıkların önlenmesi',
        points: 1
      }
    ],
    keywords: ['JCI 2011', 'AORN', 'hasta güvenliği', 'cerrahi duman', 'doğru taraf cerrahisi']
  },
  {
    id: 'gen-09',
    code: 'GEN-09',
    categoryId: 'genel_cerrahi',
    subCategory: 'Ameliyathane Havalandırması, Mimari Planlama & Scrub Hemşire',
    questionFormat: 'coktan_secmeli',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav / Final / Bütünleme (Soru 1, 2, 3 & 4)',
    pdfPages: [9, 15, 28, 32, 44, 63],
    points: 5,
    caseContext:
      'Ameliyathane ortam standartları, havalandırma kriterleri, yerleşim planlaması ve scrub (steril) hemşirenin görev tanımı.',
    title: 'Ameliyathane Havasının Saatte Değişim Sayısı, Yerleşim Planı ve Scrub Hemşirenin Görevi',
    questionText:
      '1) Ameliyathane havasının saatte kaç kez değişmesi gerektiğini ve temiz hava sayısını gösteren doğru seçeneği işaretleyiniz. (Sayfa 9, 28, 32, 44, 63)\n2) Ameliyathane yerleşiminde (II-III-V) ve Scrub hemşirenin görevinde (Enstrüman masasının hazırlanması) dikkat edilen ilkeleri inceleyiniz. (Sayfa 15)',
    options: [
      { id: 'a', text: '15 kez değişim ve 3 tanesi temiz hava' },
      { id: 'b', text: '15 kez değişim ve 5 tanesi temiz hava' },
      { id: 'c', text: '20 kez değişim ve 2 tanesi temiz hava' },
      { id: 'd', text: '20 kez değişim ve 3 tanesi temiz hava' },
      { id: 'e', text: '20 kez değişim ve 5 tanesi temiz hava (Sınav kağıtlarında tam puan alan seçenek)' }
    ],
    correctOptionId: 'e',
    explanation:
      '1) Sayfa 9, 28, 32, 44 ve 63’teki tüm sınav kağıtlarında tam puan (+) alan doğru cevap: "e) 20 kez değişim ve 5 tanesi temiz hava"dır. 2) Sayfa 15 Soru 1’de ameliyathane yerleşiminde doğru öncüller "d) II-III-V"tir (II. Ameliyat odaları genel hastane trafiğinden ve ana koridorlardan ayrılmalıdır, III. Acil birimler ve cerrahi servislerinden kolaylıkla ulaşım sağlanmalıdır, V. Merkezi sterilizasyon ünitesi ameliyathaneye mümkün olduğunca yakın olmalıdır; Yoğun bakım ile farklı binalarda değil yakın olmalıdır). 3) Sayfa 15 Soru 2’de scrub (steril) hemşirenin görevi: "b) Enstrüman masasının hazırlanmasını sağlar"dır.',
    officialAnswer:
      '1) Havalandırma: e) 20 kez değişim ve 5 tanesi temiz hava. 2) Ameliyathane Yerleşimi (Sayfa 15): d) II-III-V (Trafikten ayrılmalı, acil/cerrahi servislerden kolay ulaşılmalı, MSÜ yakın olmalı). 3) Scrub Hemşire Görevi (Sayfa 15): b) Enstrüman masasının hazırlanmasını sağlar.',
    rubricItems: [
      {
        id: 'gen-09-r1',
        criteria: 'Ameliyathane havalandırması: Saatte 20 kez değişim ve 5 tanesinin temiz hava olması',
        points: 2
      },
      {
        id: 'gen-09-r2',
        criteria: 'Ameliyathane yerleşimi: Ana trafikten ayrılması, acil/yoğun bakım/cerrahi servislerine ve MSÜ’ye yakın olması (II-III-V)',
        points: 1.5
      },
      {
        id: 'gen-09-r3',
        criteria: 'Scrub (steril) hemşirenin görevi: Steril enstrüman masasının hazırlanmasını sağlamak',
        points: 1.5
      }
    ],
    keywords: ['ameliyathane havası', '20 kez değişim', 'scrub hemşire', 'ameliyathane yerleşimi', 'MSÜ']
  },
  {
    id: 'gen-10',
    code: 'GEN-10',
    categoryId: 'genel_cerrahi',
    subCategory: 'Perioperatif Bakım: PACU (Derlenme) Çıkış Kriterleri & Ergonomi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav (Soru 1, 2, 4 & 5)',
    pdfPages: [8, 13, 29, 60, 79],
    points: 10,
    caseContext:
      'Ameliyat olan hastanın derlenme (postanestezi / PACU) ünitesinden kliniğe çıkışı, ameliyathane ergonomik riskleri ve kanıta dayalı hemşirelik rehber merkezleri.',
    title: 'Derlenme (PACU) Ünitesinden Çıkış Parametreleri, Ameliyathane Ergonomisi ve Kanıta Dayalı Rehber Merkezleri',
    questionText:
      'a) Ameliyat olan hastanın derlenme (postanestezi) ünitesinden çıkışı için değerlendirilen parametreleri yazınız (5 pn - Sayfa 8, 13, 60, 79). b) Ameliyathanede ergonomik riskleri azaltma önlemlerini ve online kanıta dayalı rehber merkezlerini yazınız (5 pn - Sayfa 29).',
    options: [
      {
        id: 'a',
        text: 'Derlenme çıkışı: Bilinç durumu, Solunum ve havayolu açıklığı, O2 satürasyonu (>%90-92), Dolaşım/Yaşamsal bulgular, Motor aktivite, Ağrı/Bulantı-kusma/Kanama ve İdrar çıkışı (>=30 ml/saat); Ergonomi: Yorgunluk giderici paspas, <30° boyun fleksiyonu, kesici aletlerin elden ele verilmemesi; Rehberler: Cochrane, JBI, NGC, RNAO, PubMed/ClinicalKey'
      },
      {
        id: 'b',
        text: 'Hasta anestezi etkisindeyken ve SpO2 %75 iken hemen servise gönderilir'
      },
      {
        id: 'c',
        text: 'Kesici-delici bistüri ve iğneler ameliyat sırasında hızlı olması için elden ele fırlatılarak verilir'
      },
      {
        id: 'd',
        text: 'Scrub hemşire 60 derece boyun fleksiyonunda 3 saat aralıksız sabit durmalıdır'
      },
      {
        id: 'e',
        text: 'Derlenme ünitesinde idrar çıkışı ve kanama takibi yapılmaz'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Derlenme (PACU) ünitesinden çıkışta (Aldrete kriterleri): 1) Solunum fonksiyonu ve hava yolu açıklığı, 2) Oksijen satürasyonu (>%90-92), 3) Dolaşım / Yaşamsal bulgular (TA, nabız stabilitesi), 4) Bilinç düzeyi ve oryantasyon, 5) Ekstremite motor hareketleri / anestezi etkisinin geçmesi, 6) İdrar çıkışı (>=30 ml/saat), ağrı, bulantı-kusma ve drenaj/kanama kontrolü değerlendirilir. Ameliyathane ergonomisinde (Sayfa 29): 30°’den fazla boyun fleksiyonunda çalışmama, yorgunluk giderici paspas kullanma, kaygan olmayan zemin, gürültünün azaltılması ve kesici-delici aletlerin elden ele verilmemesi (güvenli alan kullanılması) yer alır. Kanıta dayalı rehber merkezleri: Cochrane Library, Joanna Briggs Institute (JBI), RNAO, NICE, NGC, PubMed, ClinicalKey.',
    officialAnswer:
      'a) Derlenme (PACU) Çıkış Parametreleri (5 pn): 1) Bilinç düzeyi (uyanık/oryante olması), 2) Solunum fonksiyonları (spontan ve düzenli olması), 3) Oksijen satürasyonu (>%90-92), 4) Dolaşım ve yaşamsal bulgular (TA, nabız, ateş), 5) İdrar çıkışı (>=30 ml/st), ağrı, bulantı-kusma ve kanama/drenaj kontrolü. b) Ergonomi ve Kanıta Dayalı Merkezler (5 pn): Yorgunluk giderici paspas, kaymaz zemin, kesici-delici aletlerin elden ele verilmemesi, uygun aydınlatma/masa boyu. Merkezler: Cochrane Library, JBI, PubMed, ClinicalKey, RNAO, NICE.',
    rubricItems: [
      {
        id: 'gen-10-r1',
        criteria: 'PACU Çıkışı: Solunum fonksiyonu ve Oksijen satürasyonu (>%90-92) değerlendirmesi',
        points: 2
      },
      {
        id: 'gen-10-r2',
        criteria: 'PACU Çıkışı: Dolaşım/Yaşamsal bulgular, Bilinç düzeyi, İdrar çıkışı (>=30 ml/st) ve Kanama/Ağrı kontrolü',
        points: 3
      },
      {
        id: 'gen-10-r3',
        criteria: 'Ameliyathane ergonomisi: Yorgunluk giderici paspas, <30° boyun açısı, kesici aletlerin elden ele verilmemesi',
        points: 3
      },
      {
        id: 'gen-10-r4',
        criteria: 'Kanıta dayalı rehber merkezleri: Cochrane Library, JBI, ClinicalKey, PubMed, RNAO, NICE',
        points: 2
      }
    ],
    keywords: ['derlenme ünitesi', 'PACU', 'Aldrete', 'ergonomi', 'Cochrane', 'JBI']
  },
  {
    id: 'gen-11',
    code: 'GEN-11',
    categoryId: 'genel_cerrahi',
    subCategory: 'Kanıta Dayalı Hemşirelik Adımları & ERAS Hedefleri',
    questionFormat: 'coktan_secmeli',
    examSource: 'DEÜ Hemşirelik Fak. Final Sınavı (Soru 4, 5 & 8)',
    pdfPages: [10, 12, 25, 32, 51, 58, 62, 63, 74, 75, 80],
    points: 6,
    caseContext:
      'Kanıta dayalı hemşirelik uygulama basamakları, Hızlandırılmış Cerrahi (ERAS) protokol hedefleri ve preoperatif cilt hazırlığı (tüyden arındırma ve banyo).',
    title: 'Kanıta Dayalı Hemşirelik Uygulama Sıralaması, ERAS Hedefleri ve Preoperatif Cilt Hazırlığı',
    questionText:
      'Kanıta dayalı hemşirelik uygulaması yapılırken izlenmesi gereken adımlar için doğru sıralamayı işaretleyiniz (Sayfa 51, 62, 80):\nI- Uygun kanıtları bulma\nII- Değişikliğe karar verme\nIII- Klinik soru oluşturma\nIV- Kanıtları eleştirel olarak değerlendirme\nV- Uygulama\nVI- Değerlendirme',
    options: [
      { id: 'a', text: 'III - II - I - IV - V - VI' },
      { id: 'b', text: 'III - I - II - IV - V - VI' },
      { id: 'c', text: 'III - I - IV - II - V - VI (1. Klinik soru, 2. Kanıt bulma, 3. Eleştirel değerlendirme, 4. Karar verme, 5. Uygulama, 6. Değerlendirme)' },
      { id: 'd', text: 'II - III - I - IV - V - VI' },
      { id: 'e', text: 'I - III - II - IV - V - VI' }
    ],
    correctOptionId: 'c',
    explanation:
      'Kanıta dayalı hemşirelik uygulama basamakları (Sayfa 51, 62, 80): 1) Klinik soru oluşturma (III), 2) Uygun kanıtları bulma (I), 3) Kanıtları eleştirel olarak değerlendirme (IV), 4) Değişikliğe karar verme / klinik uzmanlık ve hasta tercihleriyle entegre etme (II), 5) Uygulama (V), 6) Değerlendirme (VI) -> Doğru sıralama: **c) III - I - IV - II - V - VI**. Ayrıca ERAS protokollerine göre (Sayfa 75) ameliyat sonrası 4. saatten itibaren erken beslenmeye başlanır (açlık uzarsa insülin direnci ve hiperglisemi gelişir). Cilt hazırlığında (Sayfa 12, 58, 74): Tüyden arındırmada kesinlikle jilet kullanılmaz, tek kullanımlık elektrikli tıraş makinesi (clipper) kullanılır; banyo ise normal sabun veya klorheksidin ile yapılır.',
    officialAnswer:
      'Kanıta Dayalı Hemşirelik Doğru Sıralaması: c) III-I-IV-II-V-VI. ERAS Beslenme (Sayfa 75): Ameliyat sonrası 4. saatten itibaren beslenmeye başlanır; açlık süresi uzarsa insülin direnci ve hiperglisemi gelişir, erken beslenme iyileşmeyi hızlandırıp yatış süresini kısaltır. Cilt Hazırlığı (Sayfa 12, 58): Jilet kesinlikle kullanılmaz, elektrikli makine (clipper) ile sadece ameliyat bölgesi temizlenir; sabun veya klorheksidin ile duş alınır.',
    rubricItems: [
      {
        id: 'gen-11-r1',
        criteria: 'Kanıta dayalı uygulama adımları: III (Klinik soru) -> I (Kanıt bulma) -> IV (Eleştirel değerlendirme) -> II (Karar) -> V (Uygulama) -> VI (Değerlendirme)',
        points: 2
      },
      {
        id: 'gen-11-r2',
        criteria: 'ERAS post-op beslenme: 4. saatten sonra başlanması ve insülin direnci/hiperglisemiyi önleme gerekçesi',
        points: 2
      },
      {
        id: 'gen-11-r3',
        criteria: 'Cilt hazırlığı: Jilet kullanılmaması, elektrikli makine (clipper) kullanımı ve sabun/klorheksidin ile banyo',
        points: 2
      }
    ],
    keywords: ['kanıta dayalı hemşirelik', 'ERAS', 'cilt hazırlığı', 'tüy temizliği', 'clipper', 'insülin direnci']
  },

  // ============================================================================
  // 5. KADIN DOĞUM (JİNEKOLOJİK, PELVİK VE OBSTETRİK CERRAHİ BAKIM)
  // ============================================================================
  {
    id: 'kadin-01',
    code: 'KADIN-01',
    categoryId: 'kadin_dogum',
    subCategory: 'Pelvik ve Jinekolojik Cerrahide ERAS & Üriner Kateter Yönetimi',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Ara Sınav (Soru 4 & 9 - Pelvik Cerrahi ERAS Kriterleri)',
    pdfPages: [20, 75],
    points: 5,
    caseContext:
      'Kadın hastalıkları ve pelvik cerrahi geçirecek kadın hastalarda (veya DM/KBY öyküsü olan kadın olgularda) hızlandırılmış cerrahi (ERAS) protokolleri doğrultusunda preoperatif ve postoperatif kanıta dayalı bakım planlanmaktadır (Sayfa 20 ve 75).',
    title: 'Pelvik ve Jinekolojik Cerrahide ERAS Protokolleri: Üriner Kateter Süresi, Açlık ve Glikoz Yönetimi',
    questionText:
      'ERAS protokollerine ve kanıta dayalı uygulamalara göre pelvik/jinekolojik cerrahi geçiren kadın hastalarda; a) Üriner kateter kalış süresi ve risk faktörleri (Sayfa 20), b) Ameliyat öncesi açlık, glikoz yönetimi ve antimikrobiyal profilaksi kurallarını açıklayınız (Sayfa 20, 75). (5 pn)',
    options: [
      {
        id: 'a',
        text: 'Pelvik cerrahi sonrası üriner kateter en az 14 gün tutulmalı ve rutin mekanik bağırsak temizliği yapılmalıdır'
      },
      {
        id: 'b',
        text: 'Üriner kateterin uzun süreli kullanımı önerilmez; pelvik cerrahi ve epidural analjezi gibi risk faktörlerini taşımayan hastada en fazla 1 gün (24 saat), bu riskleri taşıyan hastada en fazla 3 gün kalmalıdır; profilaksi ameliyattan 60 dk önce yapılır ve diyabetik hastada oral antidiyabetik önceki gece kesilip insülin protokolüne geçilir'
      },
      {
        id: 'c',
        text: 'Ameliyat öncesi tüm kadın hastalara rutin uzun etkili sedatif premedikasyon uygulanır'
      },
      {
        id: 'd',
        text: 'Pelvik cerrahi öncesi tüy temizliği ameliyattan bir gece önce jiletle yapılmalıdır'
      },
      {
        id: 'e',
        text: 'Ameliyat sonrası oral beslenmeye 5. günde başlanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 20 ve 75’teki sınav kağıtlarında açıkça belirtildiği üzere: 1) Üriner kateterin uzun süreli kullanımı üriner enfeksiyon riskini artırdığı için önerilmez; pelvik cerrahi ve epidural analjezi kateterin kalış süresini etkileyen risk faktörleridir — bu riskleri taşımayan hastada üriner kateter en fazla 1 gün (24 saat), taşıyan hastada ise en fazla 3 gün kalmalıdır. 2) Rutin mekanik bağırsak temizliği ve rutin sedatif premedikasyon önerilmez. 3) Antimikrobiyal profilaksi insizyondan 60 dk önce uygulanır. 4) Diyabetik kadın hastada oral antidiyabetik ameliyattan önceki gece kesilerek minidoz/infüzyon insülin uygulamasına geçilir.',
    officialAnswer:
      '1) Üriner Kateterizasyon (Sayfa 20): Üriner kateterin uzun süreli kullanımı önerilmez; pelvik cerrahi ve epidural analjezi risk faktörüdür. Risk taşımayan hastada en fazla 1 gün, risk taşıyan hastada en fazla 3 gün kalmalıdır. 2) Açlık ve Karbonhidrat: Gece yarısı 800 ml, 2-3 saat önce 400 ml karbonhidratlı sıvı. 3) Glikoz Yönetimi (Sayfa 75): Oral antidiyabetik önceki gece kesilip insülin protokolüne geçilir. 4) Profilaksi ve Tüy Temizliği: Ameliyattan 60 dk önce profilaktik antibiyotik verilir; jilet kullanılmaz.',
    rubricItems: [
      {
        id: 'kadin-01-r1',
        criteria: 'Pelvik cerrahide üriner kateter süresi: Risk yoksa en fazla 1 gün (24 saat), pelvik cerrahi/epidural riski varsa en fazla 3 gün',
        points: 2
      },
      {
        id: 'kadin-01-r2',
        criteria: 'Ameliyat öncesi açlık (6 saat katı, 2 saat berrak sıvı) ve karbonhidrat yüklemesi (800 ml + 400 ml)',
        points: 1
      },
      {
        id: 'kadin-01-r3',
        criteria: 'Glikoz düzeyi yönetimi: Oral antidiyabetiğin önceki gece kesilip insülin uygulamasına geçilmesi',
        points: 1
      },
      {
        id: 'kadin-01-r4',
        criteria: 'Ameliyattan 60 dk önce antimikrobiyal profilaksi ve rutin mekanik bağırsak temizliğinden/jiletten kaçınılması',
        points: 1
      }
    ],
    keywords: ['pelvik cerrahi', 'kadın doğum', 'üriner kateter', 'ERAS', 'glikoz yönetimi']
  },
  {
    id: 'kadin-02',
    code: 'KADIN-02',
    categoryId: 'kadin_dogum',
    subCategory: 'Jinekolojik ve Obstetrik Cerrahide Tromboemboli (DVT) & Erken Mobilizasyon',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Sınav Soruları (Kadın Olgu Serisi - Semra, Fatma, Ayşe ve Şeyma Hanım)',
    pdfPages: [40, 64, 75],
    points: 6,
    caseContext:
      'Pelvik/jinekolojik veya majör cerrahi geçiren kadın hastalarda (Örn. DM, obezite, venöz staz ve immobilizasyon riski taşıyan Semra Hanım / Ayşe Hanım) postoperatif 0. günde tromboemboli (DVT) profilaksisi, nörovasküler izlem ve güvenli ilk mobilizasyon uygulanacaktır.',
    title: 'Kadın Cerrahi Hastalarında Postoperatif DVT Profilaksisi, Nörovasküler Değerlendirme ve İlk Mobilizasyon İlkeleri',
    questionText:
      'Majör cerrahi geçiren kadın hastanızın ameliyat sonrası 0. gün bakımında; a) Bacakta şişlik, gode bırakan ödem, kapiller dolum >5 sn ve nabız zayıflığı saptandığında alacağınız hemşirelik tanısı ve 3 girişimi (Sayfa 40), b) 0. gün ilk mobilizasyonda dikkat edilecek kuralları yazınız (Sayfa 64). (6 pn)',
    options: [
      {
        id: 'a',
        text: 'Bacakta şişlik ve ödem olduğunda bacağa derin ovma masajı yapılır ve hasta aniden ayağa kaldırılır'
      },
      {
        id: 'b',
        text: 'Tanı: Nörovasküler Disfonksiyon / Periferik Doku Perfüzyonunda Bozulma Riski; Girişimler: NVT takibi yapılır, venöz dönüşü sağlamak için ekstremite elevasyona alınır, ayak-bacak ROM egzersizleri yaptırılır ve DMAH/antiembolik çorap uygulanır; İlk mobilizasyonda hasta önce yatak kenarında oturtularak baş dönmesi (ortostatik hipotansiyon) değerlendirilir, dren/kateterler bel hizasının altında tutularak destekle yürütülür'
      },
      {
        id: 'c',
        text: 'Hastanın bacakları yatak kenarından sarkıtılarak hareketsiz bırakılır'
      },
      {
        id: 'd',
        text: 'Ortostatik hipotansiyonu önlemek için hasta gözleri kapalı şekilde koşturulur'
      },
      {
        id: 'e',
        text: 'Dren ve idrar torbası hastanın omuz hizasına asılarak yürütülür'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 40 ve 64’teki sorulara göre: Cerrahi sonrası kadın hastada bacakta hareket kaybı, uyuşukluk, kapiller dolum >5 sn, zayıf nabız, soğuk/soluk cilt ve gode bırakan ödem varlığında "Nörovasküler Disfonksiyon Riski / Periferik Doku Perfüzyonunda Bozulma" tanısı alınır; NVT takibi yapılır, venöz dönüş için ekstremite elevasyona alınır ve ayak-bacak egzersizleri yaptırılır. 0. gün ilk mobilizasyonda ise hasta ayağa kalkarken önce yatakta biraz oturtulup baş dönmesi (ortostatik hipotansiyon) olup olmadığından emin olunur, insizyon bölgesi desteklenir, dren/kateterler bel hizasından aşağıda tutulur ve yavaş adımlarla desteklenerek yürütülür.',
    officialAnswer:
      'a) Nörovasküler Disfonksiyon Riski (Sayfa 40): 1) Düzenli NVT (kapiller dolum, nabız, ısı, renk, ödem) takibi yapılır. 2) Venöz dönüşü sağlamak için ekstremite elevasyona alınır. 3) Ayak-bacak ROM egzersizleri yaptırılır ve DVT profilaksisi (DMAH/antiembolik çorap) sürdürülür. b) 0. Gün İlk Mobilizasyon (Sayfa 64): 1) Ayağa kalkarken önce yatak kenarında oturtularak baş dönmesi (ortostatik hipotansiyon) olup olmadığı kontrol edilir. 2) İnsizyon bölgesi desteklenir. 3) Dren ve kateterler bel hizasından aşağıda ve kıvrılmadan tutulur, destekle yavaş adımlarla yürütülür.',
    rubricItems: [
      {
        id: 'kadin-02-r1',
        criteria: 'Hemşirelik Tanısı: Nörovasküler Disfonksiyon Riski / Periferik Doku Perfüzyonunda Bozulma',
        points: 2
      },
      {
        id: 'kadin-02-r2',
        criteria: 'NVT takibi, venöz dönüş için elevasyon ve ayak-bacak (dorsifleksiyon/plantar fleksiyon) egzersizleri',
        points: 2
      },
      {
        id: 'kadin-02-r3',
        criteria: '0. gün ilk mobilizasyon: Önce yatakta oturtup baş dönmesi kontrolü, insizyon desteği ve drenlerin bel altında tutulması',
        points: 2
      }
    ],
    keywords: ['kadın doğum', 'mobilizasyon', 'ortostatik hipotansiyon', 'nörovasküler disfonksiyon', 'DVT']
  },

  // ============================================================================
  // 6. ÇOCUK CERRAHİSİ (PEDİATRİK VE ADÖLESAN CERRAHİ HEMŞİRELİĞİ)
  // ============================================================================
  {
    id: 'cocuk-01',
    code: 'ÇOCUK-01',
    categoryId: 'cocuk_cerrahisi',
    subCategory: 'Adölesan / Pediatrik Skolyoz Cerrahisi (16 Yaş PSE Olgu Sorusu)',
    questionFormat: 'klasik_rubrik',
    examSource: 'DEÜ Hemşirelik Fak. Final Sınavı (Soru 20 - 16 Yaş Skolyoz Olgusu)',
    pdfPages: [49, 67],
    points: 6,
    caseContext:
      'Soru 20 (Sayfa 49 ve 67): 16 yaşında erkek hasta skolyoz nedeniyle Posterior spinal enstrümantasyon (PSE) yapılmıştır. Ameliyat notunda T2-L3 arası vidalama yapıldığı yazmaktadır. Hasta genel anestezi ile ameliyat olmuştur.',
    title: '16 Yaşındaki Skolyoz Hastasında (T2-L3 Vidalama) Ameliyat Sonrası 1. Gün "Sinir Hasarı Riski" Girişimleri',
    questionText:
      '16 yaşında skolyoz nedeniyle T2-L3 arası Posterior Spinal Enstrümantasyon yapılan hastaya ameliyat sonrası 1. gün bakım vermektesiniz. "Sinir hasarı riski" hemşirelik tanısını alırsınız. Bu hemşirelik tanısına yönelik girişimlerinizi yazınız. (6 pn - Sayfa 49 ve 67)',
    options: [
      {
        id: 'a',
        text: '16 yaşındaki hastanın bacaklarında uyuşukluk olması normal kabul edilir ve bel fleksiyon egzersizleri yaptırılır'
      },
      {
        id: 'b',
        text: '1) T2’de dahil olmak üzere altta kalan tüm dermatom alanları değerlendirilir, 2) Umbilikal kord ve spinal kord basısı/hematom kontrol edilir, 3) Mesane ve bağırsak fonksiyonları kontrol edilir, 4) Saatlik/düzenli NVT (nörovasküler takip) yapılır, 5) Daha önce olmayan uyuşukluk ve karıncalanma gibi bir his olduğunda hemen söylemesi için cesaretlendirilir, 6) Spinal hattın immobilizasyonu korunarak fleksiyon ve rotasyon önlenir'
      },
      {
        id: 'c',
        text: 'Sadece üst ekstremite reflekslerine bakılır, mesane ve bağırsak takibi yapılmaz'
      },
      {
        id: 'd',
        text: 'Hasta yatak içinde tek kolundan çekilerek belden döndürülür'
      },
      {
        id: 'e',
        text: 'Pediatrik/adölesan skolyoz cerrahisi sonrası nörolojik izlem 1. haftadan sonra başlar'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Sayfa 49 ve 67’de yer alan 16 yaşındaki pediatrik/adölesan skolyoz (T2-L3 vidalama) sorusunda "Sinir hasarı riski" tanısına yönelik 6 temel girişim: 1) T2 de dahil olmak üzere altta kalan tüm dermatom alanları duyu ve motor açıdan değerlendirilir. 2) Sinir hasarına neden olabilecek spinal kord basısı / hematom bulguları kontrol edilir. 3) Hastanın mesane ve bağırsak fonksiyonları kontrol edilir. 4) Alt ekstremitelerde düzenli NVT (Nörovasküler takip) yapılır. 5) Hastaya daha önce olmayan bir his (uyuşukluk, karıncalanma, güç kaybı) olduğunda hemen söylemesi için cesaretlendirilir. 6) Spinal hattın immobilizasyonu (kütük çevirme / log-roll) korunarak fleksiyon ve rotasyondan kaçınılır.',
    officialAnswer:
      '1) Hastanın T2 de dahil olmak üzere altta kalan tüm dermatom alanları değerlendirilir. 2) Hastada sinir hasarına neden olabilecek spinal kord basısı kontrol edilir. 3) Hastanın mesane ve bağırsak fonksiyonları kontrol edilir. 4) Hastaya düzenli NVT (Nörovasküler takip) yapılır. 5) Hastaya daha önce olmayan bir his (uyuşukluk, karıncalanma gibi) olduğunda hemen söylemesi için cesaretlendirilir. 6) Hasta spinal hattının immobilizasyonu korunacak (fleksiyon ve rotasyon önlenecek) şekilde kütük tekniğiyle hareket ettirilir.',
    rubricItems: [
      {
        id: 'cocuk-01-r1',
        criteria: 'T2 de dahil olmak üzere altta kalan tüm dermatom alanlarının (duyu ve motor) değerlendirilmesi',
        points: 1
      },
      {
        id: 'cocuk-01-r2',
        criteria: 'Spinal kord basısı ve hematom bulgularının kontrol edilmesi',
        points: 1
      },
      {
        id: 'cocuk-01-r3',
        criteria: 'Mesane ve bağırsak (sfinkter) fonksiyonlarının kontrol edilmesi',
        points: 1
      },
      {
        id: 'cocuk-01-r4',
        criteria: 'Düzenli Nörovasküler Takip (NVT) yapılması',
        points: 1
      },
      {
        id: 'cocuk-01-r5',
        criteria: 'Uyuşukluk/karıncalanma hissini hemen bildirmesi için cesaretlendirilmesi ve spinal immobilizasyonun (fleksiyon yasağı) korunması',
        points: 2
      }
    ],
    keywords: ['çocuk cerrahisi', 'adölesan', '16 yaş', 'skolyoz', 'sinir hasarı riski', 'T2-L3 vidalama']
  },
  {
    id: 'cocuk-02',
    code: 'ÇOCUK-02',
    categoryId: 'cocuk_cerrahisi',
    subCategory: 'Adölesan / Pediatrik Cerrahide Fiziksel Harekette Bozulma & Rehabilitasyon',
    questionFormat: 'tablo_sorusu',
    examSource: 'DEÜ Hemşirelik Fak. Final Sınavı (Soru 19 & 20 - Pediatrik/Adölesan Skolyoz Bakımı)',
    pdfPages: [16, 49, 67],
    points: 8,
    caseContext:
      'Skolyoz cerrahisi uygulanan 16 yaşındaki hastada ameliyat sonrası "Fiziksel harekette bozulma" hemşirelik tanısı alınmıştır (Sayfa 49 ve 67, Soru 19) ve okul/günlük yaşam aktivite eğitimi planlanmaktadır (Sayfa 16).',
    title: 'Pediatrik/Adölesan Skolyoz Cerrahisi Sonrası "Fiziksel Harekette Bozulma" Girişimleri, Gerekçeleri ve Okul/Aktivite Eğitimi',
    questionText:
      'Ameliyat sonrası "Fiziksel harekette bozulma" hemşirelik tanısına yönelik yapmanız gereken hemşirelik girişimlerini, gerekçelerini (Sayfa 49, 67) ve adölesan hastanın okul/spor/aktivite dönüş eğitimini (Sayfa 16, 37) yazınız. (8 pn)',
    options: [
      {
        id: 'a',
        text: 'Girişimler: 1) Erken ve kademeli mobilizasyon (hareket kabiliyetini kazandırmak ve komplikasyonları önlemek için), 2) Analjeziklerin mobilizasyon öncesi verilmesi (ağrı azaldığında fiziksel aktiviteleri daha kolay tolere etmesi için), 3) Derin solunum ve spirometre egzersizleri (akciğer kapasitesini koruyup efor toleransını artırmak için); Eğitim: Sırt çantası dahil ağır yük kaldırmama, ilk 1 ay yürüyüş, 6 hafta sonra omurgayı zorlamadan normal yaşam, 3. ayda yüzme ve 6-12 ayda tam kemik kaynaması'
      },
      {
        id: 'b',
        text: 'Hasta 6 ay boyunca yataktan hiç kaldırılmaz ve ağrı kesici verilmeden egzersiz yaptırılır'
      },
      {
        id: 'c',
        text: 'Ameliyattan 1 hafta sonra ağır okul sırt çantası taşımasına ve temas sporlarına izin verilir'
      },
      {
        id: 'd',
        text: 'Mobilizasyon süresi ilk gün 4 saat aralıksız ayakta durma şeklinde başlatılır'
      },
      {
        id: 'e',
        text: 'Fiziksel harekette bozulma tanısında solunum egzersizlerinin hiçbir rolü yoktur'
      }
    ],
    correctOptionId: 'a',
    explanation:
      'Sayfa 49 ve 67’deki Soru 19 tablosu ile Sayfa 16 ve 37’deki eğitim ilkelerine göre: "Fiziksel Harekette Bozulma" tanısında: 1) Erken ve kademeli mobilizasyon (Gerekçe: Hastanın erken sürede ayağa kalkıp hareket kabiliyetini kazanmasını sağlamak, DVT ve kas atrofisini önlemek). 2) Analjeziklerin aktivite öncesi uygulanması (Gerekçe: Analjezikler sonrası hasta fiziksel aktiviteleri ve yürüyüşü daha kolay tolere edebilir). 3) Derin solunum egzersizleri, spirometre ve yatak içi ROM egzersizleri (Gerekçe: Akciğer kapasitesini ve kas gücünü korumak). Adölesan aktivite ve okul eğitiminde: Sırt çantası dahil >2-3 kg ağırlık kaldırmaması, ilk 1 ay yürüyüş, 2. haftadan sonra tırabzanla merdiven, 6 hafta sonra vertebrayı zorlamadan günlük aktivitelere dönüş ve 3. aydan sonra yüzme (spinal kord için faydalıdır) önerilir.',
    officialAnswer:
      'Girişimler ve Gerekçeler (Sayfa 49, 67): 1) Erken ve kademeli mobilizasyon -> Hastanın erken sürede ayağa kalkıp hareket kabiliyetini kazanmasını ve komplikasyonların azalmasını sağlar. 2) Analjeziklerin verilmesi -> Ağrı kontrol altına alındığında hasta fiziksel aktiviteleri daha kolay tolere eder. 3) Derin solunum, spirometre ve ROM egzersizleri -> Daha rahat nefes alıp oksijenlenmeyi ve kas gücünü destekler. Aktivite ve Okul Eğitimi (Sayfa 16, 37): Sırt çantası dahil ağırlık kaldırmamalı, ilk 1 ay yürüyüş yapmalı, 6 hafta sonra vertebrayı zorlamadan normal yaşama dönmeli, 3. ayda yüzmeye başlayabilir, 6. hafta - 3. ay - 6. ay kontrollerine gitmelidir.',
    rubricItems: [
      {
        id: 'cocuk-02-r1',
        criteria: 'Girişim 1 & Gerekçe: Erken ve kademeli mobilizasyon -> Hareket kabiliyetini kazandırmak ve hareketsizlik komplikasyonlarını önlemek',
        points: 2
      },
      {
        id: 'cocuk-02-r2',
        criteria: 'Girişim 2 & Gerekçe: Aktivite öncesi analjezik uygulanması -> Ağrı azaldığında hastanın fiziksel aktiviteleri daha kolay tolere etmesi',
        points: 2
      },
      {
        id: 'cocuk-02-r3',
        criteria: 'Girişim 3 & Gerekçe: Derin solunum, spirometre ve yatak içi egzersizler -> Oksijenlenme ve kas tonusunu korumak',
        points: 2
      },
      {
        id: 'cocuk-02-r4',
        criteria: 'Adölesan Aktivite Eğitimi: Sırt çantası dahil ağır yük kaldırmama, 6. haftada vertebrayı zorlamadan aktiviteye dönüş ve 3. ayda yüzme',
        points: 2
      }
    ],
    keywords: ['fiziksel harekette bozulma', 'skolyoz', 'sırt çantası', 'mobilizasyon', 'analjezik', 'yüzme']
  },

  // ============================================================================
  // VİZE SUNUMLARINDAN EKLENEN KRİTİK VAKA VE KURAMSAL SORULAR
  // ============================================================================
  {
    id: 'kard-09',
    code: 'KARD-09',
    categoryId: 'kardiyoloji',
    subCategory: 'CABG Vize Sunumu: Trinity (Nitrogliserin), Heparin Antidotu & Aktif Kanama',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: CABG Hemşirelik Bakımı (Z.K. Vakası - Doç. Dr. Eda Ayten Kankaya)',
    pdfPages: [31, 50],
    points: 10,
    caseContext:
      'Vize Sunumu (Z.K. Vakası - 70 Yaş Erkek): RCA total oklüde, CX %99 darlık nedeniyle 300 IU/kg heparinize edilerek KPB altında CABG uygulanmış, işlem sonunda heparin nötralize edilmiş ve 2 adet 36F mediasten tüpü takılmıştır. Post-op tedavisinde Trinity (Gliserol Trinitrat / Nitrogliserin) IV infüzyon, Furoson (Lasix), Saneloc, Coraspin ve Klogel yer almaktadır.',
    title: 'CABG Vize Sunumu: Trinity (Nitrogliserin) Hemşirelik İlkeleri, Heparin Antidotu, Aktif Kanama Kriteri ve ADA Glukoz Hedefi',
    questionText:
      'CABG vize sunumu kapsamında; a) Trinity (Nitrogliserin) infüzyonunda kontrendikasyonları, damar yolu kuralını ve doz aşımı müdahalesini (4 pn), b) KPB çıkışında Heparini nötralize eden antidotu ve CABG sonrası "aktif kanama" tanımlama kriterini (3 pn), c) Perioperatif ADA kan şekeri hedef aralığını ve Furoson (Lasix) elektrolit takibini (3 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'Trinity sildenafil ile birlikte verilebilir, tek damar yolundan diğer ilaçlarla karıştırılır ve doz aşımında hasta dik oturtulur'
      },
      {
        id: 'b',
        text: 'Trinity sistolik KB <90 mmHg, KİBAS, tamponad ve Sildenafil kullanımında kontrendikedir; en az 2 damar yolu olmalı ve Trinity yolundan başka ilaç verilmemeli, birden kesilmemeli, doz aşımında ilaca son verilip O2 ve Trendelenburg pozisyonu verilmelidir. Heparin antidotu Protamin sülfattır; aktif kanama ilk 24 saatte aralıksız 1.5 ml/kg/saat drenajdır; perioperatif glukoz hedefi 108-180 mg/dL ve Lasix ile hipokalemi (potasyum) izlenir'
      },
      {
        id: 'c',
        text: 'Heparin antidotu K vitaminidir; CABG sonrası aktif kanama sınırı saatte 10 ml’dir'
      },
      {
        id: 'd',
        text: 'Trinity aniden kesilir ve insülin kullanan hastada sadece %0.9 NaCl içinde hazırlanır'
      },
      {
        id: 'e',
        text: 'Perioperatif kan şekeri hedefi 250-350 mg/dL arasıdır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'CABG Vize Sunumu (Slayt 50-52, 69, 78, 93-99, 104, 112): 1) Trinity (Gliserol Trinitrat / GTN): Sistolik KB <90 mmHg, KİBAS, kalp tamponadı/stenoz ve PDE-5 inhibitörleri (Sildenafil vb.) ile kesinlikle kullanılmaz. Hastada en az 2 damar yolu olmalı, Trinity’nin gittiği yoldan başka ilaç verilmemeli, insülin kullanan hastada %5 dekstroz içinde hazırlanmalı, tedavi birden sonlandırılmayıp doz azaltılarak kesilmelidir. Doz aşımında: İlaç derhal kapatılır, oksijen verilir ve hasta Trendelenburg (baş aşağı, bacaklar yukarı) pozisyonuna alınır. 2) KPB sonunda Heparin (300 IU/kg), **Protamin sülfat** (3 mg/kg) ile nötralize edilir. 3) CABG sonrası aktif kanama: İlk 24 saatte aralıksız **1.5 ml/kg/saat** drenaj gelmesidir. 4) ADA perioperatif glukoz hedefi: **108-180 mg/dL (6-10 mmol/L)**. 5) Furoson (Furosemid) Henle kulpu kıvrım diüretiğidir; potasyum kaybı (**Hipokalemi** -> EKG’de T düzleşmesi, U dalgası, aritmi) açısından yakından izlenir.',
    officialAnswer:
      'a) Trinity (GTN) İlkeleri (4 pn): Sistolik KB <90 mmHg, KİBAS, tamponad ve Sildenafil/PDE-5 inhibitörleri ile kontrendikedir. En az 2 damar yolu olmalı, Trinity yolundan başka ilaç verilmemeli, alkolle alınmamalı, doz azaltılarak kesilmelidir. Doz aşımında ilaç durdurulur, O2 verilir ve Trendelenburg pozisyonu uygulanır. b) Heparin Antidotu ve Aktif Kanama (3 pn): Heparin, Protamin ile nötralize edilir. Aktif kanama: İlk 24 saatte aralıksız 1.5 ml/kg/saat drenaj gelmesidir. c) Glukoz ve Elektrolit (3 pn): Perioperatif ADA glukoz hedefi 108-180 mg/dL’dir. Furoson (Furosemid) kullanımında hipokalemi (normal K: 3.5-5.1 mmol/L) ve EKG (U dalgası/aritmi) izlenir.',
    rubricItems: [
      {
        id: 'kard-09-r1',
        criteria: 'Trinity kontrendikasyonları (Sistolik KB <90 mmHg, KİBAS, Tamponad, Sildenafil) ve en az 2 damar yolu / tek hat kuralı',
        points: 2
      },
      {
        id: 'kard-09-r2',
        criteria: 'Trinity doz aşımı müdahalesi: İlacın derhal durdurulması, O2 verilmesi ve Trendelenburg pozisyonu; doz azaltılarak kesilmesi',
        points: 2
      },
      {
        id: 'kard-09-r3',
        criteria: 'KPB sonunda Heparinin Protamin ile nötralize edilmesi ve aktif kanama kriteri (1.5 ml/kg/saat drenaj)',
        points: 3
      },
      {
        id: 'kard-09-r4',
        criteria: 'Perioperatif ADA glukoz hedefi (108-180 mg/dL) ve Furoson (Lasix) kullanımında Hipokalemi / EKG takibi',
        points: 3
      }
    ],
    keywords: ['Trinity', 'nitrogliserin', 'protamin', 'CABG aktif kanama', '108-180', 'furoson', 'hipokalemi']
  },
  {
    id: 'orto-07',
    code: 'ORTO-07',
    categoryId: 'ortopedi',
    subCategory: 'Ortopedi Vize Sunumu: NVT İzlem Sıklığı, Yağ Embolisi, Kırık Evreleri & K-Teli',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Kırık, Alçılı ve Çoklu Travmalı Hasta Bakımı (S.S. Vakası - Prof. Dr. Özlem Bilik)',
    pdfPages: [17, 34, 38],
    points: 10,
    caseContext:
      'Vize Sunumu (S.S. Vakası - 19 Yaş Erkek): Motor trafik kazası sonrası pubik ayrışma, sağ kalça çıkığı, skrotal hematom (bilateral testiküler fiksasyon) ve sağ el metakarp K-teli (Kirschner teli) fiksasyonu uygulanmıştır.',
    title: 'Ortopedide Kanıta Dayalı NVT İzlem Sıklığı (Önal & Bilik), Yağ Embolisi Triadı, Kırık İyileşme Evreleri ve K-Teli Pin Bakımı',
    questionText:
      'Kırık ve çoklu travma vize sunumu kapsamında; a) Ortopedi hastalarında ameliyat sonrası ilk 24 saat ve sonrasında Nörovasküler Takip (NVT) sıklığını ve 8 parametresini (3 pn), b) Yağ Embolisi Sendromunun (FES) klasik 3 bulgusunu ve Crush sendromunu (3 pn), c) Kırık iyileşme evrelerini ve K-Teli (Kirschner teli) pin dibi bakımında Cochrane kanıt önerisini (4 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'NVT sadece sabah-akşam yapılır; K-teli pin dibi bakımında tentürdiyot kullanılır'
      },
      {
        id: 'b',
        text: 'NVT Sıklığı (İlk 24 saat): İlk 4 saat saatte bir, sonraki 4 saat 2 saatte bir, kalan 16 saat 4 saatte bir, 24 saatten sonra 12 saatte bir (8 parametre: Renk, Isı, Kapiller dolum <3-5 sn, Nabız, Ödem, Ağrı, His, Hareket); Yağ Embolisi Triadı: Hipoksemi (dispne) + Nörolojik bozukluk (konfüzyon) + Peteşiyal döküntüler; Kırık Evreleri: 1. İnflamasyon/Hematom, 2. Tamir/Kallus, 3. Remodelizasyon; Pin dibi bakımında %2 alkollü klorheksidin ve enfeksiyon yoksa haftalık bakım'
      },
      {
        id: 'c',
        text: 'Yağ embolisi sadece el parmağı kırıklarında 6. ayda görülür ve bradikardi ile seyreder'
      },
      {
        id: 'd',
        text: 'Kırık iyileşmesinde en kısa süren evre remodelizasyon evresidir (ilk 24 saat)'
      },
      {
        id: 'e',
        text: 'Petisel (Meperidin) böbrek yetmezliğinde en güvenli uzun süreli analjeziktir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Ortopedi Vize Sunumu (Prof. Dr. Özlem Bilik - Slayt 33-38, 68-72, 80-85, 88-96): 1) **Nörovasküler Takip (NVT) Sıklığı (Önal, Bilik ve ark. 2015 DEÜ çalışması)**: Postoperatif ilk 24 saat içinde **ilk 4 saat saatte bir, sonraki 4 saat 2 saatte bir, geriye kalan 16 saat 4 saatte bir**; ilk 24 saat tamamlandıktan sonra **12 saatte bir** izlenir. 8 Parametresi: Cilt rengi (soluk/siyanotik -> arteriyel, kırmızı -> venöz), Cilt ısısı (elin dorsal yüzüyle bakılır; soğuk -> arteriyel, sıcak -> venöz), Kapiller dolum (3-5 sn içinde dönmeli), Periferik nabızlar, Ödem, Ağrı (pasif hareketle artan dirençli ağrı), Duyu/His ve Hareket. 2) **Yağ Embolisi Sendromu (FES)**: Uzun kemik (femur) ve pelvis kırıklarında ilk 72 saatte görülür; klasik 3 bulgusu: **Hipoksemi (dispne) + Nörolojik bozukluklar (konfüzyon) + Peteşiyal döküntüler**. **Crush Sendromu**: Ezilen kastan kana karışan **miyoglobinin** böbrek tübüllerini tıkayarak akut böbrek yetmezliği yapmasıdır. **Avasküler Nekroz (AVN)**: En sık femur boynu ve el bileği skafoid kırıklarında görülür. 3) **Kırık İyileşme Evreleri**: İnflamasyon/Hematom (ilk 3-4 gün) -> Tamir/Kallus (fibroblast, osteoblast -> osteosit) -> Remodelizasyon (en uzun evre, 4-16 haftadan yıllara, lameller kemiğe dönüşüm). 4) **K-Teli Pin Dibi Bakımı (Cochrane 2013)**: %2 alkollü klorheksidin solüsyonu povidon iyot ve SF’e göre enfeksiyonu düşürmede daha etkilidir; enfeksiyon belirtisi yoksa haftalık pansuman yeterlidir; K-tellerinde tel migrasyonu (kayması) riski için röntgen takibi şarttır.',
    officialAnswer:
      'a) NVT Sıklığı ve 8 Parametre (3 pn): İlk 4 saat saatte bir, sonraki 4 saat 2 saatte bir, kalan 16 saat 4 saatte bir; 24 saatten sonra 12 saatte bir. Parametreler: Renk, Isı (elin dorsal yüzüyle), Kapiller dolum (<3-5 sn), Periferik nabız, Ödem, Ağrı, Duyu (his), Hareket. b) Yağ Embolisi ve Crush (3 pn): Yağ embolisi triadı: Hipoksemi + Nörolojik bozukluk (konfüzyon) + Peteşiyal döküntü (ilk 72 saat). Crush sendromu: Miyoglobinüriye bağlı akut böbrek yetmezliği. c) Kırık Evreleri ve K-Teli (4 pn): Evreler: 1) İnflamasyon (Hematom), 2) Tamir (Kallus), 3) Remodelizasyon. K-Teli bakımı: %2 alkollü klorheksidin ile temizlik, enfeksiyon yoksa haftalık pansuman ve tel migrasyonu (kayması) için röntgen kontrolü.',
    rubricItems: [
      {
        id: 'orto-07-r1',
        criteria: 'NVT Sıklığı: İlk 4 saat saatte bir, sonraki 4 saat 2 saatte bir, kalan 16 saat 4 saatte bir; 24 saat sonra 12 saatte bir',
        points: 3
      },
      {
        id: 'orto-07-r2',
        criteria: 'NVT 8 parametresi (Renk, Isı-el dorsali, Kapiller dolum <3-5 sn, Nabız, Ödem, Ağrı, Duyu, Hareket) ve arter/ven/sinir ayrımı',
        points: 2
      },
      {
        id: 'orto-07-r3',
        criteria: 'Yağ Embolisi Sendromu 3 klasik bulgusu (Hipoksemi, Nörolojik bozukluk, Peteşiyal döküntü) ve Crush (miyoglobinüri/ABY)',
        points: 2
      },
      {
        id: 'orto-07-r4',
        criteria: 'Kırık iyileşme evreleri (İnflamasyon/Hematom -> Tamir/Kallus -> Remodelizasyon) ve AVN (femur boynu/skafoid)',
        points: 1.5
      },
      {
        id: 'orto-07-r5',
        criteria: 'K-Teli pin dibi bakımı (%2 alkollü klorheksidin, haftalık bakım) ve tel migrasyonu (kayma) röntgen takibi',
        points: 1.5
      }
    ],
    keywords: ['NVT sıklığı', 'yağ embolisi', 'peteşiyal döküntü', 'kırık iyileşme evreleri', 'K-teli', 'klorheksidin', 'crush sendromu', 'kompartman sendromu']
  },
  {
    id: 'gen-12',
    code: 'GEN-12',
    categoryId: 'genel_cerrahi',
    subCategory: 'Tiroid Vize Sunumu: Chvostek/Trousseau, Tiroid Krizi & Pre-op İlaç Tablosu',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Tiroid Ameliyatı Geçiren Hastanın Hemşirelik Bakımı (Ç.E. Vakası - HEF 4119)',
    pdfPages: [7, 9, 28, 55],
    points: 10,
    caseContext:
      'Vize Sunumu (Ç.E. Vakası - 58 Yaş Kadın, BKİ: 31.2 Obez): 15 yıldır Hipotiroidizm (Levotiron 100 mg) ve MNG tanısıyla Total Tiroidektomi uygulanmıştır. Pre-op TSH: 9 µIU/L, Post-op Ca: 8.2-8.5 mg/dL, 1 adet Hemovac dren (1. gün 75 ml hemorajik, 2. gün 40 ml seröz geleni olup çekilmiştir).',
    title: 'Tiroidektomi Vize Sunumu: Chvostek ve Trousseau Bulguları, Tiroid Krizi Yönetimi, Pre-op İlaç Kesilme Süreleri ve Evde Bakım',
    questionText:
      'Tiroid cerrahisi vize sunumu kapsamında; a) Hipokalsemi tanısında Chvostek ve Trousseau bulgularının nasıl değerlendirildiğini ve EKG bulgusunu (3 pn), b) Tiroid Krizinin ilk belirtisini ve tedavisini (3 pn), c) Pre-op ilaç/bitkisel ürün kesilme sürelerini ve paratiroid hasarlı hastada beslenme eğitimini (4 pn) açıklayınız.',
    options: [
      {
        id: 'a',
        text: 'Chvostek tansiyon manşonuyla, Trousseau yüz sinirine vurularak bakılır; tiroid krizinde ateş düşürücü olarak yüksek doz Aspirin verilir'
      },
      {
        id: 'b',
        text: 'Chvostek: Zigomatik kemik altında fasiyal sinire vurmakla yüz kaslarında seyirme; Trousseau: Kola >200 mmHg (sistolik üstü) 3 dk manşon basıncıyla elde karpal spazm (ebeli eli) ve EKG’de QT uzaması; Tiroid krizinde ilk bulgu yüksek ateştir (postop 6-18. st), tedavide beta-bloker, antitiroid, inorganik iyot, asetaminofen ve soğutucu battaniye kullanılır; Beslenmede kalsiyumdan zengin gıdalar demir ve fosfat içeren besinlerle aynı anda alınmamalıdır'
      },
      {
        id: 'c',
        text: 'Tiroidektomi sonrası hemovak dren 24 saatlik drenaj 250 ml olduğunda çekilir'
      },
      {
        id: 'd',
        text: 'Ameliyat öncesi Levotiron (tiroid ilacı) ve beta blokerler 2 hafta önceden kesilmelidir'
      },
      {
        id: 'e',
        text: 'Parafoliküler C hücreleri T3 ve T4 salgılarken, esas foliküler hücreler parathormon salgılar'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Tiroid Vize Sunumu (Slayt 26-30, 48, 91-113): 1) Tiroid anatomisi: Esas foliküler hücreler T3 (DIT+MIT) ve T4 (DIT+DIT) salgılar; Parafoliküler (C) hücreler Kalsitonin salgılar (kandan kemiğe Ca geçişini artırır). 2) **Chvostek Belirtisi**: Kulak memesinin 2 cm önünde, zigomatik kemiğin 0.5-1 cm altında **fasiyal sinir** üzerine parmakla vurulduğunda aynı taraf yüz kaslarında seyirme/çekilme olmasıdır (normal insanların %10-25’inde pozitif olabileceği için pre-op dönemde de bakılıp kaydedilmelidir!). **Trousseau Belirtisi**: Kola uygulanan tansiyon manşonunun 3 dakika süreyle sistolik basıncın üzerinde (genelde >200 mmHg) şişirilmesiyle elde **karpal spazm** oluşmasıdır. Hipokalsemide EKG’de **QT aralığı uzar** ve ventriküler fibrilasyon gelişebilir; pre-op D vitamini <30 ng/dl olanlarda hipokalsemi riski anlamlı yüksektir. 3) **Tiroid Krizi**: Yeterli hazırlık yapılmayan hipertiroidili hastalarda post-op **6-18. saatlerde** görülür; **ilk bulgusu yüksek ateştir** (taşikardi, ajitasyon, bilinç değişikliği eşlik eder). Tedavide: Beta-adrenerjik blokaj, antitiroid ilaç, inorganik iyot, **asetaminofen** ile agresif soğutma ve soğutucu battaniye kullanılır. 4) **Pre-op İlaç Tablosu (Slayt 48)**: Sarımsak (Garlic) 7 gün, St. John’s Wort 5 gün, Gingko 36 saat, Ginseng 24 saat, NSAİİ 48 saat, Klopidogrel/Tikagrelor 5 gün, Prasugrel 7 gün, Varfarin 4 gün, MAOI 2-3 hafta, Lityum 1 hafta, Sildenafil 24 saat önce kesilir; Tiroid (Levotiron), Beta-bloker ve Statin devam eder. 5) **Taburculuk Eğitimi (Slayt 110-111)**: Kalsiyum içeren besinler (yoğurt, peynir, fındık, ceviz) **demir (kuru üzüm, yumurta) ve fosfat (et, muz) içeren besinlerle aynı zamanda alınmamalıdır**; TSH stabil olana kadar 1-2 ayda bir, sonra yıllık izlenir; boyun egzersizlerine post-op 1. günde hiperekstansiyondan kaçınarak başlanır; hemovak dren 24 saatlik gelen <30 cc olduğunda çekilir.',
    officialAnswer:
      'a) Hipokalsemi Tanılama (3 pn): Chvostek: Fasiyal sinire vurmakla yüz kaslarında seyirme (pre-op dönemde de bakılmalı). Trousseau: Kola 3 dk >200 mmHg manşon basıncıyla karpal spazm. EKG’de QT uzaması ve VF riski. b) Tiroid Krizi (3 pn): Post-op 6-18. saatte gelişir, ilk bulgusu yüksek ateştir. Tedavi: Beta-bloker, antitiroid ilaç, inorganik iyodid, asetaminofen ve soğutucu battaniye. c) İlaçlar ve Taburculuk (4 pn): Levotiron, beta-bloker ve statin kesilmez; Varfarin 4 gün, Klopidogrel 5 gün, NSAİİ 48 saat önce kesilir. Beslenmede kalsiyumlu gıdalar demir (yumurta, kuru üzüm) ve fosfat (et, muz) ile aynı anda alınmamalı, güneş ışığından (10-25 dk) yararlanılmalı, TSH 1-2 ayda bir kontrol edilmelidir.',
    rubricItems: [
      {
        id: 'gen-12-r1',
        criteria: 'Chvostek (fasiyal sinir perküsyonu) ve Trousseau (3 dk >200 mmHg manşon ile karpal spazm) ve EKG’de QT uzaması',
        points: 3
      },
      {
        id: 'gen-12-r2',
        criteria: 'Tiroid krizi: Post-op 6-18. saatte ortaya çıkması, ilk bulgusunun yüksek ateş olması ve tedavisi (beta-bloker, PTU, iyot, asetaminofen)',
        points: 3
      },
      {
        id: 'gen-12-r3',
        criteria: 'Pre-op ilaç kesilme tablosu (Bitkisel ilaçlar, NSAİİ 48 st, Klopidogrel 5 gün, Varfarin 4 gün; Levotiron/Beta-bloker devam)',
        points: 2
      },
      {
        id: 'gen-12-r4',
        criteria: 'Taburculuk: Kalsiyumun demir ve fosfat içeren besinlerle aynı anda alınmaması, TSH izlemi (1-2 ay) ve post-op 1. gün boyun egzersizleri',
        points: 2
      }
    ],
    keywords: ['chvostek', 'trousseau', 'tiroid krizi', 'QT uzaması', 'levotiron', 'demir fosfat kalsiyum']
  },
  {
    id: 'gen-13',
    code: 'GEN-13',
    categoryId: 'genel_cerrahi',
    subCategory: 'Göğüs Cerrahisi Vize Sunumu: VATS/Wedge, ERAS & Taburculuk Diyeti',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Göğüs Cerrahisi Yapılan Hastanın Bakımı (A.G.S. Vakası - Prof. Dr. Aylin Durmaz Edeer)',
    pdfPages: [1, 12, 14, 73],
    points: 10,
    caseContext:
      'Vize Sunumu (A.G.S. Vakası - 59 Yaş Kadın): Sağ akciğer alt lob ve üst lob nodül nedeniyle VATS / Sağ Wedge Rezeksiyon uygulanmış, 1 adet 32F toraks dreni takılmıştır. Post-op 1. gün SpO2: %88, takipne ve plevral ağrı mevcuttur.',
    title: 'Göğüs Cerrahisi Vize Sunumu: VATS Avantajları, Akciğer ERAS Kuralları, CO2 Diyeti ve İlaç Etki Mekanizmaları',
    questionText:
      'Göğüs cerrahisi vize sunumu kapsamında; a) VATS’ın açık torakotomiye göre 4 avantajını ve rezeksiyon tiplerini (3 pn), b) Akciğer cerrahisi ERAS ameliyat öncesi ve sonrası önerilerini (4 pn), c) Taburculuk beslenme eğitiminde karbonhidrat ve gaz yapıcı besin kuralını (3 pn) açıklayınız.',
    options: [
      {
        id: 'a',
        text: 'Göğüs cerrahisi sonrası taburculukta yüksek karbonhidratlı ve bol baklagilli diyet önerilir; göğüs tüpüne rutin harici suksiyon uygulanır'
      },
      {
        id: 'b',
        text: 'VATS avantajları: Daha az travma (kaburga ekartörü yok), daha az ağrı, daha hızlı iyileşme, daha iyi kozmetik sonuç (1-3 cm kesi); ERAS: Sigara en az 4 hafta önce bırakılmalı, cilt hazırlığında klorheksidin-alkol povidon-iyota tercih edilir, ilk 24 saatte mobilizasyon, göğüs tüpünde rutin dış suksiyondan kaçınılıp dijital drenaj ve tek tüp tercih edilir; Diyette CO2 üretimini artırdığı için karbonhidrattan fakir, enerjinin yarısı yağdan gelen, 1-1.5 g/kg/gün proteinli ve diyaframa bası yapmaması için gaz yapıcı besinlerden uzak diyet uygulanır'
      },
      {
        id: 'c',
        text: 'Wedge rezeksiyon akciğerin tamamının çıkarılmasıdır (Pnömonektomi ise küçük nodül çıkarılmasıdır)'
      },
      {
        id: 'd',
        text: 'ERAS protokolüne göre akciğer cerrahisinde sigara ameliyat sabahına kadar içilebilir'
      },
      {
        id: 'e',
        text: 'Mucinac (Asetilsistein) opioid analjezik olup solunum depresyonu yapar'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Göğüs Cerrahisi Vize Sunumu (Prof. Dr. Aylin Durmaz Edeer - Slayt 56-69, 83-100, 112-120): 1) **Rezeksiyon Tipleri**: *Wedge Rezeksiyon*: Akciğer yüzeyindeki küçük lokalize alanın çıkarılmasıdır. *Segmentektomi*: Bir/daha fazla segmentin çıkarılması. *Lobektomi*: Anatomik bir lobun çıkarılması (erken evre KHDAK altın standart). *Pnömonektomi*: Akciğerin tamamının çıkarılması. **VATS Avantajları**: Kaburgalar arasına ekartör konulmadığı için daha az doku/interkostal sinir travması, daha az post-op/kronik ağrı, daha kısa yatış ve 1-3 cm küçük kesi. 2) **Akciğer ERAS Kılavuzu (ESTS/ERAS)**: Pre-op 2 saat berrak sıvı / 6 saat katı gıda, sigara en az **4 hafta önce** bırakılmalı, antibiyotik profilaksisi kesiden <=60 dk önce, cilt hazırlığında **klorheksidin-alkol** povidon-iyota tercih edilir (Yüksek kanıt, Güçlü öneri). Post-op: İlk 24 saatte erken mobilizasyon, göğüs tüpünde **rutin harici (dış) suksiyondan kaçınılmalı**, **dijital drenaj** sistemleri ve çift tüp yerine tek tüp tercih edilmeli, böbrek fonksiyonu normalse rutin transüretral idrar sondası takılmamalıdır. 3) **Göğüs Cerrahisi Taburculuk Beslenme (Slayt 117)**: Protein **1-1.5 g/kg/gün**, tuzdan fakir, **karbonhidrattan fakir diyet (karbonhidrat metabolizması CO2 üretimini artırarak solunum yükünü artırdığı için!)**, diyet enerjisinin yarısı yağdan gelecek şekilde ayarlanmalı ve **gaz yapıcı besinlerden (diyaframa baskı yaparak solunumu güçleştirdiği için)** kaçınılmalıdır.',
    officialAnswer:
      'a) VATS Avantajları ve Rezeksiyonlar (3 pn): Daha az travma (interkostal sinir hasarı az), daha az ağrı, hızlı iyileşme, küçük kesi (1-3 cm). Wedge: Küçük lokalize alan; Lobektomi: Bir lob; Pnömonektomi: Tüm akciğerin çıkarılması. b) Akciğer ERAS Önerileri (4 pn): Sigara en az 4 hafta önce bırakılmalı, klorheksidin-alkol cilt hazırlığı, <=60 dk antibiyotik profilaksisi, 24 saatte mobilizasyon, göğüs tüpünde rutin dış suksiyondan kaçınma ve dijital drenaj kullanımı, rutin idrar sondası takılmaması. c) Taburculuk Beslenme (3 pn): 1-1.5 g/kg/gün protein, karbonhidrattan fakir diyet (CO2’yi artırdığı için), enerjinin yarısı yağdan ve diyaframa baskıyı önlemek için gaz yapıcı besinlerden kaçınma.',
    rubricItems: [
      {
        id: 'gen-13-r1',
        criteria: 'VATS 4 avantajı (daha az travma, daha az ağrı, hızlı iyileşme, kozmetik sonuç) ve Wedge/Lobektomi/Pnömonektomi tanımı',
        points: 3
      },
      {
        id: 'gen-13-r2',
        criteria: 'Akciğer ERAS: Sigaranın >=4 hafta önce bırakılması, klorheksidin-alkol cilt antisepsisi, 24 saatte mobilizasyon',
        points: 2
      },
      {
        id: 'gen-13-r3',
        criteria: 'Akciğer ERAS Göğüs Tüpü: Rutin harici suksiyondan kaçınılması, dijital drenaj kullanımı ve rutin üriner kateter takılmaması',
        points: 2
      },
      {
        id: 'gen-13-r4',
        criteria: 'Göğüs cerrahisi beslenme: Karbonhidrattan fakir (CO2 üretimini artırdığı için), 1-1.5 g/kg protein ve gaz yapıcı gıdalardan (diyafram basısı) kaçınma',
        points: 3
      }
    ],
    keywords: ['VATS', 'wedge rezeksiyon', 'karbonhidrattan fakir diyet', 'CO2', 'harici suksiyon', 'dijital drenaj']
  },
  {
    id: 'gen-14',
    code: 'GEN-14',
    categoryId: 'genel_cerrahi',
    subCategory: 'Ameliyathane Vize Sunumu: Cerrahi Duman, Steril Alan, Radyasyon & Aldrete',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: HEF 4098 Ameliyathane Hemşireliği ve Çalışan Güvenliği',
    pdfPages: [8, 9, 15, 28, 32, 44, 60, 63, 79],
    points: 10,
    caseContext:
      'HEF 4098 Ameliyathane Hemşireliği vize sunumu: Ameliyathanenin teknik yapısı, steril alan kuralları, cerrahi el yıkama, cerrahi duman, radyasyon güvenliği, kesici-delici yaralanma takibi ve Modifiye Aldrete Skoru.',
    title: 'Ameliyathane Vize Sunumu: Cerrahi Duman, Steril Alan Mesafeleri, Radyasyon (1.5 m Kuralı), El Yıkama ve Modifiye Aldrete Skoru',
    questionText:
      'Ameliyathane vize sunumu doğrultusunda; a) Cerrahi dumanın içeriğini, sigara eşdeğerini ve tahliye önlemlerini (3 pn), b) Ameliyathane oda büyüklüğü, sıcaklık/nem, steril depo ve steril alan mesafe kurallarını (3 pn), c) Işın kaynağından 1.5 m uzaklaşmanın etkisini, kesici-delici yaralanma izlem takvimini ve Modifiye Aldrete Skoru eşiklerini (4 pn) açıklayınız.',
    options: [
      {
        id: 'a',
        text: 'Cerrahi duman tamamen zararsız su buharıdır; steril malzemeler zemine doğrudan konulur ve Aldrete skoru 4 olan hasta servise gönderilir'
      },
      {
        id: 'b',
        text: 'Cerrahi duman %95 su ve %5 partikülden (Sınıf 2A karsinojen, HPV/bakteri) oluşur, 1 gr koterize doku 3-6 sigara dumanına eşdeğerdir, 0.1 mikron ULPA/kömür filtreli emici alandan 1 cm uzakta %98.6 etkindir; Oda sıcaklığı 20-24°C, nem %20-60, steril depo yerden 30 cm / tavandan 35 cm / duvardan 5 cm uzakta, steril alanla en az 30 cm mesafe; 1.5 m uzaklaşınca radyasyon %88 düşer; Modifiye Aldrete <8 tekrar değerlendirilir, <6 monitörize edilir, >=8-12 servise çıkarılır'
      },
      {
        id: 'c',
        text: 'Ameliyathane havalandırması negatif basınçlı ve türbülanslı akımlı olmalıdır'
      },
      {
        id: 'd',
        text: 'Steril gömleğin sırtı, boyun seviyesi ve koltuk altları tamamen steril kabul edilir'
      },
      {
        id: 'e',
        text: 'Cerrahi el yıkamada eller dirsekten aşağıda tutularak bilekten parmak uçlarına doğru durulanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'HEF 4098 Ameliyathane Hemşireliği Sunumu (Slayt 7-18, 38, 62-87, 93-107, 118-130): 1) **Cerrahi Duman (Slayt 81-84)**: Elektrokoter/lazer ile oluşur; %95 su, %5 partikül (Sınıf 2A karsinojen, virüs/HPV, bakteri) içerir. **1 gr koterize doku = 3-6 sigara dumanına** eşdeğerdir! Önlem: 0.1 mikron partikülleri tutan yüksek filtrasyonlu maske, ön+ULPA+kömür filtreli duman tahliye cihazı (cerrahi alandan **1 cm uzakta %98.6**, 2 cm uzakta %50 etkinlik gösterir). 2) **Fiziki Yapı & Steril Kurallar**: Standart oda **37 m²**, KVC/organ nakli en az **45 m²**; sıcaklık **20-24°C**, nem **%20-60**, pozitif basınçlı laminar akım, saatte **20 değişim (5 temiz dış hava)**, 3 kademeli **HEPA filtre**, temiz hava yerden en az **3 m** yüksekten verilir. Steril depoda malzemeler **zeminden 30 cm, tavandan en az 35 cm, duvardan 5 cm** uzakta olmalıdır. Steril örtüler belden en az **60 cm** aşağı sarkmalı; steril olmayan personel steril alana en az **30 cm** mesafede durmalıdır. Steril gömleğin omuzları, boyun seviyesi, koltuk altları, sırtı ve belden aşağısı steril kabul edilmez! 3) **Radyasyon & Ergonomi**: Işın kaynağından **1.5 metre** uzaklaşınca radyasyon dozu **%88** düşer! Kurşun önlük kullanımı en fazla **1 saat** olmalı, sonrasında taşınabilir kurşun paravan kullanılmalıdır. 4) **Kesici-Delici Yaralanma (%44 hemşire)**: Temas sonrası Hemen, 6. hafta, 12. hafta ve 6. ayda HIV, HBV, HCV ve ALT takibi yapılır. 5) **Modifiye Aldrete Skoru (Slayt 130)**: Bilinç, Aktivite, Solunum, Dolaşım, O2 Satürasyonu. Skor **<8** ise tekrar değerlendirilir, **<6** ise stabil olana kadar monitörize edilir, **>=8** (ve tam puan 10-12) olduğunda servise gönderilir.',
    officialAnswer:
      'a) Cerrahi Duman (3 pn): %95 su, %5 partikül (Sınıf 2A karsinojen, HPV, bakteri); 1 gr koterize doku = 3-6 sigara dumanı. Önlem: 0.1 mikron maske, ULPA+kömür filtreli duman emici (1 cm mesafede %98.6 etkin). b) Fiziki/Steril Kurallar (3 pn): Oda 37 m² (KVC 45 m²), 20-24°C, %20-60 nem, pozitif basınç, laminar akım. Steril depo: yerden 30 cm, tavandan 35 cm, duvardan 5 cm. Steril alan mesafesi: en az 30 cm; örtü sarkması: en az 60 cm. c) Radyasyon ve PACU Aldrete (4 pn): 1.5 m uzaklaşınca radyasyon dozu %88 düşer; kurşun önlük max 1 saat. PACU: İlk saat 15 dk, 2. saat 30 dk izlem; Aldrete <6 monitörize edilir, <8 tekrar değerlendirilir, >=8-12 servise çıkarılır.',
    rubricItems: [
      {
        id: 'gen-14-r1',
        criteria: 'Cerrahi duman (%95 su, %5 partikül, 1 gr doku = 3-6 sigara) ve önlemleri (0.1 mikron maske, ULPA+kömür filtre, 1 cm uzakta %98.6 etkinlik)',
        points: 3
      },
      {
        id: 'gen-14-r2',
        criteria: 'Ameliyathane ölçüleri (37 m² / KVC 45 m², 20-24°C, %20-60 nem, HEPA, pozitif basınç) ve steril depo (yerden 30, tavandan 35, duvardan 5 cm)',
        points: 2
      },
      {
        id: 'gen-14-r3',
        criteria: 'Steril alan kuralları (en az 30 cm güvenli mesafe, belden 60 cm örtü sarkması, cerrahi el yıkama 1+2+2=5 dk)',
        points: 2
      },
      {
        id: 'gen-14-r4',
        criteria: 'Radyasyon (1.5 m uzaklaşınca %88 düşüş, kurşun önlük max 1 saat) ve Kesici-delici yaralanma takvimi (Hemen, 6 hf, 12 hf, 6 ay)',
        points: 1.5
      },
      {
        id: 'gen-14-r5',
        criteria: 'PACU izlem sıklığı (ilk saat 15 dk, 2. saat 30 dk) ve Modifiye Aldrete Skoru (<6 monitörize, <8 tekrar değerlendir, >=8-12 servis)',
        points: 1.5
      }
    ],
    keywords: ['cerrahi duman', 'Aldrete skoru', 'steril depo 30 cm', 'radyasyon %88', 'ULPA filtre', 'HEPA filtre']
  },
  {
    id: 'gen-15',
    code: 'GEN-15',
    categoryId: 'genel_cerrahi',
    subCategory: 'Kanıta Dayalı Hemşirelik Vize Sunumu: JBI Kanıt Düzeyleri & PICO',
    questionFormat: 'coktan_secmeli',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Kanıta Dayalı Hemşirelik (KDH - Cerrahi Hastalıkları Hemşireliği A.D.)',
    pdfPages: [29, 51, 62, 80],
    points: 5,
    caseContext:
      'Kanıta Dayalı Hemşirelik (KDH) vize sunumu: Joanna Briggs Enstitüsü (JBI) kanıt düzeyi sınıflaması, PICO klinik soru oluşturma yaklaşımı ve KDH bileşenleri.',
    title: 'Kanıta Dayalı Hemşirelik (KDH) Vize Sunumu: Joanna Briggs Enstitüsü (JBI) Kanıt Hiyerarşisi ve PICO Yaklaşımı',
    questionText:
      'Joanna Briggs Enstitüsü (JBI) Kanıt Düzeyi Sınıflamasına göre "Randomize Kontrollü Çalışmalarla (RKÇ) yapılmış sistematik incelemelerden ve meta-analizlerden elde edilen kanıtlar" ile "Kohort ya da olgu kontrollü (yarı deneysel) çalışmalardan elde edilen kanıtlar" sırasıyla hangi kanıt düzeyindedir? (Ayrıca PICO bileşenlerini rubrikten inceleyiniz).',
    options: [
      { id: 'a', text: 'Düzey V ve Düzey IV' },
      { id: 'b', text: 'Düzey I (RKÇ sistematik derlemeleri) ve Düzey III (Kohort / olgu kontrollü yarı deneysel çalışmalar)' },
      { id: 'c', text: 'Düzey II ve Düzey V' },
      { id: 'd', text: 'Düzey IV ve Düzey I' },
      { id: 'e', text: 'Düzey III ve Düzey II' }
    ],
    correctOptionId: 'b',
    explanation:
      'Kanıta Dayalı Hemşirelik Vize Sunumu (Slayt 9-11, 13-15, 24, 40-42): 1) **Joanna Briggs Enstitüsü (JBI) Kanıt Düzeyi Sınıflaması**: - **Düzey I**: RKÇ’lerle yapılmış sistematik incelemelerden elde edilen kanıtlar (En güçlü kanıt). - **Düzey II**: En az bir, iyi tasarlanmış RKÇ’den elde edilen kanıt. - **Düzey III**: Kohort ya da uygun şekilde eşleştirilmiş olgu kontrollü çalışmalardan elde edilen kanıtlar (yarı deneysel). - **Düzey IV**: İyi planlanmış deneysel olmayan (tanımlayıcı) çalışmalardan elde edilen kanıtlar. - **Düzey V**: Saygı duyulan otoritelerin görüşleri, uzman komite raporları. 2) **PICO Yaklaşımı (Slayt 40-41)**: - **P (Population/Patient)**: Hasta/Örneklem (Örn. İyileşmeyen yarası olan yetişkin hastalar) - **I (Intervention)**: Girişim/Uygulama (Örn. Bal emdirilmiş yara pansumanı) - **C (Comparison/Control)**: Karşılaştırma/Kontrol grubu (Örn. Geleneksel pansuman) - **O (Outcome)**: Sonuç (Örn. Basınç yarası iyileşme etkisi). 3) **KDH 3 Temel Bileşeni**: Eldeki en iyi araştırma kanıtı + Klinik uzmanlık + Hasta tercihleri/değerleri. 4) **KDU önündeki en önemli 3 engel**: Zaman eksikliği (aşırı iş yükü), istatistik terimlerini anlamama ve araştırma makalelerindeki jargon dili yeterince anlamama.',
    officialAnswer:
      'Doğru Seçenek: b) Düzey I ve Düzey III. JBI Sınıflaması: Düzey I: RKÇ sistematik derlemeleri; Düzey II: En az bir iyi tasarlanmış RKÇ; Düzey III: Kohort / olgu kontrollü (yarı deneysel) çalışmalar; Düzey IV: Tanımlayıcı (deneysel olmayan) çalışmalar; Düzey V: Uzman görüşü. PICO: P (Population/Hasta), I (Intervention/Girişim), C (Comparison/Karşılaştırma), O (Outcome/Sonuç).',
    rubricItems: [
      {
        id: 'gen-15-r1',
        criteria: 'JBI Kanıt Düzeyleri: Düzey I (RKÇ sistematik derleme), Düzey II (Tek RKÇ), Düzey III (Kohort/Yarı deneysel), Düzey IV (Tanımlayıcı), Düzey V (Uzman görüşü)',
        points: 2
      },
      {
        id: 'gen-15-r2',
        criteria: 'PICO Yaklaşımı: P (Population/Hasta), I (Intervention/Girişim), C (Comparison/Karşılaştırma), O (Outcome/Sonuç)',
        points: 2
      },
      {
        id: 'gen-15-r3',
        criteria: 'KDH 3 bileşeni (Araştırma kanıtı + Klinik uzmanlık + Hasta tercihleri) ve 3 engeli (Zaman eksikliği, istatistik ve jargon dili)',
        points: 1
      }
    ],
    keywords: ['JBI kanıt düzeyi', 'PICO', 'RKÇ', 'sistematik derleme', 'kanıta dayalı hemşirelik']
  },
  {
    id: 'gen-16',
    code: 'GEN-16',
    categoryId: 'genel_cerrahi',
    subCategory: 'Anesteziye Özgü Komplikasyonlar: Malign Hipertermi, Solunum Acilleri & Antidotlar',
    questionFormat: 'vaka_analizi',
    sourceType: 'vize_sunum',
    examSource: 'Vize Konusu: Ameliyathane, Anestezi Komplikasyonları ve PACU Bakımı',
    pdfPages: [9, 31],
    points: 8,
    caseContext:
      'Genel anestezi (Sevofluran ve Süksinilkolin) altında ameliyat edilen hastada intraoperatif dönemde açıklanamayan End-Tidal CO₂ (ETCO₂) artışı, çene (masseter) kasında sertlik, taşikardi ve hızla yükselen ateş saptanmıştır. Diğer yandan ayılma ünitesinde (PACU) ekstübasyon sonrası hastalarınızda üst hava yolu obstrüksiyonu ve ilaç etkisinin uzaması izlenmektedir.',
    title: 'Genel Anesteziye Özgü Komplikasyonlar: Malign Hipertermi, Erken Solunum Acilleri (Dil Geriye Kaçması, Laringospazm) ve Antidotlar',
    questionText:
      '1) Vakada gelişen Malign Hipertermi krizinin en erken belirtilerini, tetikleyici ajanlarını, spesifik antidotunu ve soğutma sınırını yazınız (4 pn).\n2) Genel anestezi sonrası PACU\'da en sık görülen solunum komplikasyonlarını (Dil geriye kaçması, Laringospazm, Bronkospazm) ve anestezi antidotlarını (Opioid, Benzodiazepin, Kas gevşetici) açıklayınız (4 pn).',
    options: [
      {
        id: 'a',
        text: 'Malign hiperterminin en erken bulgusu yüksek ateştir; antidotu Atropin\'dir ve soğutma 35°C\'ye kadar sürdürülür'
      },
      {
        id: 'b',
        text: 'En erken bulgu açıklanamayan ETCO₂ artışı, taşikardi ve masseter kas spazmıdır (ateş geç bulgudur); inhalasyon anestezikleri ve Süksinilkolin kesilir, spesifik antidot İV Dantrolen Sodyum (2.5 mg/kg) verilir, aktif soğutma 38.0°C\'de durdurulur; PACU\'da en sık hava yolu tıkanıklığı dilin geriye kaçmasıdır'
      },
      {
        id: 'c',
        text: 'Malign hipertermide antidot Nalokson\'dur; laringospazmda hastaya sedatif verilip bekletilir'
      },
      {
        id: 'd',
        text: 'Roküronyum antidotu Flumazenil, Midazolam antidotu Protamin sülfattır'
      },
      {
        id: 'e',
        text: 'Genel anestezi sonrası ajitasyon gelişen hastaya ilk girişim olarak yüksek doz morfin uygulanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Anesteziye Özgü Komplikasyonlar: 1) **Malign Hipertermi (MH)**: Uçucu inhalasyon anestezikleri (Sevofluran, İzofluran, Desfluran, Halotan) ve depolarizan kas gevşetici **Süksinilkolin** tetikler. İskelet kası sarkoplazmik retikulumundan kontrolsüz kalsiyum salınımı olur. **En erken bulgular**: Açıklanamayan **ETCO₂ artışı (hiperkapni)**, **Masseter (çene) kas spazmı / rijidite** ve **taşikardidir** (41–43°C ateş GEÇ bulgudur!). **Acil Yönetim**: Tetikleyici ajan derhal kesilir, %100 O₂ ile hiperventilasyon yapılır, spesifik antidot **İV Dantrolen Sodyum (2.5 mg/kg, steril distile su ile)** uygulanır; soğuk IV %0.9 NaCl ve buz paketleriyle aktif soğutma yapılır ancak hipotermiyi önlemek için **38.0°C\'de soğutma durdurulur**. 2) **PACU Solunum Acilleri**: En sık üst hava yolu obstrüksiyonu **dilin geriye kaçmasıdır** (horlama sesi → Head-tilt/Chin-lift veya Jaw-thrust manevrası + orofaringeal airway). **Laringospazm**: Tiz sesli inspiratuar stridor/sessiz göğüs → Sekresyon aspirasyonu + %100 O₂ ile pozitif basınç (CPAP/Ambu). **Bronkospazm**: Ekspiratuar wheezing → Salbutamol nebül + IV steroid. 3) **Anestezi Antidotları**: Opioid (Morfin/Fentanil) → **Nalokson**; Benzodiazepin (Midazolam) → **Flumazenil**; Non-depolarizan kas gevşetici (Roküronyum) → **Sugammadeks** veya **Neostigmin + Atropin**; Lokal anestezik toksisitesi (LAST) → **%20 İV Lipid Emülsiyonu**.',
    officialAnswer:
      '1) Malign Hipertermi: İnhalasyon anestezikleri ve Süksinilkolin tetikler. En erken bulgu: ETCO₂ artışı, masseter spazmı ve taşikardidir (yüksek ateş geç bulgudur). Girişim: Tetikleyici kesilir, %100 O₂ verilir, spesifik antidot İV Dantrolen Sodyum (2.5 mg/kg) uygulanır, 38°C\'ye kadar aktif soğutma yapılır.\n2) PACU Solunum Komplikasyonları: Dil geriye kaçması (en sık; Jaw-thrust + airway), Laringospazm (inspiratuar stridor; CPAP/%100 O₂), Bronkospazm (wheezing; bronkodilatör).\n3) Antidotlar: Opioid → Nalokson; Benzodiazepin → Flumazenil; Roküronyum → Sugammadeks / Neostigmin+Atropin; LAST → %20 Lipid Emülsiyonu.',
    rubricItems: [
      {
        id: 'gen-16-r1',
        criteria: 'Malign Hipertermi tetikleyicileri (İnhalasyon anestezikleri + Süksinilkolin) ve en erken bulguları (ETCO₂ artışı, masseter kas spazmı, taşikardi; ateşin geç bulgu olması)',
        points: 2
      },
      {
        id: 'gen-16-r2',
        criteria: 'Malign Hipertermi acil tedavisi: Spesifik antidot İV Dantrolen Sodyum (2.5 mg/kg, distile su ile), %100 O₂ ve aktif soğutmanın 38.0°C\'de durdurulması',
        points: 2
      },
      {
        id: 'gen-16-r3',
        criteria: 'PACU solunum komplikasyonları: Dil geriye kaçması (en sık; Jaw-thrust + airway), Laringospazm (inspiratuar stridor; pozitif basınçlı %100 O₂) ve Bronkospazm (wheezing)',
        points: 2
      },
      {
        id: 'gen-16-r4',
        criteria: 'Anestezi antidotları: Opioid (Nalokson), Benzodiazepin (Flumazenil), Kas gevşetici (Sugammadeks / Neostigmin+Atropin), Lokal anestezik toksisitesi (%20 İV Lipid)',
        points: 2
      }
    ],
    keywords: ['malign hipertermi', 'dantrolen', 'laringospazm', 'dil geriye kaçması', 'nalokson', 'sugammadeks', 'anestezi komplikasyonları']
  },
  {
    id: 'gen-17',
    code: 'GEN-17',
    categoryId: 'genel_cerrahi',
    subCategory: 'Spinal & Epidural Anestezi Komplikasyonları ve PACU Modifiye Aldrete Skoru',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Konusu: Rejyonel (Spinal/Epidural) Anestezi Komplikasyonları ve Ayılma Ünitesi',
    pdfPages: [9, 31],
    points: 7,
    caseContext:
      'Spinal anestezi altında ameliyat edilen 28 yaşındaki hastada ameliyat sırasında hipotansiyon ve bradikardi gelişmiş; post-op 2. günde ise ayağa kalktığında şiddetlenen, düz yattığında azalan zonklayıcı baş ağrısı başlamıştır.',
    title: 'Spinal ve Epidural (Rejyonel) Anesteziye Özgü Komplikasyonlar: Spinal Baş Ağrısı (PDPH), Hipotansiyon, Epidural Hematom ve Aldrete Skoru',
    questionText:
      '1) Spinal anestezi sonrası gelişen baş ağrısının (PDPH) nedenini, tipik özelliğini ve hemşirelik bakımını yazınız (2.5 pn).\n2) Spinal/epidural anestezinin diğer komplikasyonlarını (Hipotansiyon/Bradikardi, Total spinal blok, Glob vezikale, Epidural hematom ve Clexane 12 saat kuralı) açıklayınız (2.5 pn).\n3) Hastanın PACU\'dan servise taburculuğunda kullanılan Modifiye Aldrete Skorunun 5 parametresini ve hedef puanını yazınız (2 pn).',
    options: [
      {
        id: 'a',
        text: 'Spinal baş ağrısı yüksek tansiyona bağlıdır; hasta dik oturtulur ve sıvı kısıtlaması yapılır'
      },
      {
        id: 'b',
        text: 'Dura deliğinden BOS sızıntısına bağlıdır; ayağa kalkmakla artıp düz yatmakla azalır; düz yatak istirahati, bol oral/IV hidrasyon, kafein ve dirençli vakada Epidural Kan Yaması (Blood Patch) uygulanır; PACU çıkışı için Modifiye Aldrete Skoru (Aktivite, Solunum, Dolaşım, Bilinç, SpO₂) ≥ 9 puan olmalıdır'
      },
      {
        id: 'c',
        text: 'Epidural kateter Clexane yapıldıktan hemen 1 saat sonra çekilmelidir'
      },
      {
        id: 'd',
        text: 'Spinal anestezide sempatik blokaja bağlı hipertansiyon ve taşikardi gelişir'
      },
      {
        id: 'e',
        text: 'Modifiye Aldrete skoru 4 puan olan hasta güvenle klinik servise gönderilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Rejyonel (Spinal/Epidural) Anestezi Komplikasyonları: 1) **Post-Dural Ponksiyon Baş Ağrısı (PDPH / Spinal Baş Ağrısı)**: Dura materdeki iğne deliğinden BOS sızıntısı sonucu kafa içi basıncın düşmesiyle gelişir. **Tipik özelliği**: Oturmakla ve ayağa kalkmakla şiddetlenir, düz sırtüstü yatmakla azalır. **Bakımı**: Düz yatak istirahati, BOS üretimini artırmak için **bol oral ve IV sıvı (hidrasyon)**, kafeinli içecek/analjezikler ve dirençli vakada hastanın kendi kanıyla **Epidural Kan Yaması (Blood Patch)**. 2) **Sempatik Blokaj Hipotansiyonu ve Bradikardi**: Vazodilatasyon ve venöz göllenmeye bağlıdır → Öncesinde 500–1000 ml IV kristalloid yüklemesi (*preloading*), bacak elevasyonu, **Efedrin** (hipotansiyon için) ve **Atropin** (bradikardi için). 3) **Üriner Retansiyon (Glob Vezikale)**: Sakral parasempatik blokaja bağlıdır. 4) **Epidural Hematom**: Antikoagülan (Clexane) alan hastada son dozdan **en az 12 saat** geçmeden kateter çekilmez; şiddetli sırt ağrısı + bacaklarda motor güç kaybı + inkontinans varsa acil MR ve dekompresyon yapılır. 5) **Modifiye Aldrete Skoru**: **Aktivite, Solunum, Dolaşım, Bilinç ve Oksijen Satürasyonu (SpO₂)** (5 kriter × 2 puan = 10 puan; servis transferi için **≥ 9 puan** gerekir).',
    officialAnswer:
      '1) Spinal Baş Ağrısı (PDPH): BOS sızıntısına bağlıdır; ayağa kalkmakla şiddetlenir, düz yatmakla azalır. Bakım: Düz yatak istirahati, bol oral/IV sıvı (hidrasyon), kafein ve dirençli vakada Epidural Kan Yaması (Blood Patch).\n2) Diğer Komplikasyonlar: Sempatik blokaja bağlı hipotansiyon (IV sıvı + Efedrin) ve bradikardi (Atropin), Total spinal blok (apne), Glob vezikale ve Epidural hematom (Clexane\'dan en az 12 saat sonra kateter çekilir; sırt ağrısı ve parapleji izlenir).\n3) Modifiye Aldrete Skoru: Aktivite, Solunum, Dolaşım, Bilinç ve SpO₂ (5 parametre, maksimum 10 puan; çıkış için ≥ 9 puan).',
    rubricItems: [
      {
        id: 'gen-17-r1',
        criteria: 'Spinal Baş Ağrısı (PDPH): BOS sızıntısı nedeni, ayağa kalkmakla artıp düz yatmakla azalması, düz yatış + bol hidrasyon + kafein + Epidural Kan Yaması (Blood Patch)',
        points: 2.5
      },
      {
        id: 'gen-17-r2',
        criteria: 'Sempatik blokaja bağlı hipotansiyon (preloading sıvı + Efedrin) ve bradikardi (Atropin), Total spinal blok (apne) ve Glob vezikale',
        points: 1.5
      },
      {
        id: 'gen-17-r3',
        criteria: 'Epidural hematom belirtileri (şiddetli sırt ağrısı, alt ekstremite motor kayıp, inkontinans) ve Clexane son dozundan en az 12 saat sonra kateter çekilmesi kuralı',
        points: 1.5
      },
      {
        id: 'gen-17-r4',
        criteria: 'Modifiye Aldrete Skoru 5 parametresi (Aktivite, Solunum, Dolaşım, Bilinç, SpO₂) ve PACU taburculuk sınırı (≥ 9 puan)',
        points: 1.5
      }
    ],
    keywords: ['spinal baş ağrısı', 'epidural hematom', 'kan yaması', 'Aldrete skoru', 'sempatik blokaj', 'rejyonel anestezi']
  },
  {
    id: 'gen-18',
    code: 'GEN-18',
    categoryId: 'genel_cerrahi',
    subCategory: 'Postoperatif Komplikasyonların Zaman Çizelgesi (5W Kuralı) ve Vize Komplikasyonları',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Konuları Sentezi: Post-Op Ateş Nedenleri (5W) ve Vize Vakalarının Spesifik Komplikasyonları',
    pdfPages: [15, 24, 34, 42],
    points: 8,
    caseContext:
      'Cerrahi kliniğinde takip ettiğiniz hastalarda ameliyat sonrası farklı günlerde ateş ve sistemik komplikasyonlar gelişmektedir. Sınavda komplikasyonun geliştiği postoperatif güne göre ayırıcı tanı ve hemşirelik yönetimi sorulmaktadır.',
    title: 'Postoperatif Komplikasyonların Zaman Çizelgesi (5W Ateş Kuralı: Atelektazi, İYE, CAEA, DVT) ve Vize Vakalarının Spesifik Komplikasyonları',
    questionText:
      '1) Ameliyat sonrası ateş ve komplikasyon nedenlerini gelişim günlerine göre (5W Kuralı: İlk 24–48 saat, 48–72 saat, 3.–5. gün, 5.–10. gün ve > 7. gün) sırasıyla yazınız (5 pn).\n2) Göğüs cerrahisinde "Cilt Altı Amfizemi" ve "Tansiyon Pnömotoraks" ile Kalp cerrahisinde "Kardiyak Tamponad" bulgularını özetleyiniz (3 pn).',
    options: [
      {
        id: 'a',
        text: 'Ameliyat sonrası ilk 24–48 saatteki ateşin en sık nedeni yara yeri enfeksiyonudur; atelektazi 7. günde görülür'
      },
      {
        id: 'b',
        text: '1–2. gün (İlk 48 saat): Wind — Atelektazi/Pnömoni (en sık erken ateş nedeni); 2–3. gün: Water — İdrar yolu enfeksiyonu (ve ortopedide Yağ embolisi); 3–5. gün: Wound — Cerrahi alan (yara) enfeksiyonu; 5–10. gün: Walking — DVT/Pulmoner emboli ve Yara açılması (Dehissens/Eviserasyon); >7. gün: Wonder drugs — İlaç ateşi/Abse'
      },
      {
        id: 'c',
        text: 'Yara açılması (eviserasyon) her zaman ameliyatın ilk 2 saatinde gelişir'
      },
      {
        id: 'd',
        text: 'Tansiyon pnömotoraksta trakea etkilenen akciğer tarafına çekilir ve göğüs tüpü klemplenir'
      },
      {
        id: 'e',
        text: 'Kardiyak tamponadda mediasten tüpü drenajı saatte 500 ml\'ye çıkar ve CVP düşer'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Post-Op Komplikasyon Zaman Çizelgesi (5W Kuralı): 1) **İlk 24–48 Saat (1.–2. Gün) — WIND (Akciğer)**: Ameliyat sonrası ilk 48 saatteki ateşin en sık nedeni **Atelektazi**dir (derin solunum, öksürme ve triflo ile önlenir). 2) **48–72. Saat (2.–3. Gün) — WATER (Üriner)**: Foley katetere bağlı **İdrar Yolu Enfeksiyonu (İYE)** ve uzun kemik kırıklarında **Yağ Embolisi Sendromu (24–72. saat)**. 3) **3.–5. Gün — WOUND (Yara Yeri)**: **Cerrahi Alan Enfeksiyonu (CAEA)** ve anastomoz kaçağı. 4) **5.–10. Gün — WALKING (DVT/PE & Eviserasyon)**: **Derin Ven Trombozu (DVT) / Pulmoner Emboli** ve **Yara Açılması (Dehissens / Eviserasyon)**. 5) **> 7. Gün — WONDER DRUGS**: İlaç ateşi ve derin abse. Vize Özel Komplikasyonları: **Cilt altı amfizemi**: Boyun/göğüs cildinde "karda yürüme/çıtırtı" hissi (krepitasyon) → sınırları kalemle çizilerek izlenir. **Tansiyon pnömotoraks**: Göğüs tüpünün klemplenmesi/tıkanması sonucu trakeanın sağlam tarafa kayması, JVD ve şok → klemp derhal açılır. **Kardiyak Tamponad**: Mediasten tüpü drenajının aniden durması + **Beck Triadı** (Hipotansiyon + JVD/CVP artışı + Derinden gelen kalp sesleri).',
    officialAnswer:
      '1) 5W Post-Op Zaman Çizelgesi:\n- İlk 24–48 saat (1–2. gün): Wind (Akciğer) → Atelektazi (en sık erken ateş nedeni).\n- 48–72 saat (2–3. gün): Water (Su/Üriner) → Foley kateter ilişkili İYE (+ Ortopedide 24–72. saat Yağ Embolisi).\n- 3–5. gün: Wound (Yara) → Cerrahi Alan Enfeksiyonu (CAEA).\n- 5–10. gün: Walking (Venöz) → DVT / Pulmoner Emboli ve Yara Açılması (Dehissens/Eviserasyon).\n- > 7. gün: Wonder Drugs → İlaç ateşi / Derin abse.\n2) Spesifik Komplikasyonlar: Cilt altı amfizeminde ciltte krepitasyon (karda yürüme sesi) olur, sınırları kalemle çizilir; Tansiyon pnömotoraksta trakea sağlam tarafa kayar, klemp derhal açılır; Kardiyak tamponadda drenaj aniden durur ve Beck Triadı (Hipotansiyon, CVP/JVD artışı, derinden gelen kalp sesleri) görülür.',
    rubricItems: [
      {
        id: 'gen-18-r1',
        criteria: 'İlk 24–48 saat (1–2. gün - Wind): Atelektazi (en sık erken ateş nedeni) ve 48–72 saat (2–3. gün - Water): Foley kateter ilişkili İYE (+ Ortopedide Yağ Embolisi)',
        points: 2.5
      },
      {
        id: 'gen-18-r2',
        criteria: '3–5. gün (Wound): Cerrahi Alan (Yara Yeri) Enfeksiyonu ve 5–10. gün (Walking): DVT/Pulmoner Emboli ile Yara Açılması (Dehissens/Eviserasyon)',
        points: 2.5
      },
      {
        id: 'gen-18-r3',
        criteria: 'Göğüs cerrahisinde Cilt altı amfizemi (krepitasyon / sınırların kalemle çizilmesi) ve Tansiyon pnömotoraks (tüp klemplenmesi, trakea deviasyonu)',
        points: 1.5
      },
      {
        id: 'gen-18-r4',
        criteria: 'Kalp cerrahisinde Kardiyak Tamponad: Mediasten drenajının aniden durması ve Beck Triadı (Hipotansiyon + JVD/CVP artışı + Derinden gelen kalp sesleri)',
        points: 1.5
      }
    ],
    keywords: ['5W kuralı', 'postop ateş', 'atelektazi', 'cilt altı amfizemi', 'tansiyon pnömotoraks', 'kardiyak tamponad', 'postop komplikasyonlar']
  },
  {
    id: 'kard-10',
    code: 'KARD-10',
    categoryId: 'kardiyoloji',
    subCategory: 'CABG Vize Sunumu (Z.K. Vakası): Klasik Sınav Vaka Sorusu — Düşük EF (%25), Clexane Köprüleme & İlaç Yönetimi',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (CABG Vaka Sunumu - Sude): Z.K. Vakası Klasik Sınav Sorusu',
    pdfPages: [24, 57, 65],
    points: 10,
    caseContext:
      'Vize Vaka Senaryosu (Z.K.): 68 yaşında erkek hasta; DM, HT, KOAH ve Koroner Arter Hastalığı mevcuttur. EKO\'da Ejeksiyon Fraksiyonu (EF) %25 saptanmış ve 3 damar CABG uygulanmıştır. Hastanın kullandığı ilaçlar: Plavix (Klopidogrel), Clexane (Enoksaparin), Coraspin, Beloc (Metoprolol), Lasix (Furosemid), Aldactone (Spironolakton) ve Lantus/Humulin-R insülindir.',
    title: '[Vize Klasik Tahmini] CABG Vakası (Z.K.): Pre-Op Plavix/Clexane Köprüleme, Lasix-Aldactone Potasyum Dengesi ve Düşük EF (%25) Bakım Planı',
    questionText:
      '1) Hastanın kullandığı Plavix\'in ameliyat öncesi neden kesilip Clexane\'a geçildiğini (köprüleme) ve Clexane uygulama kurallarını açıklayınız (3 pn).\n2) Hastaya Lasix ve Aldactone\'un birlikte verilmesinin elektrolit (Potasyum) üzerindeki etkisini ve Beloc verirken dikkat edilecek yaşam bulgusu sınırlarını yazınız (3 pn).\n3) EF %25 olan bu hastada "Kardiyak Debide Azalma" tanısına yönelik 4 temel klasik hemşirelik girişimini yazınız (4 pn).',
    options: [
      {
        id: 'a',
        text: 'Plavix ameliyat sabahına kadar devam edilir; Lasix ve Aldactone birlikte hiperkalsemi yapar'
      },
      {
        id: 'b',
        text: 'Plavix cerrahi kanama riskini artırdığı için ameliyattan 5–7 gün önce kesilip yarı ömrü kısa olan DMAH (Clexane) ile köprüleme yapılır (son doz ameliyattan 12 saat önce); Lasix hipokalemi, Aldactone hiperkalemi yaptığı için serum K⁺ (4.0–4.5 mEq/L) dengelenir; Beloc öncesi nabız (>60/dk) ve TA kontrol edilir; düşük EF\'de saatlik AÇT/idrar (≥30 ml/saat), CVP, EKG ve sıvı kısıtlaması uygulanır'
      },
      {
        id: 'c',
        text: 'Clexane kas içine (İM) uygulanır ve enjeksiyon yeri kuvvetlice ovuşturulur'
      },
      {
        id: 'd',
        text: 'EF %25 olan hastaya postoperatif dönemde saatte 500 ml hızlı izotonik sıvı yüklemesi yapılır'
      },
      {
        id: 'e',
        text: 'Beloc hastanın KOAH\'ını düzeltmek için verilen bir bronkodilatördür'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'CABG Vize Sunumu Klasik Çözümü: 1) **Plavix → Clexane Köprüleme**: Plavix (Klopidogrel) trombositleri geri dönüşümsüz inhibe eder; ameliyatta masif kanamayı önlemek için **5–7 gün önce** kesilir, bu sürede koroner trombozu önlemek için yarı ömrü kısa olan **Clexane (Enoksaparin)** başlanır ve son doz ameliyattan **12 saat önce** verilir. Clexane göbek çevresinden (umbilikustan ≥ 5 cm uzakta) subkutan 90° açıyla, içindeki hava kabarcığı çıkarılmadan (hava kilidi) ve enjeksiyon sonrası **ovuşturulmadan** (ekimoz/hematom önlemek için) uygulanır. 2) **Lasix + Aldactone & Beloc**: Lasix (loop diüretik) potasyum kaybettirir (**hipokalemi** yapar), Aldactone ise potasyum tutucu diüretiktir (**hiperkalemi** yapar); ikisi birlikte verilerek kalp cerrahisinde aritmiye çok duyarlı olan **serum K⁺ düzeyi (4.0–4.5 mEq/L)** dengede tutulur. **Beloc (Metoprolol)**: Beta-blokerdir; uygulama öncesi **apikal nabız (< 50–60/dk ise verilmez)** ve **kan basıncı (sistolik < 90 mmHg ise verilmez)** ölçülür, ayrıca KOAH hastasında bronkospazm yönünden izlenir. 3) **EF %25 (Kardiyak Debide Azalma) Girişimleri**: Sürekli EKG/telemetri ve invaziv arteriyel TA izlemi, **CVP (4–10 cmH₂O)** ve **saatlik idrar (≥ 30 ml/saat)** takibi, pulmoner ödemi önlemek için kontrollü sıvı dengesi, Semi-Fowler pozisyonu ve miyokard oksijen tüketimini azaltacak şekilde kademeli aktivite.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Köprüleme ve Clexane (3 pn): Plavix ameliyat sırasındaki ciddi kanama riskini önlemek için ameliyattan 5–7 gün önce kesilir; hastada stent/koroner tıkanma riskini önlemek amacıyla kısa etkili DMAH (Clexane) ile köprüleme yapılır ve son doz ameliyattan 12 saat önce uygulanır. Clexane göbek çevresine subkutan, hava kilidi tekniğiyle ve ovuşturulmadan yapılır.\n2) İlaç İzlemi (3 pn): Lasix hipokalemi, Aldactone ise hiperkalemi yapar; birlikte kullanılması serum potasyumunu (hedef 4.0–4.5 mEq/L) dengeler ve ventriküler aritmileri önler. Beloc (Beta-bloker) verilmeden önce nabız (<60/dk ise hekime danışılır) ve kan basıncı kontrol edilir, KOAH öyküsü nedeniyle solunum sesleri (bronkospazm) izlenir.\n3) Kardiyak Debide Azalma Girişimleri (4 pn): (a) Sürekli EKG ritim ve ST-T izlemi, (b) Saatlik idrar çıkışı (≥ 30 ml/saat), AÇT ve CVP (4–10 cmH₂O) takibi, (c) EF %25 olduğu için hipervolemi/akciğer ödemini önlemek amacıyla IV sıvıların infüzyon pompasıyla kontrollü verilmesi ve bazal rallerin dinlenmesi, (d) Semi-Fowler pozisyonu, oksijen desteği ve inotrop/vazodilatatör tedavinin hemodinamik hedeflere göre titrasyonu.',
    rubricItems: [
      {
        id: 'kard-10-r1',
        criteria: 'Plavix\'in kanama riski nedeniyle ameliyattan 5–7 gün önce kesilip Clexane ile köprülenmesi (son doz ameliyattan 12 saat önce) ve Clexane subkutan uygulama kuralları (hava kilidi, ovuşturulmaması)',
        points: 3
      },
      {
        id: 'kard-10-r2',
        criteria: 'Lasix (hipokalemi) ve Aldactone (hiperkalemi) kombinasyonunun potasyum dengesini (4.0–4.5 mEq/L) koruma mantığı ve Beloc öncesi nabız (>60/dk) / TA / KOAH bronkospazm kontrolü',
        points: 3
      },
      {
        id: 'kard-10-r3',
        criteria: 'Düşük EF (%25) Kardiyak Debide Azalma girişimleri: Sürekli EKG/TA, CVP (4–10 cmH₂O), saatlik idrar (≥ 30 ml/saat), kontrollü sıvı/AÇT (akciğer ödemi izlemi) ve Semi-Fowler pozisyonu',
        points: 4
      }
    ],
    keywords: ['Z.K. vakası', 'CABG vize sunumu', 'Plavix Clexane köprüleme', 'Lasix Aldactone', 'EF %25', 'kardiyak debide azalma']
  },
  {
    id: 'kard-11',
    code: 'KARD-11',
    categoryId: 'kardiyoloji',
    subCategory: 'CABG Vize Sunumu (Z.K. Vakası): Klasik Sınav Sorusu — KPB Sistemik Etkileri, Greft Bakımı ve Taburculuk',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (CABG Vaka Sunumu - Sude): Z.K. Vakası Klasik Sınav Sorusu',
    pdfPages: [24, 57, 65],
    points: 8,
    caseContext:
      'Z.K. vakasında açık kalp cerrahisi sırasında Kardiyopulmoner Bypass (KPB / Kalp-Akciğer Makinesi) kullanılmış, sol internal mammarian arter (LİMA) ve sağ bacaktan safen ven grefti alınarak 3\'lü koroner bypass yapılmıştır.',
    title: '[Vize Klasik Tahmini] CABG Vakası: Kardiyopulmoner Bypass (KPB) Komplikasyonları, Safen Ven Bacak Bakımı ve Sternotomi Taburculuk Eğitimi',
    questionText:
      '1) Kardiyopulmoner Bypass (KPB) makinesinin ameliyat sonrası hastada yol açabileceği 4 fizyolojik değişikliği/komplikasyonu yazınız (3 pn).\n2) Safen ven grefti alınan bacakta "Periferik Doku Perfüzyonunda Bozulma" ve ödemi önlemek için yapılacak girişimleri yazınız (2.5 pn).\n3) Hastaya taburculukta sternum korunması, ilaçlar ve yaşam tarzı hakkında verilecek eğitim maddelerini yazınız (2.5 pn).',
    options: [
      {
        id: 'a',
        text: 'KPB sonrası trombosit sayısı yükselir ve hipertemi gelişir; safen ven alınan bacak sürekli aşağı sarkıtılır'
      },
      {
        id: 'b',
        text: 'KPB; sistemik inflamatuar yanıt (SIRS)/üçüncü boşluğa sıvı kaçışı, koagülopati/trombositopeni, hipotermi, elektrolit (K⁺) bozukluğu ve böbrek hipoperfüzyonu yapar; greft alınan bacak elevasyona alınır, varis çorabı giydirilir, bacak bacak üstüne atılmaz; sternum için 8–12 hafta >2–3 kg kaldırılmaz, sternal korse kullanılır ve göğüs yastıkla desteklenir'
      },
      {
        id: 'c',
        text: 'Taburculuk sonrası hasta hemen ertesi gün araba kullanabilir ve yüzüstü yatabilir'
      },
      {
        id: 'd',
        text: 'Safen ven alınan bacağın dolaşımını artırmak için dikiş hattına derin masaj uygulanır'
      },
      {
        id: 'e',
        text: 'Sublingual nitrogliserin (Dilaltı) ışık gören şeffaf plastik kutuda saklanmalı ve ayakta alınmalıdır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'CABG Vize Sunumu Klasik Çözümü: 1) **KPB (Kalp-Akciğer Makinesi) Etkileri**: Kanın yabancı yüzeylerle teması sonucu **SIRS ve kapiller geçirgenlik artışı (3. boşluğa sıvı kaçışı / ödem)**, trombosit yıkımı ve **heparin rebounduna bağlı kanama/koagülopati**, **hipotermi**, **elektrolit dengesizliği (hipokalemi/hiperkalemi)**, **renal hipoperfüzyon (oligüri)** ve **mikroemboli/deliryum (pompa sendromu)**. 2) **Safen Ven Bacak Bakımı**: Bacak otururken **elevasyona** alınır, **elastik bandaj/varis çorabı** kullanılır, **bacak bacak üstüne atılmaz**, diz altı yastık konulmaz, periferik nabızlar (dorsalis pedis/tibialis posterior), kapiller dolum, ısı ve insizyon hattı enfeksiyonu izlenir. 3) **Taburculuk Eğitimi**: Sternum kaynaşması için **8–12 hafta > 2–3 kg** ağırlık kaldırılmaz, **sternal korse/yelek** kullanılır, öksürürken göğüs küçük yastıkla desteklenir, yataktan kalkarken kollarla destek alınmaz, ilk 6–8 hafta araç kullanılmaz ve **sırtüstü** yatılır; diyabetik hastada kan şekeri (**HbA1c < %7, post-op KŞ < 180 mg/dL**) kontrolü sağlanır.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) KPB Sistemik Etkileri (3 pn): (a) Sistemik inflamatuar yanıt (SIRS) ve üçüncü boşluğa sıvı kaçışı (ödem), (b) Trombosit disfonksiyonu ve Heparin etkisine bağlı kanama/koagülopati, (c) Hipotermi ve titreme, (d) Potasyum başta olmak üzere elektrolit dengesizliği ve böbrek hipoperfüzyonu (oligüri).\n2) Safen Ven Greft Yeri Bakımı (2.5 pn): Greft alınan bacak otururken kalp seviyesinde/üzerinde elevasyona alınır, antiembolik çorap giydirilir, bacak bacak üstüne atması ve uzun süre ayakta hareketsiz kalması önlenir, ayak nabızları/ısısı/rengi ve kesi yeri enfeksiyon bulguları izlenir.\n3) Sternotomi ve Taburculuk Eğitimi (2.5 pn): 8–12 hafta boyunca 2–3 kg\'dan ağır yük kaldırmama, sternal korse kullanma, öksürürken göğsü yastıkla destekleme, sırtüstü yatma, yataktan kalkarken kollarına yüklenmeme, 6–8 hafta araba kullanmama, tuz/kolesterol kısıtlı diyet ve düzenli ilaç (Coraspin, Beloc, İnsülin) kullanımı.',
    rubricItems: [
      {
        id: 'kard-11-r1',
        criteria: 'Kardiyopulmoner Bypass (KPB) 4 sistemik etkisi: SIRS/3. boşluğa sıvı kaçışı, koagülopati/kanama, hipotermi, elektrolit (K⁺) bozukluğu ve renal hipoperfüzyon',
        points: 3
      },
      {
        id: 'kard-11-r2',
        criteria: 'Safen ven greft bacak bakımı: Bacak elevasyonu, antiembolik/elastik çorap, bacak bacak üstüne atmama, periferik nabız/ödem ve insizyon enfeksiyonu izlemi',
        points: 2.5
      },
      {
        id: 'kard-11-r3',
        criteria: 'Taburculuk eğitimi: 8–12 hafta >2–3 kg kaldırmama, sternal korse, öksürürken yastıkla destekleme, sırtüstü yatış, kollarla destek almama ve 6–8 hafta araç kullanmama',
        points: 2.5
      }
    ],
    keywords: ['KPB etkileri', 'safen ven bakımı', 'sternotomi eğitimi', 'CABG taburculuk', 'kalp akciğer makinesi']
  },
  {
    id: 'orto-08',
    code: 'ORTO-08',
    categoryId: 'ortopedi',
    subCategory: 'Kırık Cerrahisi Vize Sunumu (S.S. Vakası): Klasik Sınav Sorusu — Çoklu Travma 5 NANDA Bakım Planı',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (Kırık Cerrahisi Geçiren Hastanın Hemşirelik Bakımı): S.S. Vakası Klasik Sınav Sorusu',
    pdfPages: [34, 48],
    points: 10,
    caseContext:
      'Vize Vaka Senaryosu (S.S.): Yüksekten düşme sonucu acile getirilen hastada T8 vertebra kırığı, sağ ulna kırığı (atelle tespitli), sol kalkaneus kırığı (alçıda) ve bilateral pnömotoraks (göğüs tüpü takılı) mevcuttur. Hastaya Contramal (Tramadol), Arveles, Clexane, Duocid ve Parol uygulanmaktadır.',
    title: '[Vize Klasik Tahmini] Kırık Cerrahisi Vakası (S.S.): Çoklu Travmalı Hastada Öncelikli 5 Hemşirelik Tanısı ve Klasik Bakım Planı',
    questionText:
      'Bu vakada yer alan aşağıdaki 5 hemşirelik tanısı için saptanan verileri ve sınav kağıdına yazılacak spesifik hemşirelik girişimlerini açıklayınız:\n1) Akut Ağrı (2 pn)\n2) Periferik Nörovasküler Disfonksiyon Riski (2 pn)\n3) Fiziksel Mobilitede Bozulma (2 pn)\n4) Deri Bütünlüğünde Bozulma Riski (2 pn)\n5) Enfeksiyon Riski ve Düşme Riski (2 pn).',
    options: [
      {
        id: 'a',
        text: 'T8 vertebra kırığı olan hasta yatak içinde tek başına belini bükerek döndürülür ve alçılı bacak aşağı sarkıtılır'
      },
      {
        id: 'b',
        text: '1) Akut Ağrı: VAS/NRS izlemi, Contramal+Arveles multimodal analjezi ve elevasyon; 2) Nörovasküler Risk: Sağ kol atel ve sol bacak alçıda 6P + kapiller dolum (<2–3 sn) izlemi; 3) Mobilite: T8 kırığı için çelik balenli korse ve kütük çevirme (log-rolling), yatak içi ROM; 4) Deri Bütünlüğü: Braden ölçeği, 2 saatte bir pozisyon, alçı kenarlarının desteklenmesi; 5) Enfeksiyon & Düşme: Göğüs tüpü/kateter asepsisi, Duocid ve İtaki düşme önlemleri'
      },
      {
        id: 'c',
        text: 'Alçı içindeki kaşıntıyı gidermek için örgü şişi kullanılır ve göğüs tüpü hasta çevrilirken klemplenir'
      },
      {
        id: 'd',
        text: 'Contramal uygulanan hastada solunum sayısı 8/dk\'ya düşerse doz iki katına çıkarılır'
      },
      {
        id: 'e',
        text: 'Yaşlılığı olmayan travma hastalarında Braden ve İtaki ölçekleri değerlendirilmez'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Kırık Cerrahisi Vize Sunumu (S.S. Vakası) Klasik Bakım Planı: 1) **Akut Ağrı**: Kırıklar ve göğüs tüpüne bağlıdır → PQRST ve NRS (0–10) ile ağrı izlemi, istemlenen **Contramal (opioid — solunum depresyonu ve bulantı izlemi!) + Arveles (NSAİİ) + Parol** uygulanması, ekstremite elevasyonu ve solunum egzersizinden 30 dk önce analjezi. 2) **Periferik Nörovasküler Disfonksiyon Riski**: Sağ kol atel ve sol ayak alçısına bağlı kompartman sendromu riski → Saatlik **6P (Ağrı, Parestezi, Solukluk, Paralizi, Nabızsızlık, Soğukluk)** ve kapiller dolum (< 2–3 sn) kontrolü. 3) **Fiziksel Mobilitede Bozulma**: T8 vertebra, ulna ve kalkaneus kırığına bağlıdır → Omurga eksenini koruyarak **kütük çevirme (log-rolling)**, torakolomber korse kullanımı, sağlam ekstremitelere aktif/pasif ROM ve izometrik egzersizler, **Clexane** ile DVT profilaksisi. 4) **Deri Bütünlüğünde Bozulma Riski**: Hareketsizlik ve alçı/atel basısına bağlıdır → **Braden Bası Yarası Ölçeği** takibi, 2 saatte bir pozisyon değişimi, kemik çıkıntıları ve alçı kenarlarının pedlenmesi, çarşafların kuru-gergin tutulması. 5) **Enfeksiyon ve Düşme Riski**: Bilateral göğüs tüpü ve IV kateterler için cerrahi asepsi, WBC/CRP/ateş izlemi, **Duocid** antibiyotik tedavisi; **İtaki Düşme Riski Ölçeği** (≥ 5 yüksek risk), yatak kenarlıklarının kaldırılması ve çağrı zili.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Akut Ağrı (2 pn): Ağrı PQRST ve VAS/NRS ölçeğiyle değerlendirilir; Contramal (opioid) ve Arveles/Parol multimodal analjezisi uygulanır, egzersiz/mobilizasyon öncesi analjezi sağlanır, ödemi azaltmak için alçılı/atelli ekstremite elevasyona alınır.\n2) Periferik Nörovasküler Disfonksiyon Riski (2 pn): Sağ kol atel ve sol bacak alçıda saatlik 6P (pasif germeyle artan ağrı, parestezi, solukluk, paralizi, nabız, soğukluk) ve kapiller dolum (<2 sn) izlenir; kompartman sendromu gelişirse alçı gevşetilir ve ekstremite kalp seviyesine alınır.\n3) Fiziksel Mobilitede Bozulma (2 pn): T8 vertebra kırığı nedeniyle yatak içinde en az 2 kişiyle kütük çevirme (log-rolling) tekniği uygulanır, korse takılır, yatak içi ROM/izometrik egzersizler yaptırılır ve DVT için Clexane uygulanır.\n4) Deri Bütünlüğünde Bozulma Riski (2 pn): Braden ölçeği ile değerlendirilir, 2 saatte bir pozisyon verilir, yaş alçı avuç içiyle tutulur, alçı kenarlarının cildi kesmemesi için taçyaprak (petaling) uygulanır.\n5) Enfeksiyon ve Düşme Riski (2 pn): Göğüs tüpü giriş yerleri ve IV kateterler aseptik pansumanla izlenir, ateş/WBC/CRP takip edilir, Duocid uygulanır; İtaki ölçeği ile düşme riski izlenir ve yatak kenarlıkları yüksek tutulur.',
    rubricItems: [
      {
        id: 'orto-08-r1',
        criteria: 'Akut Ağrı: VAS/NRS değerlendirmesi, Contramal + Arveles + Parol multimodal analjezi, egzersiz öncesi analjezi ve ekstremite elevasyonu',
        points: 2
      },
      {
        id: 'orto-08-r2',
        criteria: 'Periferik Nörovasküler Disfonksiyon Riski: Atelli/alçılı ekstremitelerde 6P bulguları, kapiller dolum (<2–3 sn) ve kompartman sendromu izlemi',
        points: 2
      },
      {
        id: 'orto-08-r3',
        criteria: 'Fiziksel Mobilitede Bozulma: T8 vertebra kırığı için kütük çevirme (log-rolling), korse kullanımı, yatak içi ROM egzersizleri ve Clexane DVT profilaksisi',
        points: 2
      },
      {
        id: 'orto-08-r4',
        criteria: 'Deri Bütünlüğünde Bozulma Riski: Braden ölçeği, 2 saatte bir pozisyon, yaş alçının avuç içiyle tutulması ve alçı kenarlarının desteklenmesi',
        points: 2
      },
      {
        id: 'orto-08-r5',
        criteria: 'Enfeksiyon ve Düşme Riski: Göğüs tüpü/kateter asepsisi, ateş/WBC/CRP takibi, Duocid uygulaması ve İtaki düşme riski güvenlik önlemleri',
        points: 2
      }
    ],
    keywords: ['S.S. vakası', 'kırık cerrahisi vize sunumu', 'çoklu travma bakım planı', 'Contramal Arveles', 'T8 vertebra kırığı', 'Braden İtaki']
  },
  {
    id: 'orto-09',
    code: 'ORTO-09',
    categoryId: 'ortopedi',
    subCategory: 'Kırık Cerrahisi Vize Sunumu: Kırık İyileşmesini Etkileyen Faktörler, Traksiyon ve Alçı İlkeleri',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Kırık Cerrahisi Geçiren Hastanın Hemşirelik Bakımı',
    pdfPages: [34, 48],
    points: 8,
    caseContext:
      'Ortopedi kliniğinde kırık nedeniyle alçı, traksiyon ve internal/eksternal fiksasyon uygulanan hastaların kırık iyileşme süreçleri ve bakım ilkeleri değerlendirilmektedir.',
    title: '[Vize Klasik Tahmini] Kırık İyileşmesini Olumsuz Etkileyen Faktörler, Traksiyon Bakım Kuralları ve Geç Dönem Kaynama Komplikasyonları',
    questionText:
      '1) Kırık iyileşmesini olumsuz etkileyen (geciktiren) lokal ve sistemik faktörlerden 6 tanesini yazınız (3 pn).\n2) İskelet/cilt traksiyonu uygulanan hastada hemşirelik bakımının 4 altın kuralını yazınız (2.5 pn).\n3) Kırık sonrası geç dönemde görülen "Delayed Union", "Non-union", "Malunion" ve "Avasküler Nekroz (AVN)" kavramlarını açıklayınız (2.5 pn).',
    options: [
      {
        id: 'a',
        text: 'Sigara ve kortikosteroid kullanımı kırık iyileşmesini hızlandırır; traksiyon ağırlıkları yatak üstüne konulmalıdır'
      },
      {
        id: 'b',
        text: 'İleri yaş, sigara, DM, malnütrisyon (protein/C-D vit/kalsiyum eksikliği), kortikosteroid/NSAİİ kullanımı, enfeksiyon ve yetersiz immobilizasyon iyileşmeyi geciktirir; traksiyonda ağırlıklar serbest sallanmalı (yere değmemeli), karşıt çekiş korunmalı ve ipler makarada düzgün olmalıdır; Non-union kaynamama (psödoartroz), Malunion ise yanlış/açılı kaynamadır'
      },
      {
        id: 'c',
        text: 'Hasta çarşafı değiştirilirken traksiyon ağırlıkları hemşire tarafından çıkarılıp işlem bitince takılır'
      },
      {
        id: 'd',
        text: 'Malunion kırık bölgesinde enfeksiyon gelişmesi, Avasküler nekroz ise kırığın çok hızlı kaynamasıdır'
      },
      {
        id: 'e',
        text: 'Cilt traksiyonunda 25–30 kg ağırlık uygulanırken iskelet traksiyonunda en fazla 1 kg uygulanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Kırık Cerrahisi Sunumu Klasik Çözümü: 1) **Kırık İyileşmesini Olumsuz Etkileyen Faktörler**: **Sistemik**: İleri yaş, sigara (nikotin vazokonstriksiyon yapar), Diyabetes Mellitus, protein/kalsiyum/C ve D vitamini eksikliği, kortikosteroid ve yüksek doz NSAİİ kullanımı, anemi. **Lokal**: Kırık uçları arasına yumuşak doku girmesi, yetersiz immobilizasyon, açık/parçalı kırık, lokal enfeksiyon (osteomiyelit) ve yetersiz kanlanma. 2) **Traksiyon Bakım İlkeleri**: (a) **Ağırlıklar serbestçe havada asılı durmalı**, asla yere veya yatağa değmemeli, (b) Hekim istemi olmadan ağırlıklar **asla çıkarılmamalı/azaltılmamalı** (sürekli çekiş esastır), (c) İpler makara oluklarında düzgün ve düğümsüz olmalı, (d) Vücut ekseni çekiş hattıyla aynı hizada tutulmalı ve karşıt çekiş (counter-traction) korunmalı (ayak ucu yükseltilmiş yatakta hasta aşağı kaymamalı), (e) İskelet traksiyonunda çivi dibi enfeksiyonu ve 6P nörovasküler izlem yapılmalıdır. 3) **Kaynama Komplikasyonları**: **Delayed Union**: Kaynamanın beklenen sürede tamamlanamaması (gecikmesi). **Non-union**: Kaynamanın tamamen durması ve yalancı eklem (**psödoartroz**) gelişmesi. **Malunion**: Kırık uçlarının anatomik olmayan yanlış/açılı pozisyonda kaynaması. **Avasküler Nekroz (AVN)**: Özellikle femur başı kırıklarında kanlanmanın kesilerek kemik dokusunun ölmesi.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) İyileşmeyi Geciktiren Faktörler (3 pn): İleri yaş, sigara kullanımı, diyabet, yetersiz beslenme (protein, Ca, C ve D vitamini eksikliği), kortikosteroid kullanımı, kırık bölgesinde enfeksiyon, yetersiz immobilizasyon, kırık uçları arasına yumuşak doku girmesi ve bozuk kanlanma.\n2) Traksiyon Bakım İlkeleri (2.5 pn): (a) Ağırlıklar serbest sallanmalı ve yere değmemeli, (b) Hekim istemi olmadan ağırlıklar kesinlikle kaldırılmamalı, (c) Hasta çekiş ekseninde düz yatmalı ve karşıt çekiş korunmalı, (d) İpler sağlam/düğümsüz olmalı, topuk bası yarası ve 6P nörovasküler durum izlenmelidir.\n3) Geç Komplikasyonlar (2.5 pn): Delayed Union: Kaynama gecikmesi; Non-union: Kaynamama ve yalancı eklem (psödoartroz) oluşumu; Malunion: Yanlış/açılı kaynama (deformite); Avasküler Nekroz (AVN): Kemik başının kanlanamayıp nekroza gitmesi.',
    rubricItems: [
      {
        id: 'orto-09-r1',
        criteria: 'Kırık iyileşmesini geciktiren faktörler (En az 6 madde: İleri yaş, sigara, DM, malnütrisyon/Ca-D-C vit eksikliği, steroidler, enfeksiyon, yetersiz immobilizasyon)',
        points: 3
      },
      {
        id: 'orto-09-r2',
        criteria: 'Traksiyon bakımının 4 altın kuralı: Ağırlıkların serbest asılı olması (yere değmemesi), ağırlıkların çıkarılmaması, karşıt çekiş/vücut ekseninin korunması ve 6P/bası izlemi',
        points: 2.5
      },
      {
        id: 'orto-09-r3',
        criteria: 'Kaynama sorunları: Delayed Union (gecikme), Non-union (kaynamama/psödoartroz), Malunion (yanlış/açılı kaynama) ve Avasküler Nekroz (kemik kanlanma kaybı)',
        points: 2.5
      }
    ],
    keywords: ['kırık iyileşmesi', 'traksiyon bakımı', 'non-union', 'malunion', 'avasküler nekroz', 'ortopedi vize']
  },
  {
    id: 'gen-19',
    code: 'GEN-19',
    categoryId: 'genel_cerrahi',
    subCategory: 'Tiroidektomi Vize Sunumu (Ç.E. Vakası): Klasik Sınav Sorusu — Post-Op Bakım Planı ve Taburculuk',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (Örnek Vaka - Tiroidektomi): Ç.E. Vakası Klasik Sınav Sorusu',
    pdfPages: [4, 15, 39],
    points: 10,
    caseContext:
      'Vize Vaka Senaryosu (Ç.E.): Multinodüler guatr ve hipertiroidi tanısıyla ötiroid hale getirildikten sonra Total Tiroidektomi uygulanan hasta servise alınmıştır. Boyunda Jackson-Pratt (JP) vakumlu dreni mevcuttur ve taburculukta ömür boyu Levotiron (Levotiroksin) kullanacaktır.',
    title: '[Vize Klasik Tahmini] Tiroidektomi Vakası (Ç.E.): Hava Yolu Açıklığı, Kanama/Hematom, Boyun Pozisyonu, JP Dren ve Levotiron Eğitimi',
    questionText:
      '1) Tiroidektomi sonrası ilk 24 saatte "Etkisiz Hava Yolu Açıklığı Riski" ve "Kanama Riski" tanılarında yapılacak spesifik hemşirelik girişimlerini yazınız (4 pn).\n2) Hastanın boyun pozisyonu, dikiş hattının korunması, besmeye başlama ve JP dren takibi nasıl yapılmalıdır? (3 pn)\n3) Total tiroidektomi sonrası taburculukta Levotiron (Levotiroksin) kullanımı ve boyun ROM egzersizleri hakkında verilecek eğitimi yazınız (3 pn).',
    options: [
      {
        id: 'a',
        text: 'Tiroidektomi sonrası hasta düz yatırılır, boyun geriye doğru hiperekstansiyona getirilir ve Levotiron akşam tok karnına içilir'
      },
      {
        id: 'b',
        text: 'Baş 30–45° Semi-Fowler pozisyonuna alınır ve boyun yastıklarla desteklenerek fleksiyon/hiperekstansiyon önlenir; kanama için pansumanın yanı sıra boyun arkası/ense kontrol edilir; her 1–2 saatte hasta konuşturularak ses kısıklığı izlenir; yatak başında trakeostomi seti ve %10 Kalsiyum Glukonat bulundurulur; Levotiron her sabah kahvaltıdan 30–60 dk önce aç karnına alınır'
      },
      {
        id: 'c',
        text: 'Jackson-Pratt drenin vakum haznesi sürekli şişkin ve açık bırakılmalıdır'
      },
      {
        id: 'd',
        text: 'Ameliyat sonrası ilk gün hastaya sıcak ve sert gıdalar verilerek yutkunma refleksi güçlendirilir'
      },
      {
        id: 'e',
        text: 'Total tiroidektomi sonrası Levotiron sadece 1 hafta kullanılıp kesilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Tiroidektomi Vize Sunumu (Ç.E. Vakası) Klasik Çözümü: 1) **Hava Yolu ve Kanama Girişimleri**: Yatak başında **steril trakeostomi seti, oksijen, aspiratör ve IV %10 Kalsiyum Glukonat** hazır bulundurulur. Solunum hızı, derinliği ve **stridor** izlenir; rekürren laringeal sinir hasarını değerlendirmek için hasta **her 1–2 saatte bir kısa konuşturularak** ses tonu kontrol edilir (uzun konuşma vokal kord ödemini artırır). Kanama/hematom trakeaya bası yapabileceği için pansumanın üstü yanında **boyun arkası/ense ve yastık** sızıntı yönünden kontrol edilir, boyunda gerginlik ve sık yutkunma izlenir. 2) **Pozisyon, JP Dren ve Beslenme**: Ödemi ve venöz basıyı azaltmak için **Semi-Fowler (30–45°)** pozisyon verilir; dikiş hattının gerilmesini önlemek için boyun yastıklarla nötral pozisyonda desteklenir, **hiperekstansiyon ve ani baş hareketleri önlenir** (hasta kalkarken elleriyle başının arkasını destekler!). **JP Dren**: Haznesi sıkıştırılarak aktif negatif basınçta tutulur, saatlik drenaj miktarı/rengi kaydedilir. Oral alım başladığında önce **soğuk/oda ısısında sıvı ve yumuşak gıdalar** verilir. 3) **Levotiron ve Taburculuk Eğitimi**: Total tiroidektomi sonrası gelişen kalıcı hipotiroidi için **Levotiron (Levotiroksin)** ömür boyu, **her sabah kahvaltıdan 30–60 dakika önce aç karnına** bir bardak suyla alınmalıdır (demir ve kalsiyum ilaçlarıyla aynı anda içilmez, emilimini bozar!). Yara iyileştikten sonra boyun kontraktürünü önlemek için fleksiyon, ekstansiyon ve lateral rotasyon egzersizleri öğretilir.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Hava Yolu ve Kanama İzlemi (4 pn): Yatak başında steril trakeostomi seti, aspiratör, O₂ ve %10 Kalsiyum Glukonat bulundurulur. Stridor ve dispne izlenir; laringeal sinir kontrolü için hasta 1–2 saatte bir kısa konuşturularak ses kısıklığı değerlendirilir. Kanama yerçekimiyle arkaya sızabileceği için pansumanın yanı sıra boyun arkası/ense ve yutkunma hissi kontrol edilir.\n2) Pozisyon, Dren ve Beslenme (3 pn): Hastaya 30–45° Semi-Fowler pozisyonu verilir; kesi hattının gerilmesini önlemek için boyun yastıklarla desteklenir, hiperekstansiyon önlenir ve hasta kalkarken başını elleriyle destekler. JP drenin negatif vakumu korunur ve drenaj izlenir. İlk beslenmede soğuk/yumuşak sıvı gıdalar tercih edilir.\n3) Taburculuk ve Levotiron Eğitimi (3 pn): Levotiron ömür boyu her sabah kahvaltıdan 30–60 dk önce aç karnına alınmalı, kalsiyum/demir preperatlarıyla birlikte içilmemelidir; TSH takibi, hipotiroidi/hipokalsemi (uyuşma/kasılma) belirtileri ve yara iyileşmesi sonrası boyun ROM egzersizleri öğretilir.',
    rubricItems: [
      {
        id: 'gen-19-r1',
        criteria: 'Hava yolu ve kanama: Yatak başında trakeostomi seti/O₂/aspiratör/%10 Ca glukonat bulundurulması, 1–2 saatte bir ses tonu kontrolü ve boyun arkası/ense kanama sızıntısı izlemi',
        points: 4
      },
      {
        id: 'gen-19-r2',
        criteria: 'Pozisyon ve bakım: 30–45° Semi-Fowler, boyun hiperekstansiyonunun önlenmesi (kalkarken başın ellerle desteklenmesi), JP vakumlu dren izlemi ve soğuk/yumuşak diyet',
        points: 3
      },
      {
        id: 'gen-19-r3',
        criteria: 'Taburculuk: Levotiron\'un ömür boyu her sabah kahvaltıdan 30–60 dk önce aç karnına alınması (Ca/Fe ile alınmaması), hipokalsemi belirtileri ve boyun ROM egzersizleri',
        points: 3
      }
    ],
    keywords: ['Ç.E. vakası', 'tiroidektomi vize sunumu', 'Levotiron eğitimi', 'boyun arkası kanama', 'trakeostomi seti', 'Jackson-Pratt dren']
  },
  {
    id: 'gen-20',
    code: 'GEN-20',
    categoryId: 'genel_cerrahi',
    subCategory: 'Tiroidektomi Vize Sunumu (Ç.E. Vakası): Hipokalsemi (Tetani) vs Tiroid Fırtınası Klasik Karşılaştırma',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (Örnek Vaka - Tiroidektomi): Ç.E. Vakası Klasik Sınav Sorusu',
    pdfPages: [4, 15, 39],
    points: 8,
    caseContext:
      'Tiroidektomi sonrası hastada gelişebilecek endokrin ve metabolik acillerden "Akut Hipokalsemi (Tetani)" ile "Tiroid Fırtınası (Tirotoksik Kriz)" sınavda klasik karşılaştırma sorusu olarak sorulmaktadır.',
    title: '[Vize Klasik Tahmini] Tiroidektomi Sonrası "Akut Hipokalsemi (Tetani)" ile "Tiroid Fırtınası" Neden, Belirti ve Hemşirelik Yönetimi',
    questionText:
      '1) Tiroidektomi sonrası Hipokalsemi gelişme nedenini, en erken belirtisini, fizik muayene testlerini (Chvostek ve Trousseau) ve acil tedavisini yazınız (4 pn).\n2) Tiroid Fırtınası (Krizi) nedenini, klasik belirtilerini ve ateşi düşürürken neden Aspirin (ASA) kullanılmaması gerektiğini açıklayınız (4 pn).',
    options: [
      {
        id: 'a',
        text: 'Hipokalsemide yüksek ateş ve taşikardi görülür; tiroid fırtınasında ateş Aspirin ile düşürülür'
      },
      {
        id: 'b',
        text: 'Hipokalsemi paratiroid hasarına bağlıdır; en erken ağız/parmak uyuşması, Chvostek (yüz seğirmesi) ve Trousseau (ebe eli) görülür, tedavisi IV %10 Kalsiyum Glukonat\'tır; Tiroid fırtınası kana aşırı T3/T4 salınımıyla >39°C ateş, taşikardi (>140/dk) ve ajitasyon yapar; Aspirin tiroid hormonlarını proteinden ayırıp serbest T4\'ü artırdığı için kesinlikle verilmez (Parasetamol kullanılır)'
      },
      {
        id: 'c',
        text: 'Chvostek bulgusu bacağa tansiyon manşonu bağlanarak bakılır'
      },
      {
        id: 'd',
        text: 'Hipokalsemi tedavisinde hastaya hızlı IV potasyum klorür puşe edilir'
      },
      {
        id: 'e',
        text: 'Tiroid fırtınasını önlemek için hasta ameliyata hipertiroidik (yüksek T3-T4) dönemde alınmalıdır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Tiroidektomi Vize Sunumu Klasik Çözümü: 1) **Akut Hipokalsemi ve Tetani**: Paratiroid bezlerinin ameliyatta çıkarılması, hasarlanması veya ödemine bağlı PTH azalması sonucu post-op **24–72. saatte** gelişir. **En erken belirti**: Ağız çevresi (perioral) ve el-ayak parmak uçlarında uyuşma/karıncalanma (parestezi). **Fizik Muayene**: **Chvostek** (kulak önü fasiyal sinire vurulunca yüz/dudak kaslarında seğirme) ve **Trousseau** (tansiyon manşonu sistolik basıncın üzerinde 3 dk şişirilince karpal spazm / ebe eli). İleri tabloda laringospazm ve nöbet gelişir. **Tedavi**: Yavaş **IV %10 Kalsiyum Glukonat** (EKG izlemiyle, damar dışına kaçırmadan!). 2) **Tiroid Fırtınası**: Hasta ötiroid olmadan ameliyata alınırsa veya cerrahi manipülasyonla kana aşırı tiroid hormonu geçerse ilk 6–18 saatte gelişir. **Belirtiler**: Yüksek ateş (**> 39–41°C**), şiddetli taşikardi (**> 140/dk**), AF, ajitasyon, deliryum ve kalp yetmezliği. **Altın Sınav Notu**: Ateş düşürücü olarak **Parasetamol** ve soğuk uygulama kullanılır; **Aspirin (Salisilat) KESİNLİKLE VERİLMEZ**, çünkü Aspirin tiroid hormonlarını taşıyıcı proteinden (TBG) ayırarak **serbest T3/T4 düzeyini daha da artırır** ve krizi ağırlaştırır!',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Hipokalsemi (4 pn): Paratiroid bezlerinin hasarı/ödemine bağlı post-op 24–72. saatte gelişir. En erken belirtisi ağız çevresi ve parmak uçlarında uyuşma/karıncalanmadır. Chvostek (fasiyal sinir uyarısıyla yüz seğirmesi) ve Trousseau (tansiyon manşonuyla karpal spazm/ebe eli) pozitiftir. Acil tedavide EKG monitörizasyonu altında yavaş IV %10 Kalsiyum Glukonat uygulanır.\n2) Tiroid Fırtınası (4 pn): Ötiroid olmadan ameliyat edilme veya aşırı T3/T4 deşarjına bağlı yüksek ateş (>39°C), taşikardi (>140/dk), ajitasyon ve kalp yetmezliğidir. PTU, Lugol, Propranolol, O₂ ve soğutma uygulanır. Ateş için Parasetamol verilir; Aspirin serbest T3/T4 hormon düzeyini artırdığı için kesinlikle kontrendikedir.',
    rubricItems: [
      {
        id: 'gen-20-r1',
        criteria: 'Hipokalsemi nedeni (paratiroid hasarı/24–72. saat), en erken belirtisi (perioral ve parmak ucu parestezi/uyuşma) ve Chvostek / Trousseau bulgularının açıklanması',
        points: 2.5
      },
      {
        id: 'gen-20-r2',
        criteria: 'Hipokalsemi acil tedavisi: Yavaş IV %10 Kalsiyum Glukonat (EKG monitörizasyonu ve ekstravazasyon önlemi ile)',
        points: 1.5
      },
      {
        id: 'gen-20-r3',
        criteria: 'Tiroid fırtınası belirtileri (>39°C yüksek ateş, >140/dk taşikardi, ajitasyon/deliryum) ve tedavisi (PTU, Lugol, Beta-bloker, soğutma)',
        points: 2
      },
      {
        id: 'gen-20-r4',
        criteria: 'Tiroid fırtınasında ateş için neden Aspirin verilmeyeceğinin açıklanması (tiroid hormonlarını proteinden ayırıp serbest T3/T4\'ü artırması; Parasetamol tercih edilmesi)',
        points: 2
      }
    ],
    keywords: ['Chvostek Trousseau', 'tiroid fırtınası aspirin', 'hipokalsemi tetani', 'kalsiyum glukonat', 'tiroidektomi komplikasyonları']
  },
  {
    id: 'gen-21',
    code: 'GEN-21',
    categoryId: 'genel_cerrahi',
    subCategory: 'Göğüs Cerrahisi Vize Sunumu (A.G.S. Vakası): Klasik Sınav Sorusu — Solunum Tanıları ve KOAH/VATS Bakımı',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (Göğüs Cerrahisi Vaka Sunumu): A.G.S. Vakası Klasik Sınav Sorusu',
    pdfPages: [17, 42],
    points: 10,
    caseContext:
      'Vize Vaka Senaryosu (A.G.S.): 69 yaşında erkek hasta, KOAH ve 40 paket/yıl sigara öyküsü mevcut. Sol akciğerdeki nodül nedeniyle Sol VATS + Wedge Rezeksiyon uygulanmış ve 1 adet sualtı kapalı göğüs tüpü (450 cc seröhemorajik drenaj) ile servise alınmıştır. Hastaya Asist (NAC), Combivent/Foster inhaler, Parol, Contramal ve Clexane uygulanmaktadır.',
    title: '[Vize Klasik Tahmini] Göğüs Cerrahisi Vakası (A.G.S.): "Etkisiz Hava Yolu Temizliği", "Gaz Değişiminde Bozulma" ve KOAH\'lı Hastada VATS Bakım Planı',
    questionText:
      '1) KOAH öyküsü olan ve VATS + Wedge rezeksiyon geçiren A.G.S. vakasında "Etkisiz Hava Yolu Temizliği" ve "Gaz Değişiminde Bozulma" tanılarında uygulanacak 6 hemşirelik girişimini yazınız (6 pn).\n2) Bu hastada kullanılan Asist (N-Asetilsistein), İnhaler bronkodilatör/steroid ve Contramal\'ın kullanım amacını ve hemşirelik izlemini yazınız (4 pn).',
    options: [
      {
        id: 'a',
        text: 'KOAH hastasına dakikada 10 litre yüksek akımlı oksijen verilerek SpO₂ %100 yapılır ve öksürmesi engellenir'
      },
      {
        id: 'b',
        text: 'Baş 30–45° Semi-Fowler pozisyonuna alınır; KOAH hastasında CO₂ narkozunu önlemek için düşük akımlı kontrollü O₂ (hedef SpO₂ %88–92) verilir; egzersizden 30 dk önce analjezi sağlanıp kesi yeri yastıkla desteklenerek öksürme ve saat başı 10 kez triflo uygulanır; Asist mukolitiktir (bol su ile desteklenir), steroidli inhaler sonrası oral kandidiyazisi önlemek için ağız suyla çalkalanır'
      },
      {
        id: 'c',
        text: 'Steroidli inhaler kullanıldıktan hemen sonra ağız çalkalanmaz ve 2 saat su içilmez'
      },
      {
        id: 'd',
        text: 'Göğüs cerrahisi sonrası atelektaziyi önlemek için hasta 5 gün boyunca mutlak yatak istirahatine alınır'
      },
      {
        id: 'e',
        text: 'Asist (N-Asetilsistein) hastanın öksürük refleksini baskılamak için verilen santral etkili bir antitusiftir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Göğüs Cerrahisi Vize Sunumu (A.G.S. Vakası) Klasik Çözümü: 1) **Hava Yolu Temizliği ve Gaz Değişimi Girişimleri**: (a) Diyafram ekspansiyonunu artırmak için **Semi-Fowler / Fowler (30–45°)** pozisyon verilir, (b) **KOAH Altın Kuralı**: Kronik hiperkapnik KOAH hastasında yüksek akımlı $\text{O}_2$ hipoksik solunum dürtüsünü baskılayıp **$\text{CO}_2$ narkozuna (hiperkapnik koma)** yol açabileceği için **düşük akımlı (1–2 L/dk) kontrollü $\text{O}_2$** verilir ve hedef **$\text{SpO}_2$ %88–92** (normal bireyde $\ge$ %94) tutulur, (c) Ağrı nedeniyle yüzeyel solunumu önlemek için egzersizden **30 dk önce analjezik** yapılır, (d) Toraks kesi yeri ve göğüs tüpü giriş bölgesi küçük bir yastıkla/avuç içiyle desteklenerek (**splinting**) derin solunum ve etkili öksürme yaptırılır, (e) Uyanık olduğu her saat başı **10 kez insentif spirometre (triflo)** kullandırılır ve erken mobilizasyon sağlanır, (f) Akciğer sesleri, solunum hızı ve AKG ($\text{PaO}_2, \text{PaCO}_2, \text{pH}$) izlenir. 2) **İlaç Yönetimi**: **Asist (N-Asetilsistein)**: Mukolitiktir, balgamın viskozitesini azaltır; etkili olması için yeterli hidrasyon sağlanır. **Combivent/Foster İnhaler**: Bronkodilatör + İnhale kortikosteroiddir; önce bronkodilatör, 5 dk sonra steroid uygulanır ve **ağızda pamukçuk (oral kandidiyazis) ile ses kısıklığını önlemek için işlem sonrası ağız suyla çalkalanıp tükürülür**. **Contramal**: Zayıf opioiddir; solunum depresyonu (< 10–12/dk), sedasyon, bulantı ve konstipasyon izlenir.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Solunum ve Gaz Değişimi Girişimleri (6 pn): (a) Hastaya 30–45° Semi-Fowler pozisyonu verilir, (b) KOAH öyküsü nedeniyle CO₂ retansiyonunu önlemek için düşük akımlı kontrollü O₂ verilir (Hedef SpO₂: %88–92), (c) Solunum egzersizinden 30 dk önce analjezi sağlanır, (d) İnsizyon bölgesi yastıkla desteklenerek (splinting) derin nefes ve öksürme egzersizi yaptırılır, (e) Saat başı 10 kez insentif spirometre (triflo) kullandırılır ve hasta erken mobilize edilir, (f) Akciğer oskültasyonu, göğüs tüpü açıklığı ve arteriyel kan gazı izlenir.\n2) İlaç Yönetimi (4 pn): Asist (NAC) mukolitik olarak sekresyonları yumuşatır (bol hidrasyonla desteklenir). İnhaler kortikosteroid (Foster) kullanımından sonra oral kandidiyazis (pamukçuk) gelişimini önlemek için ağız mutlaka suyla çalkalanır. Contramal (Tramadol) ağrıyı keserek derin solunumu kolaylaştırır ancak solunum depresyonu (<12/dk) ve bulantı yönünden izlenir.',
    rubricItems: [
      {
        id: 'gen-21-r1',
        criteria: 'KOAH\'lı hastada kontrollü düşük akımlı oksijen tedavisi (CO₂ narkozunu önleme, hedef SpO₂ %88–92) ve Semi-Fowler (30–45°) pozisyonu',
        points: 3
      },
      {
        id: 'gen-21-r2',
        criteria: 'Egzersizden 30 dk önce pre-emptif analjezi, kesi yerini yastıkla destekleyerek (splinting) öksürme, saat başı 10 kez triflo ve erken mobilizasyon',
        points: 3
      },
      {
        id: 'gen-21-r3',
        criteria: 'Asist (mukolitik + hidrasyon), İnhaler steroid sonrası oral kandidiyazisi önlemek için ağzın suyla çalkalanması ve Contramal solunum depresyonu izlemi',
        points: 4
      }
    ],
    keywords: ['A.G.S. vakası', 'göğüs cerrahisi vize sunumu', 'VATS wedge rezeksiyon', 'KOAH SpO2 88-92', 'inhaler ağız çalkalama', 'Asist mukolitik']
  },
  {
    id: 'gen-22',
    code: 'GEN-22',
    categoryId: 'genel_cerrahi',
    subCategory: 'Göğüs Cerrahisi Vize Sunumu (A.G.S. Vakası): Göğüs Tüpü Çekim Kriterleri ve Omuz Egzersizleri',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu (Göğüs Cerrahisi Vaka Sunumu): A.G.S. Vakası Klasik Sınav Sorusu',
    pdfPages: [17, 42],
    points: 8,
    caseContext:
      'Sol VATS + Wedge rezeksiyon geçiren A.G.S. vakasında sualtı kapalı göğüs drenajı izlenmekte ve hastanın göğüs tüpünün çekilme (sonlandırılma) hazırlığı yapılmaktadır.',
    title: '[Vize Klasik Tahmini] Göğüs Tüpünün Çekilme Kriterleri, Çekim Sırasında Nefes Manevrası (Valsalva) ve Ameliyat Tarafı Kol/Omuz Egzersizleri',
    questionText:
      '1) Göğüs tüpünün çekilebilmesi (sonlandırılması) için gereken 4 klinik kriteri yazınız (3 pn).\n2) Göğüs tüpü çekilirken hastaya hangi solunum manevrası yaptırılır, neden vazelinli gazlı bez kullanılır ve çekim sonrası hangi komplikasyon izlenir? (3 pn).\n3) Torakotomi / VATS sonrası ameliyat tarafındaki omuzda donuk omuz (ankiloz) ve postür bozukluğunu önlemek için hangi egzersizler yaptırılır? (2 pn).',
    options: [
      {
        id: 'a',
        text: 'Göğüs tüpü çekilirken hastaya derin nefes alması söylenir ve kesi yeri açık bırakılır'
      },
      {
        id: 'b',
        text: 'Akciğerin tam ekspanse olması, son 24 saatte hava kaçağı olmaması ve seröz drenajın <100–150 ml/24 saat olması gerekir; tüp çekilirken plevraya hava girmemesi için derin inspiryum sonunda nefes tutturulur (Valsalva manevrası) ve hava geçirmez steril vazelinli gazlı bezle kapatılır; ameliyat tarafı kol/omuz ROM egzersizleri yaptırılır'
      },
      {
        id: 'c',
        text: 'Drenaj şişesinde sürekli hava kabarcığı varken göğüs tüpü hemen çekilir'
      },
      {
        id: 'd',
        text: 'Göğüs cerrahisi sonrası ameliyat edilen taraftaki kol 6 ay boyunca askıya alınarak hiç hareket ettirilmez'
      },
      {
        id: 'e',
        text: 'Göğüs tüpü çekiminden önce hastaya 24 saat NPO uygulanır ve genel anestezi verilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Göğüs Cerrahisi Vize Sunumu Klasik Çözümü: 1) **Göğüs Tüpü Çekim Kriterleri**: (a) Akciğerin fizik muayene ve akciğer grafisiyle **tam ekspanse** olduğunun doğrulanması, (b) Sualtı şişesinde en az 24 saattir **hava kaçağının (kabarcığın) olmaması** ve tidaling\'in durmuş olması, (c) Günlük drenaj miktarının **< 100–150 ml/24 saat** (veya < 50 ml/8 saat) ve seröz nitelikte olması, (d) Hastanın solunumunun stabil olması. 2) **Tüp Çekim İşlemi ve Valsalva Manevrası**: İşlemden 30 dk önce analjezik verilir. Tüp çekildiği anda atmosfer havasının plevral boşluğa kaçıp pnömotoraks yapmasını önlemek için hastaya **derin nefes alıp tutması veya ıkınması (Valsalva manevrası / ekspiryum sonu)** söylenir; tüp hızla çekilirken kesi yeri **steril vazelinli gazlı bezle** hava sızdırmayacak şekilde sıkıca kapatılır. Çekim sonrası kontrol PA akciğer grafisi çekilir ve rekürren pnömotoraks (dispne, $\text{SpO}_2$ düşüşü, cilt altı amfizemi) izlenir. 3) **Kol ve Omuz Egzersizleri**: Toraks kesisi ağrısı nedeniyle hasta ameliyat tarafındaki kolunu hareket ettirmekten kaçınırsa **donuk omuz (frozen shoulder / ankiloz)** ve skolyoz gelişir; bu nedenle post-op ilk günden itibaren ameliyat tarafı kol-omuz aktif/pasif ROM (abduksiyon, fleksiyon, saç tarama, duvar tırmanma) egzersizleri yaptırılır.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Göğüs Tüpü Çekim Kriterleri (3 pn): (a) Akciğer grafisinde akciğerin tam ekspanse olması, (b) Sualtı şişesinde hava kaçağının (kabarcığın) tamamen durmuş olması, (c) 24 saatlik seröz drenajın < 100–150 ml\'nin altına düşmesi, (d) Solunum seslerinin bilateral eşit duyulması.\n2) Tüp Çekim Tekniği (3 pn): İşlemden 30 dk önce analjezik yapılır. Tüp çekilirken plevral boşluğa dışarıdan hava girmesini önlemek için hastaya derin nefes alıp tutması / ıkınması (Valsalva manevrası) yaptırılır ve giriş yeri derhal hava geçirmez steril vazelinli gazlı bezle kapatılır. İşlem sonrası kontrol akciğer grafisi ve tekrar pnömotoraks bulguları izlenir.\n3) Omuz/Kol Egzersizleri (2 pn): Ameliyat tarafındaki omuzda hareket kısıtlılığı (donuk omuz/ankiloz) ve postür bozukluğunu önlemek için ilk günden itibaren omuz ve kol ROM egzersizleri yaptırılır.',
    rubricItems: [
      {
        id: 'gen-22-r1',
        criteria: 'Göğüs tüpü çekim kriterleri: Akciğerin tam ekspansiyonu, hava kaçağının olmaması ve 24 saatlik drenajın < 100–150 ml seröz olması',
        points: 3
      },
      {
        id: 'gen-22-r2',
        criteria: 'Çekim öncesi (30 dk) analjezi, çekim anında plevraya hava kaçışını önlemek için Valsalva manevrası (derin nefes alıp tutma/ıkınma), vazelinli gazlı bez ve kontrol akciğer grafisi',
        points: 3
      },
      {
        id: 'gen-22-r3',
        criteria: 'Ameliyat tarafındaki omuzda donuk omuz (ankiloz) ve postür bozukluğunu önlemek için erken dönem kol ve omuz ROM egzersizleri',
        points: 2
      }
    ],
    keywords: ['göğüs tüpü çekimi', 'Valsalva manevrası', 'vazelinli gazlı bez', 'donuk omuz egzersizi', 'VATS bakım']
  },
  {
    id: 'gen-23',
    code: 'GEN-23',
    categoryId: 'genel_cerrahi',
    subCategory: 'Ameliyathane Hemşireliği Vize Sunumu: Scrub vs Sirküle Hemşire, Sayım ve Çalışan Güvenliği',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Ameliyathane Hemşireliği ve Çalışan Güvenliği',
    pdfPages: [9, 31],
    points: 10,
    caseContext:
      'Ameliyathane Hemşireliği ve Çalışan Güvenliği vize sunumu: Steril (Scrub) ve Dolaşan (Sirküle) hemşirenin görev dağılımı, cerrahi sayım uyuşmazlığı yönetimi ve çalışan güvenliği riskleri.',
    title: '[Vize Klasik Tahmini] Ameliyathane Hemşireliği: Scrub vs. Sirküle Hemşire Görevleri, Cerrahi Sayım Uyuşmazlığı ve Çalışan Güvenliği (Cerrahi Duman, Radyasyon, Kesici-Delici)',
    questionText:
      '1) Steril (Scrub) hemşire ile Dolaşan (Sirküle) hemşirenin görevlerinden 3\'er tanesini karşılaştırmalı olarak yazınız (3 pn).\n2) Cerrahi sayım hangi 4 aşamada yapılır ve sayımda eksiklik (uyuşmazlık) çıkarsa sırasıyla ne yapılır? (3.5 pn)\n3) Ameliyathanede çalışan güvenliğini tehdit eden 4 temel risk faktörünü ve korunma önlemlerini (Cerrahi duman, Radyasyon, Kesici-delici yaralanma, Atık/Koter) yazınız (3.5 pn).',
    options: [
      {
        id: 'a',
        text: 'Sirküle hemşire steril giyinip cerraha alet verir; sayımda spanç eksik çıkarsa kesi hemen kapatılır'
      },
      {
        id: 'b',
        text: 'Scrub hemşire steril alanda cerrahi el yıkama/gömlek giyip aletleri verir ve örnekleri teslim eder; Sirküle hemşire steril olmayan alanda hasta kimliği/pozisyonu, koter nötr plağı, kayıt ve malzeme teminini yönetir; sayım 4 kez yapılır (eksiklikte cerrah uyarılır, kesi kapatılmaz, röntgen çekilir); cerrahi dumanda ULPA filtreli duman tahliye cihazı, radyasyonda kurşun önlük/tiroid koruyucu ve kesici aletlerde "Eller Serbest (Nötral Alan)" tekniği kullanılır'
      },
      {
        id: 'c',
        text: 'Cerrahi duman tamamen zararsız su buharıdır ve normal cerrahi maske %100 koruma sağlar'
      },
      {
        id: 'd',
        text: 'İğne batması yaralanmasında kanamanın durması için yara yeri çamaşır suyu ile yıkanır'
      },
      {
        id: 'e',
        text: 'Cerrahi sayım yalnızca ameliyat bittikten sonra hasta PACU\'ya gönderilirken 1 kez yapılır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Ameliyathane Vize Sunumu Klasik Çözümü: 1) **Scrub (Steril) vs. Sirküle (Dolaşan) Hemşire**: **Scrub Hemşire**: Cerrahi el yıkama yapar, steril gömlek/eldiven giyer, Mayo ve alet masasını hazırlar, cerrahi ekibe alet/sütür verir, steril alanı korur, doku örneklerini sirküle hemşireye teslim eder ve sayımı sirküle hemşireyle birlikte yapar. **Sirküle Hemşire**: Steril olmayan alanda çalışır; hasta kimlik/onam/taraf doğrulaması ve Güvenli Cerrahi Kontrol Listesini yönetir, hastaya pozisyon verir, **elektrocerrahi (koter) nötr topraklama plağını** yerleştirir, steril ekibin dış ihtiyaçlarını karşılar, doku/patoloji örneklerini etiketleyip kaydeder. 2) **Cerrahi Sayım (4 Aşama) ve Uyuşmazlık**: Sayım **Scrub + Sirküle hemşire tarafından birlikte ve yüksek sesle** 4 kez yapılır: *(1) Ameliyat başlamadan önce, (2) Boşluk içinde boşluk (uterus vb.) kapatılırken, (3) Fasya/periton kapatılmadan önce, (4) Cilt kapatılırken*. **Eksik çıkarsa**: Cerrah derhal bilgilendirilir (kesi kapatılması durdurulur!), tüm sayım tekrarlanır, yara içi ve ameliyathane zemini/çöpler aranır, bulunamazsa **intraoperatif röntgen (skopi)** çekilir ve olay raporlanır. 3) **Çalışan Güvenliği**: **Cerrahi Duman**: 1 g doku koterizasyonu = 6 sigara dumanı (HPV, benzen, formaldehit içerir) → **ULPA/HEPA filtreli duman tahliye sistemi** (kaynağa max 5 cm) ve N95 maske. **Radyasyon**: Kurşun önlük, tiroid koruyucu, dozimetre ve **1.5 metre mesafe (%88 azalma)**. **Kesici-Delici Yaralanma**: Çift eldiven, iğne kapağı kapatmama, **"Eller Serbest (Hands-free / Nötral Alan)"** tekniği; yaralanmada bol su ve sabunla yıkama, bildirim ve serolojik takip (**Hemen, 6. hafta, 12. hafta ve 6. ay**).',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) Görev Dağılımı (3 pn):\n- Scrub (Steril) Hemşire: Cerrahi el yıkama ve steril giyinme, steril alet masasını kurma, cerraha alet/spanç verme, steril alanı koruma ve Sirküle hemşireyle sayım yapma.\n- Sirküle (Dolaşan) Hemşire: Steril olmayan alanda hasta kimlik/onam/taraf kontrolü, cerrahi pozisyon ve koter nötr plağı yerleştirme, kayıt tutma, patoloji materyalini etiketleme ve dış malzeme temini.\n2) Cerrahi Sayım ve Uyuşmazlık (3.5 pn): 4 kez yapılır (Ameliyat öncesi, boşluk içinde boşluk kapatılırken, fasya/boşluk kapatılırken, cilt kapatılırken). Eksik çıkarsa: Cerraha hemen haber verilir, yara kapatılmaz, sayım tekrarlanır, saha ve atıklar aranır, bulunamazsa ameliyat masasında röntgen çekilir ve kayıt altına alınır.\n3) Çalışan Güvenliği (3.5 pn): (a) Cerrahi Duman (1 g doku = 6 sigara): Kaynağa 5 cm yakın ULPA filtreli duman tahliyesi ve N95 maske, (b) Radyasyon: Kurşun önlük, tiroid koruyucu, dozimetre ve kaynaktan 1.5 m uzaklaşma (%88 düşüş), (c) Kesici-delici yaralanma: Çift eldiven, Nötral Alan (eller serbest) tekniği ve yaralanma sonrası Hemen, 6. hf, 12. hf, 6. ay serolojik izlem.',
    rubricItems: [
      {
        id: 'gen-23-r1',
        criteria: 'Scrub (steril masa, alet verme, steril alan) ve Sirküle (kimlik/onam, pozisyon, koter plağı, kayıt/patoloji, dış temin) hemşire görevlerinin karşılaştırılması',
        points: 3
      },
      {
        id: 'gen-23-r2',
        criteria: 'Cerrahi sayımın 4 aşaması ve sayımda eksiklik/uyuşmazlık çıktığında yapılacaklar (cerrahı uyarma, yara/çöp arama, intraoperatif röntgen çekimi, raporlama)',
        points: 3.5
      },
      {
        id: 'gen-23-r3',
        criteria: 'Ameliyathane çalışan güvenliği: Cerrahi duman (1g=6 sigara, ULPA filtre), Radyasyon (kurşun önlük, 1.5 m = %88 azalma) ve Kesici-delici (Nötral alan, Hemen-6hf-12hf-6ay takip)',
        points: 3.5
      }
    ],
    keywords: ['scrub hemşire', 'sirküle hemşire', 'cerrahi sayım uyuşmazlığı', 'cerrahi duman', 'nötral alan', 'ameliyathane vize']
  },
  {
    id: 'gen-24',
    code: 'GEN-24',
    categoryId: 'genel_cerrahi',
    subCategory: 'Kanıta Dayalı Hemşirelik (KDH) Vize Sunumu: Klasik Sınav Sorusu — KDH Bileşenleri, Engeller ve PICO Uygulaması',
    questionFormat: 'klasik_rubrik',
    sourceType: 'vize_sunum',
    examSource: 'Vize Sunumu: Kanıta Dayalı Hemşirelik (KDH)',
    pdfPages: [29, 51, 62, 80],
    points: 8,
    caseContext:
      'Kanıta Dayalı Hemşirelik (KDH) vize sunumu: KDH tanımı, 3 temel bileşeni, klinik uygulama basamakları, uygulama önündeki engeller ve cerrahi hemşireliğinde PICO sorusu kurgulama.',
    title: '[Vize Klasik Tahmini] Kanıta Dayalı Hemşirelik (KDH): 3 Temel Bileşen, Uygulama Engelleri, 5 Basamaklı Süreç ve Cerrahi Vaka PICO Kurgulama',
    questionText:
      '1) Kanıta Dayalı Hemşireliğin (KDH) 3 temel bileşenini ve hemşirelerin kanıta dayalı uygulama yapmasının önündeki en önemli 3 engeli yazınız (3 pn).\n2) KDH uygulama sürecinin 5 basamağını sırasıyla yazınız (2.5 pn).\n3) Cerrahi kliniğinde "ameliyat sonrası hipotermi veya bası yarası" konulu örnek bir klinik soruyu PICO formatına (P, I, C, O) ayırarak yazınız (2.5 pn).',
    options: [
      {
        id: 'a',
        text: 'KDH yalnızca kıdemli hemşirelerin geleneksel alışkanlıklarına dayanır; hasta tercihleri dikkate alınmaz'
      },
      {
        id: 'b',
        text: 'KDH\'nin 3 bileşeni: En iyi bilimsel araştırma kanıtı + Klinik uzmanlık/deneyim + Hasta tercihleri ve değerleridir; 3 temel engel: Zaman eksikliği (iş yükü), istatistik terimlerini anlamama ve makale jargon dilini anlamamadır; PICO: P (Hasta/Problem), I (Girişim), C (Karşılaştırma), O (Sonuç)'
      },
      {
        id: 'c',
        text: 'PICO formülünde P harfi maliyet analizini, O harfi ise ameliyathane odasını ifade eder'
      },
      {
        id: 'd',
        text: 'JBI kanıt piramidinde en güçlü kanıt düzeyi (Düzey I) uzman görüşü ve vaka takdimidir'
      },
      {
        id: 'e',
        text: 'Kanıta dayalı uygulamada literatür taraması yapıldıktan sonra kanıtların eleştirel değerlendirilmesine gerek yoktur'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Kanıta Dayalı Hemşirelik (KDH) Vize Sunumu Klasik Çözümü: 1) **KDH 3 Temel Bileşeni**: **(a) Eldeki en iyi bilimsel araştırma kanıtı**, **(b) Hemşirenin klinik uzmanlığı ve deneyimi**, **(c) Hastanın tercihleri, değerleri ve beklentileri**. **KDH Önündeki En Önemli 3 Engel (Sunum Slayt 24)**: (1) Zaman eksikliği ve aşırı iş yükü, (2) Araştırmalardaki **istatistiksel terimleri/analizleri anlamama**, (3) Makalelerdeki **akademik jargon dili** yeterince anlamama ve kurumsal destek/yetki eksikliği. 2) **KDH 5 Uygulama Basamağı**: **1. Basamak**: Cevaplanabilir klinik sorunun (**PICO**) oluşturulması $\rightarrow$ **2. Basamak**: En iyi araştırma kanıtlarına ulaşmak için sistematik literatür taraması $\rightarrow$ **3. Basamak**: Ulaşılan kanıtların geçerlilik, güvenilirlik ve uygulanabilirlik açısından **eleştirel değerlendirilmesi** $\rightarrow$ **4. Basamak**: Kanıtların klinik uzmanlık ve hasta tercihleriyle birleştirilerek **uygulamaya aktarılması** $\rightarrow$ **5. Basamak**: Uygulama sonuçlarının ve etkinliğinin **değerlendirilmesi**. 3) **Örnek Cerrahi PICO Kurgusu**: *Soru: "Abdominal cerrahi geçiren yetişkin hastalarda (P), aktif sıcak hava üflemeli ısıtma battaniyesi kullanımı (I), standart pamuklu battaniye kullanımına göre (C), postoperatif hipotermi ve titreme sıklığını azaltmada (O) daha etkili midir?"*',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI:\n1) KDH 3 Bileşeni ve 3 Engeli (3 pn):\n- 3 Bileşen: (1) En iyi bilimsel araştırma kanıtı, (2) Klinik uzmanlık/deneyim, (3) Hasta tercihleri ve değerleri.\n- 3 Engel: (1) Zaman eksikliği / iş yükü fazlalığı, (2) İstatistik terimlerini anlamakta güçlük, (3) Araştırma makalelerindeki jargon dili anlamama ve kurumsal yetki yetersizliği.\n2) KDH 5 Basamağı (2.5 pn): 1) PICO formatında klinik soru sorma, 2) En iyi kanıtları literatürde tarama, 3) Kanıtları eleştirel değerlendirme, 4) Kanıtı klinik deneyim ve hasta tercihiyle bütünleştirip uygulama, 5) Sonuçları değerlendirme.\n3) Örnek Cerrahi PICO (2.5 pn):\n- P (Patient/Hasta): Abdominal cerrahi geçiren yetişkin hastalar (veya iyileşmeyen bası yarası olan hastalar)\n- I (Intervention/Girişim): Aktif sıcak hava üflemeli ısıtma (veya bal emdirilmiş yara pansumanı)\n- C (Comparison/Karşılaştırma): Standart battaniye (veya geleneksel gazlı bez pansumanı)\n- O (Outcome/Sonuç): Postoperatif normoterminin korunması / yara iyileşme süresi.',
    rubricItems: [
      {
        id: 'gen-24-r1',
        criteria: 'KDH 3 temel bileşeni (En iyi araştırma kanıtı + Klinik uzmanlık + Hasta tercihleri) ve 3 uygulama engeli (Zaman eksikliği, istatistik terimlerini ve makale jargonunu anlamama)',
        points: 3
      },
      {
        id: 'gen-24-r2',
        criteria: 'KDH sürecinin 5 basamağı: 1) PICO sorusu oluşturma, 2) Literatür taraması, 3) Kanıtların eleştirel değerlendirilmesi, 4) Klinik uygulamaya entegrasyon, 5) Sonuçların değerlendirilmesi',
        points: 2.5
      },
      {
        id: 'gen-24-r3',
        criteria: 'Cerrahi bir konunun P (Hasta), I (Girişim), C (Karşılaştırma) ve O (Sonuç) bileşenlerine doğru ayrıştırılarak örnek PICO sorusu yazılması',
        points: 2.5
      }
    ],
    keywords: ['KDH 3 bileşeni', 'KDH engelleri', 'PICO örneği', 'kanıta dayalı hemşirelik basamakları', 'JBI kanıt']
  },

  // ============================================================================
  // FİNAL SUNUMU: AMPUTASYON GEÇİREN HASTANIN HEMŞİRELİK BAKIMI (HASTA O.K. · 4 SORU)
  // ============================================================================
  {
    id: 'fnl-amp-01',
    code: 'FNL-AMP-01',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (Amputasyon — Hasta O.K.): Akut İskemi 6P, MESS=9, ABI/TcPO2 ve Pre-Op Güvenlik',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu: Amputasyon Geçiren Hastanın Hemşirelik Bakımı (Hasta O.K. · s. 4–46)',
    pdfPages: [4, 20, 27, 32, 40],
    points: 10,
    caseContext:
      'Hasta O.K. (23/E, orman kesim işçisi, 1–1.5 paket/gün sigara), Ateşli Silah Yaralanması (ASY — Adli Vaka) ile sol popliteal arter yaralanması ve sağ distal femur kırığı sonrası yatmıştır. Bypass ve Fogarty trombektomiye rağmen >6 saat sıcak iskemi sonrası sol ayakta geri dönüşümsüz nekroz gelişmiş, MESS skoru 9, Beck Anksiyete skoru 26 puan, INR 5.41 / aPTT >180 sn ölçülmüştür. Ameliyat günü 18. gündeki Sağ Juguler SVK çekilerek sol diz altı amputasyona alınmıştır.',
    title: '[Final Klasik Tahmini] Akut Arteriyel İskemi 6P, MESS Skoru (9 Puan), ABI/TcPO2 Eşik Değerleri ve Pre-Op Heparin / SVK Güvenlik Kararları',
    questionText:
      '1) İskelet kasının kritik sıcak iskemi süresini, akut iskeminin 6P bulgusunu ve Hasta O.K.’de MESS skorunun 9 puan olmasının klinik anlamını açıklayınız (3.5 pn).\n2) Amputasyon riskini ve seviyesini belirlemede kullanılan ABI ve TcPO2 eşik değerlerini yazınız (2.5 pn).\n3) Hasta O.K.’de ameliyattan 1 gün önce İV Heparin’in kesilme ve ameliyat sabahı 18. gündeki Sağ Juguler SVK’nın çekilme gerekçelerini + Beck Anksiyete (26 puan) yaklaşımını yazınız (4 pn).',
    options: [
      {
        id: 'a',
        text: 'İskelet kası sıcak iskemiyi 24 saat tolere eder; MESS ≥7 dokunun kesin kurtarılacağını gösterir ve İV Heparin INR 5.41 iken devam edilir'
      },
      {
        id: 'b',
        text: 'Sıcak iskemi toleransı en fazla 4–6 saattir; 6P: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia; MESS 7–12 (O.K.: 9) amputasyon gereksinimini gösterir; ABI <0.50 yüksek amputasyon riski, TcPO2 ≥40 mmHg iyileşme/seviye kriteridir; İV Heparin aPTT >180 sn / INR 5.41 nedeniyle masif kanamayı önlemek için, 18. gündeki SVK ise Kİ-KDE ve santral venöz trombozu önlemek için çekilmiştir'
      },
      {
        id: 'c',
        text: 'ABI normal değeri <0.40 olup TcPO2 <10 mmHg olması yara iyileşmesinin mükemmel olduğunu gösterir'
      },
      {
        id: 'd',
        text: 'Beck Anksiyete Ölçeği 26 puan hafif anksiyetedir; pre-op dönemde şiddetli fantom ağrısı tipik olarak görülür'
      },
      {
        id: 'e',
        text: 'Ameliyat sabahı cerrahi alan mutlaka jiletle tıraş edilir ve profilaktik Cezol kesi kapatıldıktan 6 saat sonra verilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Amputasyon Final Vaka Sunumu (s. 6–46): 1) İskelet kası sıcak iskemiyi en fazla **4–6 saat** tolere eder; >6 saatte mikrodolaşım bozulur. **6P Bulgusu**: Pain, Pallor (sarkıtınca koyu kırmızı-mor *Rubor*), Pulselessness, Paresthesia, Paralysis, Poikilothermia. **MESS Skoru (Hasta O.K. = 9 puan)**: Yüksek enerjili ASY + femur kırığı (3) + >6 saat nabızsız/nekrotik iskemi (3×2=6) + Şok yok (0) + Yaş <30 (0) = 9 puan (**7–12 puan: Amputasyon cerrahisi gereksinimi!**). 2) **ABI (Ankle-Brachial Index)** normali `0.91–1.30`; **`ABI < 0.50`** ciddi tıkanıklık ve yüksek amputasyon riskidir. Düzey belirleme için **`TcPO2 ≥ 40 mmHg`** olmalıdır. 3) 01.10’da `aPTT >180 sn, PT >120 sn, INR 5.41` nedeniyle masif kanama riski için İV Heparin kesildi; 02.10’da 18. gündeki Sağ Juguler SVK **Kİ-KDE (Kateter İlişkili Kan Dolaşımı Enfeksiyonu) ve santral venöz tromboz** riskini önlemek için çekildi; **BAI 26 puan = Şiddetli Anksiyete** (psikososyal/spiritüel destek [Cici vd., 2025] + aile bilgilendirmesi [Durmaz Edeer vd., 2026]). (Not: Pre-op dönemde fantom ağrı YOKTUR!).',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Sıcak İskemi, 6P ve MESS (3.5 pn):\n- İskelet kasının kritik sıcak iskemi süresi en fazla 4–6 saattir.\n- 6P: Pain (dinlenmekle geçmeyen ağrı), Pallor (elevasyonda soluk/sarkıtınca rubor), Pulselessness (nabızsızlık), Paresthesia, Paralysis, Poikilothermia (soğukluk).\n- MESS = 9 puan (İskelet 3 + >6s İskemi 6 + Şok 0 + Yaş 0): 7–12 arası puan AMPUTASYON CERRAHİSİ GEREKSİNİMİNİ gösterir.\n2) ABI ve TcPO2 Kriterleri (2.5 pn):\n- ABI normal: 0.91–1.30; ABI < 0.50 ciddi tıkanıklık ve yüksek amputasyon riskidir.\n- Amputasyon seviyesinde yara iyileşmesi için TcPO2 ≥ 40 mmHg olmalıdır (ayrıca demarkasyon hattı, Doppler, kasın aktif kanaması/kasılması, Hgb ve Albümin değerlendirilir).\n3) Pre-Op Güvenlik Kararları ve Anksiyete (4 pn):\n- İV Heparin: aPTT >180 sn, PT >120 sn, INR 5.41 ile masif kanama riski nedeniyle 1 gün önce kesildi.\n- Sağ Juguler SVK (18. gün): Kalış süresi uzaması, hemodinamik stabilite nedeniyle Kİ-KDE ve santral venöz trombozu önlemek için çekildi, 18G periferik İV açıldı (Cezol kesiden 60 dk önce, tıraş yok, B Rh+ ES hazır).\n- BAI 26 Puan (Şiddetli Anksiyete): Terapötik iletişim, psikososyal/spiritüel destek (Cici vd., 2025) ve ailenin bilgilendirilmesi (Durmaz Edeer vd., 2026); pre-op fantom ağrı olmadığı bilinir.',
    rubricItems: [
      {
        id: 'fnl-amp-01-r1',
        criteria: 'Kritik sıcak iskemi süresi (4–6 saat) ve akut iskeminin 6P bulgusunun tam yazılması',
        points: 2
      },
      {
        id: 'fnl-amp-01-r2',
        criteria: 'MESS skorunun 9 puan olmasının (7–12 aralığı = amputasyon gereksinimi) açıklanması',
        points: 1.5
      },
      {
        id: 'fnl-amp-01-r3',
        criteria: 'ABI < 0.50 (normal 0.91–1.30) yüksek amputasyon riski ve TcPO2 ≥ 40 mmHg seviye belirleme kriteri',
        points: 2.5
      },
      {
        id: 'fnl-amp-01-r4',
        criteria: 'İV Heparin’in INR 5.41 / aPTT >180 sn nedeniyle kesilmesi ve 18. gündeki SVK’nın Kİ-KDE + tromboz riskini önlemek için çekilmesi',
        points: 2.5
      },
      {
        id: 'fnl-amp-01-r5',
        criteria: 'Beck Anksiyete Ölçeği 26 puan (Şiddetli Anksiyete) yaklaşımı: Psikososyal/spiritüel destek + aile bilgilendirmesi',
        points: 1.5
      }
    ],
    keywords: ['amputasyon', 'MESS skoru', '6P', 'ABI', 'TcPO2', 'sıcak iskemi', 'Kİ-KDE', 'Beck Anksiyete']
  },
  {
    id: 'fnl-amp-02',
    code: 'FNL-AMP-02',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (Amputasyon — Hasta O.K.): Transtibial 15 cm, Kapalı vs. Açık Amputasyon, 48 Saat Yastık & Prone Kuralı',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu: Amputasyon Geçiren Hastanın Hemşirelik Bakımı (Hasta O.K. · s. 43–64)',
    pdfPages: [43, 48, 55, 61, 63],
    points: 10,
    caseContext:
      'Hasta O.K.’ye LMA anestezi altında diz ekleminden 15 cm distalden balık ağzı kesi ve Gigli teli kullanılarak posterior fleple Sol Diz Altı (Transtibial) Kapalı Amputasyon yapılmıştır. Post-op 0. günde yatak başında cerrahi turnike hazır bulundurulmuş, güdük hafif eleve edilmiş, 2. günde (48. saat) yastık kaldırılmış ve 3–4. günde yüzüstü (prone) pozisyonlamaya geçilmiştir.',
    title: '[Final Klasik Tahmini] Transtibial Amputasyon Düzeyi, Kapalı (Flep) vs. Açık (Giyotin) Farkı, Yatak Başı Turnike, 48 Saat Yastık Kuralı ve DEÜ NVT Sıklığı',
    questionText:
      '1) Diz altı (Transtibial) amputasyonun ideal seviyesini, neden avantajlı olduğunu ve Kapalı (Flep) ile Açık (Giyotin) amputasyon arasındaki farkı yazınız (3 pn).\n2) Post-op dönemde yatak başında neden cerrahi turnike bulundurulur? Güdük altındaki yastık neden SADECE ilk 24–48 saat kullanılır ve 48. saatte kesinlikle kaldırılır? 3–4. günden sonra hangi pozisyon ne sıklıkla verilir? (4 pn).\n3) DEÜ Hastanesi Post-Op NVT (Nörovasküler Takip) sıklığı protokolünü (Önal, Bilik vd., 2015) yazınız (3 pn).',
    options: [
      {
        id: 'a',
        text: 'Güdük altındaki yastık taburculuğa kadar 14 gün tutulur ve hasta kesinlikle yüzüstü yatırılmaz'
      },
      {
        id: 'b',
        text: 'İdeal transtibial seviye diz ekleminin ~15 cm distalidir (diz korunduğu için protez uyumu yüksektir); Kapalı (Flep) enfeksiyonsuz vakada primer sütür, Açık (Giyotin) enfekte vakada drenaj içindir; yatak başı turnike acil arteriyel kanama içindir; güdük altı yastık kalça/diz fleksiyon kontraktürünü önlemek için 48. saatte kaldırılır ve 3–4. günde günde 2–3 kez 20–30 dk yüzüstü (prone) yatırılır; DEÜ NVT: İlk 4s saatte 1, sonraki 4s 2s’te 1, kalan 16s 4s’te 1, sonra 12s’te 1 (5. gün son)'
      },
      {
        id: 'c',
        text: 'Açık (Giyotin) amputasyon enfeksiyon olmayan temiz vakalarda primer sütürle kapatılan tekniktir'
      },
      {
        id: 'd',
        text: 'DEÜ NVT protokolüne göre post-op ilk 24 saat sadece 12 saatte bir kontrol yapılır'
      },
      {
        id: 'e',
        text: 'Yatak başında turnike bulundurulması hasta anksiyetesini artırdığı için kesinlikle yasaktır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Amputasyon Final Vaka Sunumu (s. 43–64): 1) **Transtibial (Diz Altı)** ideal seviyesi diz ekleminden **~15 cm distal** (gastroknemius muskulotendinöz bileşkesi) olup diz eklemi korunduğu için protez uyumu ve yürüyüş enerji ekonomisi yüksektir. **Kapalı (Flep)** amputasyon enfeksiyon yoksa primer sütürle kapatılır (O.K.’de balık ağzı kesi + Gigli teli + posterior flep); **Açık (Giyotin)** amputasyon ise aktif enfeksiyon/kontaminasyon varsa drenaj için açık bırakılıp enfeksiyon geçince 2. cerrahiyle kapatılır. 2) **Yatak başı cerrahi turnike**: Büyük damar ligasyonu + üçlü antitrombotik nedeniyle gelişebilecek ani masif/arteriyel kanamaya ilk saniyede müdahale için hazır tutulur! **48 Saat Yastık Kuralı**: İlk 24–48 saat ödemi azaltmak için hafif elevasyon yapılır, **48. saatte KESİNLİKLE KALDIRILIR** çünkü uzun süreli elevasyon kalça ve dizde **FLEKSİYON KONTRAKTÜRÜ** oluşturur! Kontraktürü önlemek için post-op 3–4. günden itibaren günde **2–3 kez 20–30 dk YÜZÜSTÜ (PRONE)** pozisyon verilir. 3) **DEÜ NVT Sıklığı**: İlk 4 saat saatte 1, sonraki 4 saat 2 saatte 1, kalan 16 saat 4 saatte 1, ilk 24 saat sonrası 12 saatte 1 (sorun yoksa 5. günde sonlandırılır).',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Transtibial Seviye & Kapalı vs. Açık Amputasyon (3 pn):\n- İdeal seviye diz ekleminin ~15 cm distalidir (gastroknemius muskulotendinöz bileşkesi). Diz eklemi korunduğu için protez uyumu ve fonksiyonel mobilite çok yüksektir.\n- Kapalı (Flep) Amputasyon: Enfeksiyon olmayan vakalarda posterior/balık ağzı flep ile primer sütürlenir.\n- Açık (Giyotin) Amputasyon: Enfeksiyon/kontaminasyon varsa drenaj için açık bırakılır, enfeksiyon geçince 2. ameliyatla kapatılır.\n2) Turnike, 48 Saat Yastık Kaldırma & Prone Pozisyon (4 pn):\n- Yatak Başı Cerrahi Turnike: Büyük arter ligasyonunun açılmasına bağlı ani masif kanamada acil kontrol için hazır bulundurulur.\n- 48 Saat Yastık Kuralı: İlk 24–48 saat ödem kontrolü için hafif elevasyon yapılır; 48. saatte kalça/diz FLEKSİYON KONTRAKTÜRÜNÜ önlemek için yastık KESİNLİKLE KALDIRILIR!\n- Prone Pozisyon: Post-op 3–4. günden itibaren günde 2–3 kez 20–30 dk yüzüstü (prone) yatırılarak kalça ekstansiyonu korunur.\n3) DEÜ NVT Sıklığı (Önal, Bilik vd., 2015) (3 pn):\n- İlk 4 saat: Saatte 1\n- Sonraki 4 saat: 2 saatte 1\n- Geriye kalan 16 saat: 4 saatte 1\n- 24 saatten sonra: 12 saatte 1 (sorun yoksa 5. günde sonlandırılır).',
    rubricItems: [
      {
        id: 'fnl-amp-02-r1',
        criteria: 'Transtibial ideal seviye (dizin ~15 cm distali, diz korunduğu için protez uyumu yüksek) + Kapalı (Flep) vs. Açık (Giyotin) farkı',
        points: 3
      },
      {
        id: 'fnl-amp-02-r2',
        criteria: 'Yatak başında ani arteriyel/masif kanama için cerrahi turnike bulundurulması',
        points: 1
      },
      {
        id: 'fnl-amp-02-r3',
        criteria: 'Güdük altı yastığın sadece ilk 24–48 saat kullanılıp 48. saatte fleksiyon kontraktürünü önlemek için kesinlikle kaldırılması',
        points: 1.5
      },
      {
        id: 'fnl-amp-02-r4',
        criteria: 'Post-op 3–4. günden sonra günde 2–3 kez 20–30 dk yüzüstü (prone) pozisyonlama kuralı',
        points: 1.5
      },
      {
        id: 'fnl-amp-02-r5',
        criteria: 'DEÜ Post-Op NVT Sıklığı (İlk 4s saatte 1, sonraki 4s 2s’te 1, kalan 16s 4s’te 1, 24s sonrası 12s’te 1, 5. gün son)',
        points: 3
      }
    ],
    keywords: ['transtibial 15 cm', 'kapalı flep', 'açık giyotin', '48 saat yastık', 'fleksiyon kontraktürü', 'prone pozisyon', 'cerrahi turnike', 'NVT']
  },
  {
    id: 'fnl-amp-03',
    code: 'FNL-AMP-03',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (Amputasyon — Hasta O.K.): 16 Post-Op İlaç, LH Klinik Kararları ve İlaç Güvenliği',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu: Amputasyon Geçiren Hastanın Hemşirelik Bakımı (Hasta O.K. · s. 66–84)',
    pdfPages: [66, 70, 74, 78, 82],
    points: 10,
    caseContext:
      'Hasta O.K.’nin post-op 1–4. gün orderında 16 ilaç yer almaktadır: Amikaver, Cezol, Partemol (LH), Ramadex, Adalat Crono, Coraspin, Furoson (LH), Oksapar, Pletal, Trinity (LH), Budenosin, Mucinac, Tropisal, Fito Krem (LH), Stafine %2 Krem (LH) ve Panto. Post-op 1–2. günde TA 109/60 mmHg, Nabız 108–114/dk, Hgb 8.4 ↓, Na 134 ↓, AST/ALT 129/209 ↑ (Mucinac sonrası 43/69) saptanmıştır.',
    title: '[Final Klasik Tahmini] Amputasyon Vakası 16 Post-Op İlaçta LH (Lüzum Hali) Kararları, İlaç Etkileşimleri ve Hemşirelik Uygulama Kuralları',
    questionText:
      '1) Hasta O.K.’de LH (Lüzum Hali) yazılan Furoson IV, Trinity IV ve Partemol IV ile ilgili hemşirelik klinik muhakemesini (neden Furoson & Trinity uygulanmadı, Partemol neden rutin verilmedi?) açıklayınız (3.5 pn).\n2) Pletal (Silostazol) ve Adalat Crono (Nifedipin) uygulamalarındaki hayati kuralları ve taşikardiye katkılarını yazınız (3 pn).\n3) Solunum/mukolitik ilaçlarda Tropisal + Budenosin uygulama sırası/göz-ağız koruması ve Mucinac IV’nin Cezol/Amikaver ile geçimsizlik kuralını yazınız (3.5 pn).',
    options: [
      {
        id: 'a',
        text: 'Mucinac IV, Cezol ve Amikaver ile aynı serum setinde karıştırılarak 5 dakikada hızlı puşe yapılır'
      },
      {
        id: 'b',
        text: 'Furoson TA 109/60, Na 134 ↓ ve Amikaver ile ototoksisite riski nedeniyle; Trinity TA 109/60 ve Hgb 8.4 (ağır anemi) nedeniyle uygulanmadı; Partemol AST/ALT/GGT yüksekliği için sadece LH verildi; Pletal KKY’de kontrendike olup aç karnına (30 dk önce / 2s sonra) verilir; Adalat Crono kesinlikle kırılmaz/ezilmez; önce Tropisal (göz kapatılarak glokom önleme), 5–10 dk sonra Budenosin (sonrası ağız çalkalama); Mucinac antibiyotikleri inaktive ettiği için aynı sette karıştırılmaz, öncesi/sonrası SF ile yıkanır'
      },
      {
        id: 'c',
        text: 'Pletal mutlaka yağlı yemekle birlikte verilmelidir ve Adalat Crono yutma kolaylığı için ezilerek verilir'
      },
      {
        id: 'd',
        text: 'Önce Budenosin nebül uygulanır, ardından Tropisal verilir ve ağız çalkalanmasına gerek yoktur'
      },
      {
        id: 'e',
        text: 'Furoson hızlı İV puşe edildiğinde Amikaver’in böbrek ve kulak toksisitesini tamamen ortadan kaldırır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Amputasyon Final Vaka Sunumu Farmakoloji Bölümü (s. 66–84): 1) **LH Klinik Kararları**: **Furoson IV** -> TA 109/60 (düşük-sınırda), Na 134 ↓ ve Amikaver ile eşzamanlı ototoksisite riski nedeniyle UYGULANMADI! **Trinity IV** -> TA 109/60 ve ağır anemi (Hgb 8.4) kontrendikasyonu nedeniyle UYGULANMADI! **Partemol IV** -> AST/ALT (87/110 -> 129/209) ve GGT yüksek olduğu için hepatotoksisiteyi önlemek adına rutin değil sadece LH (ateş 37.6°C’de) verildi. 2) **Pletal**: KKY’de kesinlikle kontrendike; **mutlaka aç karnına (yemekten 30 dk önce veya 2 saat sonra)** (yağlı gıdayla plazma düzeyi %90 artar -> şiddetli taşikardi!). **Adalat Crono**: GITS lazer delikli tablet **kesinlikle kırılmaz/ezilmez/çiğnenmez**, greyfurt yasak, SKB <90 mmHg verilmez. (Taşikardi 108–114/dk: Pletal + Tropisal + Adalat + anemi). 3) **Nebül & Mucinac**: **Önce Tropisal** (bronkodilatatör; gözler kapatılıp maske tam oturtulur -> antikolinerjik buhar göze kaçarsa midriyazis & akut dar açılı glokom krizi; Salbutamol taşikardi ve hipokalemi yapar!), **5–10 dk sonra Budenosin** (sonrasında oral kandidiyazisi/pamukçuğu önlemek için ağız suyla çalkalanıp tükürülür ve yüz yıkanır!). **Mucinac IV**: Hem mukolitik hem karaciğer koruyucu (AST/ALT’yi 43/69’a düşürdü), ancak **Cezol ve Amikaver’i inaktive ettiği için ASLA aynı sette karıştırılmaz**, öncesi/sonrası `%0.9 NaCl` ile yıkanır!',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) LH Klinik Kararları (3.5 pn):\n- Furoson IV (UYGULANMADI): TA 109/60 mmHg (sınırda düşük), serum Na 134 ↓ ve Amikaver ile sinerjistik OTOTOKSİSİTE riski nedeniyle.\n- Trinity IV (UYGULANMADI): TA 109/60 mmHg ve ağır anemi (Hgb 8.4) nedeniyle (ayrıca verilecekse polietilen/cam setle titre edilmelidir).\n- Partemol IV (LH): AST/ALT/GGT yüksek olduğu için hepatotoksisite riskini azaltmak amacıyla rutin değil sadece ateş/ağrıda LH uygulandı.\n2) Pletal & Adalat Crono Kuralları (3 pn):\n- Pletal (Silostazol): Konjestif Kalp Yetmezliğinde KESİNLİKLE KONTRENDİKEDİR. Yemekten 30 dk önce veya 2 saat sonra AÇ KARNINA verilir (yağlı gıdayla emilim %90 artar -> şiddetli taşikardi!).\n- Adalat Crono (Nifedipin): Lazer delikli ozmotik (GITS) tablettir; KESİNLİKLE KIRILMAZ/EZİLMEZ/ÇİĞNENMEZ (ölümcül hipotansiyon!). Greyfurt yasak, SKB <90 mmHg verilmez, dışkıda boş kabuk normaldir.\n3) Tropisal, Budenosin & Mucinac Kuralları (3.5 pn):\n- Sıra: ÖNCE Tropisal (bronkodilatatör), 5–10 dk SONRA Budenosin (inhale steroid).\n- Tropisal: Maske tam oturtulup gözler kapatılır (antikolinerjik buhar göze kaçarsa midriyazis ve akut glokom krizi!), taşikardi ve hipokalemi izlenir.\n- Budenosin: Her nebül sonrası ağız suyla çalkalanıp tükürülür (oral kandidiyazis/pamukçuk önleme) ve yüz yıkanır.\n- Mucinac IV: Glutatyon desteğiyle AST/ALT’yi geriletti; kükürt kokusu normaldir; Cezol ve Amikaver’i inaktive ettiği için ASLA aynı sette karıştırılmaz, öncesi/sonrası SF ile yıkanır!',
    rubricItems: [
      {
        id: 'fnl-amp-03-r1',
        criteria: 'Furoson (TA 109/60, Na 134, Amikaver ototoksisitesi), Trinity (TA 109/60, Hgb 8.4) ve Partemol (AST/ALT/GGT hepatotoksisite -> LH) klinik gerekçeleri',
        points: 3.5
      },
      {
        id: 'fnl-amp-03-r2',
        criteria: 'Pletal: KKY kontrendikasyonu ve aç karnına (30 dk önce / 2 saat sonra; yağlı gıda %90 artış -> taşikardi) kuralı',
        points: 1.5
      },
      {
        id: 'fnl-amp-03-r3',
        criteria: 'Adalat Crono: GITS tabletin kırılmaması/ezilmemesi, greyfurt yasağı ve SKB <90 mmHg uyarısı',
        points: 1.5
      },
      {
        id: 'fnl-amp-03-r4',
        criteria: 'Önce Tropisal (göz koruması/glokom krizi, taşikardi/hipokalemi), 5–10 dk sonra Budenosin (sonrası ağız çalkalama -> kandidiyazis önleme)',
        points: 2
      },
      {
        id: 'fnl-amp-03-r5',
        criteria: 'Mucinac IV: Antibiyotikleri (Cezol/Amikaver) inaktive etmesi nedeniyle aynı sette karıştırılmaması ve öncesi/sonrası SF ile yıkanması',
        points: 1.5
      }
    ],
    keywords: ['Amikaver', 'Furoson ototoksisite', 'Pletal aç karnına', 'Adalat Crono', 'Tropisal glokom', 'Budenosin pamukçuk', 'Mucinac geçimsizlik']
  },
  {
    id: 'fnl-amp-04',
    code: 'FNL-AMP-04',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (Amputasyon — Hasta O.K.): Fantom Ağrı/Ayna Terapisi, Sekiz (8) Sargı, Koltuk Değneği & Taburculuk',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu: Amputasyon Geçiren Hastanın Hemşirelik Bakımı (Hasta O.K. · s. 58, 90–102)',
    pdfPages: [58, 90, 96, 100, 102],
    points: 10,
    caseContext:
      'Sol diz altı (transtibial) amputasyon geçiren 23 yaşındaki orman işçisi Hasta O.K. (sigara 1–1.5 paket/gün, İtaki II: 12 puan yüksek düşme riski, post-op 0. gün fantom/güdük ağrısı 7/10) taburculuk ve rehabilitasyon sürecine hazırlanmaktadır.',
    title: '[Final Klasik Tahmini] Fantom Ağrı & Ayna Terapisi, 10 cm Sekiz (8) Sargı, Koltuk Değneği Merdiven Kuralı, Protez Takvimi ve Sigara Bırakma Taburculuk Eğitimi',
    questionText:
      '1) Fantom ekstremite ağrısında hemşirelik yaklaşımını (Ayna Terapisi + Berger vd. 2024 mobilizasyon öncesi analjezi kuralı) açıklayınız (2.5 pn).\n2) Güdük bakımı ve 10 cm elastik bandaj ile Sekiz (8) Sargı uygulamasının amacını ve yenileme sıklığını yazınız (2.5 pn).\n3) Koltuk değneği kullanım kurallarını (koltuk altı mesafesi, yük dağılımı, merdiven inme-çıkma kuralı), gece düşme uyarısını, geçici/kalıcı protez haftalarını ve beslenme/sigara bırakma (ALO 171) eğitimini yazınız (5 pn).',
    options: [
      {
        id: 'a',
        text: 'Güdük 24 saat boyunca dairesel sıkı sargıyla sarılı bırakılır ve merdiven çıkarken önce ampute bacak atılır'
      },
      {
        id: 'b',
        text: 'Fantom ağrı gerçek nörolojiktir (Ayna Terapisi + fizyoterapiden 30 dk önce analjezik); güdük ılık sabunlu suyla yıkanıp tampon kurulanır (alkol sürülmez) ve 10 cm elastik bandajla "sekiz (8)" sarılıp 6–8 saatte bir açılıp 15–20 dk havalandırılır (armut güdük ve turnike etkisini önler); koltuk değneği koltuk altından 3–4 cm aşağıda, yük avuç içine; merdiven çıkarken önce SAĞLAM bacak, inerken önce DEĞNEKLER + AMPUTE bacak; geçici protez 6–8. hf, kalıcı protez 10–12. hf; 2.5–3 L su, yüksek protein ve ALO 171 ile sigara bırakma'
      },
      {
        id: 'c',
        text: 'Koltuk değneği koltuk altına sıkıca yaslanarak tüm ağırlık aksiller bölgeye verilir ve kalıcı protez post-op 1. haftada takılır'
      },
      {
        id: 'd',
        text: 'Güdük her gün alkol ile ovularak sertleştirilir ve bandaj 3 günde bir açılır'
      },
      {
        id: 'e',
        text: 'Fantom ağrı tamamen psikolojik olduğu için hastaya bunun hayal ürünü olduğu söylenir ve analjezik kesilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Amputasyon Final Vaka Sunumu Taburculuk & Rehabilitasyon (s. 58, 100–102): 1) **Fantom Ağrı & Mobilizasyon**: Hastaya fantom ağrının psikolojik değil gerçek nörolojik olduğu anlatılır; **Ayna Terapisi (Mirror Therapy)** öğretilir. **Berger vd. (2024)**: İlk 3 günde mobilizasyon engelleri yorgunluk (%44), düşme korkusu (%33) ve ağrı (%24) olduğundan mobilizasyon/fizyoterapiden **30 dk önce analjezik** uygulanır! 2) **Güdük Bakımı & Sekiz (8) Sargı**: Ilık sabunlu su + tampon kurulama (alkol sürülmez!), ayna ile günlük kontrol; **10 cm elastik bandaj ile sekiz (8) sarma** ("armut güdük" ve dairesel turnike etkisini önler, konik/silindirik şekil verir) ve **6–8 saatte bir açıp 15–20 dk havalandırma**. 3) **Koltuk Değneği, Protez & Yaşam Tarzı**: Değnek koltuk altından **3–4 cm aşağıda**, yük **avuç içine** (brakiyal pleksus basısı önlenir). **Merdiven çıkarken önce SAĞLAM bacak, inerken önce DEĞNEKLER + AMPUTE bacak**. Gece fantom hissiyle düşme uyarısı! **Geçici protez 6–8. hafta**, **kalıcı protez 10–12. hafta**. Yüksek protein, C vit, Fe, Zn, Ca, D vit, **2.5–3 L/gün su** ve sağlam bacağı/Pletal etkinliğini korumak için **sigarayı bırakma (ALO 171)** + psikososyal/mesleki destek (Gündüz vd., 2024).',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Fantom Ağrı, Ayna Terapisi & Mobilizasyon Öncesi Analjezi (2.5 pn):\n- Fantom ağrının psikolojik değil gerçek nörolojik bir durum olduğu açıklanır.\n- Farmakolojik tedavi (Ramadex) yanında Ayna Terapisi (Mirror Therapy) ve desensitizasyon uygulanır.\n- Berger vd. (2024) kanıtı: Yorgunluk (%44), düşme korkusu (%33) ve ağrı (%24) engelini aşmak için fizyoterapi/mobilizasyondan 30 dk önce analjezik uygulanır.\n2) Güdük Bakımı & Sekiz (8) Sargı Tekniği (2.5 pn):\n- Dikiş sonrası her gün ılık sabunlu suyla yıkanıp tampon kurulanır, alkol sürülmez, ayna ile günlük cilt kontrolü yapılır.\n- 10 cm elastik bandaj ile sekiz (8) şeklinde sarılır ("armut güdük" ve turnike etkisini önleyip silindirik şekil verir); 6–8 saatte bir açılıp 15–20 dk havalandırılır.\n3) Koltuk Değneği, Protez Takvimi & Beslenme/Sigara (5 pn):\n- Koltuk değneği koltuk altından 3–4 cm aşağıda tutulur, ağırlık avuç içine verilir (brakiyal pleksus hasarını önlemek için).\n- Merdiven Kuralı: Çıkarken önce SAĞLAM bacak, inerken önce DEĞNEKLER ve AMPUTE bacak!\n- Gece fantom hissine bağlı ani ayağa kalkma/düşme riskine karşı uyarılır (İtaki II: 12 puan).\n- Protez Takvimi: 6–8. haftada geçici protez, 10–12. haftada kalıcı protez.\n- Beslenme & Sigara: Yüksek protein, C vit, Fe, Zn, Ca, D vit, 2.5–3 L su; sağlam bacağı ve Pletal/Coraspin etkinliğini korumak için ALO 171 ile sigarayı bırakma + psikososyal/işe dönüş desteği.',
    rubricItems: [
      {
        id: 'fnl-amp-04-r1',
        criteria: 'Fantom ağrının nörolojik doğasının açıklanması, Ayna Terapisi ve mobilizasyondan 30 dk önce analjezik (Berger vd., 2024)',
        points: 2.5
      },
      {
        id: 'fnl-amp-04-r2',
        criteria: 'Güdük hijyeni (ılık sabunlu su, tampon kurulama, alkolsüz, ayna kontrolü) + 10 cm elastik bandaj ile sekiz (8) sargı ve 6–8 saatte bir 15–20 dk havalandırma',
        points: 2.5
      },
      {
        id: 'fnl-amp-04-r3',
        criteria: 'Koltuk değneği: Koltuk altından 3–4 cm aşağıda, yük avuç içine; merdiven çıkarken önce sağlam bacak, inerken önce değnekler ve ampute bacak',
        points: 2
      },
      {
        id: 'fnl-amp-04-r4',
        criteria: 'Gece fantom hissine bağlı düşme uyarısı + 6–8. haftada geçici protez, 10–12. haftada kalıcı protez takvimi',
        points: 1.5
      },
      {
        id: 'fnl-amp-04-r5',
        criteria: 'Yüksek protein/C vit/Fe/Zn/Ca/D vit + 2.5–3 L su beslenmesi ve sağlam bacağı korumak için ALO 171 ile sigarayı bırakma + psikososyal destek',
        points: 1.5
      }
    ],
    keywords: ['fantom ağrı', 'ayna terapisi', 'sekiz sargı', 'armut güdük', 'koltuk değneği merdiven', '6-8 hafta geçici protez', '10-12 hafta kalıcı protez', 'ALO 171']
  },
  {
    id: 'fnl-anv-01',
    code: 'FNL-ANV-01',
    categoryId: 'kardiyoloji',
    subCategory: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.): Anevrizma Tanımı, 4 Türü, Patofizyoloji, FMD & Tanı Yöntemleri',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu [Taslak]: Anevrizma Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (Hasta G.Ö. · s. 29–42)',
    pdfPages: [29, 30, 32, 36, 39],
    points: 10,
    caseContext:
      '44 yaşındaki kadın hasta G.Ö. (Malign HT + Fibromüsküler Displazi [FMD], 25 paket-yıl sigara öyküsü), 13 yıllık BT takibi sonucunda sağ renal arterde 18 mm ve 15 mm çapında iki anevrizmatik genişleme + renal arter darlığı saptanarak cerrahiye alınmıştır.',
    title: '[Final Klasik Tahmini] Anevrizma Tanımı (%50 / 1.5 Kat), Varis Ayrımı, 4 Anevrizma Türü, Patofizyoloji (MMP), FMD ("Boncuk Dizisi") ve BTA Tanısı',
    questionText:
      '1) Anevrizmanın tanımını (çap artışı eşiği) yapınız ve varisin neden bir anevrizma olmadığını açıklayınız (2 pn).\n2) 4 temel anevrizma türünü (Mikotik, Sakküler, Füziform, Psödoanevrizma) temel özellikleriyle karşılaştırınız (3 pn).\n3) Anevrizma patofizyolojisindeki temel basamakları (elastin/kollajen kaybı, MMP enzimi) ve Fibromüsküler Displazinin (FMD) karakteristik özelliklerini yazınız (3 pn).\n4) Cerrahi planlamada en önemli 3 boyutlu görüntüleme yöntemi hangisidir? Diğer tanı yöntemlerini yazınız (2 pn).',
    options: [
      {
        id: 'a',
        text: 'Anevrizma toplardamarların genişlemesidir (varis bir anevrizma türüdür) ve FMD aterosklerotik plaklara bağlı gelişir'
      },
      {
        id: 'b',
        text: 'Anevrizma arter çapının normalin en az %50 (1.5 katı) kalıcı genişlemesidir (varis venöz genişleme olduğu için anevrizma değildir); 4 tür: Mikotik (enfeksiyon), Sakküler (dar boyunlu tek taraflı kese), Füziform (boyunsuz tüm çevreyi saran uzun genişleme), Psödoanevrizma (tam kat yırtık + gerçek arter duvarı olmayan yalancı kese); patofizyolojide düz kas hasarı, elastin/kollajen kaybı ve MMP aktivasyonu yer alır; FMD aterosklerotik/inflamatuvar olmayan ve "boncuk dizisi" görünümü veren damar hastalığıdır; cerrahi planlamada BTA (3D) en önemlidir'
      },
      {
        id: 'c',
        text: 'Füziform anevrizmada dar bir boyun bulunur ve en sık Willis poligonunda görülür; Psödoanevrizmada arterin 3 tabakası tamamen sağlamdır'
      },
      {
        id: 'd',
        text: 'Anevrizma tanısı için damar çapının normalin yalnızca %10 artması yeterlidir ve tanıda sadece direkt grafi kullanılır'
      },
      {
        id: 'e',
        text: 'Renal arter anevrizmaları erkeklerde kadınlara göre 10 kat sık görülür ve FMD ile ilişkisi yoktur'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Anevrizma Final Vaka Sunumu [Taslak] (s. 29–42): 1) **Anevrizma Tanımı (ESC 2024)**: Arter çapının normal genişliğinin en az **%50 (1.5 katı)** kalıcı artışıdır. **Varis bir anevrizma DEĞİLDİR** (venöz dolaşım bozukluğudur). 2) **4 Anevrizma Türü**: **Mikotik** (enfeksiyon/endokardit, yüksek rüptür riski), **Sakküler** (dar boyunlu tek taraflı kese, beyin Willis poligonu -> SAK), **Füziform** (boyunsuz, damarın tüm çevresini saran iğ şeklinde genişleme; aort, karotis, popliteal), **Psödoanevrizma** (tam kat yırtık sonrası kanın çevre doku kesesinde toplanması, gerçek arter duvarı yoktur; travma/girişimsel işlem sonrası). 3) **Patofizyoloji (Costa 2023)**: Risk etkenleri (HT, sigara, FMD) -> düz kas hücresi kaybı -> elastin/kollajen yıkımı -> **Matriks Metalloproteinaz (MMP)** aktivasyonu -> duvar zayıflaması -> çap genişlemesi. **FMD (Tournebize 2024, Sanidas 2016)**: Aterosklerotik ve inflamatuvar **olmayan** orta boy arter (renal, karotis) hastalığı; **stenoz + "boncuk dizisi" görünümü + anevrizma (%21.6–30.6)** birlikteliği! 4) **Tanı**: **BTA (Bilgisayarlı Tomografi Anjiyografi)** kontrastla 3D anatomi, çap ve dallarla ilişkiyi gösterdiği için cerrahi planlamada en önemlidir; ayrıca Doppler USG, MRA, DSA ve Ekokardiyografi kullanılır.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Tanım & Varis Ayrımı (2 pn):\n- Anevrizma: Arter duvarının yapısal bütünlüğünün bozulması sonucu damar çapının normalin EN AZ %50 (1.5 katı) kadar kalıcı ve anormal genişlemesidir.\n- Varis bir anevrizma değildir; toplardamarların genişleyip kıvrımlı hale geldiği venöz bir dolaşım bozukluğudur.\n2) 4 Anevrizma Türü (3 pn):\n- Mikotik (Enfeksiyöz): Bakteriyel/fungal enfeksiyon (en sık enfektif endokardit/septik emboli); yüksek rüptür riski.\n- Sakküler: Damarın bir yanında dar boyunlu kese şeklinde lokalize çıkıntı; en sık Willis poligonu (SAK riski).\n- Füziform: Boyunsuz, damarın tüm çevresini saran uzun iğ şeklinde genişleme; en sık aort, karotis, popliteal (rüptür/tromboz/emboli).\n- Psödoanevrizma: Tam kat yırtık sonucu kanın çevre doku tarafından sınırlanması; gerçek arter duvarı yoktur (travma/girişimsel işlem sonrası).\n3) Patofizyoloji & FMD (3 pn):\n- Patofizyoloji: HT/sigara/FMD -> düz kas hasarı -> elastin ve kollajen kaybı -> Matriks Metalloproteinaz (MMP) artışı -> mekanik dayanıklılık azalması -> ilerleyici çap artışı.\n- FMD (Fibromüsküler Displazi): Aterosklerotik ve inflamatuvar OLMAYAN, renal ve karotis arterleri tutan damar hastalığı; stenoz, "boncuk dizisi" görünümü ve %21.6–30.6 anevrizma sıklığı ile karakterizedir.\n4) Tanı Yöntemleri (2 pn):\n- Cerrahi planlamada en önemli: Bilgisayarlı Tomografi Anjiyografi (BTA — 3D damar anatomisi, çap, şekil, dallarla ilişki).\n- Diğerleri: Doppler USG (akım hızı/yönü), MRA, DSA ve Ekokardiyografi.',
    rubricItems: [
      {
        id: 'fnl-anv-01-r1',
        criteria: 'Anevrizma tanımı (normal çapın ≥%50 / 1.5 katı kalıcı artış) + varisin venöz olduğu için anevrizma olmadığı',
        points: 2
      },
      {
        id: 'fnl-anv-01-r2',
        criteria: '4 anevrizma türünün (Mikotik, Sakküler, Füziform, Psödoanevrizma) yapısal ve klinik farkları',
        points: 3
      },
      {
        id: 'fnl-anv-01-r3',
        criteria: 'Patofizyoloji (düz kas hasarı, elastin/kollajen kaybı, MMP aktivasyonu) ve FMD (aterosklerotik/inflamatuvar değil, "boncuk dizisi" görünümü)',
        points: 3
      },
      {
        id: 'fnl-anv-01-r4',
        criteria: 'Cerrahi planlamada 3D BTA’nın önemi + Doppler USG, MRA, DSA ve Ekokardiyografi',
        points: 2
      }
    ],
    keywords: ['anevrizma %50', 'varis anevrizma değildir', 'sakküler füziform mikotik psödoanevrizma', 'MMP', 'fibromüsküler displazi', 'boncuk dizisi', 'BTA']
  },
  {
    id: 'fnl-anv-02',
    code: 'FNL-ANV-02',
    categoryId: 'kardiyoloji',
    subCategory: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.): Klinik Bulgular, Rüptür Acili, Choksi ABY & GRADE Bakım Planları',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu [Taslak]: Anevrizma Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (Hasta G.Ö. · s. 44–48, 61–63, 69)',
    pdfPages: [44, 45, 46, 48, 61, 62, 63],
    points: 10,
    caseContext:
      'Renal arter anevrizması ve darlığı (renal akım 320 cm/sn) bulunan Hasta G.Ö., ameliyat öncesi dönemde Rüptür Gelişme Riski (ESVS 2025), Akut Böbrek Hasarı Riski (ADQI/POQI 2021) ve Etkisiz Renal Doku Perfüzyonu Riski (ERAS 2022) tanılarıyla izlenmiştir.',
    title: '[Final Klasik Tahmini] Renal Arter Anevrizması Klinik Bulguları, Rüptür Acil Belirtileri, Açık vs. Endovasküler ABY Oranları ve Pre-Op GRADE Bakım Planı',
    questionText:
      '1) Renal arter anevrizmasında en sık başvuru şeklini (Klausner vd., 2015) ve RÜPTÜR geliştiğinde ortaya çıkan 6 acil belirtiyi yazınız (3.5 pn).\n2) Konservatif tedavi ilkelerini ve Choksi vd. (2023) meta-analizine göre açık cerrahi ile endovasküler tedavi arasındaki Akut Böbrek Yetmezliği (ABY) oranlarını belirtiniz (2.5 pn).\n3) Pre-op dönemde "Rüptür Gelişme Riski" ve "Akut Böbrek Hasarı (ABH) Riski" hemşirelik tanılarında uygulanacak kanıta dayalı (GRADE 1A/1C) temel girişimleri yazınız (4 pn).',
    options: [
      {
        id: 'a',
        text: 'Renal arter anevrizmalarının %90’ı ilk başvuruda rüptüre olur ve rüptürde şiddetli hipertansiyon ile bradikardi görülür'
      },
      {
        id: 'b',
        text: 'Klausner (2015): %75 asemptomatik, %10 dirençli HT, %6 böğür ağrısı, %4 hematüri; Rüptürde ani şiddetli yan/karın ağrısı, hematüri, hipotansiyon, taşikardi, soğuk-soluk-nemli cilt, hemorajik şok ve bilinç değişikliği gelişir; Choksi (2023): ABY açık cerrahide %7, endovaskülerde %4.9; GRADE bakım planında sık vital/KB kontrolü, üre/kreatinin/eGFR ve idrar çıkışı/AÇT takibi, nefrotoksik ilaçlardan kaçınma ve kontrast önlemleri uygulanır'
      },
      {
        id: 'c',
        text: 'Endovasküler tedavide ABY oranı %45 olup konservatif tedavide nefrotoksik ilaç kullanımı serbesttir'
      },
      {
        id: 'd',
        text: 'Pre-op rüptür riskinde kan basıncı 180/110 mmHg üstünde tutulmalı ve idrar çıkışı izlenmemelidir'
      },
      {
        id: 'e',
        text: 'Renal arter anevrizması post-op komplikasyonları arasında renal tromboz veya anastomoz kaçağı yer almaz'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Anevrizma Final Vaka Sunumu [Taslak] (s. 44–48, 61–63): 1) **Klausner vd. (2015, n=760)**: Vakaların **%75’i asemptomatiktir** (tesadüfen saptanır); semptomatiklerde %10 dirençli HT, %6 böğür ağrısı, %4 hematüri, %2 karın ağrısı görülür. **Rüptür Acil Tablosu**: Ani ve şiddetli yan/karın ağrısı, hematüri, hipotansiyon, taşikardi, soğuk-soluk-nemli cilt, hemorajik şok ve bilinç değişikliği! 2) **Konservatif Tedavi (ESVS 2025)**: KB kontrolü, düzenli antihipertansif, üre/kreatinin/eGFR ve idrar çıkışı takibi, seri görüntüleme, nefrotoksik ilaçlardan kaçınma. **Choksi vd. (2023, 4.026 hasta)**: ABY oranı **açık cerrahide %7**, **endovaskülerde %4.9** (toplam komplikasyon ve mortalitede anlamlı fark yok). 3) **Kanıta Dayalı Bakım Planı**: Rüptür riski -> 8x1 vital/KB kontrolü, ani karın/yan/bel ağrısı ve şok belirtileri izlemi, Hgb/Hct takibi, hasta eğitimi. ABH riski (Prowle 2021) -> üre/kreatinin/eGFR (GRADE 1A), idrar çıkışı ve AÇT (GRADE 1A*), nefrotoksik ilaç sorgulaması (GRADE 1C), kontrast maruziyetini azaltıcı önlemler (GRADE 1A**), KB/sıvı dengesi yönetimi.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Klinik Bulgular & Rüptür Acili (3.5 pn):\n- Klausner vd. (2015): %75 asemptomatik (tesadüfen saptanır); %10 dirençli HT, %6 böğür ağrısı, %4 hematüri, %2 karın ağrısı.\n- Rüptür Belirtileri: Ani ve şiddetli yan/karın ağrısı, hematüri, hipotansiyon, taşikardi, soğuk-soluk-nemli cilt, hemorajik şok ve bilinç değişikliği.\n2) Konservatif Tedavi & Choksi (2023) Meta-Analizi (2.5 pn):\n- Konservatif: KB kontrolü, antihipertansif uyum, üre/kreatinin/eGFR ve idrar çıkışı izlemi, seri görüntüleme, nefrotoksik ilaçlardan kaçınma.\n- Choksi vd. (2023 — 4.026 hasta): ABY açık cerrahide %7, endovasküler tedavide %4.9; genel mortalitede anlamlı fark yok.\n3) Kanıta Dayalı Pre-Op Bakım Planı (4 pn):\n- Rüptür Gelişme Riski (ESVS 2025): Vital/KB sık izlemi (8x1), antihipertansiflerin eksiksiz uygulanması, ani karın/yan/bel ağrısı ve kanama/şok belirtilerinin izlenmesi, Hgb/Hct takibi, hastaya ani ağrı/baş dönmesini hemen bildirme eğitimi.\n- Akut Böbrek Hasarı Riski (Prowle 2021): Üre/kreatinin/eGFR takibi (GRADE 1A), düzenli idrar çıkışı & AÇT (GRADE 1A*), nefrotoksik ilaçlardan kaçınma (GRADE 1C), kontrast madde koruyucu önlemleri (GRADE 1A**), hemodinami ve sıvı dengesi kontrolü.',
    rubricItems: [
      {
        id: 'fnl-anv-02-r1',
        criteria: 'Klausner (2015) bulguları (%75 asemptomatik, %10 dirençli HT, %6 böğür ağrısı, %4 hematüri)',
        points: 1.5
      },
      {
        id: 'fnl-anv-02-r2',
        criteria: 'Rüptür acil bulguları: Ani şiddetli yan/karın ağrısı, hematüri, hipotansiyon, taşikardi, soğuk-soluk-nemli cilt, hemorajik şok, bilinç değişikliği',
        points: 2
      },
      {
        id: 'fnl-anv-02-r3',
        criteria: 'Konservatif tedavi ilkeleri (KB, eGFR, nefrotoksik kaçınma) + Choksi (2023) ABY oranları (Açık %7 vs Endovasküler %4.9)',
        points: 2.5
      },
      {
        id: 'fnl-anv-02-r4',
        criteria: 'Rüptür Gelişme Riski girişimleri: Sık KB/vital izlemi, ani ağrı/şok takibi, Hgb/Hct izlemi, acil bildirim eğitimi',
        points: 2
      },
      {
        id: 'fnl-anv-02-r5',
        criteria: 'ABH Riski (GRADE 1A/1C) girişimleri: Üre/kreatinin/eGFR, idrar çıkışı/AÇT, nefrotoksik sorgulama, kontrast önlemleri',
        points: 2
      }
    ],
    keywords: ['renal arter anevrizması', 'rüptür belirtileri', 'Klausner %75', 'Choksi %7 %4.9', 'akut böbrek hasarı', 'GRADE 1A', 'ESVS 2025']
  },
  {
    id: 'fnl-anv-03',
    code: 'FNL-ANV-03',
    categoryId: 'kardiyoloji',
    subCategory: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.): Antihipertansif İlaç Güvenliği (Arlec, Adalat, Fludex SR, Kardozin, Spylacton) & Post-Op Bakım',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource: 'Final Vaka Sunumu [Taslak]: Anevrizma Cerrahisi Yapılan Hastanın Hemşirelik Bakımı (Hasta G.Ö. · s. 47–56, 76–83)',
    pdfPages: [47, 51, 52, 53, 54, 56, 80, 81],
    points: 10,
    caseContext:
      'Malign HT ve sağ renal arter anevrizması olan Lateks alerjili Hasta G.Ö., Adalat Crono (Nifedipin), Flubest/Fludex SR (İndapamid), Kardozin (Doksazosin), Spylacton (Spironolakton) ve Arlec (Karvedilol) kullanmaktadır. Post-op 1–2. günde ağrı 10/10 -> 8/10, İtaki Düşme Riski 12 puan (Yüksek Risk), NG sonda takılı (oral kapalı) ve bağırsak sesleri 0/0/0/0 (defekasyon -7) saptanmıştır.',
    title: '[Final Klasik Tahmini] Malign HT & Anevrizma Vakasında 5 Antihipertansifin Kritik Hemşirelik Kuralları ve Post-Op Güvenlik Yönetimi',
    questionText:
      '1) Adalat Crono (Nifedipin) ve Flubest/Fludex SR (İndapamid) tabletlerinin ortak uygulama yasağını ve Fludex SR’ın başlıca elektrolit yan etkilerini yazınız (2.5 pn).\n2) Arlec (Karvedilol) neden ASLA aniden kesilmemelidir? Aniden kesilirse hangi 4 klinik tablo gelişir? (2.5 pn).\n3) Kardozin (Doksazosin) ve Spylacton (Spironolakton) ilaçlarının en kritik yan etkilerini ve hemşirelik önlemlerini yazınız (2.5 pn).\n4) Hasta G.Ö.’nün Lateks alerjisi, post-op İtaki 12 (Yüksek Risk), Ağrı 10/10 ve bağırsak sesleri 0/0/0/0 (defekasyon -7) bulgularına yönelik öncelikli hemşirelik yaklaşımını yazınız (2.5 pn).',
    options: [
      {
        id: 'a',
        text: 'Adalat Crono ve Fludex SR yutma kolaylığı için ezilerek NG sondadan verilir; Arlec ameliyat günü aniden kesilir'
      },
      {
        id: 'b',
        text: 'Adalat Crono ve Fludex SR uzatılmış salımlı olduğu için kesinlikle kırılmaz/ezilmez/çiğnenmez (Fludex SR hipokalemi/hiponatremi/hiperürisemi/hiperglisemi yapar); Arlec aniden kesilirse sempatik aktivasyonla taşikardi, hipertansiyon, anjina pektoris ve miyokard enfarktüsü gelişir; Kardozin ortostatik hipotansiyon (yavaş mobilizasyon/gece dozu), Spylacton hiperkalemi (K+ izlemi) yapar; G.Ö.’de latekssiz malzeme, İtaki 12 yüksek düşme önlemleri, ağrı/solunum izlemi ve ileus/NG takibi şarttır'
      },
      {
        id: 'c',
        text: 'Spylacton ağır hipokalemi yaptığı için hastaya her gün yüksek doz potasyum takviyesi verilmelidir'
      },
      {
        id: 'd',
        text: 'Kardozin uygulandıktan hemen sonra hasta hızla ayağa kaldırılarak merdiven çıkarılmalıdır'
      },
      {
        id: 'e',
        text: 'Bağırsak sesleri 0/0/0/0 iken NG sonda çekilip hastaya hemen katı gıda başlanır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Anevrizma Final Vaka Sunumu Farmakoloji & Post-Op Bakım (s. 47–56, 76–83): 1) **Adalat Crono (Nifedipin)** ve **Flubest/Fludex SR (İndapamid)** uzatılmış salımlı tabletlerdir -> **kesinlikle kırılmaz, ezilmez, çiğnenmez!** Fludex SR tiyazid benzeri diüretik olup **hipokalemi, hiponatremi, dehidrasyon, hiperürisemi ve hiperglisemi** yapar. 2) **Arlec (Karvedilol)**: Non-selektif β1/β2 + α1 bloker. Vücut beta reseptör baskılanmasına uyum sağladığı için **aniden kesilirse** sempatik etki belirginleşir -> **taşikardi, hipertansiyon, anjina pektoris ve miyokard enfarktüsü (Mİ)** gelişir! 3) **Kardozin (Doksazosin)**: Alfa-1 bloker -> en kritik yan etkisi **ortostatik hipotansiyon** (ayağa kalkınca ani tansiyon düşmesi/senkop -> yataktan kademeli kaldırma, düşme önlemi!). **Spylacton (Spironolakton)**: Potasyum tutucu diüretik -> en önemli yan etkisi **HİPERKALEMİ (K+ yüksekliği)**! 4) **Post-Op G.Ö. Yönetimi**: Lateks alerjisi için latekssiz eldiven/sonda; İtaki 12 (yüksek düşme riski) için yatak kenarlıkları/yardımlı mobilizasyon; Ağrı 10/10 için istemli analjezik (Partemol/Ramadex/Petisel) + solunum izlemi; bağırsak sesleri 0/0/0/0 + defekasyon -7 + NG için ileus takibi, oral kapalı sürdürülmesi ve erken kontrollü mobilizasyon!',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Adalat Crono & Flubest/Fludex SR Kuralları (2.5 pn):\n- İkisi de uzatılmış salımlı tablet olduğu için KESİNLİKLE kırılmaz, ezilmez, çiğnenmez.\n- Fludex SR (İndapamid) yan etkileri: Hipokalemi, hiponatremi, hipotansiyon, dehidrasyon, hiperürisemi ve hiperglisemi.\n2) Arlec (Karvedilol) Aniden Kesilmeme Kuralı (2.5 pn):\n- Vücut beta-adrenerjik reseptör baskılanmasına uyum sağladığı için ilaç aniden kesilirse sempatik sinir sistemi aşırı uyarılır.\n- Sonuçta 4 tablo gelişir: 1) Taşikardi, 2) Rebound Hipertansiyon, 3) Anjina Pektoris, 4) Miyokard Enfarktüsü (Mİ).\n3) Kardozin & Spylacton (2.5 pn):\n- Kardozin (Doksazosin, Alfa-1 bloker): En önemli yan etki ORTOSTATİK HİPOTANSİYON -> hasta yataktan yavaş/kademeli kaldırılır, düşme önlemleri alınır.\n- Spylacton (Spironolakton, Aldosteron antagonisti): En önemli yan etki HİPERKALEMİ (K+ yüksekliği) -> serum potasyum ve böbrek fonksiyonları sık izlenir.\n4) Post-Op G.Ö. Öncelikli Bakımı (2.5 pn):\n- Lateks alerjisi: Tüm bakımda latekssiz eldiven/sonda/malzeme.\n- İtaki 12 (Yüksek Düşme Riski): Yatak alçak, kenarlıklar kapalı, antihipertansif/opioid sonrası yardımlı mobilizasyon.\n- Ağrı 10/10 -> 8/10: Analjezik uygulama (Partemol/Ramadex/Petisel LH) ve solunum/sedasyon değerlendirmesi.\n- İleus Riski (NG takılı, oral kapalı, bağırsak sesleri 0/0/0/0, defekasyon -7): Oral kapalı izlem, NG açıklığı & oral bakım, batın distansiyonu/ses takibi, kontrollü mobilizasyon.',
    rubricItems: [
      {
        id: 'fnl-anv-03-r1',
        criteria: 'Adalat Crono & Fludex SR kırılmaz/ezilmez/çiğnenmez kuralı + Fludex SR elektrolit/metabolik yan etkileri (hipokalemi, hiponatremi, hiperürisemi, hiperglisemi)',
        points: 2.5
      },
      {
        id: 'fnl-anv-03-r2',
        criteria: 'Arlec (Karvedilol) aniden kesilmeme nedeni + 4 rebound sonucu (taşikardi, hipertansiyon, anjina pektoris, Mİ)',
        points: 2.5
      },
      {
        id: 'fnl-anv-03-r3',
        criteria: 'Kardozin -> ortostatik hipotansiyon önlemleri; Spylacton -> hiperkalemi (K+ izlemi)',
        points: 2.5
      },
      {
        id: 'fnl-anv-03-r4',
        criteria: 'Hasta G.Ö. post-op güvenliği: Lateks alerjisi önlemi, İtaki 12 yüksek düşme riski, 10/10 ağrı yönetimi ve bağırsak sesi 0/0/0/0 (NG/ileus) takibi',
        points: 2.5
      }
    ],
    keywords: ['Adalat Crono', 'Fludex SR İndapamid', 'Arlec Karvedilol aniden kesilmez', 'Kardozin ortostatik hipotansiyon', 'Spylacton hiperkalemi', 'Lateks alerjisi', 'ileus']
  },
  {
    id: 'fnl-tkp-01',
    code: 'FNL-TKP-01',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (11. Hafta TKP): Total & Parsiyel Kalça Protezi · Antibiyotik Profilaksisi & DEÜ NVT',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu (11. Hafta · Nihai Sürüm): Total Kalça Protezi (Hasta M.A., 79/E · 113 Slayt · Prof. Dr. Özlem Bilik)',
    pdfPages: [33, 36, 49, 51, 52, 55, 66],
    points: 10,
    caseContext:
      'Final TKP Vaka Sunumu (Hasta M.A., 79 Yaş Erkek, 80 kg, BKİ 33.3 kg/m² II. Obez): Evde yürüteçle düşme sonrası Bilateral Femur Fraktürü tanısıyla yatırılmış; ilk aşamada Spinal/Genel Anestezi + Watson-Jones (anterolateral) yaklaşımla sol femur boyun kırığına çimentosuz sol parsiyel kalça protezi uygulanmıştır.',
    title:
      'Final TKP (Hasta M.A.): Total vs. Parsiyel Kalça Protezi, Kanıta Dayalı Antibiyotik Profilaksisi (Badge 2022 & Turan 2015) ve DEÜ 5 Günlük NVT Takvimi',
    questionText:
      'Total Kalça Protezi (Hasta M.A. · 11. Hafta Final Sunumu) kapsamında; a) Total Kalça Protezi ile Parsiyel Kalça Protezi (Hemiartroplasti) arasındaki temel farkı ve 4 femur kırığı tipini (2.5 pn), b) Ortopedik artroplastide ilk tercih antibiyotiği, kilo bazlı dozlarını, kesiden önceki zamanlamasını ve Badge vd. (2022) kanıt oranlarını (4 pn), c) DEÜ Nörovasküler Tanılama (Önal & Bilik, 2015) 5 günlük izlem sıklığı protokolünü (3.5 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'Sefazolin kesiden 4 saat sonra başlanır, 7 gün boyunca 1 g sabit dozda sürdürülür ve NVT yalnızca post-op ilk 12 saatte yapılır'
      },
      {
        id: 'b',
        text: 'Parsiyel protez yalnızca femur başı/boynunu değiştirip sağlam asetabulumu korur, TKP her ikisini değiştirir; 4 kırık tipi: femur boyun, intertrokanterik, subtrokanterik, femur başı; İlk tercih Sefazolin (<80 kg: 1 g, 80–120 kg: 2 g, >120 kg: 3 g İV) kesiden 30–60 dk önce verilir ve >24 st uzatılmaz (<=60 dk genel CAE’yi %44, derin CAE’yi %71; kilo bazlı doz %32 azaltır); DEÜ NVT: 0–24 st (ilk 4 st 1 st, 4–8 st 2 st, 8–24 st 4 st), 24–72 st 6 saatte bir, 72–108 st 12 saatte bir, 5. günde sorunsuzsa Stop'
      },
      {
        id: 'c',
        text: 'Parsiyel protezde sadece asetabulum değiştirilir; antibiyotik profilaksisinde ilk tercih Oral Siprofloksasindir'
      },
      {
        id: 'd',
        text: '80 kg olan Hasta M.A.’ya 500 mg Sefazolin yeterlidir ve kan kaybı >1500 mL olsa bile ek doz yapılmaz'
      },
      {
        id: 'e',
        text: 'DEÜ NVT protokolünde ilk 24 saatte 12 saatte bir, 5. günden sonra ise saat başı takip yapılır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'TKP Final Sunumu (s. 33–38, 50–52, 55, 66–67): 1) **Parsiyel vs. Total Protez**: Parsiyel kalça protezinde (M.A.’nın sol kalçasına uygulanan) sağlam asetabulum korunarak yalnızca femur başı/boynu değiştirilir; Total kalça protezinde hem femur başı/boynu hem asetabulum değiştirilir. **4 Femur Kırığı Tipi**: Femur boyun, İntertrokanterik, Subtrokanterik ve Femur başı kırığı. 2) **Cerrahi Antibiyotik Profilaksisi (Badge vd., 2022, n=1.838, Düzey IV Prospektif Kohort; Turan, 2015)**: İlk tercih **Sefazolin (Cezol)** (beta-laktam alerjisinde Klindamisin veya 2 st önce Vankomisin). Kilo bazlı doz: **<80 kg: 1 g**, **80–120 kg: 2 g** (M.A. 80 kg -> 2 g!), **>120 kg: 3 g İV**, kesiden **30–60 dk önce** verilir; toplam süre **24 saati geçmez** (ek faydası yok!); ameliyat >2 yarı ömrü aşarsa veya kan kaybı **>1500 mL** olursa ek doz yapılır. **Badge vd. (2022) Kanıtı (Düzey IV)**: İnsizyondan <=60 dk önce antibiyotik verilmesi genel CAE’yi **%44**, derin CAE’yi **%71**; kilo bazlı doğru dozlama CAE’yi **%32** azaltır! 3) **DEÜ 5 Günlük NVT Takvimi (Önal, Bilik vd., 2015)**: 0–24 st (ilk 4 st saatte 1, 4–8 st 2 saatte 1, 8–24 st 4 saatte 1), 24–72 st (6 saatte 1), 72–108 st (12 saatte 1), **5. günde** sorun yoksa sonlandırılır ("Stop").',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Total vs. Parsiyel Protez & 4 Femur Kırığı Tipi (2.5 pn):\n- Parsiyel protez (hemiartroplasti): Asetabulum sağlamsa yalnızca hasarlı femur başı ve boynu protezle değiştirilir (M.A.’nın sol kalçası).\n- Total kalça protezi (TKP): Hem femur başı/boynu hem de asetabulum protezle değiştirilir.\n- 4 Femur Kırığı Tipi: 1) Femur boyun kırığı, 2) İntertrokanterik kırık, 3) Subtrokanterik kırık, 4) Femur başı kırığı.\n2) Kanıta Dayalı Antibiyotik Profilaksisi — Turan (2015) & Badge vd. (2022) (4 pn):\n- İlk tercih: Sefazolin (Cezol) İV (S. aureus / CoNS ve implant biyofilmine karşı; beta-laktam alerjisinde Klindamisin veya Vankomisin).\n- Kilo bazlı doz: <80 kg: 1 g | 80–120 kg: 2 g (M.A. 80 kg -> 2 g) | >120 kg: 3 g İV.\n- Zamanlama & Süre: İnsizyondan 30–60 dk önce; max 24 saat (24 saatten uzun kullanım ek yarar sağlamaz); ameliyat >2 yarı ömür veya kan kaybı >1500 mL ise ek doz.\n- Badge vd. (2022, n=1.838) Kanıt Oranları: <=60 dk içinde uygulama genel CAE’yi %44, derin CAE’yi %71 azaltır; kilo bazlı dozlama %32 ek azalma sağlar.\n3) DEÜ NVT İzlem Sıklığı Protokolü — Önal & Bilik (2015) (3.5 pn):\n- 0–24 saat: İlk 4 saat SAATTE BİR -> 4–8 saat arası 2 SAATTE BİR -> 8–24 saat arası 4 SAATTE BİR.\n- 24–72 saat (48 saat boyunca): 6 SAATTE BİR.\n- 72–108 saat (36 saat boyunca): 12 SAATTE BİR.\n- 5. günde herhangi bir nörovasküler sorun yoksa NVT sonlandırılır (Stop).',
    rubricItems: [
      {
        id: 'fnl-tkp-01-r1',
        criteria: 'Parsiyel protez (asetabulum korunur) vs. Total protez farkı + 4 femur kırığı tipi (boyun, intertrokanterik, subtrokanterik, baş)',
        points: 2.5
      },
      {
        id: 'fnl-tkp-01-r2',
        criteria: 'İlk tercih Sefazolin, kilo bazlı doz (<80 kg 1g, 80–120 kg 2g, >120 kg 3g), 30–60 dk önce, max 24 st ve >1500 mL kan kaybında ek doz',
        points: 2.5
      },
      {
        id: 'fnl-tkp-01-r3',
        criteria: 'Badge vd. (2022) kanıt oranları: <=60 dk genel CAE %44, derin CAE %71 azalma; kilo bazlı doz %32 azalma',
        points: 1.5
      },
      {
        id: 'fnl-tkp-01-r4',
        criteria: 'DEÜ 5 Günlük NVT Takvimi: 0–4 st (1 st), 4–8 st (2 st), 8–24 st (4 st), 24–72 st (6 st), 72–108 st (12 st), 5. gün Stop',
        points: 3.5
      }
    ],
    keywords: ['Parsiyel kalça protezi', 'Sefazolin kilo bazlı doz', 'Badge 2022 %44 %71', 'DEÜ NVT sıklığı', 'Önal Bilik 2015', 'biyofilm']
  },
  {
    id: 'fnl-tkp-02',
    code: 'FNL-TKP-02',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (11. Hafta TKP): Hasta M.A. Geriatrik Riskler, Psikiyatri/BPH İlaçları, Topuk Bası Yarası, Yağ Embolisi & Watson-Jones',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu (11. Hafta · Nihai Sürüm): Total Kalça Protezi (Hasta M.A., 79/E · 113 Slayt)',
    pdfPages: [8, 15, 18, 46, 49, 55, 68, 81, 82],
    points: 10,
    caseContext:
      'Hasta M.A. (79/E, BKİ 33.3 II. Obez, Şizofreni + BPH, %70 işitme kaybı): Düzenli Avodart 0.5 mg, Urorec 8 mg, Zyzapin 10 mg, Abilify 10 mg kullanmaktadır. Pre-op pH 7.314 ↓, HCO₃⁻ 20.3 ↓, pO₂ 63.3 ↓, SpO₂ %89 ↓, Albumin 3.15 g/dL ↓, Hgb 11.0 ↓, 6 günlük konstipasyon (Duphalac uygulandı), Bilateral Femur Fraktürü nedeniyle Yağ Embolisi Riski (s. 49); Post-op Watson-Jones (anterolateral) yaklaşım, Sağ topuk 6×8 cm & Sol topuk 6×5 cm Evre 1 basınç yarası (Braden 14), İtaki 16, Metamizol İV + Petisel İM + Cipronatin PO orderlıdır.',
    title:
      'Final TKP (Hasta M.A.): Pre-Op Kan Gazı/Hipoalbüminemi, Şizofreni/BPH İlaç Kuralları, Topuk Bası Yarası (KD:1A) ve Anterolateral Dislokasyon Önlemleri',
    questionText:
      'Hasta M.A. vakasını klinik olarak değerlendirerek; a) Pre-op kan gazı (pH 7.314, HCO₃⁻ 20.3, pO₂ 63.3, SpO₂ %89) ve Albumin 3.15 g/dL bulgusunun hemşirelik anlamını (2.5 pn), b) Zyzapin (Olanzapin), Abilify (Aripiprazol), Urorec (Silodosin) ve post-op Metamizol (Novalgin) için kritik perioperatif ilaç kurallarını (3 pn), c) Sağ 6×8 cm & Sol 6×5 cm Evre 1 topuk basınç yarası yönetimini (KD: 1A) (2 pn), d) Watson-Jones (anterolateral) yaklaşıma özgü protez dislokasyonu önlemlerini (2.5 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'Zyzapin ve Abilify ameliyattan 1 gün önce aniden kesilir; topuk bası yarası için topukların altına sert halka simit konularak masaj yapılır'
      },
      {
        id: 'b',
        text: 'Pre-op kan gazı Metabolik Asidoz + Hipoksemi gösterir, Albumin 3.15 g/dL ↓ malnütrisyon ve basınç yarası/yara iyileşmesinde gecikme riskidir; Zyzapin ve Abilify ASLA aniden kesilmez (psikotik relaps/deliryum, sedasyon/ortostatik HT/akatizi/QT uzaması izlenir), Urorec ortostatik HT ve kataraktta IFIS yapar, Metamizol hızlı İV hipotansiyon ve nadir agranülositoz yapar; Topuk Evre 1 bası yaralarında baldır altına destek konularak topuk-yatak teması tamamen kesilir (KD: 1A); Anterolateral (Watson-Jones) yaklaşımda aşırı ekstansiyon + dış rotasyon birlikte yapılmaz, orta hat çaprazlanmaz ve ameliyatlı bacak üzerinde dönülmez'
      },
      {
        id: 'c',
        text: 'Pre-op kan gazı respiratuar alkaloz gösterir; Metamizol yalnızca oral tablet olarak verilebilir ve agranülositoz yapmaz'
      },
      {
        id: 'd',
        text: 'Watson-Jones anterolateral yaklaşımından sonra hasta ameliyatlı tarafına yan yatırılıp kalça tam ekstansiyon + dış rotasyona alınmalıdır'
      },
      {
        id: 'e',
        text: 'Albumin 3.15 g/dL yüksek olup yara iyileşmesini hızlandırır; İtaki 16 düşük düşme riskidir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Hasta M.A. Klinik Yönetimi (s. 8, 15, 18, 45–49, 55, 68–71, 81–82): 1) **Kan Gazı, Lab & Yağ Embolisi (s. 49 · KD IV)**: pH 7.314 ↓ + HCO₃⁻ 20.3 ↓ (pCO₂ 39.6 N) = **Metabolik Asidoz**; pO₂ 63.3 ↓ + SpO₂ %89 ↓ = **Hipoksemi**! **Albumin 3.15 g/dL ↓** (Total Protein 5.68 ↓) = malnütrisyon, basınç yarası (sağ/sol topuk Evre 1!) ve yara iyileşmesinde gecikme riski! Bilateral femur kırığında femoral kanal hazırlamasına bağlı **Yağ Embolisi Riski** (dispne/SpO₂ düşüşü, konfüzyon, taşikardi ve göğüs-boyun-aksillada peteşi) izlenir. 2) **İlaç Güvenliği**: **Zyzapin (Olanzapin)** ve **Abilify (Aripiprazol)** ASLA aniden kesilmez (akut relaps/deliryum); Zyzapin sedasyon, hiperglisemi (glukoz 166 ↑), ortostatik HT ve QT uzaması (Cipronatin ile etkileşim!); Abilify akatizi/huzursuzluk; **Urorec (Silodosin)** ortostatik HT + kataraktta IFIS; **Metamizol (1000 mg/2 mL İV)** hızlı İV hipotansiyon ve nadir fakat ciddi **agranülositoz**! 3) **Topuk Basınç Yarası (KD: 1A · s. 82)**: Braden 14 + 22–24.11 NPO -> **baldır altına destek konularak topuk-yatak teması tamamen kesilir**, kızarıklık/ilerleme izlenir, NPO açılınca protein/C vit/çinko desteklenir. 4) **Watson-Jones (Anterolateral) Dislokasyon Önlemleri (s. 81)**: Aşırı **ekstansiyon + dış rotasyon** birlikte yapılmaz, bacak bacak üstüne atılmaz (orta hat/adduksiyon yasağı), kalça >90° bükülmez, ameliyatlı taraf üzerinde dönülmez.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Pre-Op Kan Gazı & Hipoalbüminemi Yorumu (2.5 pn):\n- pH 7.314 ↓, HCO₃⁻ 20.3 ↓ (pCO₂ normal) -> Metabolik Asidoz; pO₂ 63.3 ↓ ve SpO₂ %89 ↓ -> Hipoksemi (yakın solunum/O₂ takibi gerekir).\n- Albumin 3.15 g/dL ↓ ve Total Protein 5.68 g/dL ↓ -> Malnütrisyon göstergesidir; cerrahi yara iyileşmesinde gecikme, enfeksiyon ve basınç yarası riskini ciddi artırır.\n2) Hasta M.A. Kritik İlaç Kuralları (3 pn):\n- Zyzapin (Olanzapin) & Abilify (Aripiprazol): ASLA ANİ KESİLMEZ (psikotik relaps/deliryum). Sedasyon, ortostatik hipotansiyon (İtaki 16!), hiperglisemi, QT uzaması (Cipronatin ile dikkat!) ve akatizi izlenir.\n- Urorec (Silodosin): Selektif alfa-1A bloker -> ortostatik hipotansiyon (düşme riski) ve katarakt ameliyatında IFIS (gevşek iris) uyarısı; Avodart (Dutasterid) kapsülü açılmaz/ezilmez.\n- Metamizol (1000 mg İV): Hızlı İV verilirse şiddetli hipotansiyon; nadir fakat yaşamı tehdit eden agranülositoz (ateş/boğaz ağrısı/lökopeni izlemi).\n3) Evre 1 Topuk Basınç Yarası Yönetimi — KD: 1A (2 pn):\n- Sağ topuk 6×8 cm & Sol topuk 6×5 cm Evre 1 bası yaraları için baldır altına destek/yastık konularak topukların yatakla teması TAMAMEN kesilir (topuk elevasyonu, KD: 1A); cilt kuru/temiz tutulur, sürtünme önlenir, NPO sonrası yüksek protein (1.2–1.5 g/kg/gün) sağlanır.\n4) Watson-Jones (Anterolateral) Yaklaşım Dislokasyon Önlemleri (2.5 pn):\n- Anterolateral yaklaşıma özgü olarak aşırı EKSTANSİYON + DIŞ ROTASYON hareketinin birlikte yapılması kesinlikle yasaktır.\n- Bacak bacak üstüne atma (orta hattı çaprazlama/adduksiyon), kalçayı >90° bükme, ameliyatlı taraf üzerine dönme ve alçak sandalye/alaturka tuvalet kısıtlanır.',
    rubricItems: [
      {
        id: 'fnl-tkp-02-r1',
        criteria: 'Kan gazı = Metabolik Asidoz + Hipoksemi; Albumin 3.15 ↓ = malnütrisyon, yara iyileşmesinde gecikme ve bası yarası riski',
        points: 2.5
      },
      {
        id: 'fnl-tkp-02-r2',
        criteria: 'Zyzapin/Abilify aniden kesilmez (sedasyon, ortostatik HT, akatizi, QT); Urorec (ortostatik HT/IFIS); Metamizol (hızlı İV hipotansiyon, agranülositoz)',
        points: 3
      },
      {
        id: 'fnl-tkp-02-r3',
        criteria: 'Evre 1 topuk bası yarası: Baldır altına destekle topuk-yatak temasının tamamen kesilmesi (KD: 1A) + protein/beslenme ve cilt bakımı',
        points: 2
      },
      {
        id: 'fnl-tkp-02-r4',
        criteria: 'Watson-Jones (anterolateral) dislokasyon önlemi: Aşırı ekstansiyon + dış rotasyon yasağı, adduksiyon/çaprazlama yasağı, >90° fleksiyon ve ameliyatlı tarafa dönmeme',
        points: 2.5
      }
    ],
    keywords: ['Metabolik asidoz hipoksemi', 'Albumin 3.15', 'Zyzapin Olanzapin', 'Abilify Aripiprazol', 'Metamizol agranülositoz', 'topuk elevasyonu KD 1A', 'Watson-Jones anterolateral']
  },
  {
    id: 'fnl-tkp-03',
    code: 'FNL-TKP-03',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu (11. Hafta TKP): DVT/VTE Profilaksisi, ERAS Beslenme (1 kg=4x Yük) & RNOH Taburculuk Kuralları',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu (11. Hafta · Nihai Sürüm): Total Kalça Protezi (Hasta M.A., 79/E · 113 Slayt)',
    pdfPages: [85, 89, 92, 96, 97, 99, 101, 102, 108],
    points: 10,
    caseContext:
      'Total/Parsiyel Kalça Protezi sonrası taburculuk hazırlığındaki obez geriatrik hasta (M.A., 79/E, BKİ 33.3 kg/m² II. Obez): VTE/DVT profilaksisi, ERAS beslenme/kilo yönetimi, RNOH güvenli hareket-merdiven-tuvalet-cinsel yaşam kuralları ve yapılandırılmış taburculuk eğitimi (Çam & Salık Asar, 2019).',
    title:
      'Final TKP (Hasta M.A.): DVT/VTE Kanıtları (ICM-VTE 2022), ERAS Beslenme & "1 kg = 4 Kat Yük" Kuralı ve RNOH Merdiven/Tuvalet/Araç Taburculuk Eğitimi',
    questionText:
      'Total Kalça Protezi vaka sunumundaki güncel kanıtlar ışığında; a) TKP sonrası DVT pik zamanını, profilaksisiz vs. profilaksili oranları, 2 klinik muayene testini ve ICM-VTE (2022) önerisini (3 pn), b) ERAS beslenme hedeflerini ve alınan her 1 kg’ın kalça protezine etkisini (3 pn), c) RNOH NHS güvenli hareket kurallarını (tuvaletten kalkma, merdiven çıkma/inme, banyo ve araç seyahati) ve Çam & Salık Asar (2019) kanıt sonucunu (4 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'DVT en sık post-op 1. saatte görülür; tuvaletten kalkarken hasta iki eliyle yürüteçten destek alır ve merdiven çıkarken önce ameliyatlı bacağını atar'
      },
      {
        id: 'b',
        text: 'DVT en sık 7–14. günde görülür; profilaksisiz %40–84 iken mekanik+farmakolojik profilaksiyle semptomatik %0.4’e düşer (Homans & Pratt testi; ICM-VTE 2022 bireyselleştirilmiş profilaksi); ERAS: ilk 4–6 st oral alım, 1.2–1.5 g/kg/gün protein, 2–2.5 L su, alınan her 1 kg proteze 4 kat yük bindirerek aseptik gevşeme/osteoliz yapar; RNOH: tuvaletten ASLA yürüteçten destek alarak kalkılmaz (sabit tutamaktan kalkılır), merdiven çıkarken SAĞLAM bacak / inerken AMELİYATLI bacak önde, ilk 2 ay arka koltukta seyahat, 48 st sonra yara ıslatılmadan banyo; Çam & Salık Asar (2019): post-op 3. gün taburculuk eğitimi 1. ve 3. ayda Katz GYA (p<.001) ve SF-36 yaşam kalitesini anlamlı artırır'
      },
      {
        id: 'c',
        text: 'Alınan her 1 kg proteze yalnızca 0.5 kat yük bindirir; ameliyattan hemen 2 saat sonra hasta otomobil ön koltuğunda oturabilir'
      },
      {
        id: 'd',
        text: 'TKP sonrası profilaksi uygulansa da semptomatik DVT oranı %45’in altına inmez ve erken mobilizasyon 7. güne ertelenir'
      },
      {
        id: 'e',
        text: 'Merdiven inerken önce sağlam bacak atılır, tuvalet olarak alaturka tuvalet önerilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'TKP Final Sunumu (s. 85–108): 1) **DVT/VTE Kanıtları**: En sık post-op **7–14. günlerde** görülür. Profilaksisiz DVT oranı **%40–84**, mekanik + farmakolojik profilaksiyle asemptomatik **%5.1**, semptomatik **%0.4**! Muayene testleri: **Homans belirtisi** (dorsifleksiyonda baldır ağrısı) ve **Pratt testi** (baldırı sıkma/sıvazlamada ağrı). Geç komplikasyonlar: Pulmoner emboli ve Posttrombotik sendrom. **ICM-VTE (2022)**: Tek evrensel skor yerine bireyselleştirilmiş profilaksi (DMAH + IPC + erken mobilizasyon). 2) **ERAS Beslenme & Kilo (Wainwright vd., 2020; Katanani vd., 2026 · s. 99, 102–103)**: İlk **4–6 saatte** erken oral beslenme, **1.2–1.5 g/kg/gün** protein, **2–2.5 L/gün** su + posa (konstipasyon), C vit + Çinko (kolajen), D vit + Ca (kemik-protez uyumu). Alınan **her 1 kg proteze 4 kat yük bindirir** -> aseptik gevşeme, polietilen aşınması ve osteoliz! 3) **RNOH NHS Taburculuk Kuralları, Cinsel Yaşam, İşe Dönüş & Kanıt**: Tuvaletten kalkarken **ASLA yürüteçten destek alınmaz** (devrilme riski — önce sabit tutamaktan kalkılıp sonra yürüteç tutulur). Merdiven **çıkarken SAĞLAM**, **inerken AMELİYATLI** bacak önde. İlk **2 ay araç arka koltuğunda** bacak uzatılarak seyahat; **cinsel yaşam 3 aydan önce tavsiye edilmez (s. 97)**. **48 saat sonra** yara ıslatılmadan banyo (dikiş alındıktan 2 gün sonra sabunlu su + uzun saplı sünger). **İşe Dönüş (Pasqualini vd., 2023 · JBJS Rev · s. 101)**: Ortalama **11,2 hafta** (1–27 hafta; genç/hafif işlerde **4–6 hafta**). **Çam & Salık Asar (2019, DEUHFED, n=50 · s. 108)**: Post-op 3. günde taburculuk eğitimi ve kitapçık alan grupta 1. ve 3. ayda **Katz GYA** (p<.001) ve 3. ayda **SF-36 yaşam kalitesi** anlamlı artmıştır.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) DVT/VTE Kanıtları & ICM-VTE 2022 (3 pn):\n- TKP sonrası DVT en sık 7–14. günlerde görülür; profilaksisiz oran %40–84 iken mekanik + farmakolojik profilaksiyle asemptomatik %5.1, semptomatik %0.4’e düşer.\n- Klinik muayene: Homans belirtisi (ayak bileği dorsifleksiyonunda baldır ağrısı) ve Pratt testi (baldır sıkma/sıvazlamada ağrı); geç komplikasyonlar Pulmoner Emboli ve Posttrombotik Sendromdur.\n- ICM-VTE (2022): Tüm ortopedi alt branşları için tek bir risk skoru yoktur -> yaş, obezite, geçmiş VTE ve kanama riskine göre bireyselleştirilmiş profilaksi (DMAH + aralıklı pnömatik kompresyon + ilk 24 saatte erken mobilizasyon) uygulanır.\n2) ERAS Beslenme & "1 kg = 4 Kat Yük" Kuralı (3 pn):\n- İlk 4–6 saatte erken oral alım, 1.2–1.5 g/kg/gün protein, 2–2.5 L/gün su + lifli gıda (kabızlık için), C vit + Çinko (kolajen), D vit + Kalsiyum (kemik-protez uyumu).\n- Alınan her 1 kg kalça protezine 4 kat yük bindirerek aseptik gevşeme, polietilen aşınması ve osteoliz riskini artırır (kilo kontrolü şart!).\n3) RNOH Güvenli Hareket Kuralları, İşe Dönüş & Çam & Salık Asar (2019) Kanıtı (4 pn):\n- Kalça >90° bükülmez, bacak bacak üstüne atılmaz, alaturka tuvalet kullanılmaz.\n- Tuvaletten kalkarken ASLA yürüteçten destek alınmaz (önce tuvalet/duvar tutamağından kalkılıp sonra yürüteç tutulur).\n- Merdiven çıkarken önce SAĞLAM sonra ameliyatlı bacak; inerken önce AMELİYATLI sonra sağlam bacak.\n- İlk 2 ay otomobil arka koltuğunda bacak uzatılarak seyahat; cinsel yaşam 3 aydan önce tavsiye edilmez; 48 saat sonra yara ıslatılmadan banyo (dikiş alındıktan 2 gün sonra sabunlu su + yükseltilmiş oturak + uzun saplı sünger). İşe dönüş (Pasqualini vd., 2023): Ortalama 11,2 hafta (genç/hafif işte 4–6 hafta).\n- Çam & Salık Asar (2019, n=50 TKP): Post-op 3. günde yapılandırılmış taburculuk eğitimi ve kitapçık verilmesi 1. ve 3. ayda Katz GYA (p<.001) ve 3. ayda SF-36 yaşam kalitesini anlamlı yükseltmiştir.',
    rubricItems: [
      {
        id: 'fnl-tkp-03-r1',
        criteria: 'DVT pik zamanı (7–14. gün), profilaksisiz %40–84 vs. profilaksili semptomatik %0.4, Homans/Pratt testleri ve ICM-VTE 2022 bireyselleştirilmiş profilaksi',
        points: 3
      },
      {
        id: 'fnl-tkp-03-r2',
        criteria: 'ERAS beslenme (4–6 st oral, 1.2–1.5 g/kg protein, 2–2.5 L su, C vit/Çinko/D vit/Ca) ve her 1 kg = proteze 4 kat yük (aseptik gevşeme/aşınma/osteoliz)',
        points: 3
      },
      {
        id: 'fnl-tkp-03-r3',
        criteria: 'RNOH kuralları: Tuvaletten yürüteçten destek almadan kalkma, merdiven çıkarken sağlam / inerken ameliyatlı bacak, ilk 2 ay arka koltuk, 48 st sonra banyo',
        points: 2.5
      },
      {
        id: 'fnl-tkp-03-r4',
        criteria: 'Çam & Salık Asar (2019) kanıtı: Post-op 3. gün taburculuk eğitimi/kitapçığı ile 1. ve 3. ayda Katz GYA (p<.001) ve SF-36 yaşam kalitesi artışı',
        points: 1.5
      }
    ],
    keywords: ['DVT 7-14 gün', 'Homans Pratt testi', 'ICM-VTE 2022', '1 kg 4 kat yük', 'yürüteç tuvalet kuralı', 'merdiven sağlam ameliyatlı', 'Çam Salık Asar 2019']
  },
  {
    id: 'fnl-tdp-01',
    code: 'FNL-TDP-01',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu [Taslak] (13. Hafta TDP — Hasta M.Y.): Gonartroz, Kellgren–Lawrence, Cushing & Pre-Op Yönetimi',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu [Taslak · 13. Hafta]: Total Diz Protezi (Hasta M.Y., 59/K · 124 Slayt)',
    pdfPages: [21, 22, 34, 49, 55, 62, 64],
    points: 10,
    caseContext:
      'Final TDP Vaka Sunumu [Taslak] (Hasta M.Y., 59 Yaş Kadın, BKİ 31.2 Obez): Hipertansiyon, Cushing hastalığı, Aritmi ve Vertigo öyküsü mevcut (DM yok). Son 2 aydır artan diz ağrısı, krepitasyon ve eklem tutulması nedeniyle Sol Gonartroz tanısıyla Sol TDP planlanmıştır. Pre-op laboratuvarda Glukoz 114 mg/dL ↑, CRP 8.9 mg/L ↑, Kreatinin 1.17 mg/dL ↑; hasta gece 00:00’dan itibaren ~9 saat aç bırakılmış, sabah Beloc ZOK 25 mg’ı az suyla almış ve pre-op Cezol + Vancotek İV uygulanmıştır.',
    title:
      'Final TDP [Taslak]: Diz Vida-Yuvası (Screw-Home) Mekanizması, Kellgren–Lawrence Evrelemesi, TDP Endikasyonları, Cushing/Lab Yorumu & Pre-Op ERAS/Antibiyotik Kanıtları',
    questionText:
      'Total Diz Protezi (Hasta M.Y. · 13. Hafta Taslak Sunumu) kapsamında; a) Diz eklemindeki 4 ana bağı, "Vida-Yuvası (Screw-Home)" mekanizmasını ve Kellgren–Lawrence Evre 4 bulguları ile TDP endikasyonlarını (3.5 pn), b) Hasta M.Y.’nin DM yokken Glukoz 114 mg/dL ↑, CRP 8.9 ↑ ve Kreatinin 1.17 ↑ bulgularının hemşirelik anlamını (2.5 pn), c) Pre-op ~9 saatlik açlık vs. ERAS açlık protokolünü (Wainwright 2020), sabah Beloc ZOK kuralını ve Vancotek/uzatılmış antibiyotik profilaksisi kanıtını (Kaya S. vd., 2024) (4 pn) açıklayınız.',
    options: [
      {
        id: 'a',
        text: 'ERAS kılavuzu ameliyattan önce en az 18 saat sıvı ve katı açlığı önerir; Beloc ZOK ameliyat sabahı aniden kesilir ve Vancotek 5 dakikada hızlı İV puşe yapılır'
      },
      {
        id: 'b',
        text: '4 bağ: ACL, PCL, MCL (valgus), LCL (varus); Screw-home: tam ekstansiyon sonunda tibianın hafif dış rotasyonuyla eklemi kilitlemesidir; K-L Evre 4’te büyük osteofitler, belirgin eklem aralığı daralması, şiddetli skleroz ve kemik deformitesi görülür (TDP endikasyonu: yürüme <500 m, gece/istirahat ağrısı, konservatif yanıtsızlık); M.Y.’de Glukoz 114 ↑ Cushing’e bağlı steroid/insülin direncini, CRP 8.9 ↑ inflamasyonu, Kreatinin 1.17 ↑ nefrotoksisite riskini gösterir; ERAS berrak sıvı 2 sa / hafif öğün 6 sa önerir, Beloc ZOK sabah az suyla sürdürülür, Vancotek yavaş infüze edilir (Red Man/nefrotoksisite!) ve Kaya S. vd. (2024) tek gün vs. uzatılmış profilakside enfeksiyon farkı olmadığını göstermiştir (p=0.828)'
      },
      {
        id: 'c',
        text: 'Kellgren–Lawrence Evre 4 normal eklemdir; NICE NG226 kılavuzu tüm gonartroz hastalarında rutin hiyalüronik asit enjeksiyonunu birinci basamak önerir'
      },
      {
        id: 'd',
        text: 'Hasta M.Y.’nin Glukoz 114 mg/dL olması hipoglisemi göstergesidir ve Kreatinin 1.17 mg/dL böbrek fonksiyonunun normalin altında çok hızlı çalıştığını gösterir'
      },
      {
        id: 'e',
        text: 'Cezol ve Vancotek profilaksisi kesiden 6 saat sonra başlanmalı ve en az 14 gün İV sürdürülmelidir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'TDP Final Taslak Sunumu (s. 21–31, 33–56, 62–64): 1) **Diz Anatomisi & Gonartroz**: 4 ana bağ ACL, PCL, MCL (valgus) ve LCL (varus); **Vida-Yuvası (Screw-Home)** mekanizması tam ekstansiyon sonunda tibianın hafif dış rotasyonuyla eklemin kilitlenmesidir (Kono vd., 2024). **Kellgren–Lawrence Evre 4**: Büyük osteofitler, eklem aralığında belirgin kayıp, şiddetli subkondral skleroz ve kemik deformitesi. **TDP Endikasyonları**: Rahat yürüme mesafesi **<500 m**, gece/istirahatte dinmeyen ağrı, konservatif tedaviye yanıtsızlık (NICE NG226: hiyalüronik asit rutin önerilmez!). 2) **Hasta M.Y. Pre-Op Lab**: **Glukoz 114 ↑** (DM yok -> **Cushing hastalığına bağlı insülin direnci** -> yara iyileşmesi/enfeksiyon riski!), **CRP 8.9 ↑** (inflamasyon), **Kreatinin 1.17 ↑** (Vancotek, Cipronatin, Petisel/NSAİİ açısından böbrek izlemi!). 3) **ERAS Açlık & İlaç/Antibiyotik Kanıtları**: M.Y. ~9 saat aç kaldı; **ERAS (Wainwright vd., 2020)** berrak sıvı **2 saat**, hafif öğün **6 saat**, ağır öğün **≥8 saat** önerir. **Beloc ZOK** aniden kesilmez, sabah az suyla alınır (Liu vd., 2023; nabız 60/dk kontrolü!). **Cezol** kesiden ≤60 dk önce, **Vancotek** yavaş İV (≥60–120 dk; Red Man/nefrotoksisite/ototoksisite). **Kaya S. vd. (2024 · Van Med J · n=424)**: Tek gün vs. uzatılmış antibiyotik profilaksisi arasında periprostetik enfeksiyon farkı YOKTUR (**p=0.828**).',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Diz Bağları, Vida-Yuvası Mekanizması, K-L Evre 4 & TDP Endikasyonları (3.5 pn):\n- 4 Ana Bağ: ACL (ön çapraz), PCL (arka çapraz), MCL (medial kollateral — valgus) ve LCL (lateral kollateral — varus). Fleksiyon: hamstring; Ekstansiyon: quadriceps.\n- Vida-Yuvası (Screw-Home) Mekanizması: Diz tam ekstansiyona yaklaşırken tibianın hafif dış rotasyonu ile eklemin kilitlenerek ayakta durmada stabilite sağlamasıdır.\n- Kellgren–Lawrence Evre 4: Büyük osteofitler, eklem aralığında belirgin daralma/kayıp, şiddetli subkondral skleroz ve kemik uçlarında deformite.\n- TDP Endikasyonları: Rahat yürüme mesafesi <500 m, gece/istirahatte geçmeyen şiddetli ağrı, konservatif tedaviye yanıtsızlık (NICE NG226: hiyalüronik asit rutin önerilmez).\n2) Hasta M.Y. Pre-Op Laboratuvar & Cushing Yorumu (2.5 pn):\n- Glukoz 114 mg/dL ↑ (DM yok): Cushing hastalığındaki kortizol fazlalığına bağlı olası insülin direnci -> perioperatif hiperglisemi, yara iyileşmesinde gecikme ve enfeksiyon riski açısından kan şekeri izlemi gerekir.\n- CRP 8.9 mg/L ↑: Gonartroz inflamasyon yanıtı / bazal enfeksiyon takibi.\n- Kreatinin 1.17 mg/dL ↑: Sınırda böbrek fonksiyonu -> Vancotek (nefrotoksik!), Cipronatin ve Petisel (normeperidin birikimi) açısından AÇT ve böbrek fonksiyon takibi şarttır.\n3) Pre-Op ERAS Açlık, Beloc ZOK & Antibiyotik Profilaksisi Kanıtı (4 pn):\n- ERAS Açlık (Wainwright vd., 2020): Hasta M.Y. gece 00:00’dan itibaren ~9 saat aç kaldı; ERAS ise berrak sıvı 2 saat, anne sütü 4 saat, hafif öğün 6 saat, ağır öğün ≥8 saat önerir.\n- Beloc ZOK 25 mg (Metoprolol): Aniden kesilmez (rebound taşikardi/HT/iskemi); ameliyat sabahı az suyla alınır, öncesi nabız (60/dk!) ve KB ölçülür.\n- Profilaksi: Cezol (Sefazolin) kesiden ≤60 dk önce İV; Vancotek (Vankomisin) MRSA’ya karşı en az 60–120 dk yavaş İV infüzyonla verilir (Red Man sendromu, nefrotoksisite, ototoksisite!). Kaya S. vd. (2024, n=424): Tek gün vs. uzatılmış profilakside periprostetik enfeksiyon farkı yoktur (p=0.828).',
    rubricItems: [
      {
        id: 'fnl-tdp-01-r1',
        criteria: '4 diz bağı (ACL, PCL, MCL, LCL) + Vida-Yuvası (Screw-Home) mekanizması (tam ekstansiyonda tibia dış rotasyonu/kilitlenme)',
        points: 1.5
      },
      {
        id: 'fnl-tdp-01-r2',
        criteria: 'Kellgren–Lawrence Evre 4 bulguları + TDP endikasyonları (<500 m yürüme, gece/istirahat ağrısı, konservatif yanıtsızlık)',
        points: 2
      },
      {
        id: 'fnl-tdp-01-r3',
        criteria: 'M.Y. Pre-op Lab yorumu: Glukoz 114 ↑ (Cushing/insülin direnci, yara/enfeksiyon), CRP 8.9 ↑, Kreatinin 1.17 ↑ (nefrotoksisite/AÇT)',
        points: 2.5
      },
      {
        id: 'fnl-tdp-01-r4',
        criteria: 'ERAS açlık (2 sa berrak sıvı / 6 sa hafif öğün vs. 9 sa açlık) + Beloc ZOK sabah az suyla devam + Vancotek yavaş infüzyon & Kaya S. (2024) tek gün profilaksi (p=0.828)',
        points: 4
      }
    ],
    keywords: ['Vida-yuvası screw-home', 'Kellgren-Lawrence Evre 4', 'TDP <500 m', 'Cushing Glukoz 114', 'Vancotek Red Man', 'Kaya 2024 p=0.828', 'ERAS açlık 2-6 saat']
  },
  {
    id: 'fnl-tdp-02',
    code: 'FNL-TDP-02',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu [Taslak] (13. Hafta TDP — Hasta M.Y.): Spinal/PACU, DEÜ NVT, Foley (<24 sa) & 8. Saat Erken Mobilizasyon',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu [Taslak · 13. Hafta]: Total Diz Protezi (Hasta M.Y., 59/K · 124 Slayt)',
    pdfPages: [67, 68, 70, 74, 77, 78, 86, 97],
    points: 10,
    caseContext:
      'Hasta M.Y. (59/K): Spinal anestezi + pnömatik turnike altında 1 saatlik Sol TDP ameliyatı geçirdi; Hemovac dren içine 500 mg Transamin uygulandı, kan transfüzyonu yapılmadı. PACU’da Aldrete 8 -> 8 -> 10 olunca servise alındı. Serviste 12:15–13:00 arası sol bacak soğuk ve uyuşuk iken 14:00’te normale döndü; KB 186/108 mmHg’ya yükseldi, ağrı 7–8/10, Foley sonda mevcut, post-op İTAKİ II puanı 19 (Yüksek Risk); post-op orderda Metamizol İV, Contramal PO, Petisel İM, Cipronatin PO ve Enox SC yer almaktadır.',
    title:
      'Final TDP [Taslak]: Transamin & PACU Aldrete, DEÜ 5 Günlük NVT Protokolü (Önal & Bilik 2015), Foley <24 Saat Kanıtı, 8. Saat Erken Mobilizasyon (RCT) & Post-Op İlaç Güvenliği',
    questionText:
      'Hasta M.Y.’nin post-op izlemini kanıta dayalı ilkelerle değerlendirerek; a) Hemovac dren içine Transamin (Traneksamik Asit) verilme amacını, PACU taburculuk Aldrete sınırını ve 12:15–13:00 soğuk/uyuşuk NVT bulgusunun yorumunu + DEÜ 5 günlük NVT sıklığını (3.5 pn), b) Foley sonda çıkarma zamanı (Kategori 1B) ve klempleme kuralı ile Koçoğlu Ağca & Karahan (2025) 8. saat erken mobilizasyon RCT sonucunu (3 pn), c) Post-op KB 186/108 mmHg yönetimini ve Metamizol İV, Cipronatin PO, Petisel İM ile İTAKİ II: 19 düşme riski kurallarını (3.5 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'Foley sonda en az 7 gün tutulup çekilmeden 24 saat önce klemplenmelidir; Metamizol 10 saniyede hızlı İV puşe yapılır ve Cipronatin sütle içilir'
      },
      {
        id: 'b',
        text: 'Transamin (antifibrinolitik) kan kaybı ve transfüzyon ihtiyacını azaltır, Aldrete >9 olunca servise alınır; 12:15–13:00 soğukluk/uyuşukluk spinal anestezi rezidüel bloğudur (14:00 normale döndü -> DEÜ NVT: 0–4 st 1 st, 4–8 st 2 st, 8–24 st 4 st, 24–72 st 6 st, 72–108 st 12 st, 5. gün Stop); Foley sonda tercihen 24 saat içinde çıkarılır (Kat. 1B) ve rutin klempleme/irrigasyon yapılmaz; Koçoğlu Ağca & Karahan (2025, RCT n=68): 8. saatte erken mobilizasyon 20. saatte ağrı ve OMS puanını anlamlı düşürür (p=0.0001); KB 186/108’de ağrı (7–8/10) giderilip antihipertansif/Kapril izlenir, Metamizol en az 5 dk yavaş İV/50–100 mL SF’de 10–15 dk verilir, Cipronatin Ca/Fe/Zn/Mg/Al antasitlerle verilmez, Petisel’de solunum/normeperidin (Kreatinin 1.17) ve İTAKİ 19 yüksek düşme önlemleri uygulanır'
      },
      {
        id: 'c',
        text: 'Modifiye Aldrete skoru ≥4 olduğunda hasta hemen PACU’dan servise çıkarılır ve erken mobilizasyon 5. günde başlatılır'
      },
      {
        id: 'd',
        text: 'Spinal anestezi sonrası 14:00’te bacakta uyuşukluk devam etse de normal kabul edilip NVT takibi sonlandırılır'
      },
      {
        id: 'e',
        text: 'Transamin antikoagülan bir ilaç olup pıhtı eritmek için Hemovac dren içine verilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'TDP Final Taslak Sunumu (s. 67–86, 97): 1) **Transamin & PACU & DEÜ NVT**: **Transamin (Traneksamik asit 500 mg)** antifibrinolitik olup intra-op/post-op kanamayı ve transfüzyon ihtiyacını azaltır (M.Y.’de transfüzyon gerekmedi). PACU çıkışı **Modifiye Aldrete >9** (M.Y. 8 -> 8 -> 10). 12:15–13:00 soğukluk/uyuşukluk spinal anestezi etkisidir; 14:00’te normale dönmesi nörovasküler bütünlüğü teyit eder (düzelmeseydi kompartman/sinir hasarı!). **Önal, Bilik vd. (2015 · DEUHFED)**: 0–4 st saatte 1, 4–8 st 2 saatte 1, 8–24 st 4 saatte 1, 24–72 st 6 saatte 1, 72–108 st 12 saatte 1, **5. gün Stop**. 2) **Foley & Erken Mobilizasyon Kanıtı**: **Foley sonda tercihen 24 saat içinde çıkarılmalıdır (Kategori 1B)**; rutin klempleme veya mesane irrigasyonu YAPILMAZ (Oğuz Erdem & Öztürk, 2024; Ersak vd., 2022). **Koçoğlu Ağca & Karahan (2025 · RCT n=68)**: Post-op **8. saatte erken mobilizasyon** 20. saatte ağrı ve OMS puanını anlamlı düşürür (**p=0.0001**). 3) **KB 186/108 & Post-Op İlaçlar**: Post-op HT pikinde şiddetli ağrının (7–8/10) giderilmesi + düzenli Beloc ZOK + hekim istemiyle Kapril izlemi. **Metamizol İV** en az 5 dk yavaş veya 50–100 mL SF’de 10–15 dk infüzyon (ani hipotansiyon/agranülositoz!); **Cipronatin PO** Ca/Fe/Zn/Mg/Al antasitlerle ve sütle verilmez (şelasyon!); **Petisel İM** solunum depresyonu + normeperidin (Kreatinin 1.17 ↑); **İTAKİ II: 19** (Yüksek Risk) -> yatak alçak, korkuluk kalkık, Walker + hemşire desteği.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Transamin, PACU Aldrete & DEÜ 5 Günlük NVT Protokolü (3.5 pn):\n- Transamin (Traneksamik Asit 500 mg dren içi): Antifibrinolitik etkiyle pıhtı yıkımını engelleyerek artroplasti kan kaybını ve kan transfüzyonu ihtiyacını azaltır.\n- PACU çıkışı: Modifiye Aldrete skoru >9 olmalıdır (M.Y. 8 -> 8 -> 10).\n- 12:15–13:00 soğuk/uyuşuk NVT bulgusu spinal anestezinin geçici rezidüel bloğudur; 14:00’te ılık/his normal/pembe/güçlü nabız/<3–5 sn olması nörovasküler hasar olmadığını gösterir.\n- DEÜ NVT Sıklığı (Önal, Bilik vd., 2015): 0–4 st saatte 1 | 4–8 st 2 saatte 1 | 8–24 st 4 saatte 1 | 24–72 st 6 saatte 1 | 72–108 st 12 saatte 1 | 5. günde sorunsuzsa sonlandırılır.\n2) Foley Sonda (<24 sa) & 8. Saat Erken Mobilizasyon Kanıtı (3 pn):\n- Foley Sonda (Oğuz Erdem & Öztürk 2024; Ersak 2022): Enfeksiyonu önlemek için tercihen 24 SAAT İÇİNDE çıkarılmalıdır (Kategori 1B); çekilmeden önce rutin klempleme veya mesane irrigasyonu YAPILMAZ.\n- Erken Mobilizasyon (Koçoğlu Ağca & Karahan, 2025 · RCT n=68): TDP sonrası 8. saatte erken mobilizasyon, 20. saatte ağrı şiddetini ve OMS puanını istatistiksel olarak anlamlı azaltır (p=0.0001).\n3) Post-Op HT (186/108 mmHg), İlaç Güvenliği & İTAKİ 19 Yönetimi (3.5 pn):\n- KB 186/108 mmHg: Öncelikle tetikleyen post-op 7–8/10 ağrı multimodal analjezi ile kontrol edilir, düzenli Beloc ZOK sürdürülür ve hekim istemiyle antihipertansif (örn. Kapril) uygulanıp 15–30 dk’da bir KB izlenir.\n- Metamizol 1000 mg İV: Ani hipotansiyonu önlemek için en az 5 dk yavaş İV veya 50–100 mL SF içinde 10–15 dk infüzyonla verilir; agranülositoz izlenir.\n- Cipronatin 500 mg PO: Kalsiyum/süt ürünleri, Demir, Çinko ve Mg/Al içeren antasitlerle şelasyon yaptığı için birlikte verilmez; Aşil tendiniti/rüptürü izlenir.\n- Petisel 100 mg İM & İTAKİ II (19 — Yüksek Risk): Solunum (<12/dk), SpO₂, Kreatinin 1.17 ↑ nedeniyle normeperidin toksisitesi (antidot: Nalokson) ve vertigo/opioid düşme önlemleri (yatak alçak, korkuluk kalkık, Walker + yardım) uygulanır.',
    rubricItems: [
      {
        id: 'fnl-tdp-02-r1',
        criteria: 'Transamin (antifibrinolitik/kanama azaltma), PACU Modifiye Aldrete >9 ve 12:15–13:00 spinal etki -> 14:00 normal NVT yorumu',
        points: 1.5
      },
      {
        id: 'fnl-tdp-02-r2',
        criteria: 'DEÜ 5 günlük NVT protokolü (0–4 st 1 st, 4–8 st 2 st, 8–24 st 4 st, 24–72 st 6 st, 72–108 st 12 st, 5. gün Stop)',
        points: 2
      },
      {
        id: 'fnl-tdp-02-r3',
        criteria: 'Foley sonda tercihen <24 sa çıkarılmalı (Kategori 1B, rutin klempleme/irrigasyon yok) + Koçoğlu Ağca & Karahan (2025) 8. saat erken mobilizasyon (p=0.0001)',
        points: 3
      },
      {
        id: 'fnl-tdp-02-r4',
        criteria: 'KB 186/108 yönetimi + Metamizol yavaş İV (5 dk / 50–100 mL SF), Cipronatin şelasyon (Ca/Fe/Zn/Mg/Al), Petisel solunum/Nalokson ve İTAKİ 19 düşme önlemleri',
        points: 3.5
      }
    ],
    keywords: ['Transamin 500 mg', 'Aldrete >9', 'DEÜ NVT 5 gün', 'Foley 24 saat Kategori 1B', 'Koçoğlu Ağca 2025 8. saat', 'Metamizol yavaş İV', 'Cipronatin şelasyon', 'İTAKİ 19']
  },
  {
    id: 'fnl-tdp-03',
    code: 'FNL-TDP-03',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu [Taslak] (13. Hafta TDP — Hasta M.Y.): Popliteal Yastık Yasağı, Merdiven, Antikoagülan Beslenme & Ev Egzersizleri',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu [Taslak · 13. Hafta]: Total Diz Protezi (Hasta M.Y., 59/K · 124 Slayt · s. 101–118)',
    pdfPages: [101, 104, 106, 108, 111, 114, 117],
    points: 10,
    caseContext:
      'Sol Total Diz Protezi (TDP) sonrası taburculuk eğitimine hazırlanan obez ve hipertansif hasta (M.Y., 59/K, BKİ 31.2, HT, antikoagülan kullanımı): Evde yatak pozisyonlaması, tuvalet/banyo güvenliği, merdiven inme-çıkma, HT + yara + kemik + antikoagülan beslenmesi ve 5 temel ev egzersizi planlanmaktadır.',
    title:
      'Final TDP [Taslak]: Diz Çukuruna (Popliteal) Yastık Yasağı, 6 TDP Komplikasyonu, Merdiven/Araç/Tuvalet Kuralları, Beslenme ve 5 Ev Egzersizi',
    questionText:
      'Total Diz Protezi (13. Hafta Taslak Sunumu · s. 101–118) taburculuk ve komplikasyon yönetimi kapsamında; a) TDP sonrası 6 temel komplikasyonu ve sırtüstü yatarken yastığın NEDEN diz çukurunun (popliteal bölge) altına değil de yalnızca ayak bileği/topuk altına konulması gerektiğini (3.5 pn), b) Oturma, tuvalet, diz çökme, ağır yük (>5 kg), merdiven çıkma/inme ve araç/cinsel yaşam süre kurallarını (3.5 pn), c) Yara/kemik/HT/antikoagülan taburculuk beslenme ilkeleri ile 5 temel TDP ev egzersizini ve dikiş alınma zamanını (3 pn) yazınız.',
    options: [
      {
        id: 'a',
        text: 'Sırtüstü yatarken konfor için diz çukurunun altına kalın iki yastık konur; merdiven çıkarken önce ameliyatlı bacak atılır ve antikoagülanla bol yeşil çay önerilir'
      },
      {
        id: 'b',
        text: '6 komplikasyon: Kanama/hematom, protez enfeksiyonu, DVT, PE, nörovasküler yaralanma, eklem sertliği (artrofibrozis); Diz çukuruna (popliteal) yastık KESİNLİKLE YASAKTIR (kalıcı fleksiyon kontraktürü + popliteal ven basısı/DVT yapar) -> yastık yalnızca ayak bileği/topuk altına konarak tam 0° ekstansiyon korunur; Yüksek/sert/kolçaklı sandalye, 4–6 hf klozet yükseltici + duş sandalyesi, alaturka/çömelme ve >5 kg yük yasak, diz çökme ilk 3–6 ay yasak, merdiven çıkarken SAĞLAM / inerken DEĞNEK+AMELİYATLI bacak önde, araç & cinsel yaşam ~4–6 hafta sonra hekim onayıyla; Beslenme: protein + 15–20 mg çinko + 150–200 mg C vit, Ca + D vit (15–20 dk güneş), HT için 1.8 g Na (¼ çay kaşığı tuz), antikoagülanla yeşil çay/bitki çayı & greyfurt yasak / sabit K vit; 5 egzersiz: ayak bileği pompalama, quadriceps izometrik (5–10 sn), düz bacak kaldırma, oturarak diz bükme, havluyla destekli diz bükme (2 dk); dikişler ~15 gün sonra alınır'
      },
      {
        id: 'c',
        text: 'TDP sonrası hastalar 1. haftada alaturka tuvalet kullanabilir, 2. haftada diz çöküp 15 kg yük kaldırabilir'
      },
      {
        id: 'd',
        text: 'Hipertansif TDP hastasında günlük 10 g sodyum önerilir ve yara dikişleri ameliyattan 3 gün sonra evde hasta tarafından alınır'
      },
      {
        id: 'e',
        text: 'TDP’de tek egzersiz 6 hafta tam yatak istirahati olup ayak bileği pompalama ve quadriceps sıkma yasaktır'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'TDP Final Taslak Sunumu Taburculuk & Komplikasyonlar (s. 101–118; AAOS 2024; Bohl 2019; Jette 2020; Chen 2019; Bove 2026): 1) **6 Komplikasyon**: Kanama/hematom, protez enfeksiyonu, DVT, PE, nörovasküler yaralanma ve eklem sertliği (artrofibrozis). **Altın Yastık Kuralı**: Sırtüstü yatarken yastık **YALNIZCA ayak bileği/topuk altına** konur (tam 0° diz ekstansiyonu); **diz çukurunun (popliteal fossa) altına yastık KESİNLİKLE YASAKTIR** çünkü kalıcı fleksiyon kontraktürüne ve popliteal ven basısıyla DVT’ye yol açar! 2) **Günlük Yaşam & Merdiven**: Yan yatma 2–4. haftadan sonra bacak arası boydan boya yastıkla; yüksek/sert/kolçaklı sandalye; alçak koltuk & bacak bacak üstüne atma yasak; 4–6 hf klozet yükseltici + duş sandalyesi; alaturka/çömelme yasak; diz çökme ilk **3–6 ay** yasak; **>5 kg** yük & ani pivot yasak. **Merdiven**: Çıkarken **SAĞLAM** -> ameliyatlı+değnek; inerken **DEĞNEK+AMELİYATLI** -> sağlam. Araç & cinsel yaşam **~4–6 hafta** sonra hekim onayıyla (araçta koltuk geri, önce kalça, sonra iki bacak birlikte). 3) **Beslenme & 5 Ev Egzersizi**: Yara için protein + **15–20 mg çinko** + **150–200 mg C vit**; kemik için Ca + D vit (**15–20 dk güneş**); HT için **1,8 g Na (¼ çay kaşığı tuz)**; antikoagülanla **yeşil çay/bitki çayı & greyfurt YASAK**, K vit sabit. 5 Egzersiz: Ayak bileği pompalama, quadriceps izometrik (5–10 sn), düz bacak kaldırma, oturarak diz bükme, havluyla destekli diz bükme (2 dk). Dikişler **~15 gün** sonra alınır.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) 6 TDP Komplikasyonu & Popliteal Yastık Yasağı (3.5 pn):\n- 6 Komplikasyon: 1) Kanama/hematom, 2) Protez enfeksiyonu, 3) DVT, 4) Pulmoner Emboli (PE), 5) Nörovasküler yaralanma (peroneal sinir/düşük ayak), 6) Eklem sertliği (artrofibrozis).\n- Yastık Kuralı (AAOS 2024): Sırtüstü yatarken diz çukurunun (popliteal bölge) altına yastık KESİNLİKLE KONULMAZ! Çünkü dizi bükülü tutarak kalıcı fleksiyon kontraktürü geliştirir ve popliteal vene bası yaparak venöz staz/DVT riskini artırır. Yastık YALNIZCA ayak bileği/topuk altına konularak tam 0° diz ekstansiyonu korunur.\n2) Güvenli Hareket, Tuvalet, Merdiven, Araç & Cinsel Yaşam Kuralları (3.5 pn):\n- Yan yatma: 2–4. haftadan sonra bacaklar arasına boydan boya yastıkla.\n- Oturma/Tuvalet: Yüksek, sert ve kolçaklı sandalye; alçak koltuk ve bacak bacak üstüne atma yasak; 4–6 hafta klozet yükseltici + duş sandalyesi; alaturka tuvalet ve çömelme yasak.\n- Kısıtlamalar: Diz çökme ilk 3–6 ay yasak; >5 kg ağır yük kaldırma ve ani pivot/dönme yasak.\n- Merdiven: Çıkarken önce SAĞLAM bacak -> ardından ameliyatlı + değnek; inerken önce DEĞNEK + AMELİYATLI bacak -> ardından sağlam bacak.\n- Araç kullanımı & Cinsel yaşam: ~4–6 hafta sonra hekim onayıyla (araçta koltuk geri alınır, önce kalça oturur, sonra iki bacak birlikte içeri alınır).\n3) Beslenme İlkeleri, 5 Ev Egzersizi & Dikiş Zamanı (3 pn):\n- Beslenme: Yara iyileşmesi için protein + 15–20 mg çinko + 150–200 mg C vit; kemik için Ca + D vit (15–20 dk güneş); HT için günlük 1,8 g Na (¼ çay kaşığı tuz); antikoagülanla yeşil çay/bitki çayı ve greyfurt YASAK, K vitamini alımı sabit tutulur.\n- 5 Temel Ev Egzersizi: 1) Ayak bileği pompalama, 2) Quadriceps izometrik (5–10 sn), 3) Düz bacak kaldırma, 4) Oturarak diz bükme, 5) Havluyla destekli diz bükme (2 dk).\n- Yara bakımı: Kuru/temiz tutulur, dikişler yaklaşık 15 gün sonra alınır.',
    rubricItems: [
      {
        id: 'fnl-tdp-03-r1',
        criteria: '6 TDP komplikasyonu (kanama/hematom, enfeksiyon, DVT, PE, NV yaralanma, eklem sertliği/artrofibrozis)',
        points: 1.5
      },
      {
        id: 'fnl-tdp-03-r2',
        criteria: 'Popliteal (diz çukuru) yastık yasağı gerekçesi (fleksiyon kontraktürü + popliteal ven basısı/DVT) ve yastığın yalnızca topuk/ayak bileği altına konulması',
        points: 2
      },
      {
        id: 'fnl-tdp-03-r3',
        criteria: 'Oturma/tuvalet/banyo (4–6 hf klozet yükseltici, alaturka/çömelme yasak, 3–6 ay diz çökme & >5 kg yasak), merdiven (çıkarken sağlam, inerken değnek+ameliyatlı) ve ~4–6 hf araç/cinsel yaşam',
        points: 3.5
      },
      {
        id: 'fnl-tdp-03-r4',
        criteria: 'Beslenme (protein, 15–20 mg çinko, 150–200 mg C vit, Ca/D vit, 1.8 g Na HT, antikoagülanla yeşil çay/greyfurt yasağı) + 5 ev egzersizi + ~15. gün dikiş',
        points: 3
      }
    ],
    keywords: ['popliteal yastık yasağı', 'fleksiyon kontraktürü', 'TDP 6 komplikasyon', 'merdiven kuralı', '1.8 g Na', 'yeşil çay greyfurt antikoagülan', '5 TDP ev egzersizi', '15 gün dikiş']
  },
  {
    id: 'fnl-skol-01',
    code: 'FNL-SKOL-01',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu [Revizesiz Taslak] (14. Hafta Skolyoz — Hasta S.N.Ö.): Konjenital Skolyoz İlerleme Şiddeti, %90 Çoklu Sistem Anomalileri & 8–10 Yaş Füzyon Kuralı',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu [Revizesiz Taslak · 14. Hafta]: Konjenital Skolyoz (Hasta S.N.Ö., 12/K · 113 Slayt · s. 27–35)',
    pdfPages: [27, 29, 31, 32, 33, 34, 35],
    points: 10,
    caseContext:
      'Hasta S.N.Ö. (12/K · 160 cm, 46 kg, BKİ 17,97 — 50. persentil): T6–T10 arası multipl hemivertebra ve T5–T11 posterior füzyon defekti zemininde Konjenital Skolyoz (torakolomber rotoskolyoz) tanısıyla Ortopedi 1 Servisine yatırılmıştır (Mayıs 2026’da T7–T8 laminektomi öyküsü mevcut).',
    title:
      'Final Skolyoz [Taslak]: Konjenital Skolyoz İlerleme Şiddeti Sıralaması (Unilateral Bar + Kontralateral Hemivertebra 14°/yıl), %90 Ek Sistem Anomalileri & Tüm Spinal Aks MR Zorunluluğu',
    questionText:
      'Konjenital Skolyoz (14. Hafta Revizesiz Taslak Sunumu · s. 27–35) patofizyolojisi ve pre-op tarama kapsamında; a) Konjenital skolyozun embriyolojik gelişim haftasını, doğal seyrini (%25 / %25 / %50) ve tiplerinin İLERLEME ŞİDDETİ SIRALAMASINI (en kötü prognoz + yıllık derece dahil) yazınız (3.5 pn), b) Konjenital skolyozda ~%90 oranında görülen eşlik eden sistemik anomalileri yüzdeleriyle (kaburga, intraspinal, kalp, genitoüriner) ve cerrahi öncesi TÜM SPİNAL AKS MR + orta hat cilt bulgularının neden zorunlu olduğunu açıklayınız (3.5 pn), c) Rijit konjenital skolyozda korse tedavisinin yerini ve uzun segment füzyonun NEDEN 8–10 yaşından önce yapılmadığını + küçük yaş alternatiflerini yazınız (3 pn).',
    options: [
      {
        id: 'a',
        text: 'Blok vertebra yılda 25° ilerleyerek en kötü prognozludur; konjenital skolyozda ek organ anomalisi görülmez ve 3 yaşında uzun segment füzyon yapılır'
      },
      {
        id: 'b',
        text: 'Embriyolojik 4–8. hafta (ilk 6 hafta) kusuru; doğal seyir %25 ilerlemez, %25 hafif, %50 hızlı progresyon; İlerleme sırası: Unilateral bar + kontralateral hemivertebra (14°/yıl — EN KÖTÜ) > Multipl hemivertebra > Tam segmente hemivertebra (2–3°/yıl) > Kama vertebra (1–2°/yıl) > Blok vertebra (en stabil); ~%90 ek anomali: Kaburga %57,4, İntraspinal %21,8–35 (ayrık omurilik %36,4, siringomiyeli %18,2, tethered cord -> tüm spinal aks MR şart + orta hat kıllanma/gamze/sinüs/hemanjiyom taraması), Kalp %25, Renal/Ürolojik %20; korse rijit KS’de sınırlı yararlıdır; uzun segment füzyon torasik yetmezlik sendromunu önlemek için 8–10 yaşından önce yapılmaz (büyüme dostu uzayan rod/VEPTR/Shilla veya <5 yaş hemiepifizyodez/hemivertebra eksizyonu seçilir)'
      },
      {
        id: 'c',
        text: 'Konjenital skolyoz yalnızca ergenlikte başlar, tüm hastalarda korse ile tam düzelir ve spinal MR çekilmesi gereksizdir'
      },
      {
        id: 'd',
        text: 'Konjenital skolyozda yalnızca %2 oranında renal anomali vardır, kalp ve intraspinal anomaliler hiç eşlik etmez'
      },
      {
        id: 'e',
        text: 'Kama vertebra en hızlı ilerleyen tiptir ve tüm konjenital skolyozlar %100 spontan düzelir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Skolyoz Final Revizesiz Taslak Sunumu (s. 27–35; Özdemir & Akşan 2021; Ekinci 2023): 1) **Embriyoloji & İlerleme Sırası**: Embriyolojik **4–8. hafta** kusuru (>10° koronal eğrilik; tüm skolyozların %1–4’ü). Doğal seyir: **%25 ilerlemez, %25 hafif, %50 hızlı progresyon**. İlerleme şiddeti: **Unilateral bar + kontralateral hemivertebra (14°/yıl — EN KÖTÜ)** > Multipl hemivertebra (S.N.Ö.!) > Tam segmente hemivertebra (2–3°/yıl) > Kama vertebra (1–2°/yıl) > Blok vertebra (en stabil). 2) **~%90 Sistemik Anomali & MR**: Kaburga **%57,4**, İntraspinal **%21,8–35** (ayrık omurilik malformasyonu %36,4, siringomiyeli %18,2, tethered cord, Chiari tip 2 -> cerrahi traksiyonda felci önlemek için **tüm spinal aks MR** + orta hat cilt bulguları [kıllanma, gamze, dermal sinüs, hemanjiyom, lipom] şart!), Kalp **%25**, Genitoüriner/renal **%20** (renal agenezi, at nalı böbrek), VACTERL/Klippel-Feil. 3) **Tedavi & Yaş Kuralı**: Korse rijit KS’de sınırlı yararlıdır. Cerrahi: 40–50° üzeri, progresyon veya unilateral bar. Uzun segment füzyon göğüs kafesi/akciğer gelişimini bozup **torasik yetmezlik sendromu** yapmamak için **8–10 yaşından önce yapılmaz**; büyüme dostu sistemler (uzayan rod, VEPTR, Shilla), <5 yaş konveks hemiepifizyodez veya izole hemivertebra eksizyonu uygulanır.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) Embriyoloji, Doğal Seyir & İlerleme Şiddeti Sıralaması (3.5 pn):\n- Embriyolojik 4–8. haftalarda (ilk 6 hafta) vertebra oluşum/ayrışma kusuruyla gelişir (>10° koronal deformite; tüm skolyozların %1–4’ü).\n- Doğal seyir: %25 ilerlemez, %25 hafif ilerler, %50 hızlı progresyon gösterir.\n- İlerleme şiddeti (en kötüden en stabile): 1) Unilateral bar + kontralateral hemivertebra (yılda ~14° — EN KÖTÜ PROGNOZ) > 2) Multipl hemivertebra > 3) Tam segmente hemivertebra (yılda 2–3°) > 4) Kama vertebra (yılda 1–2°) > 5) Blok vertebra (en stabil).\n2) Eşlik Eden ~%90 Sistemik Anomaliler & Tüm Spinal Aks MR (3.5 pn):\n- Kaburga anomalileri: %57,4 | İntraspinal anomaliler: %21,8–35 (ayrık omurilik malformasyonu %36,4, siringomiyeli %18,2, tethered cord, Chiari tip 2, intradural lipom) | Konjenital kalp anomalileri: %25 | Genitoüriner/renal anomaliler: %20 (renal agenezi, at nalı böbrek) + VACTERL/Klippel-Feil.\n- Tüm Spinal Aks MR & Cilt Bulguları: Gizli intraspinal anomaliler cerrahi düzeltme/traksiyon sırasında kalıcı paraplejiye yol açabileceği için pre-op tüm spinal aks MR zorunludur; muayenede orta hat kıllanma, gamze, dermal sinüs, hemanjiyom ve lipom taranır.\n3) Korse Sınırı & 8–10 Yaş Uzun Füzyon Kuralı (3 pn):\n- Korse rijit konjenital eğriliklerde sınırlı yararlıdır (esas olarak ikincil/kompansatuvar eğriliklerde destek olabilir).\n- Uzun segment spinal füzyon, akciğer ve göğüs kafesi büyümesini durdurup "torasik yetmezlik sendromu"na neden olacağı için 8–10 YAŞINDAN ÖNCE YAPILMAZ.\n- Erken yaş alternatifleri: Büyüme dostu sistemler (uzayan rod, VEPTR, Shilla), 5 yaş altında konveks hemiepifizyodez ve izole hemivertebrada hemivertebra eksizyonudur.',
    rubricItems: [
      {
        id: 'fnl-skol-01-r1',
        criteria: 'Embriyolojik 4–8. hafta + %25/%25/%50 doğal seyir + Unilateral bar + kontralateral hemivertebra (14°/yıl) başta olmak üzere ilerleme sıralaması',
        points: 3.5
      },
      {
        id: 'fnl-skol-01-r2',
        criteria: 'Sistemik anomaliler (Kaburga %57,4, İntraspinal %21,8–35, Kalp %25, Renal %20) + tüm spinal aks MR ve orta hat cilt bulguları gerekçesi',
        points: 3.5
      },
      {
        id: 'fnl-skol-01-r3',
        criteria: 'Rijit KS’de korsenin sınırlılığı, 8–10 yaşından önce uzun füzyon yapılmaması (torasik yetmezlik) ve büyüme dostu sistemler (uzayan rod/VEPTR/Shilla)',
        points: 3
      }
    ],
    keywords: ['unilateral bar 14 derece', 'multipl hemivertebra', 'tüm spinal aks MR', 'kaburga %57.4', 'intraspinal %21.8-35', 'kalp %25', 'renal %20', '8-10 yaş füzyon yasağı']
  },
  {
    id: 'fnl-skol-02',
    code: 'FNL-SKOL-02',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu [Revizesiz Taslak] (14. Hafta Skolyoz — Hasta S.N.Ö.): 3 Cerrahi İşlem, Kostoplasti Solunum Önceliği, Dren Yok/Kanama, Harizmi II (18p) & NVT',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu [Revizesiz Taslak · 14. Hafta]: Konjenital Skolyoz (Hasta S.N.Ö., 12/K · 113 Slayt · s. 48–83)',
    pdfPages: [48, 50, 52, 57, 61, 62, 65, 73, 74, 75, 81],
    points: 10,
    caseContext:
      'Hasta S.N.Ö. (12/K, 46 kg): Prone pozisyonda IONM eşliğinde ~48 cm insizyonla (1) T5–L4 Posterior Segmentasyon & Enstrümantasyon, (2) L1–L4 Ponte Osteotomisi ve (3) Sağ 5–6–7. Kosta Kostoplastisi geçirdi. Ameliyat sonrası DREN YOK ve FOLEY SONDASI YOK; PACU Aldrete 10/10. Post-op AKG pO₂ 72,6 mmHg ↓, Glukoz 143 ↑; Hemogram Hgb 9,6 g/dL ↓, Htc %27,7 ↓, WBC 11,3 ↑. Post-op 15:00–17:00 arası her iki bacakta solukluk, soğukluk, uyuşukluk ve hareket kısıtlılığı saptanıp 18:00’de pembe/ılık oldu, 02:00’de uyuşukluk tamamen geçti. Ağrı PO 0: 6/10 -> PO 1: 7/10 -> PO 3: 2/10; Harizmi II: 18p (Yüksek Risk); PO 0–3 gaita çıkışı yok; orderda Cezol, Partemol, Ramadex, Enox 40 mg SC, Granitron IV, Omesek PO ve Rodinac IM yer almaktadır.',
    title:
      'Final Skolyoz [Taslak]: S.N.Ö.’de 3 Cerrahi İşlem, Kostoplasti (#1 Solunum) + Dren Yokluğunda Kanama (Hgb 9,6), Harizmi II (18p), İlk 3 Saat NVT Seyri & İlaç Güvenliği',
    questionText:
      'Hasta S.N.Ö.’nün (12/K) post-op bakımını vaka verilerine göre çözümleyerek; a) Uygulanan 3 cerrahi işlemin (T5–L4 enstrümantasyon, L1–L4 Ponte osteotomisi, Sağ 5–6–7 kostoplasti) amacını ve bu vakada #1 hayati önceliğin NEDEN "Etkisiz Solunum Örüntüsü Riski" (pO₂ 72,6 ↓) ve #2 önceliğin DREN OLMAMASINA rağmen "Kanama Riski" (Hgb 9,6 / Htc %27,7) olduğunu açıklayınız (3.5 pn), b) 12 yaşındaki hastada neden Harizmi II (18p) kullanıldığını, post-op 15:00–17:00 uyuşukluk -> 02:00 normalleşme NVT seyrinin ve Foley yokluğunda spontan idrarın nörolojik anlamını + log-rolling kuralını yazınız (3.5 pn), c) Post-op 0–3. gün konstipasyonunun ilaç nedenlerini (Ramadex + Granitron) ve Granitron (QT uzaması) ile Rodinac IM (derin İM + taburculukta NSAİİ füzyon yasağı!) kurallarını belirtiniz (3 pn).',
    options: [
      {
        id: 'a',
        text: 'Dren olmadığı için kanama takibine gerek yoktur; 12 yaşındaki hastada erişkin İTAKİ kullanılır ve Rodinac ampul hızlı İV puşe uygulanır'
      },
      {
        id: 'b',
        text: '3 işlem: T5–L4 pedikül vida+2 rod (stabilizasyon/düzeltme), L1–L4 Ponte osteotomisi (lamina/faset çıkarıp 3B esneklik), Sağ 5–6–7 kostoplasti (rib hump/göğüs simetrisi); #1 Etkisiz Solunum: kostoplasti plevra hasarı (hemotoraks/pnömotoraks/atelektazi) + pO₂ 72,6 ↓ yapar; #2 Kanama: dren yok ama Hgb 9,6 / Htc %27,7 ↓ -> gizli/epidural kanama için vital, sırt pansumanı, seri Hgb ve nörolojik izlem şart; 0–18 yaş pediatrik olduğu için Harizmi II (18p >10p Yüksek Risk) kullanılır; 15:00–17:00 uyuşukluk/soğukluk DEÜ NVT (0–4 sa 1 st, 4–8 sa 2 st, 8–24 sa 4 st) ile izlenip 02:00’de düzeldi + spontan idrar (6–7/gün) kauda ekuina/sfinkter bütünlüğünü doğrular + 2 sa log-roll; konstipasyon (PO 0–3 gaita yok) Ramadex+Granitron+immobilite kaynaklıdır; Granitron QT uzaması yapar; Rodinac sadece derin İM verilir ve taburculukta kemik füzyonunu bozduğu için cerrah onayı olmadan NSAİİ YASAKTIR'
      },
      {
        id: 'c',
        text: 'Kostoplasti yalnızca lomber bölgede yapılır ve solunum sistemini etkilemez; taburculukta hastaya 6 ay düzenli yüksek doz NSAİİ önerilir'
      },
      {
        id: 'd',
        text: 'Post-op ilk 3 saatte bacakta uyuşukluk normal olduğundan NVT takibine gerek kalmaz ve hasta kendi başına dönerek mobilize edilir'
      },
      {
        id: 'e',
        text: 'Granitron diyare yapan bir laksatiftir ve Enox 40 mg SC çocuklarda hiçbir zaman PLT takibi gerektirmez'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Skolyoz Final Revizesiz Taslak (s. 48–83): 1) **3 Cerrahi İşlem & İlk 2 Öncelik**: T5–L4 posterior enstrümantasyon (stabilizasyon), L1–L4 **Ponte osteotomisi** (lamina+faset çıkararak esneklik/3B düzeltme), Sağ 5–6–7. kosta **kostoplasti** (rib hump düzeltme). Kostoplasti göğüs kafesi/plevraya doğrudan müdahale ettiği ve **AKG pO₂ 72,6 mmHg ↓** olduğu için **#1 öncelik Etkisiz Solunum Örüntüsü Riski** (pnömotoraks/hemotoraks/atelektazi); **dren olmamasına rağmen** geniş osteotomi + **Hgb 9,6 g/dL ↓ / Htc %27,7 ↓** nedeniyle **#2 öncelik Kanama Riski**dir (gizli/epidural hematom izlemi!). 2) **Harizmi II & NVT & Log-Roll**: 12 yaş (0–18 yaş pediatrik) -> **Harizmi II: 18p** (eşik >10p Yüksek Risk). DEÜ NVT (0–4 sa 1 st, 4–8 sa 2 st, 8–24 sa 4 st): 15:00–17:00 soluk/soğuk/uyuşuk -> 18:00 pembe/ılık -> 02:00 tam normalleşme (nabız güçlü, KDZ <3–5 sn) + Foley yokken spontan 6–7 kez/gün idrar = sfinkter/spinal kord intakt! 2 saatte bir 2–3 kişiyle **log-rolling**. 3) **Konstipasyon & İlaçlar**: PO 0–3 gaita yok (-5. gün) -> immobilite + **Ramadex** (opioid) + **Granitron** (5-HT3 antagonisti -> **QT uzaması + konstipasyon**); **Rodinac IM** kesinlikle İV puşe yapılmaz (derin İM!) ve **taburculukta kemik füzyonunu engellediği için cerrah onayı olmadan NSAİİ YASAKTIR**.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) 3 Cerrahi İşlem & #1 Solunum / #2 Kanama Önceliği (3.5 pn):\n- T5–L4 Posterior Enstrümantasyon: Pedikül vidaları + 2 rod ile eğriliği düzeltme ve füzyon stabilizasyonu.\n- L1–L4 Ponte Osteotomisi: Lamina ve faset eklemleri çıkararak omurgaya esneklik kazandırıp 3 boyutlu düzeltme oranını artırma.\n- Sağ 5–6–7. Kosta Kostoplastisi: Kaburga çıkıntısını (rib hump) düzeltip göğüs kafesi simetrisini sağlama.\n- #1 Öncelik (Etkisiz Solunum Örüntüsü Riski): Sağ 5–6–7 kostoplasti plevra zedelenmesi (pnömotoraks/hemotoraks) ve atelektazi riski yaratır; AKG pO₂ 72,6 mmHg ↓ hipoksemi göstergesidir.\n- #2 Öncelik (Kanama Riski): Vakada dren yoktur ancak geniş kemik sahası + Hgb 9,6 g/dL ↓ / Htc %27,7 ↓ gizli kanama ve epidural hematom riskini gösterir (sık vital, sırt pansumanı, seri Hgb ve nörolojik izlem şart).\n2) Harizmi II (18p), Post-Op NVT Seyri & Log-Rolling (3.5 pn):\n- Harizmi II (0–18 yaş pediatrik düşme ölçeği): Hasta 12 yaşında olduğu için erişkin İTAKİ yerine Harizmi II kullanılır; post-op 18 puan (>10p = Yüksek Düşme Riski -> alçak yatak, korkuluk, çift destek).\n- NVT & Sfinkter: DEÜ protokolüyle (0–4 sa saatte 1, 4–8 sa 2 sa 1, 8–24 sa 4 sa 1) 15:00–17:00 solukluk/soğukluk/uyuşukluk izlendi, 18:00’de pembe/ılık oldu ve 02:00’de uyuşukluk tamamen geçti. Foley olmadan spontan 6–7 kez/gün idrar çıkışı kauda ekuina/sfinkter bütünlüğünü teyit eder.\n- Log-Rolling: 2 saatte bir 2–3 personel eşliğinde omurgayı bükmeden/burmadan tek blok halinde çevirme + yan yatışta bacak arası yastık.\n3) Konstipasyon, Granitron & Rodinac/NSAİİ Kuralları (3 pn):\n- Konstipasyon (PO 0–3 gaita yok / -5. gün): Hareketsizlik + Ramadex (opioid) + Granitron (5-HT3 antagonisti) kaynaklıdır; Valsalva/ıkınma yasağı, 2–2,5 L su, lifli diyet ve laksatif planlanır.\n- Granitron 3 mg IV: PONV önler ama EKG’de QT UZAMASI ve konstipasyon yapar.\n- Rodinac 75 mg IM: Kesinlikle İV puşe yapılmaz (sadece derin İM!). Daha da önemlisi NSAİİ’ler osteoblastik kemik füzyonunu baskıladığı için TABURCULUKTA CERRAH ONAYI OLMADAN NSAİİ KULLANILMAZ.',
    rubricItems: [
      {
        id: 'fnl-skol-02-r1',
        criteria: '3 cerrahi işlem (T5–L4 enstrümantasyon, L1–L4 Ponte osteotomisi, Sağ 5–6–7 kostoplasti) + #1 Solunum (kostoplasti/pO₂ 72,6) ve #2 Kanama (dren yok/Hgb 9,6/Htc %27,7)',
        points: 3.5
      },
      {
        id: 'fnl-skol-02-r2',
        criteria: 'Pediatrik Harizmi II (18p >10p), DEÜ NVT (15:00–17:00 uyuşukluk -> 02:00 normal), spontan idrar/sfinkter bütünlüğü ve 2 sa log-rolling',
        points: 3.5
      },
      {
        id: 'fnl-skol-02-r3',
        criteria: 'Konstipasyon nedenleri (Ramadex+Granitron+immobilite), Granitron QT uzaması ve Rodinac derin İM + taburculukta NSAİİ kemik füzyonu yasağı',
        points: 3
      }
    ],
    keywords: ['Ponte osteotomisi', 'kostoplasti pO2 72.6', 'dren yok Hgb 9.6', 'Harizmi II 18 puan', 'NVT 02:00 normalleşme', 'Granitron QT', 'NSAİİ füzyon yasağı']
  },
  {
    id: 'fnl-skol-03',
    code: 'FNL-SKOL-03',
    categoryId: 'ortopedi',
    subCategory: 'Final Sunumu [Revizesiz Taslak] (14. Hafta Skolyoz — Hasta S.N.Ö.): 4 Komplikasyon Grubu, ERAS/SOFCOT/Bilik Kanıtları, BLT & 4 Dönem Normal Hayata Dönüş',
    questionFormat: 'klasik_rubrik',
    sourceType: 'final_sunum',
    examSource:
      'Final Vaka Sunumu [Revizesiz Taslak · 14. Hafta]: Konjenital Skolyoz (Hasta S.N.Ö., 12/K · 113 Slayt · s. 84–107)',
    pdfPages: [84, 85, 86, 88, 90, 94, 97, 100, 103, 106],
    points: 10,
    caseContext:
      'T5–L4 posterior enstrümantasyon + L1–L4 Ponte osteotomisi + sağ 5–6–7 kostoplasti sonrası taburculuğa hazırlanan 12 yaşındaki ortaokul öğrencisi Hasta S.N.Ö. (46 kg) ve ailesi için kanıta dayalı komplikasyon önleme, normal hayata/okula dönüş, BLT kuralları ve güvenli/yasak egzersiz programı planlanmaktadır.',
    title:
      'Final Skolyoz [Taslak]: 4 Komplikasyon Grubu (Geç C. acnes & SMA Sendromu), 4 Kanıta Dayalı Çalışma (Su 2024 ERAS, Odent 2020 SOFCOT, Bilik 2018, Kaya 2025), BLT & 4 Dönem İyileşme',
    questionText:
      'Skolyoz cerrahisi komplikasyonları, kanıta dayalı protokoller ve taburculuk eğitimi (14. Hafta Revizesiz Taslak · s. 84–107) kapsamında; a) Skolyoz cerrahisinin 4 komplikasyon grubunu (erken <30 gün vs geç >6 ay enfeksiyon etkeni, implant/adding-on ve ilk haftada safralı kusma yapan SMA sendromu dahil) yazınız (3.5 pn), b) Sunumdaki 4 kanıta dayalı çalışmanın (Kaya 2025, Bilik vd. 2018, Su vd. 2024 ERAS, Odent vd. 2020 SOFCOT) temel klinik çıktısını özetleyiniz (3.5 pn), c) 6–12 hafta BLT kuralları, 4 dönem normal hayata/okula dönüş (2–4 hf okul, 6. ay koşu, 12. ay tam spor), banyo/uyku/grafi takibi ve yasak egzersizleri belirtiniz (3 pn).',
    options: [
      {
        id: 'a',
        text: 'Geç enfeksiyonun etkeni yalnızca virüslerdir; ameliyattan 1 hafta sonra futbol ve ağır halter serbesttir ve küvet banyosu 2. gün başlatılır'
      },
      {
        id: 'b',
        text: '4 Komplikasyon: (1) Nörolojik (<%1 parapleji), (2) Enfeksiyon (erken <30 gün S. aureus/S. epidermidis; geç >6 ay Cutibacterium acnes biyofilm/sinüs traktı), (3) İmplant/Biyomekanik (psödoartroz, rod kırılması, PJK/DJK, Risser 0–2 adding-on), (4) Sistemik (hemotoraks/pnömotoraks/atelektazi, ilk hafta safralı kusmalı SMA sendromu, paralitik ileus, masif kanama); 4 Kanıt: Kaya 2025 (CAE: klorheksidin, kapı trafiği, normotermi, glisemi), Bilik vd. 2018 (17 ergen+9 aile: ağrı/korku, dik durma beden algısı, aile merkezli bakım), Su vd. 2024 (KS ERAS: ilk 3 gün ağrı/IL-6 düşük, >38,5°C ateş %14,1 vs %33,3, yatış 7 vs 8 gün), Odent vd. 2020 (pediatrik VTE <1/1000, SOFCOT ≥4p DMAH + 5–15. gün PLT takibi, >40 kg çorap); BLT 6–12 hf (eğilme yok, >2,5–4 kg yok, dönme yok, >30–45 dk oturma yok); 4 Dönem: Aktif istirahat (1 gün–6 hf, 2–4 hf yarı zamanlı okul), Maks. koruma (6–12 hf), Min. koruma (3–6 ay, yüzme/yürüyüş), Dinamik (6–12 ay: 6. ay koşu, 12. ay tam spor); 5–7. gün ayakta ılık duş (küvet/havuz/deniz & yüzüstü yasak), 2. hf dikiş, 6 hf–3–6–12 ay grafi; yasaklar: yarışmalı yüzme, yoga geriye bükülme, temas sporları, halter, uzun mesafe koşu'
      },
      {
        id: 'c',
        text: 'SOFCOT skorunda tüm çocuklara 1 yıl yüksek doz Varfarin verilir ve ERAS protokolü yatış süresini 14 güne uzatır'
      },
      {
        id: 'd',
        text: 'BLT kuralı yalnızca ilk 24 saat geçerlidir; 10 kg okul çantası ve yogada geriye bükülme ameliyattan 10 gün sonra önerilir'
      },
      {
        id: 'e',
        text: 'İlk haftada safralı kusma (SMA sendromu) normal iştah açılmasıdır ve sırtüstü yatış tamamen yasaklanıp yüzüstü yatış önerilir'
      }
    ],
    correctOptionId: 'b',
    explanation:
      'Skolyoz Final Revizesiz Taslak (s. 84–107): 1) **4 Komplikasyon Grubu**: (1) Nörolojik (<%1 parapleji), (2) Enfeksiyon (erken <30 gün *S. aureus/S. epidermidis*; geç >6 ay ***Cutibacterium acnes*** biyofilm/sinüs traktı), (3) İmplant/Biyomekanik (psödoartroz, rod kırılması, PJK/DJK, Risser 0–2 **adding-on**), (4) Sistemik (hemotoraks/pnömotoraks/atelektazi, ilk haftada safralı kusmalı **SMA sendromu**, paralitik ileus, masif kanama). 2) **4 Kanıta Dayalı Çalışma**: **Kaya (2025)** CAE önleme paketi; **Bilik vd. (2018)** 17 ergen + 9 aile (dik durmanın beden algısına katkısı + ölüm/tekrar ameliyat korkusu); **Su vd. (2024)** KS’de ERAS (ilk 3 gün ağrı/IL-6 düşük, >38,5°C ateş **%14,1 vs %33,3**, yatış **7 vs 8 gün**); **Odent vd. (2020)** pediatrik VTE <1/1000, risk 13->16 yaş artar, **SOFCOT ≥4p DMAH + 5–15. gün PLT**, >40 kg kompresyon çorabı. 3) **BLT, 4 Dönem & Yasaklar**: 6–12 hf BLT (eğilme yok, >2,5–4 kg yok, dönme yok, 30–45 dk üzeri oturma yok). 4 Dönem: 1. Aktif istirahat (1 gün–6 hf; **2–4 hf yarı zamanlı okul**), 2. Maks. koruma (6–12 hf), 3. Min. koruma (3–6 ay; füzyon grafisi+yüzme), 4. Dinamik (6–12 ay; **6. ay koşu, 12. ay tam spor**). 5–7. gün su geçirmez pansumanla ayakta ılık duş (küvet/havuz/deniz & yüzüstü yasak); 2. hf dikiş; 6 hf–3 ay–6 ay–1 yıl grafi. Yasaklar: yarışmalı yüzme, yoga geriye bükülme, futbol/temas sporları, halter/ağırlık, uzun mesafe koşu.',
    officialAnswer:
      'KLASİK SINAV TAM PUAN CEVABI (10 Puan):\n1) 4 Komplikasyon Grubu (3.5 pn):\n- Nörolojik: <%1 parapleji, sinir kökü hasarı (IONM + seri NVT).\n- Enfeksiyon: Erken (<30 gün) S. aureus / S. epidermidis; Geç (>6 ay) Cutibacterium acnes (biyofilm + sinüs traktı!).\n- İmplant / Biyomekanik: Psödoartroz, rod kırılması, PJK/DJK (proksimal/distal bileşke kifozu), Risser 0–2 immatür çocuklarda adding-on fenomeni.\n- Sistemik: Hemotoraks, pnömotoraks, atelektazi, ilk haftada safralı kusma yapan SMA sendromu, paralitik ileus ve masif kanama.\n2) 4 Kanıta Dayalı Çalışma (3.5 pn):\n- Kaya (2025, TOTBİD): CAE önleme -> pre-op klorheksidin banyosu + antibiyotik, intra-op kapı trafiği azaltma + normotermi, post-op steril pansuman + glisemi.\n- Bilik, Karayurt, Savcı & Damar (2018, Acta Paul Enferm.): 17 ergen + 9 aile -> ağrı/bulantı/kabızlık ve ölüm-tekrar ameliyat korkusu; dik durmanın beden algısına pozitif katkısı; bütüncül aile merkezli bakım.\n- Su, Wu & Wang (2024, Scientific Reports): KS’de ERAS -> ilk 3 gün ağrı ve 3. gün IL-6 anlamlı düşük, erken oral alım/gaz çıkışı, >38,5°C ateş düşük (%14,1 vs %33,3), yatış kısa (7 gün vs 8 gün).\n- Odent vd. (2020): Çocuklarda VTE <1/1000 (risk 13 yaşta artar, 16 yaşta erişkin düzeyi); SOFCOT ≤3p hidrasyon+mobilizasyon, ≥4p DMAH + 5–15. günlerde PLT takibi; >40 kg kompresyon çorabı.\n3) BLT (6–12 Hf), 4 Dönem İyileşme, Banyo/Uyku & Yasak Egzersizler (3 pn):\n- BLT (6–12 hafta): Bending (eğilme yok — diz bük), Lifting (>2,5–4 kg yasak), Twisting (dönme yok — tek blok); 30–45 dk üzeri oturma yasak; taburculukta NSAİİ yasak!\n- 4 Dönem: (1) Aktif İstirahat (1. gün–6. hf; 2–4. haftada yarı zamanlı okul), (2) Maksimum Koruma (6–12. hf), (3) Minimum Koruma (3–6. ay; füzyon grafisi + yüzme/yürüyüş), (4) Dinamik Dönem (6–12. ay; 6. ay koşu, 12. ay tam spor).\n- Banyo/Uyku/Takip: 5–7. gün su geçirmez pansumanla ayakta ılık duş (küvet/havuz/deniz yasak); sırtüstü diz altı / yan bacak arası yastık (yüzüstü yasak); 2. hf dikiş; 6. hf–3. ay–6. ay–1. yıl grafi.\n- Yasak Egzersizler: Yarışmalı yüzme, yoga geriye bükülme, futbol/temas sporları, halter/ağırlık ve uzun mesafe koşu.',
    rubricItems: [
      {
        id: 'fnl-skol-03-r1',
        criteria: '4 komplikasyon grubu (nörolojik <%1, erken S. aureus / geç C. acnes biyofilm, psödoartroz/PJK/adding-on, hemotoraks/pnömotoraks/SMA sendromu)',
        points: 3.5
      },
      {
        id: 'fnl-skol-03-r2',
        criteria: '4 kanıta dayalı makale çıktısı: Kaya 2025 (CAE), Bilik vd. 2018 (17 ergen+9 aile), Su vd. 2024 (ERAS 7 vs 8 gün / ateş %14,1 vs %33,3) ve Odent vd. 2020 (SOFCOT ≥4p DMAH + 5–15. gün PLT)',
        points: 3.5
      },
      {
        id: 'fnl-skol-03-r3',
        criteria: 'BLT (6–12 hf, >2,5–4 kg, 30–45 dk oturma), 4 dönem (2–4 hf okul, 6. ay koşu, 12. ay spor), 5–7. gün duş/yüzüstü yasağı ve yasak egzersizler',
        points: 3
      }
    ],
    keywords: ['Cutibacterium acnes', 'adding-on fenomeni', 'Su 2024 ERAS', 'Odent 2020 SOFCOT PLT', 'Bilik 2018', 'Kaya 2025 CAE', 'BLT 2.5-4 kg', '4 dönem normal hayata dönüş']
  }
];





