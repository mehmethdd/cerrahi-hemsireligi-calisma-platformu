import { AcademicLectureWeek } from '../types/academicLecture';

export const ACADEMIC_LECTURES_FINAL: AcademicLectureWeek[] = [
  {
    id: 'akad-hafta-09',
    weekNumber: 9,
    weekLabel: '9. Hafta',
    dateLabel: '12.11.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Vasküler Rehabilitasyon Hemşireliği',
    title: 'Ekstremite Ampütasyonu Cerrahisi, Güdük Bakımı ve Fantom Ağrı Yönetimi',
    shortTitle: 'Ampütasyon, Güdük & Fantom Ağrı',
    abstract:
      'Alt ekstremite ampütasyonları başta kronik ekstremiteyi tehdit eden iskemi (CLTI) ve diyabetik ayak ülserleri olmak üzere travma, malignite ve kontrolsüz enfeksiyon nedeniyle uygulanır. Bu bölüm; VA/DoD Alt Ekstremite Ampütasyon Rehabilitasyon Kılavuzu, IWGDF Diyabetik Ayak Kılavuzu ve temel cerrahi hemşireliği ders kitaplarına dayanarak ampütasyon düzeylerini, rezidüel ekstremite (güdük) şekillendirmesini, fleksiyon kontraktürünün önlenmesini, fantom ekstremite ağrısının nörofizyolojisini ve psikososyal uyumu inceler.',
    estimatedReadMinutes: 11,
    keywords: [
      'Ampütasyon Düzeyleri',
      'Rezidüel Ekstremite (Güdük)',
      'Sekiz Şeklinde Bandajlama',
      'Fleksiyon Kontraktürü',
      'Fantom Ekstremite Ağrısı',
      'Ayna Terapisi'
    ],
    sections: [
      {
        id: 'ak9-sec-1',
        heading: '1. Etiyoloji, Ampütasyon Düzeyi Seçimi ve Erken Postoperatif Hemostaz',
        paragraphs: [
          'Alt ekstremite ampütasyonlarının %80’inden fazlası periferik arter hastalığı (PAH) ve diyabetes mellitus komplikasyonlarına (nöropati, iskemi, derin osteomiyelit) bağlıdır [1, 3]. Cerrahi düzey belirlenirken iki temel ilke dengelenir: yeterli doku perfüzyonuyla primer yara iyileşmesini sağlamak (transkütanöz oksijen basıncı TcPO2 ≥30–40 mmHg) ve protezle yürümede enerji tüketimini azaltmak için mümkün olan en fazla eklem ve uzunluğu (özellikle diz eklemini) korumak [2, 3].',
          'Diz altı (transtibial) ampütasyonda yürüme için gereken ek enerji harcaması yaklaşık %15–40 iken, diz üstü (transfemoral) ampütasyonda bu oran %65–100’e yükselir [2]. Erken postoperatif dönemde en acil komplikasyon büyük arter ligatüründen kaynaklanan kanamadır; bu nedenle ilk 48 saat boyunca hasta yatağı yanında acil turnike hazır bulundurulmalı, drenaj ve pansuman sık izlenmelidir [1, 4].'
        ],
        structuredPoints: [
          {
            term: 'Erken Güdük Elevasyonu ve Kontraktür Dengesi',
            detail:
              'İlk 24 saatte ödemi azaltmak için yatak ayak ucu yükseltilebilir; ancak ilk 24–48 saatten sonra güdük altına yastık yerleştirilmesi kalça ve diz fleksiyon kontraktürüne yol açtığı için kesinlikle önerilmez [1, 2, 4].',
            citationIds: [1, 2, 4]
          },
          {
            term: 'Prone (Yüzüstü) Pozisyon Egzersizi',
            detail:
              'Kalça fleksiyon kontraktürünü önlemek amacıyla cerrah onayıyla post-op 24–48. saatten itibaren hastanın günde 3–4 kez 20–30 dakika yüzüstü yatması ve güdüğü addüksiyon/ekstansiyonda tutması desteklenir [1, 2].',
            citationIds: [1, 2]
          }
        ]
      },
      {
        id: 'ak9-sec-2',
        heading: '2. Rezidüel Ekstremite (Güdük) Şekillendirme ve Kompresyon İlkeleri',
        paragraphs: [
          'Protez soketine sağlıklı uyum için güdüğün ödemden arındırılarak konik (distalden proksimale doğru genişleyen) forma kavuşturulması gerekir [1, 2]. VA/DoD (2022) kılavuzu, iyileşme sürecinde ödem kontrolü ve güdük olgunlaşması için rijit/yarı rijit çıkarılabilir pansumanları (RRD), elastik kompresyon çoraplarını (shrinker) veya sekiz şeklinde (figure-of-eight) elastik bandajlamayı önerir [2].',
          'Dairesel (sirküler) bandajlama venöz dönüşü bozarak turnike etkisi ve distal iskemi/nekroz oluşturduğu için kesinlikle kontrendikedir; bandaj her zaman distalde daha sıkı, proksimalde daha gevşek olacak biçimde diagonal sekiz şeklinde sarılmalı ve her 4–6 saatte bir açılarak cilt bütünlüğü değerlendirilmelidir [1, 2, 4].'
        ],
        structuredPoints: [
          {
            term: 'Güdük Deri Bakımı ve Desensitizasyon',
            detail:
              'İnsizyon kapandıktan sonra güdük her gün ılık su ve pH-nötr sabunla yıkanıp nazikçe kurulanır; cildi aşırı yumuşatarak maserasyona yol açan yağlı losyonlar protez öncesi sürülmez, hassasiyeti azaltmak için yumuşak havluyla kademeli dokunma/masaj uygulanır [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'Sağlam Ekstremitenin Korunması',
            detail:
              'Vasküler/diyabetik ampütasyonda karşı ekstremite yüksek risk altındadır; IWGDF kılavuzu günlük ayna ile ayak muayenesi, çıplak ayakla yürümeme, nöropatiye uygun kapalı ayakkabı ve glisemik kontrolü zorunlu kılar [3].',
            citationIds: [3]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 9.1: Ampütasyon Sonrası Ağrı ve Duyu Fenomenlerinin Akademik Ayırımı',
          headers: ['Fenomen', 'Mekanizma', 'Klinik Karakteristik', 'Kanıta Dayalı Yönetim'],
          rows: [
            ['Fantom Ekstremite Duyusu', 'Somatosensoriyel korteksteki vücut haritasının devamlılığı', 'Ağrısız olarak eksik uzvun varlığını, pozisyonunu veya karıncalanmasını hissetme (normaldir)', 'Hastaya fizyolojik olduğu açıklanarak güvence verilmesi'],
            ['Fantom Ekstremite Ağrısı', 'Periferik nöroma + spinal santral sensitizasyon + kortikal reorganizasyon', 'Olmayan uzuvda yanıcı, elektrik çarpması, bıçak saplanır veya ezici nöropatik ağrı', 'Gabapentinoidler (gabapentin/pregabalin), SNRI/TCA, ayna terapisi, TENS, multimodal perioperatif analjezi'],
            ['Rezidüel (Güdük) Ağrısı', 'Cerrahi insizyon, lokal iskemi, enfeksiyon, kemik spuru veya nöroma', 'Kalan ekstremitenin kendisinde lokalize somatik veya nöropatik ağrı', 'Yara/iskemi değerlendirmesi, soket uyumu, uygun analjezi']
          ]
        }
      },
      {
        id: 'ak9-sec-3',
        heading: '3. Fantom Ekstremite Ağrısı Nörofizyolojisi ve Beden İmajına Psikososyal Uyum',
        paragraphs: [
          'Fantom ekstremite ağrısı, ampütasyon geçiren bireylerin %60–80’inde görülen gerçek bir nöropatik ağrı sendromudur [2, 4]. Flor (2002) ve modern nörogörüntüleme çalışmaları, afferent girdi kaybı sonrası primer somatosensoriyel kortekste komşu alanların kayıp ekstremite bölgesini işgal etmesiyle oluşan maladaptif kortikal reorganizasyonun fantom ağrının şiddetiyle doğrudan ilişkili olduğunu ortaya koymuştur [4].',
          'Tedavide farmakolojik seçenekler (gabapentin, pregabalin, amitriptilin, duloksetin) yanında görsel-motor geri bildirimle kortikal temsili yeniden düzenleyen ayna terapisi (mirror therapy) ve dereceli motor imgeleme (graded motor imagery) yüksek klinik etkinlik gösterir [2, 4]. Ekstremite kaybı aynı zamanda yas sürecini ve beden imajı bozulmasını tetikler; hemşire hastanın duygularını ifade etmesini kolaylaştırmalı, güdüğe bakma ve bakıma katılma sürecini kademeli olarak desteklemelidir [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Preemptif ve Multimodal Analjezi',
            detail:
              'Cerrahi öncesi var olan şiddetli iskemik ağrının iyi kontrolü ve intraoperatif/postoperatif periferik sinir kateterleri veya epidural analjezi santral sensitizasyonu ve kronik fantom ağrı riskini azaltabilir [2, 4].',
            citationIds: [2, 4]
          },
          {
            term: 'Psikososyal ve Akran Desteği',
            detail:
              'VA/DoD kılavuzu, depresyon ve anksiyete taramasının (PHQ-9/GAD-7) rutin yapılmasını ve benzer ampütasyon deneyimi olan eğitimli akran ziyaretçileriyle (peer support) buluşturmayı önerir [2].',
            citationIds: [2]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Transtibial ampütasyon sonrası erken ödem kontrolü, travmadan koruma ve proteze hazırlık için çıkarılabilir rijit pansuman (RRD) veya uygun kompresyon (shrinker/sekiz bandaj) kullanılmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Orta-Yüksek Kanıt',
        sourceShort: 'VA/DoD Lower Limb Amputation CPG (2022)',
        citationId: 2
      },
      {
        recommendation:
          'Fantom ekstremite ağrısının yönetiminde farmakolojik nöropatik ajanlar (gabapentinoid/SNRI) ayna terapisi ve dereceli motor imgeleme gibi non-farmakolojik yaklaşımlarla kombine edilmelidir.',
        evidenceLevel: 'Orta-Güçlü Öneri · RKÇ Kanıtı',
        sourceShort: 'VA/DoD CPG (2022) & Flor (2002)',
        citationId: 4
      },
      {
        recommendation:
          'Diyabetik/vasküler ampütasyon geçiren hastalarda karşı ayağın ülserasyon ve ampütasyonunu önlemek için yapılandırılmış günlük ayak bakımı ve terapötik ayakkabı eğitimi verilmelidir.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'IWGDF Guidelines (2023)',
        citationId: 3
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 12 · Konfor',
        nandaDiagnosis: 'Kronik / Akut Nöropatik Ağrı (Fantom Ekstremite Ağrısı ve Cerrahi Travmaya Bağlı)',
        nocOutcome: 'Ağrı Kontrolü; Ağrı Düzeyi (NRS ≤3/10)',
        nicInterventions: [
          'Güdük ağrısı ile fantom ağrıyı ayırt ederek şiddet, nitelik (yanıcı, elektriklenme) ve tetikleyicileri kayıt altına alma',
          'Hastaya fantom ağrının psikolojik değil gerçek nörofizyolojik bir ağrı olduğunu açıklayarak güven oluşturma',
          'Reçete edilen gabapentinoid/multimodal analjezikleri düzenli uygulama ve ayna terapisi seanslarını fizyoterapi ile koordine etme'
        ],
        rationale:
          'Fantom ağrının hastaya gerçekliğinin onaylanması anksiyeteyi azaltır; kortikal yeniden haritalamaya yönelik ayna terapisi ve nöropatik ajanlar santral sensitizasyonu baskılar [2, 4].',
        citationId: 4
      },
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Fiziksel Mobilitede Bozulma ve Eklem Kontraktürü Riski',
        nocOutcome: 'Eklem Hareketi; Transfer Performansı; Mobilite',
        nicInterventions: [
          'Post-op 24–48. saatten sonra güdük altına yastık koymama, hastanın uzun süre diz/kalça fleksiyonda oturmasını önleme',
          'Kontrendikasyon yoksa günde 3 kez 20–30 dk yüzüstü (prone) pozisyon ve kalça ekstansiyon-addüksiyon egzersizleri yaptırma',
          'Sekiz şeklinde elastik bandajlama veya shrinker uygulamasını doğru gerilim gradyanıyla öğretme'
        ],
        rationale:
          'Kalça veya diz fleksiyon kontraktürü gelişmesi protez hizalamasını ve ağırlık aktarımını imkânsız hâle getirerek fonksiyonel bağımsızlığı kalıcı olarak sınırlar [1, 2].',
        citationId: 2
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Transkütanöz Oksijen Basıncı (TcPO2)',
        referenceRange: '≥40 mmHg (İyi yara iyileşme olasılığı)',
        pathologicalThreshold: '<20–30 mmHg (Güdük iyileşmeme / iskemi riski)',
        physiologicalRationale: 'Ampütasyon düzeyi kararında cilt mikrosirkülasyonunun objektif oksijenasyon ölçütüdür.'
      },
      {
        parameter: 'İlk 24–48 Saat Güdük Elevasyon Sınırı',
        referenceRange: 'Sadece ilk 24 saatte yatak ayak ucu elevasyonu',
        pathologicalThreshold: '>48 saat güdük altı yastık (fleksiyon kontraktürü)',
        physiologicalRationale: 'Uzamış kalça/diz fleksiyonu iliopsoas ve hamstring kısalmasına yol açar.'
      },
      {
        parameter: 'Bandaj Değişim ve Cilt Kontrol Aralığı',
        referenceRange: 'Her 4 – 6 saatte bir (veya kırışınca derhal)',
        pathologicalThreshold: 'Dairesel sıkı sarım, solukluk, zonklayıcı ağrı',
        physiologicalRationale: 'Sirküler basınç iskemik deri ülserine ve insizyon ayrılmasına neden olur.'
      },
      {
        parameter: 'Hemoglobin A1c (Diyabetik Ampütasyon)',
        referenceRange: '<%7,0 (yara iyileşmesi & karşı ayak koruması)',
        pathologicalThreshold: '>%8,5 (yüksek enfeksiyon ve re-ampütasyon riski)',
        physiologicalRationale: 'Kronik hiperglisemi nötrofil kemotaksisini ve kollajen çapraz bağlanmasını bozar.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 41: Amputation Nursing Management). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Department of Veterans Affairs & Department of Defense (VA/DoD). (2022). VA/DoD Clinical Practice Guideline for Rehabilitation of Individuals with Lower Limb Amputation. Washington, DC: U.S. Government Printing Office.',
        sourceType: 'kilavuz',
        year: 2022
      },
      {
        id: 3,
        citation:
          'Schaper, N. C., van Netten, J. J., Apelqvist, J., et al. (2023). Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes/Metabolism Research and Reviews, e3657.',
        sourceType: 'kilavuz',
        year: 2023
      },
      {
        id: 4,
        citation:
          'Flor, H. (2002). Phantom-limb pain: characteristics, causes, and treatment. The Lancet Neurology, 1(3), 182–189.',
        sourceType: 'derleme_makale',
        year: 2002
      }
    ]
  },

  {
    id: 'akad-hafta-10',
    weekNumber: 10,
    weekLabel: '10. Hafta',
    dateLabel: '19.11.2026',
    examPeriod: 'final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Vasküler Cerrahi Hemşireliği',
    title: 'Aort ve Visseral Arter Anevrizma Cerrahisi (Açık Onarım ve EVAR) Hemşireliği',
    shortTitle: 'Anevrizma Cerrahisi (Açık & EVAR)',
    abstract:
      'Arteriyel anevrizma, damar duvarının tüm tabakalarının (gerçek anevrizma) normal çapının ≥%50’si oranında kalıcı ve lokalize dilatasyonudur. Bu akademik bölüm; SVS (2018), ACC/AHA Aort Hastalıkları (2022) ve ESVS (2024) kılavuzlarına dayanarak abdominal aort ve visseral arter anevrizmalarının patogenezini, rüptür eşiklerini, açık cerrahi onarım ile endovasküler anevrizma onarımının (EVAR) karşılaştırmalı hemşirelik bakımını, endoleak sınıflandırmasını ve organ perfüzyonu izlemini sunar.',
    estimatedReadMinutes: 12,
    keywords: [
      'Abdominal Aort Anevrizması (AAA)',
      'Visseral / Renal Arter Anevrizması',
      'EVAR ve Endoleak',
      'Kros-Klemp İskemisi',
      'Renal ve Mezenterik Perfüzyon',
      'Spinal Kord İskemisi'
    ],
    sections: [
      {
        id: 'ak10-sec-1',
        heading: '1. Anevrizma Patogenezi, Laplace Yasası ve Girişim Endikasyonları',
        paragraphs: [
          'Anevrizma gelişimi, tunika mediadaki elastin ve kollajen liflerinin matriks metalloproteinazlar (MMP-2, MMP-9) aracılığıyla kronik dejenerasyonu, ateroskleroz, hipertansiyon, sigara kullanımı ve genetik bağ dokusu bozukluklarının (Marfan, Ehlers-Danlos) etkileşimiyle ortaya çıkar [1, 2]. Laplace Yasası’na (Duvar Gerilimi T = Basınç × Yarıçap / Duvar Kalınlığı) göre damar çapı genişledikçe duvar gerilimi katlanarak artar ve rüptür riski yükselir [1, 2].',
          'SVS (2018) ve ESVS (2024) kılavuzlarına göre asemptomatik infrarenal abdominal aort anevrizmasında (AAA) elektif onarım eşiği erkeklerde ≥5,5 cm, kadınlarda ≥5,0 cm veya yılda >1,0 cm hızlı büyüme saptanmasıdır [2, 3]. Visseral/renal arter anevrizmalarında ise genellikle >2,0–3,0 cm çap, semptomatik seyir, refrakter renovasküler hipertansiyon veya gebelik çağındaki kadın hasta varlığı rüptür riski nedeniyle müdahale endikasyonudur [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'Rüptüre AAA Klasik Triadı ve Palpasyon Uyarısı',
            detail:
              'Ani şiddetli karın/sırt/yan ağrısı, hipotansiyon/hipovolemik şok ve pulsatil abdominal kitle rüptürü düşündürür; bilinen anevrizmada derin abdominal palpasyon rüptürü tetikleyebileceğinden kesinlikle kaçınılır [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'İzin Verilen Hipotansiyon (Permissive Hypotension)',
            detail:
              'Rüptüre anevrizmada ameliyathaneye alınana kadar aşırı sıvı resüsitasyonu pıhtıyı yerinden oynatarak kanamayı artırır; ESVS kılavuzu bilinç açık kalacak şekilde SKB 70–90 mmHg hedefiyle kısıtlı resüsitasyonu önerir [3].',
            citationIds: [3]
          }
        ]
      },
      {
        id: 'ak10-sec-2',
        heading: '2. Açık Cerrahi Onarım vs. EVAR ve Postoperatif Organ Perfüzyon İzlemi',
        paragraphs: [
          'Açık aort onarımında transperitoneal veya retroperitoneal yaklaşımla aorta kros-klemp konularak anevrizma kesesi açılır ve sentetik (Dacron veya PTFE) greft anastomoz edilir [1, 3]. Aort kros-klempi sırasında proksimalde sol ventrikül ardyükü artarken, distalde böbrek, bağırsak, spinal kord ve alt ekstremitelerde iskemi gelişir; klemp açıldığında (deklempleme) biriken laktik asit ve potasyumun dolaşıma katılmasıyla “deklempleme hipotansiyonu” ve metabolik asidoz oluşabilir [1, 2].',
          'Endovasküler Anevrizma Onarımı (EVAR) ise bilateral femoral arterlerden kateterle stent-greft yerleştirilerek anevrizma kesesinin dolaşımdan dışlanmasıdır [3]. EVAR erken dönem (30 günlük) mortaliteyi ve yoğun bakım süresini açık cerrahiye kıyasla belirgin biçimde azaltır; ancak kontrast nefropatisi, femoral giriş yeri hematomu/psödoanevrizması ve stent-greft dışına kan sızması (endoleak) nedeniyle ömür boyu görüntüleme izlemi gerektirir [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'Renal Perfüzyon ve Kontrast Nefropatisi İzlemi',
            detail:
              'Suprarenal klemp veya EVAR’da iyotlu kontrast maruziyeti akut böbrek hasarına yol açabilir; saatlik idrar çıkışı (≥0,5 mL/kg/saat veya ≥30 mL/saat), serum kreatinin, BUN ve eGFR yakından izlenir [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'İskemik Kolit (Mezenterik İskemi) Alarmı',
            detail:
              'İnferior mezenterik arter (İMA) perfüzyonunun bozulması post-op 24–72 saatte açıklanamayan laktat artışı, lökositoz, karın distansiyonu ve kanlı diyare (melena/hematokezya) ile kendini gösterir; acil kolonoskopi ve cerrahi değerlendirme gerektirir [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'Spinal Kord İskemisi (Adamkiewicz Arteri)',
            detail:
              'Torakoabdominal onarımlarda interkostal/lumbar arterlerin kapanması alt ekstremite paraplejisine yol açabilir; ortalama arter basıncının (MAP) ≥80–90 mmHg tutulması ve gerektiğinde BOS drenajı nöroprotektif standarttır [2].',
            citationIds: [2]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 10.1: EVAR Sonrası Endoleak Sınıflandırması ve Klinik Önemi (SVS / ESVS Kılavuzları)',
          headers: ['Endoleak Tipi', 'Anatomik Kaynak', 'Anevrizma Kesesi Basıncı / Risk', 'Standart Yönetim'],
          rows: [
            ['Tip I (Ia / Ib)', 'Proksimal (Ia) veya distal (Ib) stent-greft tutunma bölgesinden sızma', 'Yüksek sistemik basınç · Acil rüptür riski', 'Derhal endovasküler balon/ekstansiyon veya açık onarım'],
            ['Tip II', 'Lumbar arterler veya İMA’dan kese içine retrograd kollateral doluş (en sık tip)', 'Genellikle düşük basınç; çoğunlukla benign', 'Kese büyümesi (<5–10 mm) yoksa seri BT/USG takibi; büyürse embolizasyon'],
            ['Tip III', 'Modüler stent-greft bileşenleri arasında ayrılma veya greft kumaş yırtığı', 'Yüksek sistemik basınç · Acil rüptür riski', 'Derhal ek stent-greft ile yeniden kaplama (relining)'],
            ['Tip IV', 'İntraoperatif yüksek antikoagülasyon altında greft duvar porozitesi', 'Geçici ve kendi kendini sınırlayan', 'Genellikle ek girişim gerektirmez; takip'],
            ['Tip V (Endotansiyon)', 'Görüntülemede sızıntı saptanmadan kese çapının artmaya devam etmesi', 'Orta-yüksek; progresif genişleme riski', 'Yakın izlem, büyüme sürerse relining veya açık dönüşüm']
          ]
        }
      },
      {
        id: 'ak10-sec-3',
        heading: '3. Perioperatif Hemodinamik Kontrol, Femoral Giriş Yeri ve Uzun Dönem İzlem',
        paragraphs: [
          'Anevrizma onarımı sonrasında anastomoz hattında sütür gerilimini ve kanamayı önlemek için sistolik kan basıncının sıkı kontrolü (genellikle SKB 100–130 mmHg, greft ve kılavuz hedefine göre) esastır; hem şiddetli hipertansiyon (kanama/rüptür) hem de derin hipotansiyon (greft trombozu ve böbrek iskemisi) eşit derecede tehlikelidir [1, 2].',
          'EVAR sonrası femoral arter giriş yerinden kanama veya retroperitoneal hematomu önlemek için ilk 4–6 saat boyunca hastanın bacağı düz (kalça fleksiyonu <30°) tutulur, distal dorsalis pedis/posterior tibial nabızlar el Doppleri ile saatlik izlenir ve taburculukta ömür boyu sigara bırakma, statin, antiplatelet tedavi ve yıllık BT anjiyografi/Duplex USG randevularının hayati önemi vurgulanır [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'Greft Enfeksiyonu ve Aortoenterik Fistül Farkındalığı',
            detail:
              'Geç dönemde açıklanamayan ateş, lökositoz veya “haberci (herald) gastrointestinal kanama” sentetik greft enfeksiyonu veya sekonder aortoenterik fistülün ölümcül uyarı işaretleridir [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'Anevrizma Genişlemesini Yavaşlatan Yaşam Tarzı',
            detail:
              'Sigaranın kesin olarak bırakılması anevrizma büyüme hızını yavaşlatan ve kardiyovasküler mortaliteyi azaltan en güçlü değiştirilebilir faktördür (Sınıf I) [2, 3].',
            citationIds: [2, 3]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Anatomik olarak uygun infrarenal AAA hastalarında erken perioperatif mortalite ve morbidite avantajı nedeniyle EVAR öncelikli seçenek olarak değerlendirilmeli, ancak yaşam boyu düzenli görüntüleme izlemi planlanmalıdır.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi A',
        sourceShort: 'ESVS AAA Guidelines (2024)',
        citationId: 3
      },
      {
        recommendation:
          'Tip I ve Tip III endoleak saptandığında anevrizma kesesi sistemik basınca maruz kaldığından rüptürü önlemek amacıyla gecikmeden endovasküler veya cerrahi yeniden girişim uygulanmalıdır.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi B',
        sourceShort: 'SVS (2018) & ESVS (2024)',
        citationId: 3
      },
      {
        recommendation:
          'Aort anevrizması olan tüm hastalarda sigaranın bırakılması, antihipertansif tedavi ve statin ile agresif kardiyovasküler risk yönetimi uygulanmalıdır.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi A',
        sourceShort: 'ACC/AHA Aortic Disease Guideline (2022)',
        citationId: 2
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Etkisiz Renal, Gastrointestinal ve Periferik Doku Perfüzyonu Riski',
        nocOutcome: 'Doku Perfüzyonu: Renal, Abdominal Organlar ve Periferik',
        nicInterventions: [
          'Saatlik idrar çıkışı (≥30 mL/saat), serum kreatinin ve potasyum izlemi (özellikle suprarenal klemp ve EVAR kontrastı sonrası)',
          'Her 1–2 saatte bir bilateral femoral, popliteal, dorsalis pedis ve posterior tibial nabızların (gerekirse el Doppleriyle) ve cilt ısısının kontrolü',
          'Bağırsak sesleri, karın distansiyonu, kanlı dışkılama ve arteriyel laktat düzeyi ile mezenterik iskemi izlemi'
        ],
        rationale:
          'Aort klempi, ateroembolizm (trash foot) veya greft trombozu böbrek, bağırsak ve alt ekstremite perfüzyonunu saatler içinde tehdit edebilir [1, 2, 3].',
        citationId: 2
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Kanama Riski (Anastomoz Hattı, Retroperitoneal Alan veya Femoral Giriş Yeri)',
        nocOutcome: 'Kan Kaybı Şiddeti (Yok); Hemodinamik Stabilite',
        nicInterventions: [
          'Arteriyel kan basıncını hedef dar aralıkta (hipertansif piklerden kaçınarak) sürekli monitörize etme',
          'EVAR sonrası femoral giriş yerinde hematom, ekimoz, üfürüm/tril ve bel/yan ağrısı (retroperitoneal kanama) değerlendirmesi',
          'Seri hemoglobin/hematokrit ve karın çevresi ölçümü takibi'
        ],
        rationale:
          'Ani sistolik basınç yükselmeleri taze vasküler anastomozda sütür ayrılmasına yol açarken, retroperitoneal kanama görünür dış kanama olmadan hızla hipovolemik şoka ilerleyebilir [1, 3].',
        citationId: 3
      }
    ],
    clinicalParameters: [
      {
        parameter: 'AAA Elektif Onarım Çap Eşiği',
        referenceRange: '<5,5 cm (Erkek) / <5,0 cm (Kadın) izlem',
        pathologicalThreshold: '≥5,5 cm (E), ≥5,0 cm (K) veya >1,0 cm/yıl büyüme',
        physiologicalRationale: 'Bu eşiklerin üzerinde yıllık spontan rüptür riski elektif cerrahi riskini aşar.'
      },
      {
        parameter: 'Saatlik İdrar Çıkışı (Renal Perfüzyon)',
        referenceRange: '≥0,5 mL/kg/saat (≥30 mL/saat)',
        pathologicalThreshold: '<0,5 mL/kg/saat (ardışık 2 saat oligüri)',
        physiologicalRationale: 'Renal arter obstrüksiyonu, aort klemp iskemisi veya kontrast nefropatisinin en erken göstergesidir.'
      },
      {
        parameter: 'Post-op Hedef Sistolik Kan Basıncı',
        referenceRange: '100 – 130 mmHg (hekim hedefine göre)',
        pathologicalThreshold: '>150 mmHg (anastomoz rüptür riski) / <90 mmHg (greft trombozu)',
        physiologicalRationale: 'Hem anastomoz hattı bütünlüğünü hem de greft/renal perfüzyonu koruyan dengeli basınç penceresidir.'
      },
      {
        parameter: 'Ayak Bileği-Kol İndeksi (ABI — Post-op)',
        referenceRange: '0,90 – 1,30 (veya pre-op bazale eşit/yüksek)',
        pathologicalThreshold: 'Bazale göre ≥0,15 düşüş (akut greft oklüzyonu)',
        physiologicalRationale: 'Greft bacağında tromboz veya distal embolizasyonun objektif vasküler kanıtıdır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 30: Management of Patients with Vascular Disorders). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Isselbacher, E. M., Preventza, O., Hamilton Black, J., et al. (2022). 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation, 146(24), e334–e482.',
        sourceType: 'kilavuz',
        year: 2022
      },
      {
        id: 3,
        citation:
          'Wanhainen, A., Van Herzeele, I., Bastos Goncalves, F., et al. (2024). European Society for Vascular Surgery (ESVS) 2024 Clinical Practice Guidelines on the Management of Abdominal Aorto-Iliac Artery Aneurysms. European Journal of Vascular and Endovascular Surgery, 67(2), 192–331.',
        sourceType: 'kilavuz',
        year: 2024
      },
      {
        id: 4,
        citation:
          'Chaikof, E. L., Dalman, R. L., Eskandari, M. K., et al. (2018). The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. Journal of Vascular Surgery, 67(1), 2–77.',
        sourceType: 'kilavuz',
        year: 2018
      }
    ]
  },

  {
    id: 'akad-hafta-11',
    weekNumber: 11,
    weekLabel: '11. Hafta',
    dateLabel: '26.11.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedik Artroplasti Hemşireliği',
    title: 'Total Kalça Artroplastisi (TKA) Perioperatif Hemşirelik Bakımı',
    shortTitle: 'Total Kalça Protezi (TKA)',
    abstract:
      'Total kalça artroplastisi (TKA), ileri evre osteoartrit, femur başı avasküler nekrozu ve deplase femur boyun kırıklarında ağrıyı gidermek ve fonksiyonel hareketliliği geri kazandırmak amacıyla asetabulum ve proksimal femurun prostetik bileşenlerle değiştirilmesidir. Bu bölüm; ERAS® Total Kalça/Diz Artroplastisi Konsensüs Bildirisi, AAOS ve NICE VTE Profilaksi kılavuzlarına göre protez çıkığı (dislokasyon) önlemlerini, VTE profilaksisini, periprostetik enfeksiyon yönetimini ve erken mobilizasyonu inceler.',
    estimatedReadMinutes: 11,
    keywords: [
      'Total Kalça Artroplastisi',
      'Posterior Yaklaşım Çıkık Önlemleri',
      'Venöz Tromboembolizm (VTE)',
      'Traneksamik Asit',
      'Siyatik Sinir Değerlendirmesi',
      'ERAS Artroplasti'
    ],
    sections: [
      {
        id: 'ak11-sec-1',
        heading: '1. Cerrahi Yaklaşımlar ve Biyomekanik Dislokasyon Önlemleri',
        paragraphs: [
          'Total kalça protezi çimentolu (polimetilmetakrilat — PMMA, kemik kalitesi düşük ileri yaş hastalarda erken tam yük verme olanağı) veya çimentosuz (poröz kaplı kemik içi büyüme — osteointegrasyon, daha genç ve kemik yoğunluğu iyi hastalarda) olarak implante edilebilir [1, 2]. Cerrahi yaklaşım (posterolateral, direkt lateral veya direkt anterior) postoperatif stabilite ve yasaklanan hareket sınırlarını belirler [1, 2].',
          'En yaygın kullanılan posterior/posterolateral yaklaşımda eklem kapsülünün arka bölümü kesildiği için ilk 6–12 hafta boyunca protez başının posteriordan çıkmasını (dislokasyon) önlemek amacıyla üç temel hareket kısıtlanır: (1) Kalça fleksiyonunun >90° olması, (2) Bacağın orta hattı geçecek şekilde addüksiyonu (bacak bacak üstüne atma) ve (3) İnternal rotasyon [1, 4].'
        ],
        structuredPoints: [
          {
            term: 'Protez Çıkığı (Dislokasyon) Klinik Bulguları',
            detail:
              'Ameliyatlı ekstremitede ani şiddetli kasık/kalça ağrısı, duyulabilir “pop” sesi, ekstremitede belirgin kısalma, internal veya eksternal rotasyon deformitesi ve ağırlık verememe acil ortopedik redüksiyon gerektirir [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Günlük Yaşam Adaptasyonları',
            detail:
              'Yükseltilmiş tuvalet oturma aparatı, alçak koltuklara oturmama, uzun saplı ayakkabı çekeceği/çorap giydirici kullanımı ve yan yatışta bacaklar arasına abdüksiyon yastığı yerleştirilmesi taburculuk eğitiminin temelidir [1, 4].',
            citationIds: [1, 4]
          }
        ]
      },
      {
        id: 'ak11-sec-2',
        heading: '2. Venöz Tromboembolizm (VTE) Profilaksisi ve Kan Koruma Stratejileri',
        paragraphs: [
          'Majör ortopedik kalça cerrahisi, Virchow triadının üç bileşenini (venöz staz, endotelyal hasar ve cerrahi hiperkoagülabilite) aynı anda tetiklediği için profilaksi uygulanmadığında %40–60’a varan derin ven trombozu (DVT) ve fatal pulmoner emboli (PE) riski taşır [1, 3]. NICE NG89 ve ACCP kılavuzları, TKA sonrası mekanik profilaksi (aralıklı pnömatik kompresyon, erken mobilizasyon) ile birlikte 28–35 gün süreyle farmakolojik profilaksi (DMAH — enoksaparin, DOAK — rivaroksaban/apiksaban veya seçilmiş düşük riskli hastalarda aspirin) uygulanmasını önerir [2, 3].',
          'ERAS® Artroplasti Konsensüsü (2020), intraoperatif kan kaybını ve allojenik kan transfüzyonu ihtiyacını anlamlı biçimde azaltmak için traneksamik asit (TXA — antifibrinolitik) kullanımını, normoterminin korunmasını ve rutin kapalı emici drenlerden kaçınılmasını güçlü düzeyde destekler [2].'
        ],
        structuredPoints: [
          {
            term: 'Siyatik ve Peroneal Sinir Nörovasküler İzlemi',
            detail:
              'Cerrahi ekartasyon veya hematom siyatik siniri etkileyebilir; ayak bileği dorsifleksiyonu (düşük ayak taraması), ayak sırtı duyusu ve distal nabızlar düzenli kontrol edilmelidir [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Aynı Gün Erken Mobilizasyon (ERAS)',
            detail:
              'Spinal/rejyonel anestezi ve lokal infiltrasyon analjezisi ile hastaların ameliyat günü (post-op 4–6. saat) fizyoterapist/hemşire eşliğinde ayağa kaldırılması VTE, deliryum ve yatış süresini belirgin biçimde azaltır [2].',
            citationIds: [2]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 11.1: TKA’da Cerrahi Yaklaşıma Göre Dislokasyon Riski ve Sinir İzlemi',
          headers: ['Cerrahi Yaklaşım', 'Kaçınılması Gereken Hareketler', 'Risk Altındaki Başlıca Sinir', 'Klinik Değerlendirme'],
          rows: [
            ['Posterior / Posterolateral', 'Fleksiyon >90°, Addüksiyon (orta hattı geçme), İnternal rotasyon', 'Siyatik sinir (peroneal dal)', 'Ayak bileği dorsifleksiyonu, 1.–2. parmak arası duyu'],
            ['Direkt Anterior', 'Aşırı kalça hiperekstansiyonu ve eksternal rotasyon', 'Lateral femoral kutanöz sinir', 'Uyluk lateral yüzünde duyu/parestezi değerlendirmesi'],
            ['Direkt Lateral (Hardinge)', 'Aktif aşırı abdüksiyon (gluteus medius onarımı koruması)', 'Süperior gluteal sinir', 'Trendelenburg yürüyüşü ve kalça abdüksiyon gücü']
          ]
        }
      },
      {
        id: 'ak11-sec-3',
        heading: '3. Periprostetik Eklem Enfeksiyonu (PJI) ve Uzun Dönem Protez Koruması',
        paragraphs: [
          'Periprostetik eklem enfeksiyonu (PJI), protezin çıkarılmasını ve iki aşamalı revizyon cerrahisini gerektirebilen yıkıcı bir komplikasyondur [1, 2]. Preoperatif S. aureus (MRSA/MSSA) nazal dekolonizasyonu, klorheksidin cilt hazırlığı, insizyon öncesi 60 dk içinde sefazolin profilaksisi, kan glukozu kontrolü ve postoperatif yaranın 48 saat steril kuru tutulması enfeksiyon önleme paketinin ana bileşenleridir [2, 4].',
          'Taburculukta hastaya; diş çekimi, ürolojik/endoskopik girişimler veya vücuttaki herhangi bir bakteriyel enfeksiyon (diş apsesi, idrar yolu enfeksiyonu, selülit) durumunda hematojen ekimi önlemek için hekimine kalça protezi olduğunu mutlaka bildirmesi öğretilir [1, 4].'
        ],
        structuredPoints: [
          {
            term: 'Kemik Çimentosu İmplantasyon Sendromu (BCIS)',
            detail:
              'Çimentolu protezde PMMA uygulaması sırasında medüller basınç artışı yağ/ilik mikroembolilerine bağlı intraoperatif ani hipoksemi, hipotansiyon ve sağ ventrikül yetmezliği oluşturabilir [1].',
            citationIds: [1]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Total kalça artroplastisinde perioperatif kan kaybını ve transfüzyon ihtiyacını azaltmak için kontrendikasyon yoksa traneksamik asit (IV veya topikal) uygulanmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt (Düzey Ia)',
        sourceShort: 'ERAS® Society THA/TKA Consensus (2020)',
        citationId: 2
      },
      {
        recommendation:
          'TKA sonrası venöz tromboembolizmi önlemek için mekanik önlemlerle birlikte toplam 28–35 gün süreyle farmakolojik VTE profilaksisi sürdürülmelidir.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'NICE NG89 VTE Guideline (2023)',
        citationId: 3
      },
      {
        recommendation:
          'Postoperatif fonksiyonel iyileşmeyi hızlandırmak ve VTE ile pulmoner komplikasyonları azaltmak amacıyla hastalar ameliyat günü veya ilk 24 saat içinde mobilize edilmelidir.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'ERAS® Society THA/TKA Consensus (2020)',
        citationId: 2
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Fiziksel Yaralanma Riski (Protez Dislokasyonu ve Düşme)',
        nocOutcome: 'Güvenli Hareketlilik; Düşmeyi Önleme Davranışı',
        nicInterventions: [
          'Posterior yaklaşımda kalça fleksiyonunun ≤90°, nötr rotasyon ve hafif abdüksiyon sınırlarında kalmasını sağlama',
          'Transferlerde yüksek sandalye/tuvalet aparatı ve yürüteç (walker) kullanarak güvenli kalkma tekniğini uygulamalı öğretme',
          'Her vardiyada bacak uzunluğu simetrisi, rotasyon pozisyonu ve ani kasık ağrısı açısından dislokasyon taraması yapma'
        ],
        rationale:
          'Yumuşak doku ve kapsül iyileşmesi tamamlanmadan yapılan >90° fleksiyon veya addüksiyon femur başının asetabuler kaptan ayrılmasına neden olur [1, 4].',
        citationId: 1
      },
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Etkisiz Periferik Doku Perfüzyonu Riski (Derin Ven Trombozu / Pulmoner Emboli)',
        nocOutcome: 'Doku Perfüzyonu: Periferik; Solunum Durumu',
        nicInterventions: [
          'Reçete edilen DMAH/DOAK profilaksisini düzenli saatlerde uygulama ve kanama bulgularını izleme',
          'Aralıklı pnömatik kompresyon cihazı, ayak bileği pompalama (ankle pump) egzersizleri ve aynı gün mobilizasyon uygulama',
          'Baldırda tek taraflı şişlik, ısı artışı, hassasiyet (DVT) ile ani dispne, plöritik göğüs ağrısı ve SpO2 düşüşü (PE) takibi'
        ],
        rationale:
          'Venöz stazı ortadan kaldıran mekanik pompalama ile farmakolojik antikoagülasyonun kombinasyonu fatal PE riskini %70’in üzerinde azaltır [2, 3].',
        citationId: 3
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Posterior Yaklaşım Maksimum Kalça Fleksiyonu',
        referenceRange: '≤90° (ilk 6–12 hafta)',
        pathologicalThreshold: '>90° fleksiyon + addüksiyon + internal rotasyon',
        physiologicalRationale: 'Bu kombine hareket posterior kapsül defektinden protez çıkığının en sık mekanizmasıdır.'
      },
      {
        parameter: 'TKA Farmakolojik VTE Profilaksi Süresi',
        referenceRange: '28 – 35 gün (NICE / ACCP)',
        pathologicalThreshold: 'Erken kesilme (<14 gün — geç DVT/PE riski)',
        physiologicalRationale: 'Kalça artroplastisinde hiperkoagülabilite taburculuk sonrası 4–5 haftaya kadar devam eder.'
      },
      {
        parameter: 'İlk Mobilizasyon Hedefi (ERAS)',
        referenceRange: 'Post-op 0. gün (4–6. saat) veya <24 saat',
        pathologicalThreshold: '>48 saat hareketsizlik (DVT, deliryum, pnömoni)',
        physiologicalRationale: 'Erken vertikalizasyon baldır kas pompasını aktive eder ve solunum kapasitesini korur.'
      },
      {
        parameter: 'Hemoglobin Transfüzyon Eşiği',
        referenceRange: '≥8 g/dL (KAH varsa ≥9–10 g/dL)',
        pathologicalThreshold: '<7–8 g/dL veya semptomatik anemi',
        physiologicalRationale: 'Kısıtlı transfüzyon stratejisi periprostetik enfeksiyon ve immünomodülasyon riskini azaltır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 40: Management of Patients with Musculoskeletal Care Modalities — Joint Replacement). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Wainwright, T. W., Gill, M., McDonald, D. A., et al. (2020). Consensus statement for perioperative care in total hip replacement and total knee replacement surgery: Enhanced Recovery After Surgery (ERAS®) Society recommendations. Acta Orthopaedica, 91(1), 3–19.',
        sourceType: 'kilavuz',
        year: 2020
      },
      {
        id: 3,
        citation:
          'National Institute for Health and Care Excellence (NICE). (2018; updated 2023). Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NICE Guideline NG89). London: NICE.',
        sourceType: 'kilavuz',
        year: 2023
      },
      {
        id: 4,
        citation:
          'American Academy of Orthopaedic Surgeons (AAOS). (2023). Management of Osteoarthritis of the Hip: Evidence-Based Clinical Practice Guideline. AAOS.',
        sourceType: 'kilavuz',
        year: 2023
      }
    ]
  },

  {
    id: 'akad-hafta-12',
    weekNumber: 12,
    weekLabel: '12. Hafta',
    dateLabel: '03.12.2026',
    examPeriod: 'final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Periferik Vasküler Cerrahi Hemşireliği',
    title: 'Periferik Arter Hastalığı (PAH / ASO) ve Damar Cerrahisi Hemşireliği',
    shortTitle: 'Damar Cerrahisi (PAH / ASO)',
    abstract:
      'Alt ekstremite periferik arter hastalığı (PAH / Arteriyosklerozis Obliterans — ASO), çoğunlukla ateroskleroza bağlı kronik arteriyel daralma veya tıkanıklık sonucu kas ve deri perfüzyonunun bozulmasıdır. Bu bölüm; ACC/AHA (2024) ve ESC (2024) Periferik Arter Hastalıkları kılavuzları doğrultusunda Fontaine/Rutherford sınıflandırmasını, ABI ölçümünü, kronik ve akut ekstremite iskemisinin (6P) ayırımını, endovasküler/bypass revaskülarizasyon bakımını ve yapılandırılmış egzersiz tedavisini ele alır.',
    estimatedReadMinutes: 11,
    keywords: [
      'Periferik Arter Hastalığı (PAH)',
      'Ayak Bileği-Kol İndeksi (ABI)',
      'İntermitan Kladikasyo',
      'Kronik Ekstremite Tehdit Eden İskemi (CLTI)',
      'Femoropopliteal Bypass',
      'Arteriyel vs. Venöz Ülser'
    ],
    sections: [
      {
        id: 'ak12-sec-1',
        heading: '1. Patofizyoloji, Klinik Evreleme (Fontaine / Rutherford) ve ABI Tanısı',
        paragraphs: [
          'Aterosklerotik plakların arter lümenini %50–70’ten fazla daraltması, özellikle egzersiz sırasında artan metabolik oksijen gereksiniminin karşılanamamasına ve kaslarda anaerobik laktik asit birikimine bağlı tipik kramp tarzı ağrıya (intermitan kladikasyo) yol açar [1, 2]. İleri evrede (Kronik Ekstremiteyi Tehdit Eden İskemi — CLTI) istirahat ağrısı (özellikle gece yatınca artan ve bacağı yataktan sarkıtınca yerçekimiyle azalan), iyileşmeyen arteriyel ülserler ve kuru/ıslak gangren gelişir [2, 3].',
          'ACC/AHA (2024) ve ESC (2024) kılavuzlarına göre PAH tanısında birinci basamak non-invaziv test, istirahatte ölçülen Ayak Bileği-Kol İndeksi’dir (ABI = Ayak bileği en yüksek sistolik basınç / Brakiyal en yüksek sistolik basınç) [2, 3]. ABI ≤0,90 tanısaldır; >1,40 ise özellikle diyabetik ve kronik böbrek hastalarında medial arteriyel kalsifikasyona (Mönckeberg sklerozu) bağlı sıkıştırılamayan damarları gösterir ve bu durumda ayak parmağı-kol indeksi (TBI <0,70) ölçülmelidir [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'Buerger / Tromboanjitis Obliterans Farkı',
            detail:
              'Genellikle <45 yaş yoğun tütün kullanan bireylerde küçük-orta çaplı distal arter ve venlerin segmental, non-aterosklerotik inflamatuar trombozudur; tek kesin ilerleme durdurucu tedavi tütün ürünlerinin tümüyle bırakılmasıdır [1, 3].',
            citationIds: [1, 3]
          },
          {
            term: 'Akut Ekstremite İskemisi (ALI) Aciliyeti',
            detail:
              'Arteriyel emboli veya in-situ tromboz sonucu perfüzyonun ani kesilmesiyle 6P bulguları ortaya çıkar; iskelet kası 4–6 saat içinde nekroza gittiğinden derhal IV unfraksiyone heparin başlanmalı ve acil embolektomi/tromboliz uygulanmalıdır [2, 3].',
            citationIds: [2, 3]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 12.1: Alt Ekstremitede Arteriyel ve Venöz Yetmezlik Ülserlerinin Akademik Karşılaştırması',
          headers: ['Değerlendirme Kriteri', 'Arteriyel Yetmezlik (PAH / ASO)', 'Kronik Venöz Yetmezlik'],
          rows: [
            ['Tipik Yerleşim', 'Ayak parmak uçları, topuk, lateral malleol, bası noktaları', 'Medial malleol (gaiter bölgesi) çevresi'],
            ['Yara Görünümü', 'Keskin zımba deliği kenarlı, soluk/nekrotik tabanlı, az eksüdalı', 'Düzensiz kenarlı, kırmızı granülasyonlu, bol eksüdalı'],
            ['Cilt ve Tırnak Bulguları', 'Soğuk, parlak, ince, tüysüz deri; kalın kırılgan tırnak; elevasyonda solukluk, sarkıtınca rubor', 'Ilık deri, kahverengi hemosiderin pigmentasyonu, belirgin gode bırakan ödem, lipodermatoskleroz'],
            ['Ağrı ve Pozisyon İlişkisi', 'Şiddetli; bacak yükseltilince artar, sarkıtılınca azalır', 'Künt ağırlık/sızı; bacak yükseltilince (elevasyon) azalır'],
            ['Kompresyon Çorabı', 'Kontrendikedir (özellikle ABI <0,6–0,8; iskemiyi ağırlaştırır)', 'Tedavinin temel taşıdır (arteriyel dolaşım yeterliyse)']
          ]
        }
      },
      {
        id: 'ak12-sec-2',
        heading: '2. Medikal Tedavi, Yapılandırılmış Egzersiz ve Revaskülarizasyon Bakımı',
        paragraphs: [
          'ACC/AHA (2024) ve ESC (2024) kılavuzları tüm PAH hastalarında kardiyovasküler olayları (Mİ, inme) ve ekstremite kaybını önlemek için dört temel sütunu Sınıf I düzeyinde önerir: (1) Kesin sigara bırakma, (2) Yüksek yoğunluklu statin (LDL-K <55 mg/dL hedefi), (3) Antitrombotik tedavi (tekli antiplatelet — klopidogrel/aspirin; yüksek riskli revaskülarize hastalarda düşük doz rivaroksaban 2×2,5 mg + aspirin — COMPASS/VOYAGER protokolü) ve (4) Gözetimli Egzersiz Tedavisi (SET) [2, 3].',
          'Gözetimli egzersiz tedavisi, haftada en az 3 gün 30–45 dakika boyunca orta-şiddetli kladikasyo ağrısı başlayana dek yürüyüp dinlenme döngüleriyle kollateral damar gelişimini ve kas oksijen kullanımını artırır; kladikasyoda semptom giderici olarak silostazol (fosfodiesteraz III inhibitörü — kalp yetmezliğinde kontrendike!) kullanılabilir [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'Bypass Grefti Sonrası Pozisyon ve Kısıtlamalar',
            detail:
              'Femoropopliteal veya aortobifemoral bypass sonrası greftin katlanarak tromboze olmasını önlemek için bacak bacak üstüne atılmamalı, diz ve kalçanın uzun süre >90° bükülmesinden (alçak koltukta oturma) kaçınılmalıdır [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Reperfüzyon Kompartman Sendromu İzlemi',
            detail:
              'Uzamış akut iskemi sonrası revaskülarizasyon yapıldığında kapiller permeabilite artışı ve serbest oksijen radikalleri bacakta hızla ödem ve akut kompartman sendromuna yol açabilir; gergin baldır ve artan ağrı yakından izlenir [1, 3].',
            citationIds: [1, 3]
          }
        ]
      },
      {
        id: 'ak12-sec-3',
        heading: '3. İskemik Ekstremitede Cilt Koruması ve Termoregülasyon Kuralları',
        paragraphs: [
          'Periferik arter hastalığında azalmış kan akımı nedeniyle ekstremite ısısı düşüktür ve eşlik eden diyabetik nöropatide ısı duyusu kaybolmuştur [1]. Bu nedenle doğrudan sıcak su torbası, elektrikli battaniye veya soba/kalorifere yaklaşmak dokunun metabolik oksijen ihtiyacını karşılanamayacak düzeyde artırır ve ciddi termal yanıklara/gangrene yol açar; ayaklar yalnızca yumuşak yün/pamuk çoraplar ve ılık ortam ısısıyla korunmalıdır [1, 4].',
          'Revaskülarizasyon sonrası her vardiyada greft distalindeki nabızların (dorsalis pedis ve posterior tibial) işaretlenen noktadan el Doppleriyle bifazik/trifazik akım kontrolü, kapiller dolum ve cilt ısısının karşı ekstremiteyle kıyaslanması greft tıkanıklığının erken yakalanmasını sağlar [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Vazokonstriksiyondan Kaçınma',
            detail:
              'Nikotin, soğuk ortam maruziyeti, dar çorap lastikleri ve yüksek stres katekolamin salınımıyla periferik vazospazmı şiddetlendirir [1, 4].',
            citationIds: [1, 4]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'İntermitan kladikasyosu olan PAH hastalarında yürüme mesafesini ve yaşam kalitesini artırmak için Gözetimli Egzersiz Tedavisi (haftada ≥3 gün, ≥12 hafta) birinci basamak tedavi olarak önerilir.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi A',
        sourceShort: 'ACC/AHA PAD Guideline (2024)',
        citationId: 2
      },
      {
        recommendation:
          'Alt ekstremite revaskülarizasyonu (endovasküler veya cerrahi) geçiren ve kanama riski düşük PAH hastalarında majör advers ekstremite ve kardiyovasküler olayları azaltmak için düşük doz rivaroksaban (2×2,5 mg) + düşük doz aspirin kombinasyonu önerilir.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi A (VOYAGER PAD)',
        sourceShort: 'ACC/AHA (2024) & ESC (2024)',
        citationId: 2
      },
      {
        recommendation:
          'PAH tanısında istirahat ABI ölçümü yapılmalı; ABI >1,40 saptanan kalsifiye damarlı hastalarda tanıyı doğrulamak için ayak parmağı-kol indeksi (TBI) ölçülmelidir.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi B-NR',
        sourceShort: 'ESC PAAD Guidelines (2024)',
        citationId: 3
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Etkisiz Periferik Doku Perfüzyonu (Arteriyel Stenoz/Oklüzyon veya Greft Trombozu Riski)',
        nocOutcome: 'Doku Perfüzyonu: Periferik; Doku Bütünlüğü: Deri',
        nicInterventions: [
          'Bypass sonrası ilk 24 saatte saatlik, ardından 4 saatte bir distal nabız (Doppler), cilt rengi, ısı ve kapiller dolum değerlendirmesi',
          'Ekstremitenin kalp seviyesinden aşırı yükseltilmemesini ve diz/kalçada uzun süreli keskin fleksiyon yapılmamasını sağlama',
          'Ani nabız kaybı, solukluk, soğuma veya şiddetli ağrı (6P) geliştiğinde acil damar cerrahisi ekibini haberdar etme'
        ],
        rationale:
          'Greft trombozunda ilk 4–6 saat içinde yapılan trombektomi veya tromboliz ekstremiteyi kurtarabilir; arteriyel hastada bacağın aşırı elevasyonu yerçekimi desteğini kaldırarak iskemiyi artırır [1, 2].',
        citationId: 1
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Deri Bütünlüğünde Bozulma Riski (İskemik Ülser ve Termal Travma)',
        nocOutcome: 'Doku Bütünlüğü: Deri ve Mukoz Membranlar; Bilgi: Ayak Bakımı',
        nicInterventions: [
          'Ayakların her gün ılık suyla (dirsekle ısı kontrolü yaparak) yıkanması, parmak aralarının kurulanması ve çatlamaya karşı nemlendirilmesi',
          'Doğrudan ısı kaynağı (sıcak su torbası, ısıtıcı) ve çıplak ayakla yürümenin kesinlikle yasaklanması',
          'Tırnakların banyo sonrası yumuşakken düz kesilmesi ve nasır sökücü kimyasallardan kaçınılması'
        ],
        rationale:
          'İskemik dokuda küçük bir mekanik veya termal travma hızla iyileşmeyen ülsere, sekonder enfeksiyona ve majör ampütasyona ilerler [1, 3].',
        citationId: 3
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Ayak Bileği-Kol İndeksi (ABI)',
        referenceRange: '1,00 – 1,40 (Normal)',
        pathologicalThreshold: '≤0,90 (PAH); <0,40 (Ağır iskemi / CLTI); >1,40 (Kalsifikasyon)',
        physiologicalRationale: 'Sistolik basınç gradyanı üzerinden alt ekstremite arteriyel obstrüksiyonunun şiddetini kantifiye eder.'
      },
      {
        parameter: 'Ayak Parmağı-Kol İndeksi (TBI)',
        referenceRange: '≥0,70',
        pathologicalThreshold: '<0,70 (Diyabetik/kalsifiye damarda PAH tanısı)',
        physiologicalRationale: 'Dijital arterler medial kalsifikasyondan daha az etkilendiği için ABI >1,40 olduğunda güvenilir tanı sağlar.'
      },
      {
        parameter: 'Hedef LDL-Kolesterol (PAH)',
        referenceRange: '<55 mg/dL ve bazale göre ≥%50 azalma',
        pathologicalThreshold: '≥70 mg/dL (Yetersiz lipid kontrolü)',
        physiologicalRationale: 'ESC 2024 kılavuzuna göre PAH çok yüksek kardiyovasküler risk grubundadır; plak stabilizasyonu esastır.'
      },
      {
        parameter: 'Silostazol Kullanım Kriteri',
        referenceRange: 'Kladikasyo yürüme mesafesini artırma (2×100 mg)',
        pathologicalThreshold: 'Herhangi bir evrede Kalp Yetmezliği (KONTRAENDİKE)',
        physiologicalRationale: 'Fosfodiesteraz III inhibitörleri kalp yetmezliği olan hastalarda mortaliteyi artırır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 30: Peripheral Arterial Disease). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Gornik, H. L., Aronow, H. D., Goodney, P. P., et al. (2024). 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease. Circulation, 149(24), e1313–e1410.',
        sourceType: 'kilavuz',
        year: 2024
      },
      {
        id: 3,
        citation:
          'Mazzolai, L., Teixido-Tura, G., Lanzi, S., et al. (2024). 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. European Heart Journal, 45(36), 3538–3700.',
        sourceType: 'kilavuz',
        year: 2024
      },
      {
        id: 4,
        citation:
          'Harding, M. M., Kwong, J., Hagler, D., & Reinisch, C. (2023). Lewis’s Medical-Surgical Nursing (12th ed., Chapter 37: Vascular Disorders). Elsevier.',
        sourceType: 'ders_kitabi',
        year: 2023
      }
    ]
  },

  {
    id: 'akad-hafta-13',
    weekNumber: 13,
    weekLabel: '13. Hafta',
    dateLabel: '10.12.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedik Artroplasti & Rehabilitasyon Hemşireliği',
    title: 'Total Diz Artroplastisi (TDA) ve Postoperatif Rehabilitasyon Hemşireliği',
    shortTitle: 'Total Diz Protezi (TDA)',
    abstract:
      'Total diz artroplastisi (TDA), son dönem gonartroz ve romatoid artrit gibi dejeneratif eklem hastalıklarında femoral kondiller, tibial plato ve gerektiğinde patellar eklem yüzeyinin protezle yenilenmesidir. Bu bölüm; AAOS (2022), ERAS® Artroplasti Konsensüsü (2020) ve Cochrane derlemeleri temelinde multimodal ağrı yönetimi (adduktor kanal bloğu), diz fleksiyon/ekstansiyon hedefleri, CPM cihazının güncel kanıt durumu, ortak peroneal sinir izlemi ve VTE/enfeksiyon önlemlerini sunar.',
    estimatedReadMinutes: 10,
    keywords: [
      'Total Diz Artroplastisi (TDA)',
      'Adduktor Kanal Bloğu',
      'Eklem Hareket Açıklığı (ROM)',
      'Ortak Peroneal Sinir (Düşük Ayak)',
      'CPM Kanıt Düzeyi',
      'Kriyoterapi ve Ödem Kontrolü'
    ],
    sections: [
      {
        id: 'ak13-sec-1',
        heading: '1. Cerrahi Biyomekanik, Multimodal Analjezi ve Motor-Koruyucu Sinir Blokları',
        paragraphs: [
          'Total diz artroplastisi, kalça artroplastisine kıyasla daha yoğun postoperatif ağrı ve eklem içi ödem (hemartroz) ile seyreder; yetersiz ağrı kontrolü hastanın diz fleksiyon egzersizlerine katılımını engelleyerek kalıcı eklem sertliğine (artrofibrozis) yol açar [1, 2].',
          'Geleneksel femoral sinir bloğu kuadriseps kasında motor zayıflık oluşturarak erken mobilizasyonda düşme riskini artırdığından, güncel ERAS® (2020) ve AAOS (2022) kılavuzları kuadriseps gücünü koruyan saf duyusal “Adduktor Kanal Bloğu (ACB)” ve periartiküler lokal infiltrasyon analjezisini (LIA) parasetamol + NSAİİ ile kombine etmeyi önerir [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'Diz Altına Yastık Koyma Yasağı (Fleksiyon Kontraktürü)',
            detail:
              'TDA sonrası bacak elevasyonu yapılacaksa destek diz çukuruna (popliteal fossa) değil, ayak bileği/topuk altına yerleştirilmelidir; diz altına yastık konulması tam ekstansiyon kaybına (fleksiyon kontraktürü) ve popliteal ven basısına yol açar [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Turnike İlişkili Doku ve Sinir İzlemi',
            detail:
              'İntraoperatif pnömatik turnike kullanımı sonrası uyluk ağrısı, ödem ve nadiren siyatik/peroneal nöropraksi gelişebilir; ERAS kılavuzu turnike süresinin minimize edilmesini veya turnikesiz tekniği değerlendirir [2].',
            citationIds: [2]
          }
        ]
      },
      {
        id: 'ak13-sec-2',
        heading: '2. Eklem Hareket Açıklığı (ROM), Erken Rehabilitasyon ve CPM’nin Kanıta Dayalı Yeri',
        paragraphs: [
          'TDA sonrası fonksiyonel bağımsızlık için diz ekleminde tam ekstansiyon (0°) ve günlük aktiviteler için yeterli fleksiyon (yürüme ~65°, merdiven çıkma ~85–90°, sandalyeden kalkma ~95–105°, çorap/ayakkabı ~115°) kazanılması hedeflenir [1, 3]. Taburculukta genellikle ≥90° aktif diz fleksiyonu ve 0°’ye yakın tam ekstansiyon beklenir [1, 3].',
          'Geçmişte yaygın kullanılan Sürekli Pasif Hareket (CPM — Continuous Passive Motion) cihazı üzerine yapılan Harvey ve arkadaşlarının (2014) Cochrane sistematik derlemesi ve AAOS (2022) kılavuzu, rutin CPM kullanımının standart aktif fizyoterapiye kıyasla uzun dönem eklem hareket açıklığı, ağrı veya fonksiyonda klinik olarak anlamlı ek yarar sağlamadığını göstermiştir [3, 4]. Bu nedenle modern kılavuzlar pasif cihaz yerine erken aktif mobilizasyon, kuadriseps izometrik egzersizleri (quad sets), düz bacak kaldırma ve topuk kaydırma (heel slides) egzersizlerini önceliklendirir [2, 3, 4].'
        ],
        structuredPoints: [
          {
            term: 'Kriyoterapi (Soğuk Uygulama) Protokolü',
            detail:
              'Ciltle doğrudan temas ettirmeden koruyucu bariyer üzerinden günde birkaç kez 15–20 dakika uygulanan kriyoterapi postoperatif ödemi, lokal ağrıyı ve analjezik gereksinimini azaltır [1, 2].',
            citationIds: [1, 2]
          },
          {
            term: 'Ortak Peroneal Sinir Yaralanması İzlemi',
            detail:
              'Özellikle ileri valgus ve fleksiyon kontraktürü düzeltilen TDA olgularında fibula başı düzeyindeki ortak peroneal sinir gerilebilir; ayak bileği dorsifleksiyon kaybı (düşük ayak) ve 1.–2. parmak arası dorsal uyuşma saptandığında sıkı bandajlar derhal gevşetilip diz hafif fleksiyona (20–30°) alınarak cerraha bildirilir [1, 3].',
            citationIds: [1, 3]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 13.1: Total Kalça (TKA) ve Total Diz Artroplastisi (TDA) Hemşirelik Bakım Farkları',
          headers: ['Bakım Boyutu', 'Total Kalça Artroplastisi (TKA)', 'Total Diz Artroplastisi (TDA)'],
          rows: [
            ['Temel Pozisyon Kısıtlaması', 'Posterior yaklaşımda >90° fleksiyon, addüksiyon ve internal rotasyon yasağı', 'Diz altına (popliteal boşluğa) yastık koyma yasağı (tam 0° ekstansiyon korunur)'],
            ['Birincil Rehabilitasyon Hedefi', 'Protez stabilitesini koruyarak güvenli yürüme ve kalça abdüksiyon gücü', 'Erken 0° tam ekstansiyon + ≥90–115° diz fleksiyonu kazanımı (artrofibrozisi önleme)'],
            ['VTE Profilaksi Süresi (NICE)', '28 – 35 gün farmakolojik + mekanik', '14 gün farmakolojik + mekanik'],
            ['Öncelikli Periferik Sinir İzlemi', 'Siyatik sinir (özellikle posterior yaklaşım)', 'Ortak peroneal sinir (fibula başı / düşük ayak taraması)']
          ]
        }
      },
      {
        id: 'ak13-sec-3',
        heading: '3. VTE Profilaksisi, Yara İyileşmesi ve Taburculuk Yönetimi',
        paragraphs: [
          'Total diz artroplastisi sonrası venöz tromboembolizm riski ilk 2 haftada zirve yapar; NICE NG89 kılavuzu TDA sonrası mekanik önlemler ve erken mobilizasyona ek olarak en az 14 gün farmakolojik VTE profilaksisi önerir [2, 3]. Diz önündeki uzunlamasına insizyon fleksiyon sırasında yüksek gerilime maruz kaldığından, yara kenarlarında nekroz, sızıntı veya şişlik gelişimi dikkatle izlenmeli; uzamış yara akıntısı (>5–7 gün) derin periprostetik enfeksiyonun erken işareti olarak cerraha bildirilmelidir [1, 3].'
        ],
        structuredPoints: [
          {
            term: 'Uzun Dönem Aktivite Rehberliği',
            detail:
              'Protez aşınmasını (polietilen osteolizi) önlemek için koşma, zıplama gibi yüksek darbeli sporlar yerine yürüyüş, yüzme ve sabit bisiklet önerilir [1, 3].',
            citationIds: [1, 3]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'TDA sonrası rutin Sürekli Pasif Hareket (CPM) cihazı kullanımı uzun dönem hareket açıklığı veya fonksiyonel sonuçları iyileştirmediğinden standart bakım olarak önerilmez; erken aktif fizyoterapi esastır.',
        evidenceLevel: 'Güçlü Öneri (Aleyhte) · Yüksek Kanıt (Cochrane)',
        sourceShort: 'AAOS TKA CPG (2022) & Harvey et al. (2014)',
        citationId: 4
      },
      {
        recommendation:
          'TDA’da kuadriseps motor gücünü koruyarak erken mobilizasyonu kolaylaştırmak için femoral sinir bloğu yerine adduktor kanal bloğu ve lokal infiltrasyon analjezisi tercih edilmelidir.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'ERAS® Society THA/TKA Consensus (2020)',
        citationId: 2
      },
      {
        recommendation:
          'TDA sonrası rutin kapalı emici yara dreni kullanımı kan transfüzyonu riskini artırdığı ve enfeksiyon/hematom oranını azaltmadığı için önerilmez.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'ERAS® Society (2020) & AAOS (2022)',
        citationId: 2
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 12 · Konfor',
        nandaDiagnosis: 'Akut Ağrı (Eklem Yüzeyi Rezeksiyonu, Kemik Kesisi ve Eklem İçi Ödeme Bağlı)',
        nocOutcome: 'Ağrı Kontrolü; Fiziksel Rehabilitasyona Katılım',
        nicInterventions: [
          'Fizyoterapi seanslarından 30–45 dakika önce planlı multimodal analjezik (parasetamol/NSAİİ/kurtarıcı) zamanlaması yapma',
          'Koruyucu örtü üzerinden 15–20 dakikalık kriyoterapi (soğuk paket) uygulama',
          'Adduktor kanal bloğu sonrası motor güvenlik (kuadriseps gücü) değerlendirmesi yaparak destekli ayağa kaldırma'
        ],
        rationale:
          'Analjezinin fizyoterapi öncesi optimize edilmesi hastanın aktif diz fleksiyon egzersizlerini tolere etmesini sağlayarak artrofibrozisi önler [1, 2].',
        citationId: 2
      },
      {
        domain: 'Alan 4 · Aktivite / Dinlenme',
        nandaDiagnosis: 'Fiziksel Mobilitede Bozulma ve Eklem Sertliği (Artrofibrozis) Riski',
        nocOutcome: 'Eklem Hareketi: Diz (0° Ekstansiyon, ≥90° Fleksiyon); Yürüme',
        nicInterventions: [
          'Yatakta diz altına yastık konulmasını engelleme; elevasyon gerekiyorsa desteği ayak bileği altına yerleştirme',
          'Saatlik ayak bileği pompalama, kuadriseps sıkma (quad sets) ve yardımlı topuk kaydırma (heel slides) egzersizlerini izleme',
          'Her vardiyada ortak peroneal sinir fonksiyonunu (ayak dorsifleksiyonu ve 1.–2. parmak arası dorsal duyu) kontrol etme'
        ],
        rationale:
          'Postoperatif ilk 2 haftadaki ekstansiyon kaybı yürüme biyomekaniğini kalıcı olarak bozar; erken aktif hareket adezyon oluşumunu engeller [1, 3, 4].',
        citationId: 3
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Hedef Diz Ekstansiyonu',
        referenceRange: '0° (Tam düzleşme)',
        pathologicalThreshold: '>5°–10° ekstansiyon kaybı (fleksiyon kontraktürü)',
        physiologicalRationale: 'Tam ekstansiyon eksikliği yürüme sırasında kuadriseps yorgunluğuna ve topallamaya yol açar.'
      },
      {
        parameter: 'Taburculuk / Fonksiyonel Diz Fleksiyonu',
        referenceRange: 'Taburculukta ≥90°; 6–12. haftada ≥110–120°',
        pathologicalThreshold: '6. haftada <90° (anestezi altında manipülasyon adayı)',
        physiologicalRationale: 'Merdiven inip çıkma ve sandalyeden kalkma için minimum 90–105° diz fleksiyonu gerekir.'
      },
      {
        parameter: 'TDA VTE Profilaksi Süresi',
        referenceRange: 'En az 14 gün farmakolojik + mekanik',
        pathologicalThreshold: 'Profilaksi atlanması veya tek taraflı baldır ödemi',
        physiologicalRationale: 'NICE NG89 ve ACCP kılavuzlarının diz artroplastisi için belirlediği kanıta dayalı süredir.'
      },
      {
        parameter: 'Kriyoterapi Uygulama Süresi',
        referenceRange: '15 – 20 dakika / seans (bariyerli)',
        pathologicalThreshold: '>30 dakika veya çıplak cilde buz (soğuk yanığı / peroneal sinir hasarı)',
        physiologicalRationale: 'Uzamış doğrudan soğuk maruziyeti yüzeyel fibula başındaki peroneal sinirde nöropraksi oluşturabilir.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 40: Total Knee Arthroplasty). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Wainwright, T. W., Gill, M., McDonald, D. A., et al. (2020). Consensus statement for perioperative care in total hip replacement and total knee replacement surgery: Enhanced Recovery After Surgery (ERAS®) Society recommendations. Acta Orthopaedica, 91(1), 3–19.',
        sourceType: 'kilavuz',
        year: 2020
      },
      {
        id: 3,
        citation:
          'American Academy of Orthopaedic Surgeons (AAOS). (2022). Surgical Management of Osteoarthritis of the Knee: Evidence-Based Clinical Practice Guideline. AAOS.',
        sourceType: 'kilavuz',
        year: 2022
      },
      {
        id: 4,
        citation:
          'Harvey, L. A., Brosseau, L., & Herbert, R. D. (2014). Continuous passive motion following total knee arthroplasty in people with arthritis. Cochrane Database of Systematic Reviews, (2), CD004260.',
        sourceType: 'derleme_makale',
        year: 2014
      }
    ]
  },

  {
    id: 'akad-hafta-14',
    weekNumber: 14,
    weekLabel: '14. Hafta',
    dateLabel: '17.12.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Omurga & Pediatrik Ortopedi Cerrahisi Hemşireliği',
    title: 'Skolyoz ve Posterior Spinal Enstrümantasyon (Omurga Cerrahisi) Hemşireliği',
    shortTitle: 'Skolyoz & Omurga Cerrahisi',
    abstract:
      'Skolyoz, omurganın koronal planda ≥10° lateral eğriliği ve eşlik eden aksiyal vertebral rotasyonu ile karakterize üç boyutlu bir deformitedir. İleri eğriliklerde (Cobb açısı ≥45–50°) uygulanan Posterior Spinal Füzyon ve Enstrümantasyon (PSF) sonrası hemşirelik bakımı; SRS/SOSORT ve ERAS® Omurga Cerrahisi kılavuzları doğrultusunda seri nörolojik izlem, log-rolling (kütük gibi çevirme), beyin omurilik sıvısı (BOS) kaçağı, superior mezenterik arter (SMA) sendromu ve pulmoner/ağrı yönetimine dayanır.',
    estimatedReadMinutes: 12,
    keywords: [
      'Cobb Açısı ve İdiyopatik Skolyoz',
      'Posterior Spinal Enstrümantasyon',
      'Log-Rolling Tekniği',
      'Spinal Kord Nörolojik İzlemi',
      'BOS Kaçağı (Dural Yırtık)',
      'Superior Mezenterik Arter Sendromu'
    ],
    sections: [
      {
        id: 'ak14-sec-1',
        heading: '1. Skolyoz Sınıflandırması, Cobb Açısı ve Cerrahi Endikasyonlar',
        paragraphs: [
          'Adölesan idiyopatik skolyoz (AİS), skolyoz olgularının yaklaşık %80’ini oluşturur ve büyüme atağı döneminde hızla ilerleyebilir [1, 2]. Tanı ve tedavi planlamasında ayakta çekilen arka-ön (PA) tüm omurga grafisinde ölçülen Cobb açısı altın standarttır; taramada ise Adams öne eğilme testinde (skolyometre ≥5–7°) göğüs duvarında asimetrik kosta kamburu (rib hump) saptanır [1, 2].',
          'SOSORT ve Scoliosis Research Society (SRS) kılavuzlarına göre Cobb açısı <20–25° ise gözlem ve skolyoza özgü fizyoterapi egzersizleri (PSSE), 20–45° arasında büyümesi devam eden olgularda korse (TLSO/Boston/Cheneau — günde 18–23 saat) tedavisi, ≥45–50° üzerindeki ilerleyici eğriliklerde ise kardiyopulmoner kısıtlılığı (restriktif akciğer hastalığı) ve erişkin progresyonunu önlemek için Posterior Spinal Enstrümantasyon ve Füzyon (pedikül vidaları + rodlar + kemik grefti) uygulanır [2].'
        ],
        structuredPoints: [
          {
            term: 'İntraoperatif Nöromonitörizasyon (IONM)',
            detail:
              'Deformite düzeltmesi sırasında spinal kord gerilme veya iskemisini anlık tespit etmek için Somatosensoriyel Uyarılmış Potansiyeller (SSEP) ve Motor Uyarılmış Potansiyeller (MEP) sürekli izlenir [2, 3].',
            citationIds: [2, 3]
          },
          {
            term: 'Restriktif Akciğer Bozukluğu (Torasik Eğrilik)',
            detail:
              'Cobb açısının >60–70°’yi aşması göğüs kafesi hacmini daraltarak zorlu vital kapasiteyi (FVC) düşürür; preoperatif solunum fonksiyon testi (SFT) ve postoperatif insentif spirometre kritik önem taşır [1, 2].',
            citationIds: [1, 2]
          }
        ]
      },
      {
        id: 'ak14-sec-2',
        heading: '2. Postoperatif Nörolojik İzlem, Log-Rolling ve Spinal Aciller',
        paragraphs: [
          'Posterior spinal enstrümantasyon sonrası en kritik hemşirelik sorumluluğu, epidural hematom, vida malpozisyonu veya vasküler iskemiye bağlı gelişebilecek spinal kord hasarını saatler içinde yakalamaktır [1, 3, 4]. İlk 24 saatte her 1–2 saatte bir alt ekstremite motor gücü (0–5 ölçeği: kalça fleksiyonu, diz ekstansiyonu, ayak bileği dorsifleksiyonu ve plantar fleksiyonu), dermatomal duyu (iğne/dokunma), perineal (eyer bölgesi) duyu ve mesane/bağırsak kontrolü değerlendirilmelidir [1, 4].',
          'Füzyon hattını ve implantları torsiyonel gerilimden korumak için hastanın yatak içi dönüşleri mutlaka “log-rolling (kütük gibi çevirme)” tekniğiyle en az iki kişi tarafından, baş-omuz-kalça aynı eksende ve bacaklar arasında yastıkla gerçekleştirilir [1, 4]. Yataktan kalkarken “BLT” kısıtlaması (Bending — öne eğilmeme, Lifting — ağır kaldırmama, Twisting — gövdeyi burkmama) uygulanır [3, 4].'
        ],
        structuredPoints: [
          {
            term: 'BOS (Beyin Omurilik Sıvısı) Kaçağı / Dural Yırtık',
            detail:
              'Pansumanda berrak, sulu, kenarında sarımsı halka (halo/ring bulgusu) oluşturan drenaj, ayağa kalkınca şiddetlenen ortostatik baş ağrısı, bulantı ve fotofobi dural yırtığı gösterir; hasta düz (supin) yatırılır, dren vakumu kapatılabilir ve derhal cerraha bildirilir [1, 4].',
            citationIds: [1, 4]
          },
          {
            term: 'Superior Mezenterik Arter (SMA) Sendromu (Cast Sendromu)',
            detail:
              'Skolyoz düzeltmesiyle gövde boyunun ani uzaması aort ile superior mezenterik arter arasındaki açıyı daraltarak duodenumun 3. parçasını sıkıştırır [1, 4]. Post-op 3.–7. günlerde özellikle zayıf (düşük BKİ) adölesanlarda yemek sonrası safralı kusma, epigastrik dolgunluk ve karın ağrısı ile ortaya çıkar; oral alım kesilir, nazogastrik dekompresyon, IV sıvı-elektrolit desteği uygulanır ve hasta sol yan veya diz-göğüs (prone) pozisyonuna alınarak damar basısı azaltılır [1, 4].',
            citationIds: [1, 4]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 14.1: Skolyoz / Omurga Cerrahisi Sonrası Dört Majör Komplikasyonun Tanı ve Yönetimi',
          headers: ['Komplikasyon', 'Tipik Zamanlama', 'Kardinal Uyarı Bulguları', 'Öncelikli Hemşirelik ve Tıbbi Müdahale'],
          rows: [
            ['Spinal Epidural Hematom / Kord Basısı', 'İlk 24 – 72 saat', 'İlerleyici alt ekstremite güçsüzlüğü, uyuşma, idrar retansiyonu, eyer anestezisi', 'Acil nörolojik muayene bildirimi, acil MRG ve dekompresyon cerrahisi'],
            ['BOS Kaçağı (Dural Yırtık)', 'Post-op 1 – 5. gün', 'Berrak/sulu yara sızıntısı (halo bulgusu), ayağa kalkınca artan baş ağrısı', 'Baş düz yatak istirahati, steril pansuman, menenjit bulgusu izlemi, cerrah bildirimi'],
            ['Superior Mezenterik Arter (SMA) Sendromu', 'Post-op 3 – 10. gün', 'Zayıf hastada postprandiyal yoğun safralı kusma, epigastrik ağrı/distansiyon', 'NPO, NG dekompresyon, IV hidrasyon, sol yan/yüzüstü pozisyon, beslenme desteği'],
            ['Postoperatif İleus / İdrar Retansiyonu', 'Post-op 1 – 4. gün', 'Bağırsak seslerinde azalma, gaz-gaita çıkamama, mesane globu (>400 mL)', 'Opioid azaltıcı multimodal analjezi, erken mobilizasyon, mesane ultrasonu']
          ]
        }
      },
      {
        id: 'ak14-sec-3',
        heading: '3. ERAS Omurga Protokolü, Kan Koruma ve Adölesan Psikososyal Desteği',
        paragraphs: [
          'Çok seviyeli spinal füzyon önemli intraoperatif kan kaybı ve yüksek postoperatif ağrı potansiyeli taşır [3]. ERAS® Omurga Cerrahisi Konsensüsü (2021); intraoperatif traneksamik asit kullanımı, opioid-koruyucu multimodal analjezi (parasetamol, gabapentinoid/kısa süreli NSAİİ cerrah onayına göre — uzun dönem yüksek doz NSAİİ’lerin kemik füzyonunu yavaşlatabileceği göz önünde bulundurularak), post-op 1. gün erken mobilizasyon ve erken üriner kateter çekimini önerir [3].',
          'Adölesan dönemdeki hastalar için cerrahi skar, gövde boyu değişikliği ve geçici hareket kısıtlılığı beden imajı kaygısı yaratabilir; kemik füzyonunun olgunlaşması 6–12 ay sürdüğünden bu süreçte temas sporlarından kaçınma, ergonomi ve okul/günlük yaşam planlaması aileyle birlikte yapılandırılmalıdır [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Füzyon Sürecinde NSAİİ ve Sigara Uyarısı',
            detail:
              'Tütün kullanımı ve uzun süreli yüksek doz NSAİİ’ler osteoblastik aktiviteyi inhibe ederek psödoartroz (kaynamama) riskini belirgin biçimde artırır [1, 3].',
            citationIds: [1, 3]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Büyümesi devam eden 20–45° Cobb açılı idiyopatik skolyozda eğrilik progresyonunu durdurmak için korse tedavisi (günde ≥18 saat) ve skolyoza özgü egzersizler; ≥45–50° ilerleyici eğriliklerde cerrahi füzyon önerilir.',
        evidenceLevel: 'Güçlü Öneri · Düzey I–II Kanıt (BrAIST)',
        sourceShort: 'SOSORT / SRS Guidelines (2018)',
        citationId: 2
      },
      {
        recommendation:
          'Spinal füzyon cerrahisinde intraoperatif nöromonitörizasyon (SSEP/MEP) ile postoperatif dönemde standardize seri motor/duyu nörolojik izlemi zorunludur.',
        evidenceLevel: 'Güçlü Öneri · Yüksek Kanıt',
        sourceShort: 'AANN & ERAS® Spine Consensus (2021)',
        citationId: 3
      },
      {
        recommendation:
          'Omurga cerrahisinde postoperatif ileus, deliryum ve yatış süresini azaltmak için opioid-koruyucu multimodal analjezi ve ameliyat sonrası ilk 24 saatte erken mobilizasyon uygulanmalıdır.',
        evidenceLevel: 'Güçlü Öneri · Orta-Yüksek Kanıt',
        sourceShort: 'ERAS® Society Spine Consensus (2021)',
        citationId: 3
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Nörovasküler Disfonksiyon ve Spinal Kord Yaralanması Riski',
        nocOutcome: 'Nörolojik Durum: Spinal Duyusal/Motor Fonksiyon',
        nicInterventions: [
          'İlk 24 saatte her 1–2 saatte bir bilateral alt ekstremite kas gücü (0–5), dermatomal duyu ve ayak bileği dorsifleksiyonu değerlendirmesi',
          'Yatak içi tüm çevirmeleri iki hemşire ile log-rolling tekniğiyle omurga eksenini koruyarak uygulama',
          'Yeni gelişen güçsüzlük, uyuşma, idrar retansiyonu veya pansumanda berrak BOS sızıntısında acil cerrah bildirimi'
        ],
        rationale:
          'Postoperatif epidural hematom veya implant basısında ilk 6–8 saat içinde yapılan acil dekompresyon kalıcı nörolojik defisit gelişimini önler [1, 3, 4].',
        citationId: 4
      },
      {
        domain: 'Alan 2 · Beslenme / Metabolizma',
        nandaDiagnosis: 'Sıvı Hacmi Eksikliği ve Gastrointestinal Motilite Bozukluğu Riski (SMA Sendromu / İleus)',
        nocOutcome: 'Gastrointestinal Fonksiyon; Sıvı ve Elektrolit Dengesi',
        nicInterventions: [
          'Bağırsak sesleri, karın distansiyonu, bulantı ve özellikle yemek sonrası safralı kusma açısından günlük izlem',
          'SMA sendromu şüphesinde oral alımı durdurma, hastayı sol yan veya yüzüstü pozisyona alma, NG dekompresyon ve IV elektrolit desteğini koordine etme',
          'Opioid kullanımına bağlı konstipasyonu önlemek için erken mobilizasyon, sıvı ve dışkı yumuşatıcı protokolünü uygulama'
        ],
        rationale:
          'Skolyoz düzeltmesiyle uzayan gövdede mezenterik damar açısının daralması duodenal obstrüksiyona ve ciddi hipokalemik/hipokloremik metabolik alkaloza yol açabilir [1, 4].',
        citationId: 1
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Cobb Açısı Tedavi Eşikleri',
        referenceRange: '<10° (Normal varyant)',
        pathologicalThreshold: '20–45° (Korse) / ≥45–50° (Cerrahi füzyon)',
        physiologicalRationale: '≥50° torasik eğrilikler iskelet olgunluğu tamamlandıktan sonra dahi yılda 1–2° ilerlemeye devam eder.'
      },
      {
        parameter: 'Alt Ekstremite Motor Gücü (MRC Skalası)',
        referenceRange: '5 / 5 (Tam dirence karşı hareket)',
        pathologicalThreshold: 'Bazale göre ≥1 puan düşüş (acil nörolojik uyarı)',
        physiologicalRationale: 'Spinal kord veya sinir kökü kompresyonunun en duyarlı yatak başı göstergesidir.'
      },
      {
        parameter: 'Omurga Füzyonu BLT Kısıtlama Süresi',
        referenceRange: 'İlk 6 – 12 hafta (tam kaynama 6–12 ay)',
        pathologicalThreshold: 'Öne eğilme, >4–5 kg kaldırma, gövde burkma',
        physiologicalRationale: 'Biyomekanik stres pedikül vidalarının gevşemesine ve psödoartroza yol açar.'
      },
      {
        parameter: 'Hedef Ortalama Arter Basıncı (MAP — Spinal Perfüzyon)',
        referenceRange: '≥75 – 85 mmHg (özellikle ilk 24 saat)',
        pathologicalThreshold: '<65 mmHg (spinal kord iskemisi riski)',
        physiologicalRationale: 'Düzeltme sırasında gerilen spinal kord damarlarının perfüzyonu sistemik MAP’a doğrudan bağımlıdır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 39 & 64: Spinal Surgery Nursing Care); & Hockenberry, M. J., & Wilson, D. (2023). Wong’s Nursing Care of Infants and Children (12th ed.). Elsevier.',
        sourceType: 'ders_kitabi',
        year: 2023
      },
      {
        id: 2,
        citation:
          'Negrini, S., Donzelli, S., Aulisa, A. G., et al. (2018). 2016 SOSORT guidelines: orthopaedic and rehabilitation treatment of idiopathic scoliosis during growth. Scoliosis and Spinal Disorders, 13, 3.',
        sourceType: 'kilavuz',
        year: 2018
      },
      {
        id: 3,
        citation:
          'Debono, B., Wainwright, T. W., Wang, M. Y., et al. (2021). Consensus statement for perioperative care in lumbar spinal fusion: Enhanced Recovery After Surgery (ERAS®) Society recommendations. The Spine Journal, 21(5), 729–752.',
        sourceType: 'kilavuz',
        year: 2021
      },
      {
        id: 4,
        citation:
          'American Association of Neuroscience Nurses (AANN). (2021). Care of the Patient Undergoing Spine Surgery: AANN Clinical Practice Guideline Series. AANN.',
        sourceType: 'kilavuz',
        year: 2021
      }
    ]
  },

  {
    id: 'akad-hafta-15',
    weekNumber: 15,
    weekLabel: '15. Hafta',
    dateLabel: '24.12.2026',
    examPeriod: 'final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kalp ve Damar Cerrahisi Hemşireliği',
    title: 'Kalp Kapak Cerrahisi, Mekanik/Biyoprotez Kapak ve Antikoagülasyon Yönetimi',
    shortTitle: 'Kalp Kapak Cerrahisi & Warfarin',
    abstract:
      'Aort ve mitral kapak darlığı veya yetersizliğinde uygulanan kapak onarımı, cerrahi kapak replasmanı (AVR/MVR) ve transkateter aort kapak implantasyonu (TAVI); hemodinamik yüklenmenin düzeltilmesi kadar protez tipine özgü yaşam boyu antikoagülasyon, iletim sistemi (AV blok/pacemaker) izlemi ve protez kapak endokarditi profilaksisini gerektirir. Bu bölüm ACC/AHA (2020) ve ESC/EACTS (2021/2023) kılavuzlarına dayalı akademik çerçeveyi sunar.',
    estimatedReadMinutes: 12,
    keywords: [
      'Mekanik vs. Biyoprotez Kapak',
      'Warfarin ve Hedef INR',
      'K Vitamini Diyet Tutarlılığı',
      'İnfektif Endokardit Profilaksisi',
      'AV Blok ve Geçici Pacemaker',
      'TAVI ve Kapak Onarımı'
    ],
    sections: [
      {
        id: 'ak15-sec-1',
        heading: '1. Kapak Patolojileri, Protez Seçimi ve Hemodinamik Özellikler',
        paragraphs: [
          'Cerrahi kapak girişimleri; öncelikli olarak hastanın kendi dokusunun korunduğu kapak onarımı (özellikle primer mitral yetersizlikte altın standart) veya onarım mümkün değilse mekanik ya da biyoprotez (sığır perikardı/domuz kapağı) ile replasmanı kapsar [1, 2, 3]. Mekanik kapaklar yapısal dayanıklılık açısından 20–30 yıl ve üzeri ömür sunarken trombojeniktir ve ömür boyu K vitamini antagonisti (Warfarin) gerektirir; biyoprotez kapaklar uzun dönem warfarin gerektirmez ancak yapısal kapak dejenerasyonu (SVD) nedeniyle genellikle 10–15 yıl içinde yeniden girişim gerektirebilir [2, 3].',
          'ACC/AHA (2020) ve ESC/EACTS (2021) kılavuzları; mekanik kapaklı hastalarda DOAK’ların (dabigatran, rivaroksaban, apiksaban) tromboembolizm ve kanama riskini artırdığı için (RE-ALIGN çalışması) kesinlikle kontrendike olduğunu (Sınıf III: Zararlı) vurgular; mekanik kapakta tek onaylı oral antikoagülan Warfarin’dir [2, 3].'
        ],
        structuredPoints: [
          {
            term: 'İletim Bozuklukları ve Geçici Epikardiyal Pacemaker',
            detail:
              'Aort ve triküspit/mitral kapak anülüsü AV düğüm ve His demetine komşudur; cerrahi dikiş veya ödem sonrası tam AV blok gelişebileceğinden hastalar yoğun bakıma geçici epikardiyal pacemaker telleriyle gelir [1, 3]. Elektriksel mikroşoku önlemek için pacemaker uçlarına çıplak elle dokunulmaz, eldiven giyilir ve uçlar yalıtılır [1].',
            citationIds: [1, 3]
          },
          {
            term: 'TAVI (Transkateter Aort Kapak İmplantasyonu)',
            detail:
              'Yüksek veya orta cerrahi riskli ileri yaş ağır aort darlığı hastalarında sternotomi ve KPB gerektirmeden transfemoral yolla biyoprotez kapak yerleştirilmesidir; başlıca komplikasyonları kalıcı pacemaker ihtiyacı (sol dal bloğu/AV blok), paravalvüler kaçak ve vasküler erişim yeri kanamasıdır [2, 3].',
            citationIds: [2, 3]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 15.1: Mekanik ve Biyoprotez Kalp Kapaklarının Akademik ve Antikoagülasyon Karşılaştırması (ACC/AHA & ESC)',
          headers: ['Özellik', 'Mekanik Protez Kapak', 'Biyoprotez (Doku) Kapak'],
          rows: [
            ['Tercih Edilen Yaş Profili', 'Genellikle <50–60 yaş, antikoagülasyona engeli olmayan hastalar', 'Genellikle >65 yaş, kanama riski yüksek veya gebelik planlayan hastalar'],
            ['Yapısal Dayanıklılık', 'Çok yüksek (çoğunlukla ömür boyu)', 'Orta (~10–15 yıl; gençlerde kalsifikasyon daha hızlı)'],
            ['Oral Antikoagülasyon', 'Ömür boyu Warfarin (DOAK’lar Sınıf III KONTRENDİKE)', 'İlk 3 ay Warfarin veya Aspirin (AF yoksa uzun dönem yalnızca düşük doz aspirin)'],
            ['Hedef INR Aralığı', 'Aort (risk faktörsüz): 2,0–3,0 (hedef 2,5) · Mitral veya risk faktörlü aort: 2,5–3,5 (hedef 3,0)', 'İlk 3 ay Warfarin verilirse 2,0–3,0 (hedef 2,5)'],
            ['Klinik Oskültasyon', 'Keskin metalik kapanma (“klik”) sesi duyulur (sesin kaybolması tromboz alarmı!)', 'Doğal kalp seslerine benzer; metalik klik yoktur']
          ]
        }
      },
      {
        id: 'ak15-sec-2',
        heading: '2. Warfarin Yönetimi, K Vitamini Tutarlılığı ve Kanama/Tromboz İzlemi',
        paragraphs: [
          'Warfarin, K vitaminine bağımlı pıhtılaşma faktörlerinin (II, VII, IX, X) ve doğal antikoagülan protein C ile S’nin hepatik sentezini inhibe eder [1]. Terapötik penceresi dar olduğundan hedef INR aralığında geçirilen süre (TTR — Time in Therapeutic Range ≥%70) hem kapak trombozunu/inmeyi hem de majör intrakraniyal/GİS kanamasını önlemenin anahtarıdır [2, 3].',
          'Hasta eğitimindeki en yaygın yanlış kanı K vitamini içeren yeşil yapraklı sebzelerin (ıspanak, brokoli, lahana, maydanoz) tamamen yasaklanmasıdır; akademik kılavuzlar K vitaminini tamamen kesmeyi değil, günlük K vitamini alımının her gün sabit ve tutarlı (consistent) düzeyde tutulmasını önerir [1, 2]. Ayrıca NSAİİ’ler, birçok antibiyotik (metronidazol, trimetoprim-sülfametoksazol, makrolidler), amiodaron ve bitkisel ürünler (Sarı Kantaron, Ginkgo biloba, sarımsak özütü, yeşil çay) ciddi INR dalgalanmalarına yol açar [1, 2].'
        ],
        structuredPoints: [
          {
            term: 'Mekanik Kapak Trombozu Alarm Bulguları',
            detail:
              'Subterapötik INR (<2,0) zemininde yeni başlayan dispne, akut pulmoner ödem, sistemik emboli (inme) veya önceden duyulan metalik kapak klik sesinin boğuklaşması/kaybolması acil ekokardiyografi ve tromboliz/cerrahi gerektirir [2, 3].',
            citationIds: [2, 3]
          },
          {
            term: 'Warfarin Doz Aşımı ve Antidot Yönetimi',
            detail:
              'Kanama olmayan yüksek INR’de doz atlama ve düşük doz oral K vitamini (fitomenadion); hayatı tehdit eden majör kanamada ise hızlı etki için 4-faktörlü Protrombin Kompleks Konsantresi (4F-PCC) + yavaş IV K vitamini uygulanır [2, 3].',
            citationIds: [2, 3]
          }
        ]
      },
      {
        id: 'ak15-sec-3',
        heading: '3. Protez Kapak İnfektif Endokarditi (PVE) ve ESC 2023 Profilaksi Kuralları',
        paragraphs: [
          'Protez kalp kapağı taşıyan tüm bireyler (hem mekanik hem biyoprotez hem de TAVI) ESC (2023) kılavuzuna göre infektif endokardit açısından “en yüksek riskli” gruptadır [4]. Protez kapak endokarditi yüksek mortalite taşır ve erken dönemde (ilk 12 ay) çoğunlukla stafilokoklara, geç dönemde ise oral streptokoklara bağlı gelişir [4].',
          'Bu nedenle ESC (2023) ve ACC/AHA kılavuzları; diş eti manipülasyonu, periapikal bölge veya oral mukoza perforasyonu içeren yüksek riskli dental işlemlerden 30–60 dakika önce tek doz oral antibiyotik profilaksisini (standart 2 g amoksisilin; penisilin alerjisinde sefaleksin veya azitromisin/doksisiklin — klindamisin artık C. difficile riski nedeniyle öncelikli değil) Sınıf I düzeyinde önerir [2, 4]. Bunun yanında günlük ağız-diş hijyeni, 6 aylık diş hekimi kontrolü ve dövme/piercingten kaçınma en temel korunma ölçütleridir [4].'
        ],
        structuredPoints: [
          {
            term: 'Endokardit Erken Uyarı Belirtileri',
            detail:
              'Açıklanamayan uzamış ateş, üşüme-titreme, gece terlemesi, kilo kaybı, yeni kalp üfürümü veya tırnak altı kıymık kanamaları (splinter hemoraji) durumunda antibiyotik başlanmadan önce mutlaka kan kültürü alınması için hastaneye başvurulmalıdır [1, 4].',
            citationIds: [1, 4]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Mekanik kalp kapağı olan tüm hastalarda yaşam boyu K vitamini antagonisti (Warfarin) ile hedef INR aralığı korunmalıdır; DOAK kullanımı kesinlikle kontrendikedir.',
        evidenceLevel: 'Sınıf I (Warfarin) / Sınıf III Zararlı (DOAK)',
        sourceShort: 'ACC/AHA (2020) & ESC/EACTS (2021)',
        citationId: 2
      },
      {
        recommendation:
          'Protez kalp kapağı veya onarım halkası bulunan tüm yüksek riskli hastalara yüksek riskli dental işlemlerden 30–60 dakika önce antibiyotik profilaksisi uygulanmalıdır.',
        evidenceLevel: 'Sınıf I · Kanıt Düzeyi B',
        sourceShort: 'ESC Infective Endocarditis Guidelines (2023)',
        citationId: 4
      },
      {
        recommendation:
          'Warfarin kullanan hastalarda INR dalgalanmalarını önlemek için K vitamininden zengin gıdalar tamamen yasaklanmamalı, günlük sabit ve tutarlı miktarda tüketilmesi öğretilmelidir.',
        evidenceLevel: 'Klinik Beslenme ve Antikoagülasyon Standardı',
        sourceShort: 'ACC/AHA (2020) & Brunner (2022)',
        citationId: 1
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Kanama ve Tromboembolizm Riski (Mekanik Kapak Antikoagülasyon Tedavisi)',
        nocOutcome: 'Koagülasyon Durumu (Hedef INR); Bilgi: İlaç Yönetimi',
        nicInterventions: [
          'Hastaya protez tipine özgü hedef INR aralığını (2,0–3,0 veya 2,5–3,5), düzenli INR takibini ve her gün aynı saatte doz alımını öğretme',
          'Diş eti kanaması, burun kanaması, hematüri, melena, yaygın ekimoz ve ani şiddetli baş ağrısı gibi majör kanama belirtilerini tanımlatma',
          'K vitamini diyet tutarlılığı, reçetesiz ilaç/bitkisel ürün etkileşimleri ve tıbbi uyarı kartı taşıma eğitimi verme'
        ],
        rationale:
          'INR’nin terapötik aralığın altına düşmesi kapak trombozu ve iskemik inmeye, üzerine çıkması ise majör hemorajiye yol açar; yapılandırılmış hasta eğitimi TTR oranını artırır [2, 3].',
        citationId: 2
      },
      {
        domain: 'Alan 11 · Güvenlik / Korunma',
        nandaDiagnosis: 'Enfeksiyon Riski (Protez Kapak İnfektif Endokarditi)',
        nocOutcome: 'Enfeksiyon Risk Kontrolü; Ağız Sağlığı',
        nicInterventions: [
          'Yumuşak kıllı diş fırçası kullanımı, günde 2 kez ağız bakımı ve 6 ayda bir profesyonel dental kontrolün önemini öğretme',
          'Dental veya invaziv girişimlerden önce hekime protez kapak bilgisini vererek ESC 2023 antibiyotik profilaksisini talep etme eğitimi',
          'Sebepsiz >38 °C ateş veya titreme geliştiğinde kendi başına antibiyotik almadan derhal kardiyolojiye başvurmasını vurgulama'
        ],
        rationale:
          'Günlük oral bakteriyemi ve dental işlemler protez yüzeyinde biyofilm ve vejetasyon oluşturabilir; erken tanı ve profilaksi mortaliteyi azaltır [4].',
        citationId: 4
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Hedef INR (Mekanik Aort — Risk Faktörsüz)',
        referenceRange: '2,0 – 3,0 (Hedef: 2,5)',
        pathologicalThreshold: '<2,0 (tromboz riski) / >4,0 (kanama riski)',
        physiologicalRationale: 'Modern çift yapraklı (bileaflet) aort kapakları yüksek akım hızı nedeniyle daha düşük tromboz riski taşır.'
      },
      {
        parameter: 'Hedef INR (Mekanik Mitral veya Riskli Aort)',
        referenceRange: '2,5 – 3,5 (Hedef: 3,0)',
        pathologicalThreshold: '<2,5 (kapak trombozu riski) / >4,5 (yüksek kanama)',
        physiologicalRationale: 'Mitral pozisyonda kan akım hızı daha düşük ve sol atriyum stazı daha yüksek olduğundan daha yoğun antikoagülasyon gerekir.'
      },
      {
        parameter: 'Terapötik Aralıkta Geçirilen Süre (TTR)',
        referenceRange: '≥%70',
        pathologicalThreshold: '<%60 (Yüksek tromboz ve kanama komplikasyonu)',
        physiologicalRationale: 'Antikoagülasyon kalitesinin ve hasta uyumunun uluslararası performans ölçütüdür.'
      },
      {
        parameter: 'Dental Endokardit Profilaksisi Zamanı',
        referenceRange: 'İşlemden 30 – 60 dakika önce tek doz',
        pathologicalThreshold: 'Profilaksi atlanması veya işlem sonrası gecikme',
        physiologicalRationale: 'Girişim anındaki geçici bakteriyemi zirvesi sırasında pik serum bakterisidal düzey sağlar.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Hinkle, J. L., Cheever, K. H., & Overbaugh, K. (2022). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th ed., Chapter 28: Management of Patients with Structural, Infectious, and Inflammatory Cardiac Disorders). Wolters Kluwer.',
        sourceType: 'ders_kitabi',
        year: 2022
      },
      {
        id: 2,
        citation:
          'Otto, C. M., Nishimura, R. A., Bonow, R. O., et al. (2021). 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation, 143(5), e72–e227.',
        sourceType: 'kilavuz',
        year: 2021
      },
      {
        id: 3,
        citation:
          'Vahanian, A., Beyersdorf, F., Praz, F., et al. (2022). 2021 ESC/EACTS Guidelines for the management of valvular heart disease. European Heart Journal, 43(7), 561–632.',
        sourceType: 'kilavuz',
        year: 2022
      },
      {
        id: 4,
        citation:
          'Delgado, V., Ajmone Marsan, N., de Waha, S., et al. (2023). 2023 ESC Guidelines for the management of endocarditis. European Heart Journal, 44(39), 3948–4042.',
        sourceType: 'kilavuz',
        year: 2023
      }
    ]
  },

  {
    id: 'akad-hafta-16',
    weekNumber: 16,
    weekLabel: '16. Hafta',
    dateLabel: '31.12.2026',
    examPeriod: 'final',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Hemşirelik Eğitimi & Klinik Muhakeme',
    title: 'Cerrahi Klinik Uygulamada Reflekşın, Klinik Muhakeme ve Yapılandırılmış Geri Bildirim',
    shortTitle: 'Reflekşın & Geri Bildirim Modelleri',
    abstract:
      'Yansıtıcı düşünme (reflekşın) ve yapıcı geri bildirim süreçleri, hemşirelik öğrencilerinin ve klinisyenlerin karmaşık cerrahi bakım deneyimlerini teorik bilgiyle bütünleştirerek profesyonel klinik yargı geliştirmelerini sağlar. Bu bölüm; Gibbs’in Yansıtıcı Döngüsü (1988), Schön’ün Eylem-İçinde ve Eylem-Üzerine Yansıtma Kuramı, Tanner’ın Klinik Yargı Modeli (2006) ve Pendleton’ın Yapılandırılmış Geri Bildirim Kuralları (1984) temelinde akademik çerçeveyi sunar.',
    estimatedReadMinutes: 9,
    keywords: [
      'Reflekşın (Yansıtıcı Düşünme)',
      'Gibbs Yansıtıcı Döngüsü',
      'Schön Kuramı',
      'Tanner Klinik Yargı Modeli',
      'Pendleton Geri Bildirim Kuralları',
      'Psikolojik Güvenlik'
    ],
    sections: [
      {
        id: 'ak16-sec-1',
        heading: '1. Yansıtıcı Uygulamanın Kuramsal Temeli: Schön, Kolb ve Gibbs Döngüsü',
        paragraphs: [
          'Hemşirelik eğitiminde reflekşın (yansıtıcı düşünme), yaşanmış bir klinik deneyimin yalnızca betimlenmesi değil; deneyim sırasındaki duyguların, klinik kararların, bilimsel kanıtların ve alternatif eylem yollarının eleştirel olarak analiz edilmesidir [1, 4]. Donald Schön (1983), profesyonel pratikte iki temel yansıtma düzeyi tanımlar: “eylem-içinde yansıtma” (reflection-in-action — klinik olay gerçekleşirken anlık farkındalıkla müdahaleyi uyarlama) ve “eylem-üzerine yansıtma” (reflection-on-action — olay sonrasında sistematik analizle geleceğe dönük öğrenme çıkarma) [4].',
          'Graham Gibbs (1988) tarafından geliştirilen 6 aşamalı Yansıtıcı Döngü (Reflective Cycle), cerrahi hemşireliği klinik değerlendirmelerinde en sık kullanılan yapılandırılmış modeldir: (1) Tanımlama, (2) Duygular, (3) Değerlendirme, (4) Analiz, (5) Sonuç ve (6) Eylem Planı [1]. Bu döngü, özellikle ilk kez karşılaşılan acil cerrahi durumların (ör. postoperatif kanama, deliryum veya hasta kaybı) duygusal yükünü bilimsel öğrenmeye dönüştürür [1, 4].'
        ],
        structuredPoints: [
          {
            term: 'Kolb Deneyimsel Öğrenme Döngüsü (1984)',
            detail:
              'Somut deneyim → Yansıtıcı gözlem → Soyut kavramsallaştırma (teori/kılavuzla bağ kurma) → Aktif yaşantı (yeni klinik durumda uygulama) aşamalarıyla deneyimi kalıcı beceriye dönüştürür [4].',
            citationIds: [4]
          },
          {
            term: 'Analiz Aşamasının Akademik Farkı',
            detail:
              'Yüzeysel anlatım yalnızca “ne olduğunu” sıralarken, derin akademik reflekşın “neden öyle olduğunu” fizyoloji, etik ilkeler ve kanıta dayalı kılavuzlarla ilişkilendirir [1, 4].',
            citationIds: [1, 4]
          }
        ],
        comparisonTable: {
          caption: 'Tablo 16.1: Gibbs (1988) Yansıtıcı Döngüsünün Cerrahi Klinik Uygulamaya Uyarlanması',
          headers: ['Aşama', 'Temel Yansıtıcı Soru', 'Cerrahi Klinik Uygulama Örneği'],
          rows: [
            ['1. Tanımlama (Description)', 'Ne oldu? Kimler vardı? Klinik bağlam neydi?', 'Post-op 1. gün göğüs tüplü hastada ani SpO2 düşüşü ve tüp bağlantı değerlendirmesi'],
            ['2. Duygular (Feelings)', 'Olay anında ve sonrasında ne hissettim/düşündüm?', 'İlk anda telaş ve yetersizlik kaygısı; ekip desteği sonrası kontrol ve güven hissi'],
            ['3. Değerlendirme (Evaluation)', 'Deneyimin olumlu ve geliştirilmesi gereken yönleri nelerdi?', 'Vital bulgular hızla alındı (+); ancak su altı bölmesi kontrolü gecikti (−)'],
            ['4. Analiz (Analysis)', 'Durumu akademik literatür ve fizyoloji nasıl açıklar?', 'BTS/Brunner kılavuzuna göre bağımlı halka ve osilasyon kontrolü ilk değerlendirme adımıdır'],
            ['5. Sonuç (Conclusion)', 'Başka ne yapabilirdim? Bu olaydan ne öğrendim?', 'Hasta başı devir tesliminde sistematik ABCDE + drenaj kontrol listesi kullanılmalıydı'],
            ['6. Eylem Planı (Action Plan)', 'Benzer durum tekrar yaşanırsa nasıl davranacağım?', 'Her nöbet başında göğüs tüpü 4-nokta güvenlik kontrolünü standart alışkanlık hâline getirme']
          ]
        }
      },
      {
        id: 'ak16-sec-2',
        heading: '2. Tanner’ın Klinik Yargı Modeli ve Eleştirel Düşünme',
        paragraphs: [
          'Christine Tanner’ın (2006) 200’den fazla hemşirelik çalışmasını sentezleyerek oluşturduğu Araştırmaya Dayalı Klinik Yargı Modeli, hemşirenin hasta başındaki bilişsel sürecini dört aşamada açıklar: (1) Fark Etme (Noticing — beklenen klinik tablodan sapmayı yakalama), (2) Yorumlama (Interpreting — analitik, sezgisel ve anlatısal muhakemeyle verileri anlamlandırma), (3) Yanıt Verme (Responding — kanıta dayalı girişime karar verip uygulama) ve (4) Yansıtma (Reflecting — hastanın yanıtını izleyerek eylem-içinde ve eylem-üzerine değerlendirme yapma) [2].',
          'Bu model, cerrahi klinikte hastanın laboratuvar ve vital eğilimlerini erken “fark etmenin” (ör. idrar çıkışında düşüş veya sessiz taşikardi) yalnızca teorik bilgiye değil, hastayı tanımaya ve önceki klinik deneyimlerden yapılan yansıtmalara dayandığını gösterir [2].'
        ],
        structuredPoints: [
          {
            term: 'Fark Etme (Noticing) ve Klinik Beklenti',
            detail:
              'Hemşirenin teorik bilgisi (ör. tiroidektomi sonrası 24–72. saatte hipokalsemi beklentisi) klinik dikkati yönlendirerek erken bulguların gözden kaçmasını önler [2].',
            citationIds: [2]
          }
        ]
      },
      {
        id: 'ak16-sec-3',
        heading: '3. Yapıcı Geri Bildirim Alma ve Verme İlkeleri (Pendleton ve Ask-Tell-Ask)',
        paragraphs: [
          'Sağlık meslekleri eğitiminde geri bildirim, yargılama veya kişilik eleştirisi değil; gözlemlenebilir davranış ile hedeflenen klinik standart arasındaki farkı kapatmayı amaçlayan çift yönlü bir öğrenme diyaloğudur [3, 4]. Pendleton ve arkadaşlarının (1984) yapılandırılmış geri bildirim modeli dört adımda işler: (1) Öğrenci önce neleri iyi yaptığını ifade eder, (2) Eğitmen/akran gözlemlediği güçlü yönleri somut kanıtlarla pekiştirir, (3) Öğrenci neleri geliştirebileceğini tanımlar, (4) Eğitmen/akran somut ve uygulanabilir geliştirme önerilerini paylaşır [3].',
          'Modern klinik eğitim literatürü (ör. “Ask-Tell-Ask” ve “R2C2” modelleri), “sandviç tekniği” yerine şeffaf, zamanında (olaydan kısa süre sonra), davranışa odaklı, gizlilik/psikolojik güvenlik ortamında verilen ve somut bir gelişim eylem planıyla sonlanan diyalog temelli geri bildirimin öğrenmeyi anlamlı biçimde artırdığını göstermektedir [3, 4].'
        ],
        structuredPoints: [
          {
            term: 'Etkili Geri Bildirim Vermenin 5 Ölçütü',
            detail:
              'Zamanında (gecikmeden), spesifik (somut gözleme dayalı), davranışa yönelik (kişiliğe değil), dengeli (güçlü yön + gelişim alanı) ve eyleme dönüştürülebilir (sonraki adım net) olmalıdır [3, 4].',
            citationIds: [3, 4]
          },
          {
            term: 'Etkili Geri Bildirim Alma Becerisi',
            detail:
              'Savunmacı tepki yerine aktif dinleme, belirsiz noktalarda açıklayıcı soru sorma (“Bu aşamada hangi tekniği önerirsiniz?”), eleştiriyi mesleki gelişim verisi olarak kaydetme ve bir sonraki uygulamada deneme [3, 4].',
            citationIds: [3, 4]
          }
        ]
      }
    ],
    evidenceRecommendations: [
      {
        recommendation:
          'Klinik eğitimde deneyimin klinik muhakemeye dönüşmesi için Gibbs Yansıtıcı Döngüsü veya Tanner Klinik Yargı rehberliğiyle yapılandırılmış yazılı/sözlü reflekşın oturumları yürütülmelidir.',
        evidenceLevel: 'Eğitsel Kanıt · Sistematik Derleme',
        sourceShort: 'Tanner (2006) & Bulman & Schutz (2013)',
        citationId: 2
      },
      {
        recommendation:
          'Klinik geri bildirim, tek yönlü değerlendirme yerine öğrencinin öz-değerlendirmesini içeren Pendleton veya Ask-Tell-Ask diyalog modeliyle, davranışa odaklı ve zamanında verilmelidir.',
        evidenceLevel: 'Tıp ve Hemşirelik Eğitimi Standardı',
        sourceShort: 'Pendleton et al. (1984) & Bulman & Schutz (2013)',
        citationId: 3
      }
    ],
    nursingProcess: [
      {
        domain: 'Alan 5 · Algılama / Biliş',
        nandaDiagnosis: 'Klinik Karar Verme ve Profesyonel Gelişime Hazır Oluş',
        nocOutcome: 'Eleştirel Düşünme; Klinik Yargı Becerisi; İletişim',
        nicInterventions: [
          'Her klinik vaka deneyimi sonrasında Gibbs’in 6 aşamasını kullanarak yazılı veya grup temelli yansıtma yapma',
          'Akran ve öğretim üyesi geri bildirimlerini “Ask-Tell-Ask” yaklaşımıyla aktif dinleyip somut öğrenme hedeflerine dönüştürme',
          'Klinik uygulama sapmalarını kanıta dayalı kılavuzlarla karşılaştırarak öz-denetim geliştirme'
        ],
        rationale:
          'Yapılandırılmış reflekşın ve diyalog temelli geri bildirim, teori-uygulama boşluğunu kapatarak hasta güvenliğini ve hemşirenin klinik öz-yeterliğini artırır [2, 3, 4].',
        citationId: 2
      }
    ],
    clinicalParameters: [
      {
        parameter: 'Gibbs Yansıtıcı Döngüsü Aşama Sayısı',
        referenceRange: '6 Ardışık Aşama (Tanımlama → Eylem Planı)',
        pathologicalThreshold: 'Yalnızca tanımlamada kalma (analiz ve eylem planı eksikliği)',
        physiologicalRationale: 'Analiz ve eylem planı eklenmeden yapılan anlatım yüzeysel özet olarak kalır, davranış değişikliği oluşturmaz.'
      },
      {
        parameter: 'Tanner Klinik Yargı Süreci',
        referenceRange: '4 Aşama (Fark Etme · Yorumlama · Yanıt Verme · Yansıtma)',
        pathologicalThreshold: 'Veri toplamada kopukluk veya yansıtma döngüsünün atlanması',
        physiologicalRationale: 'Yansıtma aşaması bir sonraki hastada “fark etme” duyarlılığını doğrudan geliştirir.'
      },
      {
        parameter: 'Geri Bildirim Zamanlaması',
        referenceRange: 'Gözlemden hemen sonra veya aynı klinik gün içinde',
        pathologicalThreshold: 'Dönem sonuna bırakılan gecikmiş ve genelleyici eleştiri',
        physiologicalRationale: 'Zamanında ve spesifik geri bildirim öğrencinin beceriyi henüz tazeyken düzeltmesine olanak tanır.'
      }
    ],
    references: [
      {
        id: 1,
        citation:
          'Gibbs, G. (1988). Learning by Doing: A Guide to Teaching and Learning Methods. Oxford: Further Education Unit, Oxford Polytechnic.',
        sourceType: 'ders_kitabi',
        year: 1988
      },
      {
        id: 2,
        citation:
          'Tanner, C. A. (2006). Thinking like a nurse: A research-based model of clinical judgment in nursing. Journal of Nursing Education, 45(6), 204–211.',
        sourceType: 'derleme_makale',
        year: 2006
      },
      {
        id: 3,
        citation:
          'Pendleton, D., Schofield, T., Tate, P., & Havelock, P. (1984). The Consultation: An Approach to Learning and Teaching. Oxford University Press.',
        sourceType: 'ders_kitabi',
        year: 1984
      },
      {
        id: 4,
        citation:
          'Bulman, C., & Schutz, S. (Eds.). (2013). Reflective Practice in Nursing (5th ed.). Wiley-Blackwell; & Schön, D. A. (1983). The Reflective Practitioner. Basic Books.',
        sourceType: 'ders_kitabi',
        year: 2013
      }
    ]
  }
];
