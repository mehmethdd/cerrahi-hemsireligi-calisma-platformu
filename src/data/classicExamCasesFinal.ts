import { ClassicExamCase } from '../types/classicExam';

export const FINAL_CLASSIC_EXAM_CASES: ClassicExamCase[] = [
  {
    id: 'klasik-h9-amputasyon',
    weekNumber: 9,
    weekLabel: '9. Hafta',
    dateLabel: '12.11.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    title: 'Sol Diz Altı (Transtibial) Ampütasyon Vakası — Hasta O.K.',
    shortTitle: 'Ampütasyon (Hasta O.K.)',
    patientTag: 'Hasta O.K. · 23/E · Sol Diz Altı Ampütasyon',
    linkedModuleId: 'sunum-amputasyon-final',
    linkedLectureId: 'konu-amputasyon-final',
    caseVignette:
      '23 yaşında erkek hasta O.K., yüksek enerjili travma sonrası sol diz altı (transtibial) ampütasyon geçirmiştir. Postoperatif 1. günde güdük ucunda ödemi azaltmak amacıyla bacak yastıkla yükseltilmiştir; hasta ise post-op 3. günde dizini sürekli bükülü tutmak istediğini ve kesilmiş sol ayak parmaklarında yanıcı, elektrik çarpması tarzında ağrı hissettiğini ifade etmektedir.',
    keyExamFocus: [
      'Güdük elevasyonunun YALNIZCA ilk 24 saatle sınırlı olması (sonrası diz/kalça fleksiyon kontraktürü riski)',
      'Günde 3–4 kez 20–30 dk pron (yüzüstü) pozisyon ve sert yatak/kontraktür önleme',
      'Yatak başı turnike güvenliği, 8-şekilli (figure-of-eight) elastik bandajlama ve 8 parametreli NVT',
      'Fantom ekstremite hissi vs Fantom ağrısı vs Güdük ağrısı ayrımı + beden imajında rahatsızlık NANDA bakımı'
    ],
    questions: [
      {
        id: 'kls-w9-q1',
        code: 'KLS-H9-01',
        focus: 'vaka_analizi',
        focusLabel: 'Güdük Pozisyonu & Kontraktür Önleme',
        points: 35,
        title: 'Güdük Elevasyon Sınırı, Kontraktür Önleme ve 8-Şekilli Bandajlama',
        questionPrompt:
          'Hasta O.K.’de güdük altına konulan yastığın neden post-op ilk 24 saatten sonra kaldırılması gerektiğini açıklayınız. Diz ve kalça fleksiyon kontraktürünü önlemek için uygulanacak pozisyonlama protokolünü, yatak başı acil kanama önlemini ve güdük şekillendirme bandaj tekniğini yazınız.',
        modelAnswer: [
          '1. 24 Saat Elevasyon Kuralı ve Kontraktür Riski: Post-op ilk 24 saatte ödemi ve venöz stazı azaltmak için yatak ayak ucu yükseltilebilir (tercihen güdük altına yastık yerine yatak ayak ucunu yükseltmek). 24–48 saatten sonra güdük veya diz altına yastık konulması KESİNLİKLE yasaktır; çünkü kalıcı kalça ve diz fleksiyon kontraktürü geliştirerek protez kullanımını imkânsız hale getirir.',
          '2. Kontraktür Önleme Pozisyonları: Post-op 24–48. saatten itibaren hekim onayıyla hasta günde 3–4 kez 20–30 dakika PRON (yüzüstü) pozisyonda yatırılır (kalça fleksörlerini gerer). Otururken güdük diz ekstansiyonda desteklenir, dizin yatak kenarından sarkıtılması ve uzun süre oturulması önlenir.',
          '3. Yatak Başı Kanama Güvenliği: Büyük damar ligatür açılmasına bağlı masif arteriyel kanama riskine karşı post-op ilk 24–48 saatte yatak başında görünür yerde büyük bir TURNİKE (veya acil basınçlı pansuman seti) hazır bulundurulur; pansuman ve yatak çarşafı altı düzenli kanama yönünden izlenir.',
          '4. 8-Şekilli (Figure-of-Eight) Bandajlama: Güdüğü konik hale getirip proteze hazırlamak ve ödemi azaltmak için elastik bandaj dairesel değil, distalden proksimale doğru artan değil AZALAN basınçla 8-şekilli (çapraz) sarılır. Dairesel sarım turnike etkisi yaparak güdük dolaşımını bozar; bandaj her 4–6 saatte bir açılıp cilt bütünlüğü kontrol edilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Elevasyonun ilk 24 saatle sınırlı olduğunu ve sonrasında diz/kalça fleksiyon kontraktürü riskini açıklama', points: 10 },
          { id: 'r2', label: 'Günde 3–4 kez 20–30 dk pron (yüzüstü) pozisyon ve diz sarkıtmama/ekstansiyon kuralını yazma', points: 9 },
          { id: 'r3', label: 'Yatak başında acil turnike hazır bulundurulması ve kanama izlemini belirtme', points: 7 },
          { id: 'r4', label: '8-şekilli bandaj tekniğini (distalden proksimale, konik şekillendirme, dairesel sarım yasağı) yazma', points: 9 }
        ],
        examPitfall:
          '"Güdük altına sürekli yastık koyarak ödemi azaltırım" yazmak ampütasyon sorularının en klasik hata tuzağıdır; 24 saatten sonra yastık yasaktır!'
      },
      {
        id: 'kls-w9-q2',
        code: 'KLS-H9-02',
        focus: 'nanda_bakim_plani',
        focusLabel: 'Fantom Ağrısı & Beden İmajı',
        points: 35,
        title: 'Fantom Ekstremite Ağrısı Yönetimi ve Beden İmajında Rahatsızlık Bakım Planı',
        questionPrompt:
          'Hasta O.K.’nin kesilmiş sol ayak parmaklarında tariflediği yanıcı/elektrik çarpması şeklindeki ağrıyı tanımlayarak güdük ağrısından farkını yazınız. Bu ağrının farmakolojik/non-farmakolojik yönetimini ve 23 yaşındaki genç hastada "Beden İmajında Rahatsızlık" NANDA tanısına yönelik 4 hemşirelik girişimini açıklayınız.',
        modelAnswer: [
          '1. Fantom Ekstremite Ağrısı vs Güdük Ağrısı: Fantom ağrısı, ampute edilmiş ve artık var olmayan uzuvda hissedilen gerçek, nöropatik (yanıcı, batıcı, kramp/elektrik çarpması) ağrıdır; merkezi sinir sistemi reorganizasyonu ve kesilen sinir uçlarının spontan ateşlenmesinden kaynaklanır. Güdük (rezidüel uzuv) ağrısı ise bizzat kalan güdük dokusundaki insizyon, ödem, enfeksiyon, hematom veya nöroma bağlı lokal ağrıdır.',
          '2. Fantom Ağrısı Yönetimi: Öncelikle hastaya bu ağrının "psikolojik/hayali olmadığı, fizyolojik ve gerçek olduğu" açıklanır. Farmakolojik olarak klasik opioidler tek başına yetersiz kalabildiğinden nöropatik ajanlar (Gabapentin, Pregabalin), trisiklik antidepresanlar (Amitriptilin) ve beta-bloker/kalsitonin kullanılır. Non-farmakolojik olarak ayna terapisi (mirror therapy), TENS, güdüğe nazik masaj/desensitizasyon ve dikkat dağıtma uygulanır.',
          '3. Beden İmajında Rahatsızlık NANDA Girişimleri: (a) Hastanın yas, öfke, şok ve kayıp duygularını yargılamadan ifade etmesine alan açılır (terapötik iletişim). (b) Hasta kendini hazır hissettiğinde güdüğüne bakması, dokunması ve pansuman/bandaj bakımına kademeli katılması desteklenir.',
          '4. (c) Genç erişkinin bağımsızlık ve sosyal/mesleki rol hedefleri konuşulur; başarılı protez kullanan akran destek grupları ve fizyoterapi ekibiyle erken tanıştırılır. (d) Aile/yakınları aşırı koruyucu değil destekleyici olmaları konusunda bilgilendirilir ve gerekirse psikososyal konsültasyon planlanır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Fantom ağrısı (nöropatik, olmayan uzuv) ile güdük ağrısı (lokal doku/insizyon/nörom) ayrımını doğru yazma', points: 9 },
          { id: 'r2', label: 'Ağrının gerçek/fizyolojik olduğunu doğrulama + nöropatik ilaçlar (Gabapentin/Pregabalin/TCA) + ayna terapisi/TENS yazma', points: 11 },
          { id: 'r3', label: 'Beden İmajında Rahatsızlık tanısında yas/duygu ifadesi ve güdüğe kademeli bakma/bakıma katılımı yazma', points: 8 },
          { id: 'r4', label: 'Protez/rehabilitasyon umudu, akran desteği ve aile eğitimini ekleme', points: 7 }
        ],
        examPitfall:
          'Fantom ağrısına "psikolojik bir algıdır, geçer" demek veya sadece standart NSAİİ yazmak hatalıdır; nöropatik ajanlar (Gabapentin/Pregabalin) ve ayna terapisi mutlaka geçmelidir.'
      },
      {
        id: 'kls-w9-q3',
        code: 'KLS-H9-03',
        focus: 'taburculuk_egitimi',
        focusLabel: 'Güdük Bakımı & Protez Hazırlık',
        points: 30,
        title: 'Güdük Cilt Bakımı, Desensitizasyon ve Taburculuk Eğitimi',
        questionPrompt:
          'Hasta O.K.’nin protez aşamasına sağlıklı geçebilmesi için evde uygulayacağı (a) günlük güdük temizliği ve cilt muayenesi, (b) güdük sertleştirme/desensitizasyon ve (c) düşme önleme ile acil başvuru kurallarını yazınız.',
        modelAnswer: [
          '1. Günlük Güdük Yıkama ve Kurulama: İnsizyon tamamen iyileştikten sonra güdük her gün ılık su ve pH nötr/yumuşak sabunla yıkanır, ovuşturmadan tampon hareketlerle tamamen kurulanır. Alkol, parfümlü losyon veya pudra KESİNLİKLE sürülmez (cildi kurutup çatlatır veya maserasyon yapar); nemlendirici gerekirse sadece gece protez çıkarıldıktan sonra ince tabaka sürülür.',
          '2. Ayna ile Cilt Muayenesi: Güdük ucunun ve arka yüzeyinin tamamı her gün ayna yardımıyla kızarıklık, su toplaması, sıyrık, basınç yarası ve enfeksiyon açısından kontrol edilir.',
          '3. Desensitizasyon (Duyarsızlaştırma) ve Güçlendirme: Güdük ucuna yumuşak havludan daha sert dokulara doğru kademeli masaj/vuruş yapılarak sinir uçlarının hassasiyeti azaltılır; üst ekstremite (kol/omuz) ve sağlam bacak güçlendirme egzersizleri yapılır.',
          '4. Güvenlik ve Acil Başvuru: Gece kalkarken "uzvun hâlâ varmış hissi" (fantom hissi) nedeniyle yataktan boşluğa basıp düşme riski anlatılır; yatak yanında yürüteç/koltuk değneği bulundurulur. Güdükte artan kızarıklık, ısı artışı, kötü kokulu/pürülan akıntı, ateş (>38 °C) veya yara açılmasında kliniğe başvurulur.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Ilık su/yumuşak sabunla yıkama, tampon kurulama ve alkol/pudra/gündüz losyon yasağını yazma', points: 9 },
          { id: 'r2', label: 'Ayna ile günlük cilt muayenesi ve enfeksiyon/basınç bulgularını kontrol etmeyi belirtme', points: 7 },
          { id: 'r3', label: 'Desensitizasyon/masaj ve kol-sağlam bacak güçlendirme egzersizlerini yazma', points: 7 },
          { id: 'r4', label: 'Fantom hissine bağlı düşme riski uyarısı ve enfeksiyon acil başvuru belirtilerini ekleme', points: 7 }
        ],
        examPitfall:
          'Protez takılmadan hemen önce güdüğe krem/losyon sürülmesi cilt maserasyonuna ve protez kaymasına yol açtığı için yasaktır.'
      }
    ]
  },
  {
    id: 'klasik-h10-anevrizma',
    weekNumber: 10,
    weekLabel: '10. Hafta',
    dateLabel: '19.11.2026',
    examPeriod: 'final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kalp ve Damar Cerrahisi',
    title: 'Renal Arter Anevrizması & FMD Vakası — Hasta G.Ö. (Taslak)',
    shortTitle: 'Anevrizma / FMD (Hasta G.Ö.)',
    patientTag: 'Hasta G.Ö. · 44/K · Renal Arter Anevrizması & FMD [Taslak]',
    isDraft: true,
    linkedModuleId: 'sunum-anevrizma-final',
    linkedLectureId: 'konu-anevrizma-final',
    caseVignette:
      '44 yaşında kadın hasta G.Ö., dirençli hipertansiyon ve yan ağrısı tetkiki sırasında Fibromüsküler Displazi (FMD) zemininde gelişen Renal Arter Anevrizması (RAA) tanısı almıştır. Hastanın medikal tedavisinde Fludex SR (indapamid) ve Kardozin (doksazosin) yer almakta olup BT anjiyografi sonrası endovasküler onarım (stent-greft/koil embolizasyon) planlanmaktadır.',
    keyExamFocus: [
      'Anevrizma rüptürünü önleme: sıkı kan basıncı kontrolü, Valsalva/ıkınma yasağı, ani şiddetli flank/sırt ağrısı alarmı',
      'FMD (Fibromüsküler Displazi) patofizyolojisi ("tespih tanesi" görünümü, genç-orta yaş kadın renovasküler HT)',
      'İV Kontrast Nefropatisi önleme (pre/post hidrasyon, BUN/Kreatinin/eGFR, Metformin 48 saat kesme) ve Fludex SR (K+ düşürür) / Kardozin (ortostatik hipotansiyon)',
      'Endovasküler (EVAR/stent) vs açık onarım sonrası izlem: girişim yeri hematomu, distal nabız, renal perfüzyon (saatlik idrar), endoleak'
    ],
    questions: [
      {
        id: 'kls-w10-q1',
        code: 'KLS-H10-01',
        focus: 'acil_mudahale',
        focusLabel: 'Rüptür Önleme & FMD Patofizyolojisi',
        points: 35,
        title: 'Renal Arter Anevrizması & FMD’de Rüptür Önleme ve Acil Rüptür Belirtileri',
        questionPrompt:
          'Hasta G.Ö.’deki Fibromüsküler Displazi (FMD) ile Renal Arter Anevrizması arasındaki ilişkiyi kısaca açıklayınız. Preoperatif dönemde anevrizma rüptürünü önlemeye yönelik hemşirelik girişimlerini ve rüptür geliştiğini düşündüren 5 acil klinik bulguyu yazınız.',
        modelAnswer: [
          '1. FMD ve Renal Arter Anevrizması İlişkisi: FMD, aterosklerotik ve inflamatuar olmayan, arter duvarının kas/fibroz tabakasında yapısal zayıflık ve daralma-genişlemeler ("tespih tanesi" / string-of-beads görünümü) oluşturan damar hastalığıdır. Özellikle orta yaş kadınlarda renal arter stenozu yoluyla renovasküler hipertansiyona ve zayıflayan damar duvarında anevrizma oluşumuna yol açar.',
          '2. Pre-Op Rüptür Önleme Girişimleri: (a) Sıkı kan basıncı kontrolü sağlanır; antihipertansifler saatinde uygulanır ve ani sistolik sıçramalar önlenir. (b) İntraabdominal/vasküler basıncı artıran Valsalva manevrası (ıkınma, şiddetli öksürme, ağır kaldırma) kesinlikle önlenir; gerekirse gaita yumuşatıcı verilir.',
          '3. (c) Anksiyete ve ağrı sempatik deşarjla tansiyonu yükselttiği için sakin çevre ve etkin ağrı yönetimi sağlanır. (d) Anevrizmalı batın/flank bölgesine derin palpasyon yapılmaz.',
          '4. Anevrizma Rüptürü 5 Acil Belirtisi: (1) Ani başlayan, yırtıcı/şiddetli flank (yan), sırt veya karın ağrısı, (2) Hızla derinleşen hipotansiyon ve refleks taşikardi (hipovolemik şok), (3) Soğuk terleme, solukluk ve bilinç bulanıklığı, (4) Karında/yan bölgede büyüyen pulsatil kitle veya hematom (Grey-Turner/Cullen ekimozu), (5) Ani hematüri ve idrar çıkışında keskin düşüş (oligüri/anüri).'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'FMD’nin non-aterosklerotik damar duvarı zayıflığı / tespih tanesi görünümü ve renovasküler HT-anevrizma ilişkisini açıklama', points: 9 },
          { id: 'r2', label: 'Sıkı KB kontrolü ve Valsalva/ıkınma yasağı + derin palpasyon yasağını yazma', points: 10 },
          { id: 'r3', label: 'Rüptürün 5 acil belirtisini (ani yırtıcı yan/karın ağrısı, şok/hipotansiyon-taşikardi, soğuk terleme, hematom/kitle, hematüri/oligüri) eksiksiz yazma', points: 12 },
          { id: 'r4', label: 'Rüptür şüphesinde acil cerrah bildirimi ve 2 geniş damar yolu/kan hazırlığını ekleme', points: 4 }
        ],
        examPitfall:
          'Anevrizma hastasında derin abdominal palpasyon yapmak veya konstipasyonu ihmal edip hastanın ıkınmasına izin vermek rüptürü tetikleyen kritik hatalardır.'
      },
      {
        id: 'kls-w10-q2',
        code: 'KLS-H10-02',
        focus: 'ilac_guvenlik',
        focusLabel: 'İlaç Güvenliği & Kontrast Nefropatisi',
        points: 35,
        title: 'Fludex SR, Kardozin ve BT Anjiyografi Kontrast Nefropatisi Yönetimi',
        questionPrompt:
          'Hasta G.Ö.’nün kullandığı Fludex SR (indapamid) ve Kardozin (doksazosin) ilaçlarının etki mekanizması ile en kritik hemşirelik güvenlik izlemlerini yazınız. Ayrıca BT anjiyografi ve endovasküler girişim öncesi-sonrası İV kontrast nefropatisini önleme protokolünü açıklayınız.',
        modelAnswer: [
          '1. Fludex SR (İndapamid — Tiyazid Benzeri Diüretik): Distal tübülde sodyum ve su geri emilimini azaltarak damar direncini ve kan basıncını düşürür. Kritik Hemşirelik İzlemi: Potasyum (K+) kaybına yol açarak HİPOKALEMİ (ve hiponatremi/hiperürisemi) yapabilir; serum K+ düzeyi, EKG ve sıvı dengesi izlenir, gece noktürisini önlemek için sabah alınır.',
          '2. Kardozin (Doksazosin — Alfa-1 Adrenerjik Bloker): Periferik damar düz kasını gevşeterek vazodilatasyon sağlar. Kritik Hemşirelik İzlemi: Özellikle ilk dozlarda belirgin ORTOSTATİK HİPOTANSİYON ve "ilk doz senkobu" yapar; bu nedenle ilk dozlar gece yatarken alınır, hasta yataktan yavaş kademeli kaldırılır ve düşme önlemleri alınır.',
          '3. Kontrast Nefropatisi (CIN) Önleme — İşlem Öncesi: Böbrek fonksiyon testleri (BUN, Kreatinin, eGFR) ve iyot/kontrast alerjisi sorgulanır. Hasta diyabetikse ve Metformin kullanıyorsa laktik asidoz riski nedeniyle işlem günü/48 saat süreyle hekim onayıyla kesilir; nefrotoksik ilaçlar (NSAİİ, aminoglikozid) durdurulur.',
          '4. Hidrasyon ve İşlem Sonrası İzlem: İşlemden önce ve sonra hekim istemiyle yeterli İV izotonik (%0.9 NaCl) hidrasyon ve oral sıvı alımı sağlanır. İşlem sonrası 24–72 saat boyunca saatlik/günlük idrar çıkışı (<30 mL/saat alarm) ve kontrol serum kreatinin düzeyi izlenir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Fludex SR (indapamid) için tiyazid benzeri diüretik etki ve HİPOKALEMİ (K+ düşüşü) izlemini yazma', points: 9 },
          { id: 'r2', label: 'Kardozin (doksazosin) için alfa-1 bloker etki, ortostatik hipotansiyon/ilk doz senkobu ve gece alım/yavaş kalkma kuralını yazma', points: 10 },
          { id: 'r3', label: 'Kontrast öncesi BUN/Kreatinin/eGFR, alerji sorgusu ve nefrotoksik ilaç/Metformin kontrolünü yazma', points: 8 },
          { id: 'r4', label: 'İV izotonik hidrasyon ve işlem sonrası 24–72 saat kreatinin + saatlik idrar takibini belirtme', points: 8 }
        ],
        examPitfall:
          'Fludex SR’nin potasyumu DÜŞÜRDÜĞÜNÜ (potasyum tutucu değildir!) ve Kardozin’in ortostatik hipotansiyon riski nedeniyle gece yatarken verilmesini karıştırmamak gerekir.'
      },
      {
        id: 'kls-w10-q3',
        code: 'KLS-H10-03',
        focus: 'vaka_analizi',
        focusLabel: 'Endovasküler Girişim Sonrası İzlem',
        points: 30,
        title: 'Endovasküler Onarım Sonrası Girişim Yeri, Renal Perfüzyon ve Endoleak İzlemi',
        questionPrompt:
          'Femoral arter yoluyla endovasküler stent-greft/koil onarımı yapılan hasta G.Ö.’de işlem sonrası ilk 24 saatte izlenmesi gereken 5 temel klinik alanı (girişim yeri, ekstremite dolaşımı, renal perfüzyon, endoleak/post-implantasyon sendromu ve yatak istirahati) açıklayınız.',
        modelAnswer: [
          '1. Femoral Girişim Yeri Kanama/Hematom İzlemi: Kasık ponksiyon bölgesi ilk 1 saatte 15 dk, sonraki 2 saatte 30 dk, ardından saatlik aralıklarla aktif kanama, büyüyen hematom, psödoanevrizma (pulsatil kitle) ve retroperitoneal kanama (ani sırt/kasık ağrısı ve hipotansiyon) yönünden izlenir.',
          '2. Yatak İstirahati ve Ekstremite Pozisyonu: İşlem sonrası hekim protokolüne göre (genellikle 4–6 saat) supin pozisyonda ve girişim yapılan bacak düz (kalça fleksiyonu yasak) tutulur; baş yükseltme <30° ile sınırlandırılır.',
          '3. Distal Periferik Dolaşım (NVT): Her iki alt ekstremitede dorsalis pedis ve tibialis posterior nabızları, renk, ısı, kapiller dolum ve duyu-hareket karşılaştırmalı izlenir (kateter kaynaklı distal tromboemboli riski).',
          '4. Renal Perfüzyon ve İdrar İzlemi: Stent/koilin renal arter yan dallarını tıkaması veya böbrek iskemisi riskine karşı saatlik idrar çıkışı (≥30 mL/saat), idrarda hematüri, yeni başlayan yan ağrısı ve serum kreatinin/KB trendi izlenir.',
          '5. Endoleak ve Post-İmplantasyon Sendromu: Endoleak (anevrizma kesesine kan sızıntısı devamı) riski nedeniyle düzenli kontrol BT anjiyografi randevularının önemi anlatılır; işlem sonrası gelişebilecek hafif ateş ve lökositoz (post-implantasyon inflamatuar yanıt) enfeksiyondan ayırt edilerek hekimle değerlendirilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Femoral girişim yeri kanama/hematom/retroperitoneal kanama izlemini yazma', points: 7 },
          { id: 'r2', label: 'Girişim bacağının düz tutulması (kalça fleksiyonu yasağı) ve supin yatak istirahatini belirtme', points: 6 },
          { id: 'r3', label: 'Bilateral distal nabız ve NVT kontrolünü (tromboemboli riski) yazma', points: 6 },
          { id: 'r4', label: 'Renal perfüzyon (saatlik idrar ≥30 mL/saat, hematüri, kreatinin, KB) ve endoleak takip bilgisini ekleme', points: 11 }
        ],
        examPitfall:
          'Endovasküler girişim sonrası "küçük kesi olduğu için hemen oturup yürüyebilir" düşüncesi yanlıştır; femoral arter kanaması/hematomunu önlemek için bacak düz yatak istirahati esastır.'
      }
    ]
  },
  {
    id: 'klasik-h11-tkp',
    weekNumber: 11,
    weekLabel: '11. Hafta',
    dateLabel: '26.11.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    title: 'Total / Parsiyel Kalça Protezi (TKP) Vakası — Hasta M.A.',
    shortTitle: 'Total Kalça Protezi (Hasta M.A.)',
    patientTag: 'Hasta M.A. · 79/E · Sol Parsiyel Kalça Protezi (Watson-Jones)',
    linkedModuleId: 'sunum-tkp-final',
    linkedLectureId: 'konu-total-kalca-protezi',
    caseVignette:
      '79 yaşında erkek hasta M.A., evde yürüteçle düşmeye bağlı bilateral femur fraktürü sonrası ilk aşamada Watson-Jones (anterolateral) yaklaşımla sol çimentosuz parsiyel kalça protezi (hemiartroplasti) geçirmiştir. Hastanın öyküsünde BPH (Avodart — dutasterid, Urorec — silodosin) ve şizofreni (Zyzapin — olanzapin, Abilify — aripiprazol) bulunmaktadır. Postoperatif 2. günde yatakta dönerken ameliyatlı bacağını diğer bacağının üzerine attığı ve alçak tuvalete oturmak istediği fark edilmiştir.',
    keyExamFocus: [
      'Kalça protezi dislokasyon yasakları: Anterolateral (Watson-Jones) yaklaşımda aşırı ekstansiyon + dış rotasyon; genel/posterior güvenlikte >90° fleksiyon, adduksiyon/orta hattı çaprazlama ve internal rotasyon YASAK',
      'Bilateral femur kırığı ve femoral kanal hazırlamasına bağlı Yağ Embolisi Gelişme Riski (s. 49 · KD IV: dispne/SpO₂, konfüzyon, göğüs-boyun-aksillada peteşi) + abduksiyon yastığı ve dislokasyon bulguları',
      'DVT/PE profilaksisi (LMWH, anti-emboli çorabı, ayak bileği pompalama, erken mobilizasyon) ve ERAS (Wainwright 2020 · 1 kg = 4 kat yük)',
      'Geriatrik hastada Zyzapin/Abilify (ASLA ani kesilmez; sedasyon/düşme/ortostatik HT), cinsel yaşam (≥3 ay) ve işe dönüş (Pasqualini 2023: ort. 11,2 hafta)'
    ],
    questions: [
      {
        id: 'kls-w11-q1',
        code: 'KLS-H11-01',
        focus: 'acil_mudahale',
        focusLabel: 'Dislokasyon Yasakları & Çıkık Belirtileri',
        points: 35,
        title: 'Kalça Protezi Dislokasyon Yasakları, Abduksiyon Yastığı ve Çıkık Bulguları',
        questionPrompt:
          'Hasta M.A.’nın yaptığı iki hatalı hareketin (bacak çaprazlama ve alçak tuvalete oturma) yol açacağı en büyük komplikasyonu belirtiniz. Kalça artroplastisi sonrası 3 temel hareket yasağını, yatak içi güvenli pozisyonlamayı ve protez dislokasyonu geliştiğini gösteren 4 klinik bulguyu yazınız.',
        modelAnswer: [
          '1. Komplikasyon: "Kalça Protezi Dislokasyonu (Çıkığı)" riski doğmuştur.',
          '2. 3 Temel Hareket Yasağı (İlk 6–12 Hafta): (a) Kalçayı 90°’den fazla bükmemek (>90° fleksiyon YASAK — alçak koltuk/tuvalete oturma, öne eğilip ayakkabı/çorap giyme yasak), (b) Adduksiyon YASAK (bacak bacak üstüne atma veya ameliyatlı bacağı vücut orta hattının karşısına geçirme yasak), (c) Rotasyon kısıtlaması (posterior yaklaşımda internal rotasyon, M.A.’daki Watson-Jones anterolateral yaklaşımda ise aşırı ekstansiyon + dış rotasyon birlikte YASAK).',
          '3. Yatak İçi Güvenli Pozisyonlama: Bacaklar arasında sürekli ABDUKSİYON YASTIĞI (kama yastık) bulundurulur. Hasta yan dönecekse yalnızca hekim onayıyla sağlam (ameliyatsız) tarafa, bacaklar arasında kalın yastık sabit tutularak çevrilir.',
          '4. Protez Dislokasyonu 4 Klinik Belirtisi: (1) Ani ve şiddetli kasık/kalça ağrısı (bazen "klik/atlama" sesiyle), (2) Ameliyatlı bacakta gözle görülür KISALMA, (3) Bacakta anormal dışa veya içe rotasyon deformitesi, (4) Ekstremiteyi hareket ettirememe / ağırlık verememe (ve olası siyatik sinir basısı/NVT bozulması).'
        ],
        rubricCriteria: [
          { id: 'r1', label: '3 temel yasağı (>90° fleksiyon, adduksiyon/orta hattı geçme, rotasyon/anterolateral ekstansiyon+dış rotasyon) eksiksiz yazma', points: 12 },
          { id: 'r2', label: 'Abduksiyon yastığı kullanımı ve bacak arası yastıkla sağlam tarafa dönme kuralını belirtme', points: 8 },
          { id: 'r3', label: 'Dislokasyon belirtilerini (ani şiddetli ağrı, bacakta kısalma, rotasyon deformitesi, hareket kaybı) yazma', points: 11 },
          { id: 'r4', label: 'Dislokasyon şüphesinde hastayı hareket ettirmeden acil hekim/grafi bildirimi ve NVT kontrolünü ekleme', points: 4 }
        ],
        examPitfall:
          'Bacakta "uzama" değil "KISALMA" görülmesi ve bacaklar arası abduksiyon yastığının adduksiyonu önlemek için kullanılması klasik sınavın en belirleyici anahtarlarıdır.'
      },
      {
        id: 'kls-w11-q2',
        code: 'KLS-H11-02',
        focus: 'nanda_bakim_plani',
        focusLabel: 'DVT Profilaksisi & Geriatrik Güvenlik',
        points: 35,
        title: 'DVT/Pulmoner Emboli Profilaksisi, ERAS ve Geriatrik İlaç (Zyzapin/Avodart) Güvenliği',
        questionPrompt:
          '79 yaşındaki hasta M.A.’da kalça protezi sonrası en yüksek mortalite risklerinden biri olan Derin Ven Trombozu (DVT) ve Pulmoner Emboliyi önlemeye yönelik farmakolojik + mekanik hemşirelik girişimlerini yazınız. Hastanın kullandığı Zyzapin (olanzapin) ve Avodart (dutasterid) ilaçları açısından post-op güvenlik ve düşme riski önlemlerini açıklayınız.',
        modelAnswer: [
          '1. Farmakolojik DVT Profilaksisi: Hekim istemiyle düşük molekül ağırlıklı heparin (LMWH — enoksaparin, genellikle ameliyattan 12 saat önce veya post-op 6–12. saatte başlanır, 28–35 gün sürer) veya oral faktör Xa inhibitörleri (rivaroksaban/apiksaban) uygulanır. Hemşire enjeksiyon yeri hematomu, yara sızıntısı, hematüri, melena ve trombosit (HIT) takibi yapar.',
          '2. Mekanik Profilaksi ve ERAS Mobilizasyonu (Wainwright 2020): Dereceli anti-emboli çorabı / aralıklı pnömatik kompresyon (IPC) cihazı kullanılır; hasta saatlik ayak bileği pompalama (dorsifleksiyon-plantarfleksiyon) ve kuadriseps izometrik egzersizleri yapar; ERAS protokolüne uygun olarak ameliyat günü veya post-op 1. günde yürüteçle erken mobilize edilir.',
          '3. DVT, PE & Yağ Embolisi Alarm Bulguları: Tek taraflı baldırda şişlik/çap artışı, ısı artışı, kızarıklık, gerginlik/ağrı (DVT) — kesinlikle bacağa masaj yapılmaz! Ani dispne, plöretik göğüs ağrısı, taşipne, hipoksemi ve taşikardi (Pulmoner Emboli) ile göğüs-boyun-aksillada peteşi + konfüzyon (Yağ Embolisi · s. 49) acil alarmlarıdır.',
          '4. Zyzapin (Olanzapin) ve Avodart (Dutasterid) Güvenliği: Olanzapin 79 yaşındaki geriatrik hastada ASLA ani kesilmez; sedasyon, baş dönmesi, antikolinerjik deliryum ve ORTOSTATİK HİPOTANSİYON yaparak yeniden düşme ve yeni protez kırığı/çıkığı riskini artırır; bu nedenle hasta yataktan kademeli kaldırılır, gece aydınlatması/çağrı zili sağlanır ve sedasyon skoru izlenir. Avodart (5-alfa redüktaz inhibitörü) ise BPH tedavisi için kullanılır; post-op üriner retansiyon açısından mesane doluluğu (glob vezikale) ve idrar çıkışı takip edilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Farmakolojik DVT profilaksisini (LMWH/DOAC) ve kanama/trombosit izlemini doğru yazma', points: 9 },
          { id: 'r2', label: 'Mekanik profilaksiyi (anti-emboli çorabı/IPC, ayak bileği pompası, ERAS erken mobilizasyon) ve DVT’de masaj yasağını yazma', points: 10 },
          { id: 'r3', label: 'DVT (tek taraflı şişlik/ısı/ağrı) ve PE (ani dispne/göğüs ağrısı/hipoksemi) alarm bulgularını belirtme', points: 7 },
          { id: 'r4', label: 'Zyzapin (sedasyon/ortostatik hipotansiyon/düşme) ve Avodart (BPH/üriner retansiyon izlemi) hemşirelik takibini açıklama', points: 9 }
        ],
        examPitfall:
          'DVT şüphesi olan baldıra masaj yapmak veya Homan testi için sert dorsifleksiyon zorlamak trombüsü koparıp pulmoner emboliye yol açabilir; bu yasak mutlaka yazılmalıdır.'
      },
      {
        id: 'kls-w11-q3',
        code: 'KLS-H11-03',
        focus: 'taburculuk_egitimi',
        focusLabel: 'Ev Düzenlemesi & Uzun Dönem Bakım',
        points: 30,
        title: 'Kalça Protezi Sonrası Ev Güvenliği, Günlük Yaşam Adaptasyonu ve İyileşme Süreci',
        questionPrompt:
          'Hasta M.A. ve ailesine taburculuk öncesi evde yapılması gereken çevresel düzenlemeleri, giyinme/banyo/oturma kurallarını, enfeksiyon önlemlerini (diş/ürolojik girişim uyarısı dahil) ve kanıta dayalı iyileşme/aktiviteye dönüş sürecini yazınız.',
        modelAnswer: [
          '1. Ev Çevresi ve Düşme Önleme: Kaygan kilimler/halılar ve zemin kabloları kaldırılır; koridor ve banyoda yeterli gece aydınlatması ve duş/tuvalet tutunma barları yerleştirilir. Yüksek, sert ve kolçaklı sandalyeler tercih edilir.',
          '2. Banyo, Tuvalet ve Giyinme Adaptasyonu: Yükseltilmiş klozet kapağı ve duş sandalyesi kullanılır (küvete eğilmek/oturmak yasak). Çorap giyme aparatı, uzun saplı ayakkabı çekeceği ve uzanma maşası (reacher) kullanılarak >90° öne eğilme önlenir.',
          '3. Protez Enfeksiyonu (Periprostetik Enfeksiyon) Önleme: Cerrahi insizyon temiz-kuru tutulur; kızarıklık, akıntı, ateş (>38 °C) veya artan kalça ağrısında derhal başvurulur. BPH öyküsü olan hastada idrar yolu enfeksiyonları ve ileride yapılacak diş/ürolojik girişimler öncesi hekime "kalça protezim var" bilgisi verilerek hematojen protez enfeksiyonundan korunulur.',
          '4. Aktivite ve Yaşam/İşe Dönüş (Kanıta Dayalı Bilgi): Günlük kısa yürüyüşler kademeli artırılır; yürüteçten bastona hekim/fizyoterapist onayıyla geçilir. Güncel literatürde (Pasqualini ve ark., 2023) çalışan kalça artroplastisi hastalarında işe dönüş ortalama ~11,2 hafta olarak bildirilmektedir; geriatrik hastada ise tam bağımsız günlük yaşama adaptasyon 3–6 ay içinde hedeflenir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Ev içi düşme önlemleri (halı/kablo kaldırma, tutunma barı, yüksek kolçaklı sandalye) yazma', points: 8 },
          { id: 'r2', label: 'Yükseltilmiş klozet kapağı, duş sandalyesi ve uzun saplı giyinme aparatlarını (>90° önleme) belirtme', points: 8 },
          { id: 'r3', label: 'Periprostetik enfeksiyon belirtileri ve diş/ürolojik girişimlerde protez bildirimi kuralını yazma', points: 8 },
          { id: 'r4', label: 'Kademeli mobilizasyon ve literatürdeki iyileşme/işe dönüş (~11,2 hafta) bilgisini ekleme', points: 6 }
        ],
        examPitfall:
          'Yalnızca "dikkatli yürüsün" gibi genel ifadeler puan kaybettirir; yükseltilmiş klozet kapağı, uzun saplı ayakkabı çekeceği ve tutunma barı gibi somut araçlar yazılmalıdır.'
      }
    ]
  },
  {
    id: 'klasik-h12-damar-pah',
    weekNumber: 12,
    weekLabel: '12. Hafta',
    dateLabel: '03.12.2026',
    examPeriod: 'final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kalp ve Damar Cerrahisi',
    title: 'Damar Cerrahisi — Periferik Arter Hastalığı (PAH / ASO) & Buerger Ön Hazırlık Vakası',
    shortTitle: 'Damar Cerrahisi / PAH & Buerger',
    patientTag: 'Ön Hazırlık Vakası · PAH / ASO & Buerger',
    linkedLectureId: 'konu-damar-cerrahisi-pah-aso',
    caseVignette:
      '61 yaşında 35 paket-yıl sigara öyküsü ve Tip 2 diyabeti bulunan erkek hasta, 150 metre yürüyünce sağ baldırında başlayan ve 3–4 dakika dinlenmekle geçen kramp tarzı ağrı (intermitan kladikasyo) şikâyetiyle başvurmuştur. Muayenede sağ Ayak Bileği-Kol İndeksi (ABI) 0.58 saptanmış; sağ ayak soğuk, tüy dökülmesi mevcut ve tırnaklar kalınlaşmıştır. Hasta geceleri ayaklarının üşüdüğünü, sıcak su torbası koymak istediğini belirtmektedir.',
    keyExamFocus: [
      'ABI (Ayak Bileği–Kol İndeksi) yorumu (Normal 0.9–1.3, PAH <0.9, Kritik Bacak İskemisi <0.4) ve Arteriyel vs Venöz Ülser ayrımı',
      'İntermitan kladikasyo vs istirahat ağrısı + Buerger-Allen egzersizleri + bağımlı (sarkıtma) pozisyon',
      'Sıcak su torbası/ısıtıcı yasağı, sigarayı kesin bırakma, ayak bakımı ve Silostazol/Pentoksifilin/Antiagregan tedavisi',
      'Akut arteriyel tıkanıklık (emboli/tromboz) 6P acili ve femoral-popliteal bypass sonrası greft açıklığı izlemi'
    ],
    questions: [
      {
        id: 'kls-w12-q1',
        code: 'KLS-H12-01',
        focus: 'vaka_analizi',
        focusLabel: 'ABI Yorumu & Arteriyel–Venöz Ayrım',
        points: 35,
        title: 'ABI Değerlendirmesi, İntermitan Kladikasyo ve Arteriyel vs Venöz Yetmezlik Farkı',
        questionPrompt:
          'Bu hastanın ABI = 0.58 değerini ve intermitan kladikasyo bulgusunu klinik olarak yorumlayınız. Arteriyel yetmezlik (PAH) ile kronik venöz yetmezlik arasındaki 5 temel farkı (ağrı karakteri, pozisyonla değişim, cilt rengi/ısısı, nabız, ülser lokalizasyonu) karşılaştırınız.',
        modelAnswer: [
          '1. ABI (Ayak Bileği–Kol İndeksi) Yorumu: Normal ABI 0.90–1.30’dur. <0.90 Periferik Arter Hastalığını (PAH), 0.41–0.70 orta düzey arteriyel tıkanıklığı, <0.40 ise "Kritik Ekstremite İskemisi"ni (istirahat ağrısı ve doku kaybı/gangren riski) gösterir. Hastanın 0.58 değeri orta dereceli kronik arteriyel daralmayı doğrulamaktadır.',
          '2. İntermitan Kladikasyo Mekanizması: Yürüme sırasında baldır kaslarının artan O2 ihtiyacını daralmış arterler karşılayamaz; anaerobik metabolizma ve laktik asit birikimi kramp ağrısı yapar, dinlenince 2–5 dakikada geçer. Hastalık ilerlerse gece yatağa yatınca ortaya çıkan ve bacağı yataktan sarkıtınca azalan "istirahat ağrısı" gelişir.',
          '3. Arteriyel vs Venöz Yetmezlik — Ağrı ve Pozisyon: Arteriyel ağrı egzersizde (kladikasyo) veya elevasyonda artar, bacağı aşağı sarkıtınca azalır. Venöz ağrı uzun süre ayakta durunca künt/dolgunluk şeklinde artar, bacağı ELEVE edince azalır.',
          '4. Cilt, Isı ve Nabız: Arteriyel ekstremite SOĞUK, soluk (elevasyonda soluk, sarkıtınca rubor/kırmızı-mor), parlak-tüysüz ciltli ve kalın tırnaklıdır; distal nabızlar zayıf/yoktur. Venöz ekstremite ILIK, kahverengi hemosiderin pigmentasyonlu ve belirgin ödemlidir; nabızlar genellikle alınır.',
          '5. Ülser Özellikleri: Arteriyel ülserler ayak parmak uçları, topuk veya lateral malleolde, derin, keskin sınırlı ("zımba deliği"), soluk/nekrotik tabanlı ve çok ağrılıdır. Venöz ülserler medial malleol çevresinde, yüzeyel, düzensiz sınırlı ve eksüdalıdır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'ABI eşiklerini (Normal 0.9–1.3, PAH <0.9, Kritik iskemi <0.4) ve 0.58 yorumunu doğru yazma', points: 9 },
          { id: 'r2', label: 'İntermitan kladikasyo ile istirahat ağrısı mekanizmasını doğru açıklama', points: 7 },
          { id: 'r3', label: 'Arteriyel vs Venöz ayrımında pozisyon etkisini (sarkıtma vs elevasyon) doğru karşılaştırma', points: 7 },
          { id: 'r4', label: 'Cilt/ısı/nabız ve ülser yeri-görünümü (parmak ucu/zımba deliği vs medial malleol/yüzeyel) farklarını yazma', points: 12 }
        ],
        examPitfall:
          'Arteriyel yetmezlikte bacağı kalp seviyesinin üzerine yükseltmek ağrıyı ve iskemiyi ARTIRIR; venöz yetmezlikle pozisyon kuralını ters yazmak en sık sınav hatasıdır.'
      },
      {
        id: 'kls-w12-q2',
        code: 'KLS-H12-02',
        focus: 'taburculuk_egitimi',
        focusLabel: 'PAH Ayak Bakımı & İlaç Eğitimi',
        points: 35,
        title: 'Sıcak Su Torbası Yasağı, Sigara Bırakma, Buerger Egzersizleri ve Farmakoterapi',
        questionPrompt:
          'Hastanın üşüyen ayaklarına sıcak su torbası koyma isteğine nasıl yanıt verirsiniz? Periferik arter hastasında (a) sigara ve vazokonstriksiyon önlemleri, (b) güvenli ayak bakımı, (c) kollateral dolaşımı artıran yürüyüş/Buerger egzersizleri ve (d) temel ilaç gruplarını (Silostazol, antiagregan, statin) açıklayınız.',
        modelAnswer: [
          '1. Sıcak Su Torbası / Isıtıcı Yasağı: KESİNLİKLE yasaktır! Hem diyabetik/iskemik nöropati nedeniyle ısı duyusu azaldığından fark edilmeden ağır termal yanık oluşur, hem de yerel ısı doku metabolizmasını ve O2 ihtiyacını artırarak kanlanamayan dokuda gangreni hızlandırır. Bunun yerine bol, dikişsiz, pamuklu/yün çorap giyilmesi önerilir.',
          '2. Sigarayı Kesin Bırakma ve Vazokonstriksiyon Önleme: Nikotin güçlü vazokonstriktördür ve özellikle Buerger (Tromboanjiitis Obliterans) ile PAH’da ampütasyonun bir numaralı nedenidir; aktif ve pasif sigara maruziyeti tamamen sonlandırılmalıdır. Soğuktan korunulur, dar çorap/ayakkabı giyilmez ve bacak bacak üstüne atılmaz.',
          '3. Günlük Güvenli Ayak Bakımı: Ayaklar her gün ılık suyla (dirsek/termometre ile ısı kontrol edilerek) yıkanır, parmak araları dikkatle kurulanır; parmak arasına değil sadece topuk/sırt bölgesine nemlendirici sürülür. Tırnaklar düz kesilir, nasır bandı/kesici alet kullanılmaz ve çıplak ayakla yürünmez.',
          '4. Egzersiz ve Farmakoterapi: Ağrı başlayınca durup geçince tekrar yürümeye dayalı denetimli yürüyüş programı ve Buerger-Allen egzersizleri (2 dk elevasyon -> 3 dk sarkıtıp ayak bileği hareketi -> 5 dk düz yatış) kollateral dolaşımı geliştirir. İlaçlar: Antiagregan (Aspirin/Klopidogrel), Statin, ve yürüme mesafesini artıran fosfodiesteraz-3 inhibitörü Silostazol (kalp yetmezliğinde kontrendikedir!) veya Pentoksifilin.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Sıcak su torbası yasağının 2 gerekçesini (duyu kaybı/yanık + O2 ihtiyacını artırıp iskemiyi derinleştirme) yazma', points: 9 },
          { id: 'r2', label: 'Sigaranın kesin bırakılması, soğuktan korunma ve bacak çaprazlama yasağını belirtme', points: 8 },
          { id: 'r3', label: 'Düz tırnak kesimi, parmak arasını kuru tutma, çıplak ayak yasağı ve nasır bandı kullanmama kurallarını yazma', points: 9 },
          { id: 'r4', label: 'Denetimli yürüyüş / Buerger-Allen egzersizi + Silostazol (KY kontrendikasyonu) ve antiagregan/statin tedavisini yazma', points: 9 }
        ],
        examPitfall:
          'Silostazolün konjestif kalp yetmezliğinde (KKY) kontrendike olduğunu ve parmak aralarına nemlendirici krem sürülmemesi (mantar/maserasyon riski) gerektiğini belirtmek ekstra puan sağlar.'
      },
      {
        id: 'kls-w12-q3',
        code: 'KLS-H12-03',
        focus: 'acil_mudahale',
        focusLabel: 'Bypass Sonrası Greft & Akut İskemi',
        points: 30,
        title: 'Femoro-Popliteal Bypass Greft Sonrası Hemşirelik İzlemi ve Greft Tıkanması Acili',
        questionPrompt:
          'Bu hastaya ilerleyen süreçte sağ femoro-popliteal bypass greft ameliyatı yapıldığını varsayınız. Postoperatif ilk 24 saatte greft açıklığını değerlendirme yöntemlerini, akut greft trombozunu (tıkanmasını) gösteren acil bulguları ve bacak pozisyonu/kanama kurallarını açıklayınız.',
        modelAnswer: [
          '1. Greft Açıklığı ve NVT İzlemi: Ameliyat öncesi kalemle işaretlenen dorsalis pedis ve tibialis posterior nabızları post-op ilk 24 saatte düzenli aralıklarla (ilk saatlerde 15–30 dk’da bir, sonra saatlik) palpasyonla ve el Doppleri (trifazik/bifazik akım sesi) ile sağlam ekstremiteyle karşılaştırmalı izlenir; kapiller dolum, renk, ısı ve duyu-hareket kaydedilir.',
          '2. Akut Greft Tıkanması (Tromboz) 6P Alarmı: Daha önce alınan distal nabzın veya Doppler sinyalinin ani kaybı, ani şiddetli bacak ağrısı, solukluk, soğukluk, uyuşma (parestezi) ve parmak hareketinde azalma geliştiğinde "akut ekstremite iskemisi" kabul edilerek cerraha DERHAL haber verilir (ilk 6 saat ekstremite kurtarma penceresidir).',
          '3. Pozisyon ve Greft Koruma Kuralları: Greftin kıvrılıp (kinking) tıkanmasını önlemek için ameliyatlı diz ve kalça keskin açıyla bükülmez (>90° fleksiyon ve bacak bacak üstüne atma yasaktır); uzun süre sandalye kenarında oturulmaz ve diz altı sıkı bandajlanmaz.',
          '4. Kanama ve Reperfüzyon İzlemi: İntraoperatif heparin ve post-op antikoagülan/antiagregan kullanımı nedeniyle kasık/bacak insizyonu hematom ve aktif kanama yönünden izlenir. Reperfüzyon sonrası bacakta beklenenden fazla gerginlik/ağrı olursa kompartman sendromu açısından değerlendirilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'İşaretli distal nabızların palpasyon + el Doppleri ile sağlam tarafla kıyaslamalı izlemini yazma', points: 9 },
          { id: 'r2', label: 'Ani nabız/Doppler kaybı ve 6P bulgularını akut greft tıkanması acili (6 saat penceresi) olarak belirtme', points: 9 },
          { id: 'r3', label: 'Greft kıvrılmasını (kinking) önlemek için aşırı kalça/diz fleksiyonu ve bacak çaprazlama yasağını yazma', points: 6 },
          { id: 'r4', label: 'Antikoagülan kaynaklı kanama/hematom ve reperfüzyon kompartman sendromu izlemini ekleme', points: 6 }
        ],
        examPitfall:
          'Bypass sonrası distal nabız elle hissedilemezse hemen "normaldir" demek yerine el Doppleri ile akım teyidi yapılmalı; Doppler sinyali de kaybolduysa acil cerrahi bildirim şarttır.'
      }
    ]
  },
  {
    id: 'klasik-h13-tdp',
    weekNumber: 13,
    weekLabel: '13. Hafta',
    dateLabel: '10.12.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    title: 'Total Diz Protezi (TDP) / Sol Gonartroz Vakası — Hasta M.Y. (Taslak)',
    shortTitle: 'Total Diz Protezi (Hasta M.Y.)',
    patientTag: 'Hasta M.Y. · 59/K · Sol Gonartroz / TDP [Taslak]',
    isDraft: true,
    linkedModuleId: 'sunum-tdp-final',
    linkedLectureId: 'konu-total-diz-protezi',
    caseVignette:
      '59 yaşında kadın hasta M.Y. (BKİ 29,4), Kellgren–Lawrence Evre 4 sol gonartroz nedeniyle Sol Total Diz Protezi (TDP) ameliyatı olmuştur. Öyküsünde hipertansiyon, opere Cushing sendromu (glukoz 114 mg/dL, kreatinin 1,17 mg/dL) ve pre-op dönemde ölçülen KB 186/108 mmHg bulunmaktadır. İntraoperatif kanama kontrolü için Transamin (traneksamik asit 500 mg) uygulanmış, hasta PACU’dan Aldrete >9 ile servise alınmıştır. Post-op 1. günde hasta refakatçisi, ağrıyı azaltmak için hastanın diz çukurunun (popliteal bölge) altına kalın bir yastık koymak istemektedir.',
    keyExamFocus: [
      'POPLİTEAL (diz çukuru) altına yastık KESİNLİKLE KONULMAZ -> fleksiyon kontraktürü & popliteal ven basısı/DVT; rulo sadece topuk/ayak bileği altına!',
      'Foley kateterin <24 saatte çekilmesi (Kanıt Kat. 1B) ve 8. saatte erken mobilizasyon (RKÇ: ağrı/ödem azalır, diz ROM artar)',
      'Transamin (traneksamik asit) antifibrinolitik rolü, Cushing/hiperglisemi + Kreatinin 1,17 + KB 186/108 risk yönetimi',
      'Merdiven kuralı ("Çıkarken SAĞLAM bacak, inerken AMELİYATLI bacak"), CPM/kuadriseps egzersizi ve soğuk uygulama (15–20 dk)'
    ],
    questions: [
      {
        id: 'kls-w13-q1',
        code: 'KLS-H13-01',
        focus: 'acil_mudahale',
        focusLabel: 'Popliteal Yastık Yasağı & Erken Mobilizasyon',
        points: 35,
        title: 'Diz Çukuru (Popliteal) Yastık Yasağı, Foley <24 Saat ve 8. Saat Erken Mobilizasyon',
        questionPrompt:
          'Hasta M.Y.’nin refakatçisinin diz çukuru (popliteal bölge) altına yastık koyma girişimini NEDEN derhal engellemeniz gerektiğini 2 fizyolojik riskle açıklayınız ve doğru bacak destekleme tekniğini yazınız. Ayrıca TDP’de kanıta dayalı (a) Foley kateter çekilme süresi ve (b) erken mobilizasyon zamanlamasının klinik yararlarını belirtiniz.',
        modelAnswer: [
          '1. Popliteal (Diz Çukuru) Yastık Yasağının 2 Büyük Riski: (a) Diz eklemini sürekli fleksiyonda tutarak tam ekstansiyon kaybına ve kalıcı "Diz Fleksiyon Kontraktürü"ne yol açar (protezin temel fonksiyonel hedefi tam 0° ekstansiyondur). (b) Popliteal vene ve peroneal/tibial sinirlere mekanik bası yaparak VENÖZ STAZ ve Derin Ven Trombozu (DVT) ile nörovasküler hasar riskini ciddi ölçüde artırır.',
          '2. Doğru Bacak Destekleme Tekniği: Diz tamamen düz (ekstansiyonda) tutulur; ödem kontrolü ve tam ekstansiyonu korumak için küçük rulo/yastık diz çukurunun değil, YALNIZCA AYAK BİLEĞİ / TOPUK bölgesinin altına (topuk bası yarası oluşturmayacak yumuşak destekle) yerleştirilir.',
          '3. Foley Kateterin <24 Saatte Çekilmesi (Kanıt Düzeyi Kat. 1B): Üriner kateter ameliyat sonrası 24 saatten kısa sürede çekilmelidir; uzayan kateterizasyon kateter ilişkili idrar yolu enfeksiyonuna (Kİ-İYE) ve hematojen yolla protez enfeksiyonuna (PJI) zemin hazırlar.',
          '4. Post-Op 8. Saatte Erken Mobilizasyon (Kanıta Dayalı RKÇ): Hemodinamik olarak stabil hastada 8. saatte (veya ilk 24 saatte) başlatılan erken mobilizasyon; post-op ağrıyı, diz ödemini ve DVT riskini azaltır, diz eklem hareket açıklığını (ROM) hızla artırır ve hastanede kalış süresini kısaltır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Diz çukuru yastık yasağının 2 riskini (fleksiyon kontraktürü + popliteal ven basısı/DVT & sinir basısı) doğru yazma', points: 12 },
          { id: 'r2', label: 'Doğru desteğin diz altı değil, ayak bileği/topuk altı (tam ekstansiyon) olduğunu belirtme', points: 7 },
          { id: 'r3', label: 'Foley kateterin <24 saatte çekilmesini (Kat. 1B) ve protez enfeksiyonu önleme gerekçesini yazma', points: 8 },
          { id: 'r4', label: 'Erken mobilizasyonun (8. saat) ağrı/ödem/DVT azaltma ve ROM artırma yararlarını yazma', points: 8 }
        ],
        examPitfall:
          'Kalça protezindeki abduksiyon yastığı ile diz protezindeki "diz çukuruna yastık yasağı" sıkça karıştırılır; TDP’de dizin tam düz ekstansiyonda tutulması bir numaralı sınav kuralıdır.'
      },
      {
        id: 'kls-w13-q2',
        code: 'KLS-H13-02',
        focus: 'ilac_guvenlik',
        focusLabel: 'Vaka Riskleri & Transamin Güvenliği',
        points: 35,
        title: 'Hasta M.Y.’de Transamin, Kontrolsüz Hipertansiyon, Cushing/Glukoz ve Kreatinin Yönetimi',
        questionPrompt:
          'Hasta M.Y.’nin vaka profilindeki (a) Transamin 500 mg (traneksamik asit) uygulaması, (b) KB 186/108 mmHg ölçümü, (c) opere Cushing öyküsü ve Glukoz 114 mg/dL, (d) Kreatinin 1,17 mg/dL bulgularının her birini perioperatif hemşirelik izlemi ve ilaç güvenliği açısından yorumlayınız.',
        modelAnswer: [
          '1. Transamin (Traneksamik Asit 500 mg): Plazminojen aktivasyonunu inhibe eden antifibrinolitik ajandır; TDP’de intraoperatif/post-op kan kaybını ve kan transfüzyonu ihtiyacını anlamlı düzeyde azaltır. Hemşirelik İzlemi: Tromboemboli (DVT/PE) riski ve hızlı İV uygulamada hipotansiyon/bulantı açısından izlenir; mekanik + farmakolojik DVT profilaksisi aksatılmaz.',
          '2. Hipertansiyon Alarmı (KB 186/108 mmHg): Evre 2 / ciddi hipertansiyon düzeyindedir; intra/post-op yara hematomu, kanama, miyokardiyal iskemi ve inme riskini artırır. Hekime derhal bildirilir, ağrı/anksiyete (KB’yi yükseltir) kontrol edilir, antihipertansif tedavi düzenlenir ve sık KB/nörolojik takip yapılır.',
          '3. Opere Cushing Öyküsü ve Glukoz 114 mg/dL: Cushing öyküsü/kortikosteroid maruziyeti hiperglisemi, yara iyileşmesinde gecikme, cilt incelmesi, enfeksiyon eğilimi ve osteoporoz riski yaratır. Perioperatif kan glukozu yakından izlenir (hedef <180 mg/dL), cerrahi yara sıkı aseptik teknikle takip edilir ve stres dozu steroid/adrenal yetmezlik (ani hipotansiyon) bulguları gözlenir.',
          '4. Kreatinin 1,17 mg/dL (Sınırda/Hafif Yüksek): Böbrek fonksiyon rezervinin hassas olduğunu gösterir. Nefrotoksik analjeziklerden (özellikle yüksek doz/uzun süreli NSAİİ — diklofenak/ibuprofen vb.) ve aminoglikozidlerden kaçınılır; yeterli hidrasyon, saatlik idrar çıkışı (≥30 mL/saat) ve kontrol kreatinin/elektrolit izlemi yapılır.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Transamin’in antifibrinolitik mekanizmasını, kanama azaltıcı rolünü ve DVT/PE takibini yazma', points: 9 },
          { id: 'r2', label: 'KB 186/108 mmHg için kanama/hematom/kardiyovasküler riskini ve acil hekim/ağrı-antihipertansif yönetimini belirtme', points: 9 },
          { id: 'r3', label: 'Cushing/Glukoz 114 için yara iyileşmesi gecikmesi, enfeksiyon riski, glisemi ve adrenal yanıt takibini yazma', points: 9 },
          { id: 'r4', label: 'Kreatinin 1,17 mg/dL için NSAİİ nefrotoksisite uyarısı, hidrasyon ve idrar/kreatinin takibini yazma', points: 8 }
        ],
        examPitfall:
          'Kreatinin yüksekliği sınırda olan ortopedi hastasında kontrolsüz NSAİİ verilmesi akut böbrek hasarını tetikler; bu farmakolojik bağlantıyı kurmak klasik sınavda üst düzey puan getirir.'
      },
      {
        id: 'kls-w13-q3',
        code: 'KLS-H13-03',
        focus: 'taburculuk_egitimi',
        focusLabel: 'Rehabilitasyon & Merdiven Kuralı',
        points: 30,
        title: 'Total Diz Protezi Rehabilitasyonu, Merdiven Kuralı ve Taburculuk Eğitimi',
        questionPrompt:
          'Hasta M.Y.’ye taburculuk ve rehabilitasyon döneminde (a) soğuk uygulama ve egzersiz programı (kuadriseps/ayak bileği/ROM), (b) merdiven inip çıkma altın kuralı, (c) yasaklanan hareketler ve (d) protez enfeksiyonu/DVT uyarı belirtilerini açıklayınız.',
        modelAnswer: [
          '1. Soğuk Uygulama ve Temel Diz Egzersizleri: Ödem ve ağrıyı azaltmak için havluya sarılı soğuk paket (cilde direkt temas etmeden) günde birkaç kez 15–20 dakika uygulanır. İzometrik kuadriseps sıkma, düz bacak kaldırma, ayak bileği pompalama ve topuk kaydırma (heel slide) egzersizleriyle hedeflenen diz fleksiyonu (≥90–110°) ve tam 0° ekstansiyon çalışılır.',
          '2. Merdiven İnip Çıkma Altın Kuralı ("Cennete sağlamla, cehenneme ameliyatlıyla"): Merdiven ÇIKARKEN önce SAĞLAM (sağ) bacak basamağa atılır, ardından ameliyatlı (sol) bacak ve koltuk değneği/baston çıkarılır. Merdiven İNERKEN önce koltuk değneği/baston ve AMELİYATLI (sol) bacak alt basamağa indirilir, sonra sağlam bacak indirilir.',
          '3. Yasaklanan / Kaçınılması Gereken Hareketler: Diz çökme, tam çömelme, alçak minder/yer sofrasında oturma, ameliyatlı bacak üzerinde ani dönme (pivoting), yüksek darbeli sporlar (koşu/zıplama) ve bacak bacak üstüne atma önerilmez. Kilo kontrolü (BKİ 29,4 -> ideal kiloya inme) protez ömrünü uzatır.',
          '4. Acil Başvuru Belirtileri: Dizde artan kızarıklık, şişlik, ısı artışı, insizyondan akıntı, ateş (>38 °C), baldırda tek taraflı şişlik/ağrı (DVT) veya ani nefes darlığı/göğüs ağrısında (PE) derhal hastaneye başvurulur.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Soğuk uygulama kuralını (havluya sarılı 15–20 dk) ve temel diz egzersizlerini (kuadriseps, topuk kaydırma, ROM hedefi) yazma', points: 8 },
          { id: 'r2', label: 'Merdiven kuralını ("çıkarken sağlam, inerken ameliyatlı bacak") eksiksiz ve doğru sırayla yazma', points: 10 },
          { id: 'r3', label: 'Diz çökme/çömelme/ani dönme yasakları ve kilo kontrolünü (BKİ 29,4) belirtme', points: 6 },
          { id: 'r4', label: 'Enfeksiyon, DVT ve PE acil başvuru bulgularını ekleme', points: 6 }
        ],
        examPitfall:
          'Merdiven kuralını ters yazmak (çıkarken ameliyatlı yazmak) en sık puan kaybıdır: ÇIKARKEN SAĞLAM, İNERKEN AMELİYATLI bacak öndedir.'
      }
    ]
  },
  {
    id: 'klasik-h14-skolyoz',
    weekNumber: 14,
    weekLabel: '14. Hafta',
    dateLabel: '17.12.2026',
    examPeriod: 'final',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi · Omurga Cerrahisi',
    title: 'Konjenital Skolyoz — T5–L4 Posterior Enstrümantasyon, Ponte Osteotomisi & Kostoplasti (Hasta S.N.Ö.)',
    shortTitle: 'Skolyoz (Hasta S.N.Ö. · Taslak)',
    patientTag: 'Hasta S.N.Ö. · 12/K · Konjenital Skolyoz · Revizesiz Taslak',
    linkedModuleId: 'sunum-skolyoz-final',
    linkedLectureId: 'konu-skolyoz-omurga-cerrahisi',
    isDraft: true,
    caseVignette:
      '12 yaşında ortaokul öğrencisi kız hasta (S.N.Ö., 160 cm, 46 kg, BKİ 17,97 — 50. persentil), T6–T10 arası multipl hemivertebra ve T5–T11 posterior füzyon defekti zemininde Konjenital Skolyoz tanısıyla (Mayıs 2026 T7–T8 laminektomi öykülü) prone pozisyonda IONM eşliğinde ~48 cm insizyonla (1) T5–L4 Posterior Enstrümantasyon, (2) L1–L4 Ponte Osteotomisi ve (3) Sağ 5–6–7. Kosta Kostoplastisi geçirmiştir. Ameliyat sonrası DREN ve FOLEY SONDASI YOKTUR (spontan 6–7 kez/gün idrar). Post-op AKG pO₂ 72,6 mmHg ↓, Glukoz 143 ↑; Hemogram Hgb 9,6 g/dL ↓, Htc %27,7 ↓, WBC 11,3 ↑; Harizmi II Düşme Riski 18 puan (Yüksek Risk); post-op 15:00–17:00 arası her iki bacakta solukluk, soğukluk, uyuşukluk ve hareket kısıtlılığı saptanıp 02:00’de tamamen normalleşmiştir. Ağrı PO 0: 6/10 -> PO 1: 7/10 -> PO 3: 2/10; PO 0–3 gaita çıkışı yoktur (-5. gün); orderda Cezol, Partemol, Ramadex, Enox 40 mg SC, Granitron IV, Omesek PO ve Rodinac IM yer almaktadır.',
    keyExamFocus: [
      'Konjenital skolyoz ilerleme şiddeti (Unilateral bar + kontralateral hemivertebra 14°/yıl), %90 ek sistem anomalileri & tüm spinal aks MR + 8–10 yaş uzun füzyon yasağı',
      'Hasta S.N.Ö.’de #1 öncelik Etkisiz Solunum (Sağ 5–6–7 kostoplasti + pO₂ 72,6 ↓), #2 Kanama Riski (dren yok + Hgb 9,6/Htc %27,7 ↓), Harizmi II (18p) & DEÜ NVT + 2 sa Log-Rolling',
      'Granitron (QT uzaması/konstipasyon), Enox 40 mg SC (Odent 2020 SOFCOT ≥4p + 5–15. gün PLT), Rodinac (derin İM) & taburculukta NSAİİ kemik füzyonu yasağı',
      '4 komplikasyon grubu (geç >6 ay Cutibacterium acnes & ilk hafta safralı kusmalı SMA sendromu), Su 2024 ERAS, BLT (6–12 hf) ve 4 dönem normal hayata/okula dönüş'
    ],
    questions: [
      {
        id: 'kls-w14-q1',
        code: 'KLS-H14-01',
        focus: 'acil_mudahale',
        focusLabel: 'Kostoplasti Solunum, Kanama, NVT & Log-Roll',
        points: 35,
        title: 'Hasta S.N.Ö.’de #1 Solunum ve #2 Kanama Önceliği, Post-Op NVT Seyri, Harizmi II (18p) ve Log-Rolling',
        questionPrompt:
          'T5–L4 Posterior Enstrümantasyon + L1–L4 Ponte Osteotomisi + Sağ 5–6–7. Kosta Kostoplastisi geçiren 12 yaşındaki Hasta S.N.Ö.’de (dren ve Foley yok): (a) #1 hayati önceliğin neden Etkisiz Solunum Örüntüsü Riski (pO₂ 72,6 ↓) ve dren olmamasına rağmen #2 önceliğin neden Kanama Riski (Hgb 9,6 / Htc %27,7) olduğunu, (b) 15:00–17:00 uyuşukluk -> 02:00 normalleşme NVT seyrini + DEÜ NVT sıklığını + spontan idrarın anlamını ve (c) 12 yaş için Harizmi II (18p) ile 2 saatte bir Log-Rolling kurallarını açıklayınız.',
        modelAnswer: [
          '1. #1 Öncelik — Etkisiz Solunum Örüntüsü Riski: Sağ 5–6–7. kostalara yapılan KOSTOPLASTİ doğrudan göğüs duvarına ve plevraya yakın bir işlemdir; pnömotoraks, hemotoraks ve atelektazi riski yüksektir. Hastanın post-op AKG pO₂ 72,6 mmHg ↓ değeri hipoksemiyi doğruladığı için bilateral solunum sesleri, göğüs simetrisi, SpO₂ (≥%95), ani dispne/plöretik ağrı ve analjezi sonrası saat başı derin solunum/dirençli solunum egzersizleri #1 hayati önceliktir.',
          '2. #2 Öncelik — Dren Yokluğunda Kanama Riski: Geniş T5–L4 dekortikasyonu + L1–L4 Ponte osteotomisi + kostoplasti yüksek kan kaybı yapar; Hgb 9,6 g/dL ↓ ve Htc %27,7 ↓ belirgin düşüş gösterir. Dren olmadığı için kanama gizli kalabilir (insizyonel/epidural hematom!); sık KB/nabız/solukluk, sırt pansumanı çevresi sızıntı-gerginlik, seri Hgb/Hct ve bacaklarda ilerleyici güçsüzlük birlikte izlenir.',
          '3. DEÜ NVT Protokolü, İlk 3 Saat Uyuşukluk & Spontan İdrar: DEÜ NVT sıklığı 0–4 sa saatte 1, 4–8 sa 2 sa 1, 8–24 sa 4 sa 1’dir. 15:00–17:00 arası her iki bacakta solukluk, soğukluk ve uyuşukluk gelişip 18:00’de pembe/ılık olması ve 02:00’de tamamen normalleşmesi (nabız güçlü, KDZ <3–5 sn) geçici ödem/pozisyon etkisini doğrular; kalıcı olsaydı epidural hematom/kord basısı acili olurdu! Foley yokken spontan 6–7 kez/gün idrar çıkışı mesane sfinkter/kauda ekuina bütünlüğünü gösterir.',
          '4. Harizmi II (18p) & Kütük Çevirme (Log-Rolling): Hasta 12 yaşında (0–18 yaş pediatrik) olduğu için erişkin İTAKİ yerine Harizmi II kullanılır (18p >10p = Yüksek Düşme Riski -> alçak yatak, korkuluk, çift destek). Yatak içi çevirmede 2 saatte bir en az 2–3 personel eşliğinde omurga bükülmeden/burulmadan tek blok halinde çevrilir ve yan yatışta bacaklar arasına yastık yerleştirilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Sağ 5–6–7 kostoplasti (hemotoraks/pnömotoraks/atelektazi) ve pO₂ 72,6 ↓ ile #1 solunum önceliğini ve izlemini yazma', points: 10 },
          { id: 'r2', label: 'Dren olmamasına rağmen Hgb 9,6 / Htc %27,7 ↓ ile gizli/epidural kanama riskini ve takip parametrelerini yazma', points: 9 },
          { id: 'r3', label: 'DEÜ NVT sıklığını, 15:00–17:00 uyuşukluk -> 02:00 normalleşme yorumunu ve spontan idrarın sfinkter anlamını belirtme', points: 8 },
          { id: 'r4', label: 'Pediatrik Harizmi II (18p >10p) seçimi ile 2–3 kişilik tek blok Log-Rolling ve bacak arası yastık kuralını yazma', points: 8 }
        ],
        examPitfall:
          'Bu vakada dren ve Foley olmadığını gözden kaçırıp "Hemovac dren takibi yapılır" yazmak ya da 12 yaşındaki çocukta Harizmi II yerine sadece erişkin İTAKİ yazmak klasik vaka hatasıdır.'
      },
      {
        id: 'kls-w14-q2',
        code: 'KLS-H14-02',
        focus: 'vaka_analizi',
        focusLabel: 'Konjenital Skolyoz, MR & İlaç/Komplikasyon',
        points: 35,
        title: 'Konjenital Skolyoz İlerleme Şiddeti, %90 Sistemik Anomaliler, Post-Op İlaç Güvenliği & SMA Sendromu',
        questionPrompt:
          'Konjenital skolyoz patofizyolojisi ve S.N.Ö.’nün post-op ilaç/komplikasyon yönetimi kapsamında: (a) Konjenital skolyozda en kötü prognozlu anomaliyi, ~%90 eşlik eden sistemik anomalileri (yüzdeleri + tüm spinal aks MR gerekçesi) ve 8–10 yaş uzun füzyon kuralını, (b) Post-op -5. gün konstipasyonunun ilaç nedenlerini (Ramadex + Granitron) + Granitron (QT) / Enox (SOFCOT PLT) / Rodinac (NSAİİ füzyon yasağı!) kurallarını ve (c) Geç (>6 ay) enfeksiyon etkeni ile ilk haftada safralı kusma yapan SMA sendromu yönetimini yazınız.',
        modelAnswer: [
          '1. Konjenital Skolyoz İlerleme Şiddeti, %90 Ek Anomaliler & 8–10 Yaş Kuralı: Embriyolojik 4–8. hafta kusurudur (%25 ilerlemez, %25 hafif, %50 hızlı). En kötü prognoz: UNİLATERAL BAR + KONTRALATERAL HEMİVERTEBRA (yılda 14°!) > Multipl hemivertebra > Tam segmente hemivertebra (2–3°/yıl) > Kama (1–2°/yıl) > Blok vertebra (en stabil). ~%90 ek anomali görülür: Kaburga %57,4, İntraspinal %21,8–35 (ayrık omurilik %36,4, siringomiyeli %18,2, tethered cord -> cerrahi traksiyonda paraplejiyi önlemek için TÜM SPİNAL AKS MR şart!), Kalp %25, Renal %20. Torasik yetmezlik sendromunu önlemek için uzun segment füzyon 8–10 yaşından önce yapılmaz.',
          '2. Konstipasyon & Granitron / Enox (SOFCOT) / Rodinac (NSAİİ) Kuralları: S.N.Ö.’de PO 0–3 gaita çıkışı olmaması (-5. gün) immobilite + Ramadex (opioid) + Granitron (5-HT3 antagonisti) kaynaklıdır; Valsalva/ıkınma yasaklanıp 2–2,5 L su + lif + laksatif planlanır. Granitron EKG’de QT UZAMASI yapar. Enox 40 mg SC (46 kg >40 kg) Odent vd. (2020) SOFCOT protokolüne göre ≥4 puanda uygulanır ve 5–15. günlerde trombosit (PLT — HİT taraması) takibi + elastik kompresyon çorabı gerektirir. Rodinac (Diklofenak) kesinlikle İV puşe yapılmaz (derin İM!) ve osteoblastik kemik füzyonunu bozduğu için TABURCULUKTA CERRAH ONAYI OLMADAN NSAİİ YASAKTIR.',
          '3. Geç Enfeksiyon Etkeni & SMA (Süperior Mezenterik Arter) Sendromu: Skolyoz enstrümantasyonunda erken (<30 gün) enfeksiyon etkeni S. aureus/S. epidermidis iken, GEÇ (>6 ay) enfeksiyonun tipik etkeni implant üzerinde biyofilm ve sinüs traktı yapan CUTİBACTERİUM ACNES’tir (Kaya 2025 CAE önlemleri!). İlk haftada yemek sonrası inatçı SAFRALI KUSMA ve epigastrik dolgunluk ise omurga uzamasına bağlı aort-SMA açısının daralıp duodenumu sıkıştırdığı SMA SENDROMUDUR.',
          '4. SMA Sendromu Yönetimi: Oral alım kesilir (NPO), nazogastrik (NG) dekompresyon + İV sıvı-elektrolit başlanır ve arterin duodenum üzerindeki basısını azaltmak için hastaya SOL YAN (left lateral decubitus) veya yüzüstü (pron) pozisyon verilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Unilateral bar + kontralateral hemivertebra (14°/yıl), ~%90 ek anomaliler (kaburga/intraspinal MR/kalp/renal) ve 8–10 yaş kuralını yazma', points: 10 },
          { id: 'r2', label: 'Konstipasyon nedenleri (Ramadex+Granitron), Granitron QT uzaması, SOFCOT 5–15. gün PLT ve taburculukta NSAİİ kemik füzyonu yasağını yazma', points: 10 },
          { id: 'r3', label: 'Erken (S. aureus) vs geç (>6 ay Cutibacterium acnes) enfeksiyon ayrımını ve SMA sendromu patofizyolojisini (safralı kusma) yazma', points: 8 },
          { id: 'r4', label: 'SMA sendromu acil yönetiminde NPO, NG dekompresyon, İV sıvı ve SOL YAN / PRON pozisyonunu belirtme', points: 7 }
        ],
        examPitfall:
          'Skolyoz hastasında taburculuk ağrısı için NSAİİ (ibuprofen/diklofenak) önermek psödoartroza (kaynamama) yol açar; ayrıca geç implant enfeksiyonunda Cutibacterium acnes ve ilk haftada safralı kusmada SMA sendromu spesifik final sorularıdır.'
      },
      {
        id: 'kls-w14-q3',
        code: 'KLS-H14-03',
        focus: 'taburculuk_egitimi',
        focusLabel: 'ERAS, BLT (6–12 Hf) & 4 Dönem İyileşme',
        points: 30,
        title: 'Kanıta Dayalı ERAS & Ergen/Aile Desteği, BLT (6–12 Hafta), 4 Dönem Normal Hayata Dönüş ve Egzersiz Yasakları',
        questionPrompt:
          '12 yaşındaki ortaokul öğrencisi Hasta S.N.Ö. ve ailesi için kanıta dayalı (Su vd. 2024 ERAS & Bilik vd. 2018) bakım yaklaşımını özetleyip taburculuk eğitiminde (a) 6–12 hafta BLT ve oturma kurallarını, (b) 4 dönem normal hayata/okula/spora dönüş takvimini, (c) banyo/uyku/beslenme/grafi kontrollerini ve (d) önerilen ile yasaklanan egzersizleri yazınız.',
        modelAnswer: [
          '1. Kanıta Dayalı Yaklaşım (Su vd. 2024 & Bilik vd. 2018): Konjenital skolyozda ERAS protokolü (Su vd. 2024) ilk 3 gün ağrı ve IL-6 düzeyini azaltır, >38,5°C ateş oranını (%14,1 vs %33,3) ve yatış süresini (7 vs 8 gün) düşürür. Bilik vd. (2018) çalışmasına göre ergenler ve aileler ağrı, bulantı, kabızlık ve ölüm/tekrar ameliyat korkusu yaşar; dik durmanın beden algısına olumlu katkısı vurgulanarak bütüncül, aile merkezli eğitim verilir.',
          '2. BLT Omurga Koruma Kuralı (İlk 6–12 Hafta): Bending (belden öne eğilme YASAK — dizleri bükerek çömel), Lifting (2,5–4 kg üzeri yük/okul çantası kaldırma YASAK — evde/okulda çift kitap seti veya tekerlekli çanta), Twisting (belden dönme/burulma YASAK — omuz ve kalça tek blok halinde dönülür). Tek seferde 30–45 dakikadan uzun oturma YASAK.',
          '3. 4 Dönem Normal Hayata & Okula Dönüş: (1) Aktif İstirahat (1. gün–6. hf -> kısa yürüyüşler, 2–4. haftada yarı zamanlı okula dönüş), (2) Maksimum Koruma (6–12. hf), (3) Minimum Koruma (3–6. ay -> 3. ay füzyon röntgeni sonrası yüzme/yürüyüş), (4) Dinamik Dönem (6–12. ay -> 6. ay koşu, 12. ay tam spor).',
          '4. Banyo, Uyku, Beslenme, Takip & Yasak Egzersizler: 5–7. günden sonra su geçirmez pansumanla ayakta ılık duş (küvet, havuz, deniz YASAK); sırtüstü diz altı / yan bacak arası yastık (yüzüstü yatış YASAK); yüksek protein + Ca + D/C vitamini + lif + 2–2,5 L su; 2. haftada dikiş alımı; 6. hf, 3. ay, 6. ay ve 1. yıl kontrol grafileri. Önerilen: dirençli solunum, izometrik abdominal, simetrik ekstansiyon, kedi-deve; YASAK: yarışmalı yüzme, yoga geriye bükülme, futbol/temas sporları, halter/ağırlık ve uzun mesafe koşu.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Su vd. (2024) ERAS çıktısı (ateş %14,1 vs %33,3; yatış 7 vs 8 gün) ve Bilik vd. (2018) ergen/aile beden imajı desteğini yazma', points: 7 },
          { id: 'r2', label: 'BLT (6–12 hf: eğilme yok, >2,5–4 kg yok, dönme yok) ve 30–45 dk oturma sınırını eksiksiz belirtme', points: 8 },
          { id: 'r3', label: '4 dönem iyileşme takvimini (2–4 hf yarı zamanlı okul, 3–6 ay yüzme, 6. ay koşu, 12. ay tam spor) yazma', points: 8 },
          { id: 'r4', label: '5–7. gün ayakta duş/yüzüstü yasağı, 2. hf dikiş/grafi takvimi ve yasak egzersizleri (yarışmalı yüzme, yoga geriye bükülme, temas sporları, halter) ekleme', points: 7 }
        ],
        examPitfall:
          'Skolyoz taburculuğunda "her türlü yüzme ve yoga serbesttir" demek yanlıştır: 3. aydan sonra hafif rekreasyonel yüzme serbestken yarışmalı yüzme ve yogada geriye bükülme (hiperextansiyon) yasaktır.'
      }
    ]
  },
  {
    id: 'klasik-h15-kalp-kapak',
    weekNumber: 15,
    weekLabel: '15. Hafta',
    dateLabel: '24.12.2026',
    examPeriod: 'final',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kalp ve Damar Cerrahisi',
    title: 'Kalp Kapak Cerrahisi — Mekanik Mitral Kapak Replasmanı (MVR) Ön Hazırlık Vakası',
    shortTitle: 'Kalp Kapak Cerrahisi (MVR/AVR)',
    patientTag: 'Ön Hazırlık Vakası · Mekanik Kapak (MVR)',
    linkedLectureId: 'konu-kalp-kapak-cerrahisi',
    caseVignette:
      '52 yaşında kadın hasta, romatizmal mitral darlık ve yetmezlik nedeniyle median sternotomi ve kardiyopulmoner bypass altında "Mekanik Mitral Kapak Replasmanı (MVR)" ameliyatı geçirmiştir. Postoperatif 2. günde geçici epikardiyal pacemaker telleri göğüs duvarında mevcuttur ve hastaya ömür boyu kullanacağı Varfarin (Coumadin) tedavisi başlanmıştır. Taburculuk öncesi hasta "yeşil sebzeleri hayatımdan tamamen çıkarmalı mıyım ve dişçiye giderken ne yapmalıyım?" diye sormaktadır.',
    keyExamFocus: [
      'Mekanik vs Biyoprotez kapak farkı ve ömür boyu Varfarin + hedef INR (AVR: 2.0–3.0, MVR: 2.5–3.5)',
      'Varfarin eğitiminde K vitamini yasağı DEĞİL "sabit/dengeli alım", kanama alarmı ve K vitamini/TDP antidotu',
      'Enfektif Endokardit (IE) profilaksisi (diş/invaziv girişim öncesi antibiyotik + ağız hijyeni)',
      'Geçici epikardiyal pacemaker telleri elektrik güvenliği (eldiven, uçların izolasyonu) + sternum koruma (6–8 hafta)'
    ],
    questions: [
      {
        id: 'kls-w15-q1',
        code: 'KLS-H15-01',
        focus: 'ilac_guvenlik',
        focusLabel: 'Varfarin, INR & K Vitamini Eğitimi',
        points: 35,
        title: 'Mekanik Kapakta Varfarin Yönetimi, Hedef INR ve K Vitamini Diyet Yanılgısı',
        questionPrompt:
          'Mekanik kapak ile biyoprotez (doku) kapak arasındaki temel farkı yazınız. Mekanik MVR geçiren bu hastada hedef INR aralığını belirtip hastanın "yeşil sebzeleri tamamen bırakmalı mıyım?" sorusunu bilimsel gerekçesiyle yanıtlayınız; ayrıca kanama belirtilerini ve aşırı yüksek INR antidotunu yazınız.',
        modelAnswer: [
          '1. Mekanik vs Biyoprotez Kapak Farkı: Mekanik kapaklar (karbon/titanyum) çok dayanıklıdır (20–30+ yıl), ancak yüksek tromboz riski nedeniyle ÖMÜR BOYU Varfarin (antikoagülan) gerektirir. Biyoprotez (sığır/domuz perikardı) kapaklar genellikle ilk 3 ay dışında ömür boyu antikoagülasyon gerektirmez, ancak 10–15 yılda yapısal dejenerasyon gelişebilir.',
          '2. Hedef INR Aralıkları: Mekanik Aort Kapak (AVR) için genellikle 2.0–3.0; tromboz riski daha yüksek olan Mekanik Mitral Kapak (MVR) için hedef INR 2.5–3.5’tir. (DOAC ilaçlar — rivaroksaban/dabigatran vb. — mekanik kapakta KONTRENDİKEDİR, yalnızca Varfarin kullanılır!).',
          '3. K Vitamini Diyet Kuralı (Hastanın Sorusuna Yanıt): "Hayır, yeşil yapraklı sebzeleri (ıspanak, brokoli, lahana, maydanoz) tamamen yasaklamıyoruz!" K vitamini Varfarin’in etkisini antagonize eder; önemli olan tamamen kesmek değil, HER GÜN SABİT VE DENGELİ MİKTARDA tüketmektir. Ani aşırı tüketim INR’yi düşürür (pıhtı riski), aniden tamamen kesmek INR’yi fırlatır (kanama riski).',
          '4. Kanama Belirtileri ve Antidot: Diş eti/burun kanaması, idrarda kan (hematüri), siyah katran rengi dışkı (melena), yaygın morluklar, hemoptizi veya ani şiddetli baş ağrısı (intrakraniyal kanama) acil başvuru nedenidir. Varfarin toksisitesinin spesifik antidotu K VİTAMİNİ (fitomenadion); hayatı tehdit eden aktif kanamada acil 4-faktörlü PCC (protrombin kompleks konsantresi) veya Taze Donmuş Plazma (TDP) verilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Mekanik (dayanıklı + ömür boyu Varfarin) vs Biyoprotez (kısa ömür + uzun dönem antikoagülansız) farkını yazma', points: 8 },
          { id: 'r2', label: 'MVR hedef INR’sinin 2.5–3.5 (AVR 2.0–3.0) olduğunu ve mekanik kapakta DOAC kullanılamayacağını belirtme', points: 9 },
          { id: 'r3', label: 'K vitamininin tamamen yasaklanmadığını, her gün sabit/dengeli tüketilmesi gerektiğini gerekçesiyle açıklama', points: 10 },
          { id: 'r4', label: 'Kanama alarm belirtilerini ve Varfarin antidotunu (K vitamini + acilde PCC/TDP) yazma', points: 8 }
        ],
        examPitfall:
          'Hastaya "yeşil sebzeleri kesinlikle yemeyeceksiniz" demek klasik yanlış cevaptır; doğru kanıta dayalı kural "sabit ve tutarlı K vitamini alımı"dır.'
      },
      {
        id: 'kls-w15-q2',
        code: 'KLS-H15-02',
        focus: 'taburculuk_egitimi',
        focusLabel: 'Enfektif Endokardit & Diş Profilaksisi',
        points: 35,
        title: 'Protez Kapakta Enfektif Endokardit Profilaksisi ve Günlük Güvenlik Eğitimi',
        questionPrompt:
          'Hastanın "dişçiye giderken ne yapmalıyım?" sorusunu Enfektif Endokardit (IE) patofizyolojisiyle ilişkilendirerek yanıtlayınız. Protez kapaklı hastada (a) antibiyotik profilaksisi gereken girişimler, (b) günlük ağız/cilt hijyeni ve (c) Varfarin + mekanik kapak yaşam güvenliği kurallarını yazınız.',
        modelAnswer: [
          '1. Enfektif Endokardit Riski ve Diş Hekimi Kuralı: Protez kalp kapakları bakteriyemi sırasında mikroorganizmaların (özellikle oral streptokokların) tutunması için en yüksek riskli yüzeylerdir. Diş eti dokusunu manipüle eden veya oral mukozayı perfore eden tüm diş tedavilerinden (diş çekimi, kanal tedavisi, diş taşı temizliği) 30–60 dakika önce hekim önerisiyle profilaktik antibiyotik (genellikle oral Amoksisilin 2 g; penisilin alerjisinde Klindamisin/Azitromisin) alınmalıdır.',
          '2. Günlük Ağız ve Enfeksiyon Hijyeni: Yumuşak kıllı diş fırçası kullanılır (diş eti kanamasını ve bakteriyemiyi önlemek için), 6 ayda bir düzenli diş hekimi kontrolüne gidilir; elektrikli tıraş makinesi tercih edilir (jilet kesisi yasağı). Cilt enfeksiyonları, dövme/piercing ve kontrolsüz invaziv girişimlerden kaçınılır.',
          '3. Varfarin ve İlaç-Alkol Güvenliği: Her gün aynı saatte (tercihen akşam) alınır; doz atlanırsa çift doz alınmaz. Aspirin, NSAİİ’ler, birçok antibiyotik ve bitkisel ürünler (sarı kantaron, ginkgo, sarımsak, greyfurt) INR’yi ciddi değiştirdiği için hekim/eczacı onayı olmadan hiçbir ilaç veya takviye kullanılmaz.',
          '4. Tıbbi Kimlik ve Endokardit Alarmı: Hasta yanında sürekli "Mekanik Kalp Kapağı & Varfarin Kullanıyorum" tıbbi uyarı kartı/bilekliği taşır. Mekanik kapaktan duyulan hafif düzenli "tık-tık" sesinin normal olduğu, sesin ani değişmesi/kaybolması, açıklanamayan ateş (>38 °C), üşüme-titreme, gece terlemesi veya yeni nefes darlığında derhal acile başvurulması öğretilir.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Diş/mukozal girişimlerden 30–60 dk önce Enfektif Endokardit antibiyotik profilaksisi (Amoksisilin) kuralını yazma', points: 11 },
          { id: 'r2', label: 'Yumuşak diş fırçası, elektrikli tıraş makinesi ve 6 aylık diş kontrolü hijyen kurallarını belirtme', points: 8 },
          { id: 'r3', label: 'İlaç/bitkisel ürün etkileşimi uyarısı, aynı saatte alma ve tıbbi uyarı kartı taşıma kuralını yazma', points: 8 },
          { id: 'r4', label: 'Mekanik kapak normal klik sesi + ateş/titreme (endokardit) ve kapak sesi kaybı (tromboz) acil bulgularını yazma', points: 8 }
        ],
        examPitfall:
          'Mekanik kapaktan gelen hafif metalik klik sesinin normal olduğunu hastaya öğretmemek ciddi anksiyeteye yol açar; sesin aniden kaybolması veya boğuklaşması ise kapak trombozu acilidir.'
      },
      {
        id: 'kls-w15-q3',
        code: 'KLS-H15-03',
        focus: 'acil_mudahale',
        focusLabel: 'Epikardiyal Pacemaker & Post-Op Bakım',
        points: 30,
        title: 'Geçici Epikardiyal Pacemaker Telleri Güvenliği ve Post-Op Komplikasyon İzlemi',
        questionPrompt:
          'Postoperatif 2. günde göğüs duvarında geçici epikardiyal pacemaker telleri bulunan bu hastada (a) mikroşok/ventriküler fibrilasyonu önlemeye yönelik elektriksel güvenlik kurallarını, (b) pacemaker telleri çekilirken/çekildikten sonra izlenecek en kritik komplikasyonu ve (c) post-op erken kapak cerrahisi takibini yazınız.',
        modelAnswer: [
          '1. Epikardiyal Pacemaker Telleri Elektriksel Güvenliği: Bu teller doğrudan miyokarda bağlı olduğu için çok küçük kaçak elektrik akımları bile (mikroşok) Ventriküler Fibrilasyona (VF) yol açabilir. Tellere veya jeneratöre dokunurken DAİMA kuru, yalıtkan (steril/non-steril kauçuk) eldiven giyilir.',
          '2. Tel Uçlarının İzolasyonu: Pacemaker kullanılmadığında açık metal uçlar plastik/kauçuk kapakla veya steril eldiven parmağı içine sarılarak tamamen izole edilir ve cilde kuru steril pansumanla sabitlenir; yatak çevresindeki tüm elektrikli cihazlar topraklı olmalıdır.',
          '3. Tellerin Çekilmesi Sonrası Kritik Komplikasyon: Epikardiyal teller çekilirken epikardiyal damar veya atriyal/ventriküler duvardan kanama gelişip "Kardiyak Tamponad" oluşabilir. Bu nedenle teller çekilmeden önce INR/koagülasyon kontrol edilir; çekildikten sonra en az 1–4 saat hasta yatak istirahatinde tutularak sık KB, nabız, EKG ve Beck triadı açısından izlenir.',
          '4. Post-Op Genel Kapak Cerrahisi İzlemi: Median sternotomi bakımı (6–8 hafta ağırlık/yastıkla öksürme kuralı), yeni gelişen bradikardi/AV blok (kapak dikişlerinin iletim sistemine yakınlığı nedeniyle), saatlik idrar (≥30 mL/saat) ve serum K+ (4.0–4.5 mEq/L) takibi sürdürülür.'
        ],
        rubricCriteria: [
          { id: 'r1', label: 'Mikroşok -> Ventriküler Fibrilasyon riskini ve tellere dokunurken eldiven giyme zorunluluğunu yazma', points: 9 },
          { id: 'r2', label: 'Kullanılmayan tel uçlarının yalıtılması (eldiven parmağı/kapak) ve elektriksel topraklama kuralını belirtme', points: 7 },
          { id: 'r3', label: 'Tel çekilmesi sonrası kardiyak tamponad riskini, öncesinde INR kontrolünü ve sonrasında yakın vital/EKG takibini yazma', points: 9 },
          { id: 'r4', label: 'AV blok/iletim bozukluğu, sternum koruma ve K+/idrar takibini ekleme', points: 5 }
        ],
        examPitfall:
          'Epikardiyal pacemaker tellerine çıplak elle dokunmak mikroşokla ölümcül VF’ye neden olabilir; ayrıca tel çekimi sonrası en büyük tehlike kardiyak tamponaddır.'
      }
    ]
  }
];
