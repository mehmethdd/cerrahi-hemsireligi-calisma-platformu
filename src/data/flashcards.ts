import { CategoryId, ExamPeriod, ExamPeriodFilter } from '../types/exam';
import { matchesExamPeriod, normalizeTurkish } from '../utils/examLogic';

export type FlashcardDeckType =
  | 'cerrahi_bakim'
  | 'komplikasyon_belirtileri'
  | 'acil_mudahale';

export type FlashcardMasteryStatus = 'known' | 'review';

export interface FlashcardItem {
  id: string;
  code: string;
  deckType: FlashcardDeckType;
  deckTypeLabel: string;
  categoryId: CategoryId;
  categoryLabel: string;
  sourceTag: string;
  examPeriod?: ExamPeriod;
  frontTermOrQuestion: string;
  frontHint: string;
  backConciseAnswer: string;
  backKeyRuleOrNumber: string;
}

export const FLASHCARD_DECK_TYPES: {
  id: FlashcardDeckType | 'all';
  label: string;
  shortDesc: string;
}[] = [
  {
    id: 'all',
    label: 'Tüm Bilgi Kartları',
    shortDesc: 'Bakım adımları, komplikasyonlar ve acil müdahaleler'
  },
  {
    id: 'cerrahi_bakim',
    label: 'Cerrahi Bakım Adımları',
    shortDesc: 'Pre-op/Post-op bakım, pozisyon, dren ve ilaç kuralları'
  },
  {
    id: 'komplikasyon_belirtileri',
    label: 'Komplikasyon Belirtileri',
    shortDesc: 'Erken klinik bulgular, tanı testleri ve 5W ateş günleri'
  },
  {
    id: 'acil_mudahale',
    label: 'Acil Müdahale Teknikleri',
    shortDesc: 'Kırmızı bayrak acil girişimleri ve spesifik antidotlar'
  }
];

export const SURGICAL_FLASHCARDS: FlashcardItem[] = [
  // ============================================================================
  // 1. KARDİYOLOJİ VE KALP-DAMAR CERRAHİSİ (CABG, DVT, PAD, SANTRAL KATETER)
  // ============================================================================
  {
    id: 'fc-kard-01',
    code: 'FC-KARD-01',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji',
    sourceTag: 'CABG Vize Sunumu (Z.K.)',
    frontTermOrQuestion:
      'CABG Öncesi Plavix (Klopidogrel) & Coraspin Kesilme Süresi ve Köprüleme (Bridging) Adımı',
    frontHint: 'Pre-op antiagregan yönetimi ve DMAH geçişi',
    backConciseAnswer:
      'Cerrahi kanama riskini önlemek için Plavix ve Coraspin ameliyattan 5–7 gün önce kesilir; tromboz riskine karşı yarı ömrü kısa DMAH (Clexane/Enoksaparin) ile köprüleme yapılır.',
    backKeyRuleOrNumber:
      'Kesilme: 5–7 gün önce | Clexane son doz: Ameliyattan 12–24 saat önce durdurulur.'
  },
  {
    id: 'fc-kard-02',
    code: 'FC-KARD-02',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji',
    sourceTag: 'CABG Vize Sunumu (Z.K.)',
    frontTermOrQuestion:
      'CABG Sonrası Trinity (Nitrogliserin) IV İnfüzyon Bakım Kuralları',
    frontHint: 'Set seçimi, hemodinamik sınır ve kesilme kuralı',
    backConciseAnswer:
      'Işıktan korumalı set ve infüzyon pompasıyla uygulanır. Sistolik kan basıncı <90 mmHg olursa infüzyon durdurulup hekime bildirilir; rebound anjinayı önlemek için kademeli azaltılarak kesilir.',
    backKeyRuleOrNumber: 'Kritik Sınır: SKB < 90 mmHg ise infüzyon durdurulur.'
  },
  {
    id: 'fc-kard-03',
    code: 'FC-KARD-03',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji',
    sourceTag: 'CABG Vize Sunumu & Çıkma İhtimali Yüksek',
    frontTermOrQuestion:
      'CABG Sonrası Kardiyak Tamponad (Beck Triadı) ve Aktif Kanama Kriterleri',
    frontHint: 'Mediasten tüpü drenaj hızı ve 3 klasik klinik bulgu',
    backConciseAnswer:
      'Mediasten tüpü drenajının aniden kesilmesi veya ardışık 2 saat >100 mL/saat (ilk saat >200 mL) olması ile birlikte Hipotansiyon + Boyun Ven Dolgunluğu (CVP artışı) + Kalp Seslerinin Derinden Gelmesi (Beck Triadı) görülür.',
    backKeyRuleOrNumber: 'Aktif Kanama: >100 mL/saat (ardışık 2 saat) veya ilk saat >200 mL.'
  },
  {
    id: 'fc-kard-04',
    code: 'FC-KARD-04',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji',
    sourceTag: 'Çıkma İhtimali Yüksek (Santral Kateter)',
    frontTermOrQuestion:
      'Santral Venöz Kateter (SVK) Çıkarılırken Gelişen Hava Embolisinde Acil Müdahale',
    frontHint: 'Ani dispne, göğüs ağrısı, taşikardi ve siyanoz durumunda ilk pozisyon',
    backConciseAnswer:
      'Hava kabarcığının sağ ventrikül çıkışında hapsolup pulmoner artere gitmesini önlemek için hasta derhal Sol Lateral + Trendelenburg (Durant) pozisyonuna alınır ve %100 Oksijen başlanır.',
    backKeyRuleOrNumber:
      'Pozisyon: Sol Lateral Trendelenburg | Önlem: SVK Valsalva manevrası (nefes tutma) sırasında çekilir.'
  },
  {
    id: 'fc-kard-05',
    code: 'FC-KARD-05',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji',
    sourceTag: 'Vize & 12. Hafta Final (DVT vs. PAD / Damar Cerrahisi)',
    examPeriod: 'ortak',
    frontTermOrQuestion:
      'Derin Ven Trombozu (DVT) ile Periferik Arter Hastalığında (PAD) Ekstremite Pozisyon Farkı',
    frontHint: 'Venöz dönüş vs. arteriyel perfüzyon yerçekimi kuralı',
    backConciseAnswer:
      'DVT ve venöz yetmezlikte ödemi azaltmak için bacak kalp seviyesinin ÜZERİNE kaldırılır (elevasyon); akut DVT’de emboli riski nedeniyle bacağa asla masaj yapılmaz. Arteriyel tıkanıklıkta (PAD) ise kan akımını artırmak için bacak kalp seviyesinin ALTINDA (sarkıtılarak) tutulur.',
    backKeyRuleOrNumber: 'Venöz = Elevasyon (Masaj Yasak!) | Arteriyel = Kalp Seviyesi Altı.'
  },
  {
    id: 'fc-kard-06',
    code: 'FC-KARD-06',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji',
    sourceTag: 'CABG Vize Sunumu (Z.K.) & 15. Hafta Final (Kalp Kapak)',
    examPeriod: 'ortak',
    frontTermOrQuestion:
      'Kardiyopulmoner Bypass (KPB) Sonunda Heparin Nötralizasyonu ve Warfarin Acil Antidotu',
    frontHint: '300 IU/kg İV Heparin ve INR >1.5 acil cerrahi antidotları',
    backConciseAnswer:
      'KPB sırasında uygulanan yüksek doz Heparin’in spesifik antidotu Protamin Sülfat’tır (yavaş İV verilir). Warfarin (Coumadin) aşırı dozunda ise K Vitamini (Fitomenadion) ve acil kanamada Taze Donmuş Plazma (TDP) uygulanır.',
    backKeyRuleOrNumber: 'Heparin Antidotu = Protamin Sülfat | Warfarin = K Vitamini + TDP.'
  },

  // ============================================================================
  // 2. ORTOPEDİ VE TRAVMATOLOJİ (KIRIK, ALÇI, TRAKSİYON, TKP, KOMPARTMAN, YAĞ EMBOLİSİ)
  // ============================================================================
  {
    id: 'fc-orto-01',
    code: 'FC-ORTO-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi',
    sourceTag: 'Kırık Vize Sunumu (S.S.) & Çıkma İhtimali Yüksek',
    frontTermOrQuestion:
      'Akut Kompartman Sendromunun En Erken Belirtisi ve 6P Bulguları',
    frontHint: 'Alçı veya tibia/ön kol kırığı sonrası doku içi basınç artışı',
    backConciseAnswer:
      'En erken ve en güvenilir belirti: Parmakların pasif gerilmesiyle şiddetlenen ve narkotik analjeziklere yanıt vermeyen AĞRI (Pain) ve PARESTEZİ (uyuşma/karıncalanma). Diğer 6P: Pallor (solukluk), Paralysis, Pulselessness (nabızsızlık - geç bulgu!), Poikilothermia.',
    backKeyRuleOrNumber: 'En Erken: Pasif germeyle artan dirençli ağrı + Parestezi (Nabız kaybı geç bulgudur!).'
  },
  {
    id: 'fc-orto-02',
    code: 'FC-ORTO-02',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi',
    sourceTag: 'Kırık Vize Sunumu (S.S.) & Çıkma İhtimali Yüksek',
    frontTermOrQuestion:
      'Kompartman Sendromu Geliştiğinde Yapılacak Acil Hemşirelik Müdahalesi',
    frontHint: 'Ekstremite pozisyonu, buz uygulaması ve cerrahi hazırlık',
    backConciseAnswer:
      'Ekstremite derhal KALP SEVİYESİNE indirilir (kalp seviyesinin üzerine kaldırılmaz ve buz uygulanmaz; arteriyel perfüzyonu düşürür!). Sıkı alçı/bandaj iki yandan kesilerek (bivalv) gevşetilir ve acil FASYOTOMİ hazırlığı yapılır.',
    backKeyRuleOrNumber: 'Kalp Seviyesi + Alçı Gevşetme + Acil Fasyotomi (Elevasyon ve Buz YASAK!).'
  },
  {
    id: 'fc-orto-03',
    code: 'FC-ORTO-03',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi',
    sourceTag: 'Kırık Vize Sunumu (S.S.)',
    frontTermOrQuestion:
      'Uzun Kemik (Femur/Tibia) ve Pelvis Kırıklarında Yağ Embolisi Sendromu (FES) Klasik Triadı',
    frontHint: 'Travmadan sonraki ilk 24–72 saatte gelişen tablo',
    backConciseAnswer:
      'Travmadan 24–72 saat sonra kemik iliğinden dolaşıma geçen yağ globüllerine bağlı gelişir. Klasik Triadı: 1) Akut Hipoksemik Solunum Yetmezliği (taşipne, SpO2 düşüşü), 2) Nörolojik Bulgular (konfüzyon/ajitasyon), 3) Boyun, ön göğüs, aksilla ve konjonktivada PETEŞİ döküntüleri.',
    backKeyRuleOrNumber: 'Zaman: İlk 24–72 Saat | Ayırt Edici Bulgu: Göğüs/Aksilla/Boyunda Peteşi.'
  },
  {
    id: 'fc-orto-04',
    code: 'FC-ORTO-04',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi',
    sourceTag: 'Kırık Vize Sunumu (S.S.)',
    frontTermOrQuestion:
      'Islak Alçı Bakımı ve Alçılı Ekstremite Elevasyon Adımları',
    frontHint: 'Alçıyı tutma tekniği, kurutma ve kaşıntı yönetimi',
    backConciseAnswer:
      'Islak alçı çökme ve bası yarası yapmaması için parmak uçlarıyla değil AVUÇ İÇİYLE desteklenir. İlk 24–48 saat ekstremite kalp seviyesinin üzerinde yastıkla desteklenir (topuk boşlukta). Alçı içine yabancı cisim sokulmaz; kaşıntıda soğuk hava üflenir.',
    backKeyRuleOrNumber: 'Avuç İçi Tutuş + İlk 24–48 Saat Elevasyon + Topuk Boşlukta.'
  },
  {
    id: 'fc-orto-05',
    code: 'FC-ORTO-05',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi',
    sourceTag: 'Vize & 11. Hafta Final (Total Kalça Protezi — TKP)',
    examPeriod: 'ortak',
    frontTermOrQuestion:
      'Total Kalça Protezi (TKP) Sonrası Dislokasyonu Önleyen 3 Altın Pozisyon Kuralı',
    frontHint: 'Kalça fleksiyon açısı, abduksiyon yastığı ve oturma kuralları',
    backConciseAnswer:
      '1) Kalça eklemi >90 derece fleksiyona getirilmez (alçak koltuğa/tuvalete oturulmaz, yerden eşya alınmaz). 2) Bacaklar orta hattı geçecek şekilde içe yaklaştırılmaz (adduksiyon/bacak bacak üstüne atma yasaktır), bacak arasına ABDUKSİYON YASTIĞI konur. 3) İçe rotasyon yapılmaz.',
    backKeyRuleOrNumber: 'Kural: Max 90° Fleksiyon + Abduksiyon Yastığı (Adduksiyon/İçe Rotasyon Yasak!).'
  },
  {
    id: 'fc-orto-06',
    code: 'FC-ORTO-06',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi',
    sourceTag: 'Kırık Vize Sunumu',
    frontTermOrQuestion:
      'İskelet ve Deri Traksiyonunda Hemşirelik Bakımının 5 Temel Kuralı',
    frontHint: 'Ağırlıklar, karşıt çekiş ve çivi dibi (pin-site) bakımı',
    backConciseAnswer:
      '1) Ağırlıklar serbestçe sallanmalı, asla yere veya yatağa değmemelidir. 2) Hekim istemi olmadan ağırlıklar kaldırılmaz/azaltılmaz. 3) İpler makaralarda düzgün ve düğümsüz olmalıdır. 4) Vücut hizası ve karşıt çekiş korunur. 5) Çivi dipleri (pin-site) osteomiyelit yönünden aseptik temizlenir.',
    backKeyRuleOrNumber: 'Ağırlıklar Serbest Sallanmalı + Asla Kaldırılmaz + Aseptik Pin Bakımı.'
  },

  // ============================================================================
  // 3. GENEL CERRAHİ, GÖĞÜS CERRAHİSİ, AMELİYATHANE VE ANESTEZİ
  // ============================================================================
  {
    id: 'fc-gen-01',
    code: 'FC-GEN-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Tiroidektomi Vize Sunumu (Ç.E.)',
    frontTermOrQuestion:
      'Tiroidektomi Sonrası Akut Hipokalsemi (Tetani) Belirtileri: Chvostek ve Trousseau Bulgusu',
    frontHint: 'Paratiroid bezlerinin hasarı/ödemi sonrası ilk 24–72 saat',
    backConciseAnswer:
      'Ağız çevresi ve parmak uçlarında uyuşma/karıncalanma ile başlar. Chvostek Bulgusu: Kulak önünden fasiyal sinire vurulduğunda yüz kaslarında seğirme. Trousseau Bulgusu: Tansiyon manşonu sistolik basıncın üzerinde 3 dk şişirildiğinde el bileği ve parmaklarda ebe eli (karpal) spazmı.',
    backKeyRuleOrNumber: 'Serum Ca < 8.5 mg/dL | Chvostek (Fasiyal) & Trousseau (Karpal Spazm).'
  },
  {
    id: 'fc-gen-02',
    code: 'FC-GEN-02',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Tiroidektomi Vize Sunumu (Ç.E.)',
    frontTermOrQuestion:
      'Tiroidektomi Sonrası Boyun Hematomu / Hava Yolu Obstrüksiyonu ve Hipokalsemide Acil Müdahale',
    frontHint: 'Yatak başında bulundurulması zorunlu acil malzemeler',
    backConciseAnswer:
      'Boyunda şişlik, stridor ve boğulma gelişirse trakeal basıyı kaldırmak için dikiş/klipsler yatak başında açılıp hematom boşaltılır, acil entübasyon/trakeostomi uygulanır. Hipokalsemik tetanide ise EKG monitörizasyonu altında %10 Kalsiyum Glukonat İV yavaş infüzyonla verilir.',
    backKeyRuleOrNumber: 'Yatak Başı: Trakeostomi Seti + %10 Kalsiyum Glukonat Ampul + O2/Aspiratör.'
  },
  {
    id: 'fc-gen-03',
    code: 'FC-GEN-03',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Tiroidektomi Vize Sunumu (Ç.E.)',
    frontTermOrQuestion:
      'Total Tiroidektomi Sonrası Levotiron (Levotiroksin) Kullanım Eğitimi',
    frontHint: 'İlacın alınma saati, açlık durumu ve ilaç etkileşimleri',
    backConciseAnswer:
      'Levotiron ömür boyu her sabah AÇ KARNINA (kahvaltıdan 30–60 dakika önce) su ile alınır. Kalsiyum, demir ve mide koruyucu (antiasit/Ülseran) ilaçlar emilimini bozduğu için aralarında en az 4 saat süre bırakılmalıdır.',
    backKeyRuleOrNumber: 'Sabah Aç Karnına (30–60 dk önce) + Kalsiyum/Demir ile En Az 4 Saat Ara.'
  },
  {
    id: 'fc-gen-04',
    code: 'FC-GEN-04',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Göğüs Cerrahisi Vize Sunumu (A.G.S.)',
    frontTermOrQuestion:
      'Su Altı Göğüs Drenajında "Tidaling (Salınım)" ile "Sürekli Fokurdama (Bubbling)" Farkı',
    frontHint: 'Normal fizyolojik bulgu vs. hava kaçağı / pnömotoraks bulgusu',
    backConciseAnswer:
      'Tidaling (Salınım): Su sütununun inspiryumda yükselip ekspiryumda alçalmasıdır; tüpün açık olduğunu gösteren NORMAL bulgudur. Sürekli Fokurdama (Continuous Bubbling): Sistemde veya plevrada HAVA KAÇAĞI olduğunu gösteren patolojik bulgudur.',
    backKeyRuleOrNumber: 'Tidaling = Normal Açık Tüp | Sürekli Fokurdama = Hava Kaçağı.'
  },
  {
    id: 'fc-gen-05',
    code: 'FC-GEN-05',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Göğüs Cerrahisi Vize Sunumu (A.G.S.)',
    frontTermOrQuestion:
      'Göğüs Tüpü Yerinden Çıkarsa veya Drenaj Şişesi Kırılırsa Yapılacak Acil Müdahale',
    frontHint: 'Açık pnömotoraks ve tansiyon pnömotoraksı önleme tekniği',
    backConciseAnswer:
      '1) Tüp hastadan çıkarsa: Çıkış yeri derhal 3 KENARI FLASTERLENMİŞ (1 kenarı açık - tek yönlü valf) vazelinli steril gazlı bezle kapatılır. 2) Şişe kırılırsa/bağlantı ayrılırsa: Tüpün ucu derhal STERİL SU / SF dolu şişeye 2 cm daldırılır (Tüp asla uzun süre klemplenmez!).',
    backKeyRuleOrNumber: 'Tüp Çıkarsa: 3 Kenarı Kapalı Pansuman | Şişe Kırılırsa: Steril Suya Daldır.'
  },
  {
    id: 'fc-gen-06',
    code: 'FC-GEN-06',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Göğüs Cerrahisi Vize Sunumu (A.G.S.)',
    frontTermOrQuestion:
      'Göğüs Tüpü Çekilirken Hastaya Yaptırılan Nefes Manevrası (Valsalva)',
    frontHint: 'Plevral boşluğa atmosfer havası girmesini engelleme adımı',
    backConciseAnswer:
      'Tüp çekiminden 30 dk önce analjezik verilir. Tüpün çekildiği saniyede intratorasik basıncı pozitif tutmak ve içeri hava kaçışını önlemek için hastaya DERİN NEFES ALIP TUTMASI veya IKINMASI (Valsalva manevrası) söylenir ve vazelinli oklüzif pansumanla kapatılır.',
    backKeyRuleOrNumber: 'Tüp Çekim Anı: Derin Nefes Alıp Tutma / Valsalva Manevrası.'
  },
  {
    id: 'fc-gen-07',
    code: 'FC-GEN-07',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Ameliyathane & Anestezi Komplikasyonları',
    frontTermOrQuestion:
      'Malign Hipertermi Krizinin En Erken Belirtisi ve Spesifik Antidotu',
    frontHint: 'Halotan/Sevofluran + Süksinilkolin sonrası riyanodin reseptör krizi',
    backConciseAnswer:
      'En erken belirti: Açıklanamayan End-Tidal CO2 (EtCO2) artışı, masseter kas spazmı (trismus) ve taşikardidir (41–42°C ateş geç bulgudur!). Acil Müdahale: İnhalasyon anesteziği kesilir, %100 O2 verilir, spesifik antidot DANTROLEN SODYUM (2.5 mg/kg İV bolus) ve soğuk SF uygulanır.',
    backKeyRuleOrNumber: 'En Erken: EtCO2 Artışı + Masseter Spazmı | Antidot: Dantrolen Sodyum 2.5 mg/kg İV.'
  },
  {
    id: 'fc-gen-08',
    code: 'FC-GEN-08',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Anesteziye Özgü Komplikasyonlar',
    frontTermOrQuestion:
      'Anestezi Acillerinde 4 Kritik Antidot Eşleştirmesi (Opioid, Benzodiazepin, Kas Gevşetici, Lokal Anestezik)',
    frontHint: 'Solunum depresyonu, kürarizasyon ve LAST kardiyotoksisitesi',
    backConciseAnswer:
      '1) Opioid (Fentanil/Morfin) → NALOKSON İV. 2) Benzodiazepin (Midazolam) → FLUMAZENİL İV. 3) Roküronyum/Veküronyum → SUGAMMADEKS (veya Neostigmin + Atropin). 4) Lokal Anestezik Toksisitesi (Bupivakain) → %20 İNTRALİPİD (Lipid Emülsiyonu) İV.',
    backKeyRuleOrNumber: 'Opioid=Nalokson | Benzo=Flumazenil | Roküronyum=Sugammadeks | LAST=%20 İntralipid.'
  },
  {
    id: 'fc-gen-09',
    code: 'FC-GEN-09',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Anesteziye Özgü Komplikasyonlar',
    frontTermOrQuestion:
      'Spinal Anestezi Sonrası Baş Ağrısı (PDPH) Özellikleri ve Hemşirelik Yönetimi',
    frontHint: 'Dura ponksiyonundan 24–48 saat sonra gelişen pozisyonel baş ağrısı',
    backConciseAnswer:
      'Ayağa kalkınca veya oturunca şiddetlenen, DÜZ YATINCA GEÇEN oksipital/frontal baş ağrısıdır. Bakım: Düz yatak istirahati, bol oral/İV hidrasyon, kafeinli içecek/analjezik desteği; 48–72 saatte geçmezse Epidural Kan Yaması (Blood Patch) uygulanır.',
    backKeyRuleOrNumber: 'Ayırt Edici: Oturunca artar, düz yatınca geçer | Tedavi: Hidrasyon + Kan Yaması.'
  },
  {
    id: 'fc-gen-10',
    code: 'FC-GEN-10',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Post-Op Komplikasyonlar (5W Kuralı)',
    frontTermOrQuestion:
      'Postoperatif Ateşin Gelişim Gününe Göre Ayırıcı Tanısı (5W Kuralı)',
    frontHint: 'İlk 48 saat, 3–5. gün, 5–7. gün ve 7–10. gün ateş nedenleri',
    backConciseAnswer:
      '• İlk 24–48 saat (Wind): Atelektazi.\n• 3–5. Gün (Water): Üriner sistem enfeksiyonu (Foley sonda).\n• 4–6. Gün (Walking): Derin Ven Trombozu / Pulmoner Emboli.\n• 5–7. Gün (Wound): Cerrahi alan (yara) enfeksiyonu.\n• 7–10. Gün: Anastomoz kaçağı veya derin apse.',
    backKeyRuleOrNumber: '1-2.gün=Atelektazi | 3-5.gün=Üriner | 4-6.gün=DVT | 5-7.gün=Yara Enfeksiyonu.'
  },
  {
    id: 'fc-gen-11',
    code: 'FC-GEN-11',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Post-Op Komplikasyonlar & Çıkma İhtimali Yüksek',
    frontTermOrQuestion:
      'Yara Açılması (Dehisens) ve Organ Dışarı Çıkmasında (Eviserasyon) Acil Müdahale',
    frontHint: 'Post-op 5–8. günde öksürme sonrası pembe seröanjinöz akıntı ve kopma hissi',
    backConciseAnswer:
      '1) Hasta derhal yatak istirahatine alınır, karın gerginliğini azaltmak için DİZLER BÜKÜLÜ Alçak Fowler pozisyonu verilir. 2) Dışarı çıkan organlar ASLA içeri itilmez; üzerine STERİL ILIK SERUM FİZYOLOJİK (%0.9 NaCl) ile ıslatılmış steril kompres örtülür ve acil ameliyathaneye bildirilir.',
    backKeyRuleOrNumber: 'Pozisyon: Dizler Bükülü Alçak Fowler | Örtü: Steril Ilık SF’li Kompres.'
  },
  {
    id: 'fc-gen-12',
    code: 'FC-GEN-12',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Ameliyathane Hemşireliği Vize Sunumu',
    frontTermOrQuestion:
      'Ameliyathanede Cerrahi Sayım (Spanç/İğne/Alet) Zamanları ve Uyuşmazlık Protokolü',
    frontHint: 'Scrub ve Sirküle hemşirenin ortak sayım yapacağı 4 an',
    backConciseAnswer:
      'Cerrahi sayım 4 aşamada yapılır: 1) İşlem başlamadan önce, 2) Boşluk içindeki boşluk (uterus vb.) kapatılırken, 3) Fasya/periton kapatılmadan önce, 4) Cilt kapatılırken. Sayım eksikse cerrah uyarılır, insizyon kapatılmaz, tüm çöpler aranır ve masada direkt X-Ray çekilir.',
    backKeyRuleOrNumber: '4 Aşamalı Sayım | Ortam: Sıcaklık 20–23°C, Nem %30–60, Pozitif Basınç.'
  },
  {
    id: 'fc-gen-13',
    code: 'FC-GEN-13',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'genel_cerrahi',
    categoryLabel: 'Genel Cerrahi',
    sourceTag: 'Kanıta Dayalı Hemşirelik Vize Sunumu',
    frontTermOrQuestion:
      'Kanıta Dayalı Hemşirelikte (KDH) 3 Temel Bileşen ve PICO Formülü',
    frontHint: 'Klinik karar verme saç ayağı ve araştırma sorusu kurgulama',
    backConciseAnswer:
      'KDH 3 bileşenden oluşur: 1) En iyi bilimsel araştırma kanıtları, 2) Hemşirenin klinik uzmanlığı, 3) Hastanın tercih ve değerleri. PICO: P (Patient/Hasta grubu), I (Intervention/Hemşirelik girişimi), C (Comparison/Karşılaştırma), O (Outcome/Beklenen sonuç).',
    backKeyRuleOrNumber: 'En Güçlü Kanıt: Meta-Analiz & Sistematik Derleme > RKÇ.'
  },

  // ============================================================================
  // 4. NÖROLOJİ VE NÖROŞİRÜRJİ (KİBAS, GKS, KRANİOTOMİ, BOS KAÇAĞI)
  // ============================================================================
  {
    id: 'fc-noro-01',
    code: 'FC-NORO-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'noroloji',
    categoryLabel: 'Nöroloji',
    sourceTag: 'Çıkma İhtimali Yüksek (KİBAS & Kraniotomi)',
    frontTermOrQuestion:
      'Kafa İçi Basınç Artışı Sendromunda (KİBAS) En Erken Belirti ve Cushing Triadı',
    frontHint: 'Bilinç düzeyi değişimi vs. beyin sapı herniasyonu geç bulgusu',
    backConciseAnswer:
      'KİBAS’ın EN ERKEN belirtisi: Bilinç düzeyinde bozulma (huzursuzluk, konfüzyon, GKS düşüşü)dir. Geç dönem beyin sapı basısı bulgusu olan CUSHING TRİADI ise: 1) Sistolik Hipertansiyon (nabız basıncı açılması), 2) Bradikardi, 3) Düzensiz (Cheyne-Stokes) Solunumdur.',
    backKeyRuleOrNumber: 'Normal KİB: 5–15 mmHg | GKS <= 8: Koma ve Entübasyon Sınırı.'
  },
  {
    id: 'fc-noro-02',
    code: 'FC-NORO-02',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'noroloji',
    categoryLabel: 'Nöroloji',
    sourceTag: 'Çıkma İhtimali Yüksek (Kraniotomi Bakımı)',
    frontTermOrQuestion:
      'KİBAS ve Supratentoryal Kraniotomi Sonrası Yatak Başı ve Baş-Boyun Pozisyonu',
    frontHint: 'Juguler venöz dönüşü kolaylaştıran açı ve sakınılacak manevralar',
    backConciseAnswer:
      'Yatak başı 30–45 derece yükseltilir; baş ve boyun NÖTRAL (orta) hatta tutulur (boyun fleksiyonu/rotasyonu juguler venleri sıkıştırıp KİB’i artırır). Kalça >90 derece bükülmez, Valsalva/ıkınma önlenir, aspirasyon öncesi %100 O2 verilir ve işlem <10 saniye tutulur.',
    backKeyRuleOrNumber: 'Supratentoryal: 30° Baş Yukarı + Nötral Boyun | Aspirasyon: Max 10 sn.'
  },
  {
    id: 'fc-noro-03',
    code: 'FC-NORO-03',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'noroloji',
    categoryLabel: 'Nöroloji',
    sourceTag: 'Çıkma İhtimali Yüksek (Kafa Tabanı Kırığı & Hipofiz)',
    frontTermOrQuestion:
      'Post-Op Burundan/Kulaktan Berrak Sıvı Gelmesi (BOS Kaçağı: Rinore/Otore) Yönetimi',
    frontHint: 'Halo testi, glukoz testi ve kesin kontrendike olan girişimler',
    backConciseAnswer:
      'Gazlı bezde sarı halka (Halo belirtisi) ve glukoz pozitifliği BOS kaçağını doğrular. Acil Kural: Burun/kulak ASLA tamponlanmaz, hasta sümkürtülmez ve burundan NG sonda/aspirasyon kateteri ASLA ilerletilmez (intrakraniyal geçiş ve menenjit riski!). Steril pedle serbest drenaj izlenir.',
    backKeyRuleOrNumber: 'BOS Kaçağında: Tampon YASAK + Nazogastrik/Nazal Aspirasyon YASAK!'
  },

  // ============================================================================
  // 5. KADIN DOĞUM CERRAHİSİ (MASTEKTOMİ, HİSTEREKTOMİ, SEZARYEN)
  // ============================================================================
  {
    id: 'fc-kadin-01',
    code: 'FC-KADIN-01',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kadin_dogum',
    categoryLabel: 'Kadın Doğum',
    sourceTag: 'Çıkma İhtimali Yüksek (Radikal Mastektomi)',
    frontTermOrQuestion:
      'Modifiye Radikal Mastektomi (Aksiller Lenf Diseksiyonu) Sonrası Lenfödem Önleme Kuralları',
    frontHint: 'Ameliyat tarafı kolun korunması ve pozisyonu',
    backConciseAnswer:
      'Ameliyat edilen koldan ASLA tansiyon ölçülmez, kan alınmaz, İV damar yolu açılmaz ve enjeksiyon yapılmaz. Kol kalp seviyesinin üzerinde yastıkla desteklenir; omuz kısıtlılığını önlemek için el-bilek egzersizleri ve duvar tırmanma/saç tarama ROM egzersizleri yaptırılır.',
    backKeyRuleOrNumber: 'Ameliyat Tarafı Kol: Tansiyon / Kan Alma / İV Girişim Kesinlikle YASAK!'
  },
  {
    id: 'fc-kadin-02',
    code: 'FC-KADIN-02',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'kadin_dogum',
    categoryLabel: 'Kadın Doğum',
    sourceTag: 'Çıkma İhtimali Yüksek (Histerektomi)',
    frontTermOrQuestion:
      'Total Abdominal Histerektomi (TAH) Sonrası Üreter Yaralanması ve Üriner Retansiyon İzlemi',
    frontHint: 'Pelvik cerrahi komşuluğu ve sonda çekimi sonrası kritik süre',
    backConciseAnswer:
      'Uterus arterleri üreterlerle çok yakın komşulukta olduğu için saatlik idrar çıkışı (<0.5 mL/kg/saat veya <30 mL/saat), hematüri ve yan/böğür ağrısı izlenir. Foley sonda çekildikten sonra hasta 6–8 saat içinde idrar yapamazsa ve glob vezikale gelişirse hekime bildirilir.',
    backKeyRuleOrNumber: 'Sonda Çekimi Sonrası: 6–8 Saat İçinde Miksiyon Olmalı | Min İdrar: 30 mL/saat.'
  },
  {
    id: 'fc-kadin-03',
    code: 'FC-KADIN-03',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'kadin_dogum',
    categoryLabel: 'Kadın Doğum',
    sourceTag: 'Çıkma İhtimali Yüksek (Postpartum / Sezaryen)',
    frontTermOrQuestion:
      'Sezaryen Sonrası Uterus Atonisi (Yumuşak Fundus ve Aşırı Kanama) Acil Müdahalesi',
    frontHint: '1 saatte >1-2 ped doyuran kanama ve göbek üstünde gevşek fundus',
    backConciseAnswer:
      '1) İlk hemşirelik girişimi derhal UTERUS FUNDUS MASAJI yapmaktır. 2) Mesane doluysa (uterus kontraksiyonunu engeller!) boşaltılır. 3) Hekim istemiyle uterotonik (Oksitosin İV infüzyon) uygulanır, çift damar yoluyla sıvı/kan replasmanı başlatılır.',
    backKeyRuleOrNumber: 'İlk Girişim: Fundus Masajı + Mesanenin Boşaltılması + Oksitosin.'
  },

  // ============================================================================
  // 6. ÇOCUK CERRAHİSİ (PİLOR STENOZU, TONSİLLEKTOMİ, İNVAJİNASYON, HİPOSPADİAS)
  // ============================================================================
  {
    id: 'fc-cocuk-01',
    code: 'FC-COCUK-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'cocuk_cerrahisi',
    categoryLabel: 'Çocuk Cerrahisi',
    sourceTag: 'Çıkma İhtimali Yüksek (Tonsillektomi)',
    frontTermOrQuestion:
      'Çocukta Tonsillektomi Sonrası Gizli Kanamanın En Erken Belirtisi ve Bakım Yasakları',
    frontHint: 'Boğazın arkasından sızan kanın çocuk tarafından yutulması',
    backConciseAnswer:
      'En erken ve en önemli kanama belirtisi: Çocuğun SIK SIK YUTKUNMASI (sızan kanı yutması), taşikardi, huzursuzluk ve parlak kırmızı kusmadır. Ameliyat sonrası pipet kullanılmaz, öksürme/boğaz temizleme yaptırılmaz, sıcak/asitli/kırmızı renkli gıdalar verilmez.',
    backKeyRuleOrNumber: 'En Erken Belirti: Sık Yutkunma + Taşikardi (Pipet ve Kırmızı Gıda YASAK!).'
  },
  {
    id: 'fc-cocuk-02',
    code: 'FC-COCUK-02',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'cocuk_cerrahisi',
    categoryLabel: 'Çocuk Cerrahisi',
    sourceTag: 'Çıkma İhtimali Yüksek (Pilor Stenozu)',
    frontTermOrQuestion:
      'Hipertrofik Pilor Stenozunda Klasik Bulgular ve Ameliyat Öncesi İlk Öncelik',
    frontHint: 'Safrasız fışkırır kusma, zeytin kitlesi ve metabolik bozukluk',
    backConciseAnswer:
      'Beslenme sonrası SAFRASIZ projektil (fışkırır tarzda) kusma, sağ üst kadranda zeytin (olive) kitlesi ve Hipokloremik Hipokalemik Metabolik Alkaloz görülür. Piloromyotomi acil bir ameliyat değildir; ilk öncelik İV sıvı ve elektrolit (KCl/NaCl) dengesini düzeltmektir.',
    backKeyRuleOrNumber: 'Safrasız Fışkırır Kusma + Metabolik Alkaloz | Öncelik: Pre-op Sıvı/Elektrolit Replasmanı.'
  },
  {
    id: 'fc-cocuk-03',
    code: 'FC-COCUK-03',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'cocuk_cerrahisi',
    categoryLabel: 'Çocuk Cerrahisi',
    sourceTag: 'Çıkma İhtimali Yüksek (Hipospadias & İnvajinasyon)',
    frontTermOrQuestion:
      'Hipospadias Onarımı Sonrası Çift Bez (Double Diapering) Tekniği ve Sünnet Yasağı',
    frontHint: 'Üretral stent korunması ve prepisyum dokusunun önemi',
    backConciseAnswer:
      'Hipospadiaslı bebeklerde sünnet derisi (prepisyum) yeni üretra yapımında greft olarak kullanılacağı için ameliyat öncesi SÜNNET KESİNLİKLE KONTRENDİKEDİR. Post-op üretral stentin gaita ile kontaminasyonunu önlemek için çift bez (iç bezden stent çıkışı, dış bezde idrar toplanması) uygulanır.',
    backKeyRuleOrNumber: 'Pre-op Sünnet YASAK! + Post-op Çift Bez (Double Diapering) Tekniği.'
  },

  // ==========================================================================
  // FİNAL KONUSU: AMPUTASYON GEÇİREN HASTANIN HEMŞİRELİK BAKIMI (O.K. · 6 KART)
  // ==========================================================================
  {
    id: 'fc-amp-01',
    code: 'FC-AMP-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (Amputasyon — Hasta O.K.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Akut Arteriyel İskemide Kritik Sıcak İskemi Süresi, MESS Skoru (9 Puan), ABI ve TcPO2 Eşik Değerleri',
    frontHint: 'Hasta O.K. (ASY -> Sol popliteal arter yaralanması -> Transtibial amputasyon kararı)',
    backConciseAnswer:
      'İskelet kası sıcak iskemiyi en fazla 4–6 saat tolere eder. MESS skoru 3–6 arası yaşayabilir doku, 7–12 arası (O.K.’de 9 puan: İskelet 3 + >6s İskemi 6) AMPUTASYON GEREKSİNİMİDİR. ABI normali 0.91–1.30 olup ABI <0.50 yüksek amputasyon riskidir; seçilen amputasyon seviyesinin iyileşmesi için TcPO2 ≥40 mmHg olmalıdır.',
    backKeyRuleOrNumber: 'Sıcak İskemi ≤4–6 saat · MESS ≥7 Amputasyon (O.K.=9) · ABI <0.50 · TcPO2 ≥40 mmHg.'
  },
  {
    id: 'fc-amp-02',
    code: 'FC-AMP-02',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (Amputasyon — Hasta O.K.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Amputasyon Sonrası 48 Saat Yastık Kuralı ve Yüzüstü (Prone) Pozisyonlama',
    frontHint: 'Kalça ve diz fleksiyon kontraktürünü önleme protokolü',
    backConciseAnswer:
      'Güdük ödemini azaltmak için yalnızca İLK 24–48 SAAT hafif elevasyon yapılır; 48. SAAT DOLUNCA güdük altındaki yastık KESİNLİKLE KALDIRILIR (uzun elevasyon kalça/diz fleksiyon kontraktürü yapar!). Post-op 3–4. günden itibaren günde 2–3 kez 20–30 dk YÜZÜSTÜ (PRONE) pozisyon verilir; güdük yatak/sandalye kenarından sarkıtılmaz.',
    backKeyRuleOrNumber: '48. Saatte Yastığı KALDIR! + 3–4. Günden İtibaren Günde 2–3 Kez 20–30 dk PRONE!'
  },
  {
    id: 'fc-amp-03',
    code: 'FC-AMP-03',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (Amputasyon — Hasta O.K.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Amputasyon Sonrası Yatak Başında Hazır Bulundurulması Zorunlu Acil Ekipman & İlk Müdahale',
    frontHint: 'Büyük arter ligasyonu + üçlü antitrombotik (Oksapar + Coraspin + Pletal) kanama acili',
    backConciseAnswer:
      'Amputasyon sonrası büyük damar ligasyonunun açılmasına bağlı ani fışkırır (arteriyel) kanama riski nedeniyle yatak başında mutlaka CERRAHİ TURNİKE hazır bulundurulur. Masif kanama gelişirse proksimale turnike / steril direkt bası uygulanır, güdük eleve edilir, vital/şok takibi yapılır ve acilen cerraha haber verilir.',
    backKeyRuleOrNumber: 'Yatak Başında CERRAHİ TURNİKE Zorunlu! + İlk 4s Saatte 1 DEÜ NVT Takibi.'
  },
  {
    id: 'fc-amp-04',
    code: 'FC-AMP-04',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (Amputasyon — Hasta O.K.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Güdük Şekillendirme: 10 cm Elastik Bandaj ile Sekiz (8) Sargı Tekniği ve Havalandırma Sıklığı',
    frontHint: '"Armut güdük" ve turnike etkisini önleyerek proteze hazırlama',
    backConciseAnswer:
      'Güdüğe proteze uygun silindirik/konik şekil vermek ve dairesel turnike etkisi ile "armut güdük" oluşumunu engellemek için 10 cm elastik bandaj SEKİZ (8) şeklinde sarılır. Bandaj her 6–8 SAATTE BİR açılıp güdük 15–20 DAKİKA havalandırılır, ayna ile cilt kontrol edilip yeniden sarılır (güdüğe alkol sürülmez!).',
    backKeyRuleOrNumber: '10 cm Bandaj · SEKİZ (8) Sargı · Her 6–8 Saatte 15–20 dk Havalandırma!'
  },
  {
    id: 'fc-amp-05',
    code: 'FC-AMP-05',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (Amputasyon — Hasta O.K.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Hasta O.K.’nin 16 İlaçlık Orderında Kritik 4 İlaç Güvenliği Kuralı (Furoson, Pletal, Tropisal+Budenosin, Mucinac)',
    frontHint: 'Ototoksisite, açlık, glokom/pamukçuk ve İV geçimsizlik tuzakları',
    backConciseAnswer:
      '1) Furoson IV, TA 109/60 + Na 134 ↓ + Amikaver ile ototoksisite riski nedeniyle uygulanmadı. 2) Pletal KKY’de kontrendikedir ve AÇ KARNINA (30 dk önce/2s sonra) verilir. 3) Önce Tropisal (göz kapatılır -> glokom önleme), 5–10 dk sonra Budenosin (ağız çalkalanır -> pamukçuk önleme). 4) Mucinac IV antibiyotikleri (Cezol/Amikaver) inaktive ettiği için aynı sette karıştırılmaz, öncesi/sonrası SF ile yıkanır!',
    backKeyRuleOrNumber: 'Furoson+Amikaver=Ototoksisite · Pletal=Aç · Tropisal->Budenosin · Mucinac=SF Yıkama!'
  },
  {
    id: 'fc-amp-06',
    code: 'FC-AMP-06',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (Amputasyon — Hasta O.K.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Amputasyonda Koltuk Değneği Merdiven Kuralı, Fantom Ağrısı / Ayna Terapisi ve Protez Takvimi',
    frontHint: 'Taburculuk eğitimi ve rehabilitasyon kilometre taşları',
    backConciseAnswer:
      'Koltuk değneği koltuk altından 3–4 cm aşağıda, yük AVUÇ İÇİNE verilir. Merdiven ÇIKARKEN önce SAĞLAM bacak; İNERKEN önce DEĞNEKLER + AMPUTE bacak! Fantom ağrıda Ayna Terapisi + mobilizasyondan 30 dk önce analjezik (Berger vd., 2024) uygulanır. Protez Takvimi: 6–8. haftada GEÇİCİ protez, 10–12. haftada KALICI protez! (Sigara bırakma: ALO 171).',
    backKeyRuleOrNumber: 'Çıkarken SAĞLAM · İnerken DEĞNEK+AMPUTE · Geçici 6–8 hf · Kalıcı 10–12 hf!'
  },
  {
    id: 'fc-anv-01',
    code: 'FC-ANV-01',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji & KVC',
    sourceTag: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Anevrizma Tanımı (Çap Eşiği), Varis Ayrımı ve 4 Anevrizma Türünün Temel Farkları',
    frontHint: 'ESC 2024 tanımı + Mikotik, Sakküler, Füziform, Psödoanevrizma',
    backConciseAnswer:
      'Anevrizma, arter çapının normalin EN AZ %50 (1.5 katı) kalıcı artışıdır; VARİS venöz olduğu için anevrizma DEĞİLDİR! 4 Tür: 1) Mikotik (enfeksiyon/endokardit), 2) Sakküler (dar boyunlu tek taraflı kese -> Willis poligonu/SAK), 3) Füziform (boyunsuz tüm çevreyi saran uzun genişleme -> aort/karotis/popliteal), 4) Psödoanevrizma (tam kat yırtık, gerçek arter duvarı yok -> travma/kateter sonrası).',
    backKeyRuleOrNumber: '≥%50 (1.5 Kat) Genişleme · Varis ≠ Anevrizma · BTA = Cerrahi Planlamada 3D Altın Standart!'
  },
  {
    id: 'fc-anv-02',
    code: 'FC-ANV-02',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji & KVC',
    sourceTag: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Fibromüsküler Displazi (FMD) Nedir, Renal Arter Anevrizması Klinik Bulguları ve Rüptür Acil Tablosu Nasıldır?',
    frontHint: 'Boncuk dizisi görünümü + Klausner (2015) %75 + Rüptür acil belirtileri',
    backConciseAnswer:
      'FMD: Aterosklerotik ve inflamatuvar OLMAYAN, renal/karotis arterleri tutan, "boncuk dizisi" görünümü + stenoz + %21.6–30.6 anevrizma yapan damar hastalığıdır. Renal arter anevrizması %75 ASEMPTOMATİK, %10 dirençli HT, %6 böğür ağrısı, %4 hematüridir (Klausner 2015). RÜPTÜR ACİLİ: Ani şiddetli yan/karın ağrısı, hematüri, hipotansiyon, taşikardi, soğuk-soluk-nemli cilt, hemorajik şok ve bilinç değişikliği!',
    backKeyRuleOrNumber: 'FMD = "Boncuk Dizisi" · %75 Asemptomatik · ABY: Açık %7 vs Endovasküler %4.9 (Choksi 2023)'
  },
  {
    id: 'fc-anv-03',
    code: 'FC-ANV-03',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Teknikleri',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji & KVC',
    sourceTag: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Anevrizma & Malign HT İlaç Güvenliği: Arlec (Karvedilol), Adalat Crono, Fludex SR, Kardozin ve Spylacton',
    frontHint: 'Rebound MI, kırılmaz/ezilmez tabletler, ortostatik hipotansiyon ve hiperkalemi',
    backConciseAnswer:
      '1) Arlec (Karvedilol) ASLA ANİDEN KESİLMEZ -> rebound taşikardi, hipertansiyon, anjina pektoris ve Mİ yapar! 2) Adalat Crono (Nifedipin) & Flubest/Fludex SR (İndapamid) uzatılmış salımlıdır -> ASLA KIRILMAZ/EZİLMEZ/ÇİĞNENMEZ! (Fludex hipokalemi yapar). 3) Kardozin (Doksazosin) -> ORTOSTATİK HİPOTANSİYON (yavaş kaldırma). 4) Spylacton (Spironolakton) -> en kritik yan etki HİPERKALEMİ!',
    backKeyRuleOrNumber: 'Arlec = Aniden Kesilmez · Adalat/Fludex SR = Ezilmez · Kardozin = Ortostatik · Spylacton = K+ ↑'
  },
  {
    id: 'fc-anv-04',
    code: 'FC-ANV-04',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji & KVC',
    sourceTag: 'Final Sunumu [Taslak] (Anevrizma — Hasta G.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Renal Arter Anevrizması Cerrahisinde (Hasta G.Ö.) Pre-Op GRADE Bakım Planı ve Post-Op Kritik Takip Parametreleri',
    frontHint: 'ESVS 2025 Rüptür, ADQI/POQI 2021 ABH, ERAS 2022 Perfüzyon + Post-op G.Ö. bulguları',
    backConciseAnswer:
      'Pre-op: 8x1 KB/vital ve ani yan-karın ağrısı izlemi (Rüptür Riski); üre/kreatinin/eGFR + idrar çıkışı/AÇT (GRADE 1A), nefrotoksik kaçınma (GRADE 1C) ve kontrast koruyucu önlemler (ABH Riski). Post-op G.Ö.: Lateks alerjisine latekssiz bakım, 28F batın dreni & Hgb/Hct (anastomoz kanaması), saatlik idrar (renal tromboz/iskemi), Ağrı 10/10 kontrolü, İtaki 12 (yüksek düşme riski), NG/oral kapalı ve bağırsak sesi 0/0/0/0 (ileus) takibi!',
    backKeyRuleOrNumber: 'Lateks Alerjisi · İtaki 12 Yüksek Risk · Ağrı 10/10 -> 8/10 · Bağırsak Sesi 0 (İleus Takibi)!'
  },

  // ==========================================================================
  // FİNAL HAFTALARI (12–15. HAFTA) ÖN HAZIRLIK KARTLARI (4 KART)
  // ==========================================================================
  {
    id: 'fc-pah-01',
    code: 'FC-PAH-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji & KVC',
    sourceTag: '12. Hafta Final Hazırlık (Damar Cerrahisi · PAH / ASO)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Periferik Arter Hastalığında (PAH/ASO) ABI Eşik Değerleri ve Ayak Bakımında Yasaklanan 2 Kritik Uygulama',
    frontHint: 'Normal ABI, kritik ekstremite iskemisi ve ısı/pozisyon kuralları',
    backConciseAnswer:
      'Normal ABI 0.90–1.30’dur; ABI < 0.90 PAH tanısı koydurur, ABI ≤ 0.40 kritik ekstremite iskemisidir. Ayak bakımında (1) SICAK SU TORBASI / ISITICI kesinlikle yasaktır (duyu azaldığı için yanık ve gangren riski!), (2) Bacak kalp seviyesinin ÜZERİNE kaldırılmaz (arteriyel akımı azaltır). Sigara kesinlikle bırakılmalıdır.',
    backKeyRuleOrNumber: 'ABI < 0.90 PAH · ≤ 0.40 Kritik İskemi · Sıcak Su Torbası & Elevasyon YASAK!'
  },
  {
    id: 'fc-tdp-01',
    code: 'FC-TDP-01',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: '13. Hafta Final Hazırlık (Total Diz Protezi — TDP)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Total Diz Protezi (TDP) Sonrası Diz Altı Yastık Yasağı, Hedef Açılar ve Peroneal Sinir Kontrolü',
    frontHint: 'Fleksiyon kontraktürü önleme ve düşük ayak (foot drop) taraması',
    backConciseAnswer:
      'Diz fleksiyon kontraktürünü önlemek için DİZ ALTINA ASLA YASTIK KONULMAZ (destek yalnızca ayak bileği/topuk altına konur). Hedef: 0° tam ekstansiyon ve ≥ 90–110° fleksiyon + ilk 48–72 saat 15–20 dk buz (kriyoterapi). Her nörovasküler kontrolde ayak bileği dorsifleksiyonu test edilir (yapamama = ortak peroneal sinir hasarı / düşük ayak!).',
    backKeyRuleOrNumber: 'Diz Altı Yastık YASAK! · Hedef 0° Ekstansiyon / ≥ 90° Fleksiyon · Dorsifleksiyon Kontrolü!'
  },
  {
    id: 'fc-skol-01',
    code: 'FC-SKOL-01',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: '14. Hafta Final Hazırlık (Skolyoz / Omurga Cerrahisi)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Skolyoz Cerrahisi (PSE) Cobb Açısı Sınırı, Log-Rolling Kuralı ve Superior Mezenterik Arter (SMA) Sendromu',
    frontHint: 'Cerrahi endikasyon derecesi ve post-op bol safralı kusma acili',
    backConciseAnswer:
      'Cobb açısı 20–40° arası korse (TLSO), ≥ 40–45° cerrahi (Posterior Spinal Enstrümantasyon) endikasyonudur. Post-op omurga eksenini bozmadan 2–3 kişiyle KÜTÜK ÇEVİRME (log-rolling) ve saatlik motor/duyu/sfinkter takibi yapılır. Omurga uzaması sonrası gelişen yemek sonrası bol SAFRALI KUSMA + distansiyon SMA Sendromu’dur (oral kesilir, NG takılır, sol yan/diz-göğüs pozisyonu verilir).',
    backKeyRuleOrNumber: 'Cobb ≥ 40–45° Cerrahi · Log-Rolling · Bol Safralı Kusma = SMA Sendromu!'
  },
  {
    id: 'fc-kapak-01',
    code: 'FC-KAPAK-01',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'kardiyoloji',
    categoryLabel: 'Kardiyoloji & KVC',
    sourceTag: '15. Hafta Final Hazırlık (Kalp Kapak Cerrahisi)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Mekanik Kalp Kapağı Taburculuk Altın Kuralları: Hedef INR, K Vitamini Dengesi ve Endokardit Profilaksisi',
    frontHint: 'Ömür boyu Warfarin (Coumadin) ve diş işlemleri öncesi zorunlu önlem',
    backConciseAnswer:
      'Mekanik kapak hastası ömür boyu Warfarin kullanır; hedef INR 2.5–3.5’tir. K vitamini zengini koyu yeşil yapraklı sebzeler (ıspanak, brokoli, lahana) Warfarin etkisini azaltır; miktarı sabit/kısıtlı tutulur. Diş çekimi ve invaziv işlemler öncesi İnfektif Endokardit profilaksisi (antibiyotik) ve INR ayarı için mutlaka hekim bilgilendirilmelidir.',
    backKeyRuleOrNumber: 'Hedef INR 2.5–3.5 · K Vitamini Sabit · Diş İşlemi Öncesi Endokardit Profilaksisi!'
  },

  // ==========================================================================
  // FİNAL TKP VAKA SUNUMU (HASTA M.A. · 11. HAFTA · 113 SLAYT) BİLGİ KARTLARI (3 KART)
  // ==========================================================================
  {
    id: 'fc-tkp-01',
    code: 'FC-TKP-01',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (11. Hafta TKP — Hasta M.A.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Kalça Protezinde Kanıta Dayalı Antibiyotik Profilaksisi (Badge 2022 & Turan 2015) ve DEÜ 5 Günlük NVT Takvimi',
    frontHint: 'Sefazolin kilo bazlı doz (1/2/3 g), %44/%71 CAE azalması ve Önal & Bilik 2015',
    backConciseAnswer:
      'İlk tercih Sefazolin (Cezol) kesiden 30–60 dk önce (<80 kg: 1 g, 80–120 kg: 2 g, >120 kg: 3 g İV; max 24 st; kan kaybı >1500 mL ise ek doz). <=60 dk uygulaması genel CAE’yi %44, derin CAE’yi %71, kilo bazlı doz %32 azaltır! DEÜ NVT (Önal & Bilik, 2015): 0–4 st saatte 1, 4–8 st 2 saatte 1, 8–24 st 4 saatte 1, 24–72 st 6 saatte 1, 72–108 st 12 saatte 1, 5. gün sorunsuzsa Stop!',
    backKeyRuleOrNumber: 'Sefazolin 30–60 dk Önce (80–120 kg: 2g) · Derin CAE -%71 · NVT 5. Gün Stop!'
  },
  {
    id: 'fc-tkp-02',
    code: 'FC-TKP-02',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Protokolleri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (11. Hafta TKP — Hasta M.A.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Hasta M.A. (TKP) Kritik İlaç Kuralları (Zyzapin/Abilify/Urorec/Metamizol), Topuk Bası Yarası (KD:1A) & Watson-Jones Yasağı',
    frontHint: 'Şizofreni ilaçları kesilir mi? Anterolateral yaklaşım çıkık hareketi nedir?',
    backConciseAnswer:
      'Zyzapin (Olanzapin) ve Abilify (Aripiprazol) ASLA ani kesilmez (relaps/deliryum; sedasyon, ortostatik HT, akatizi ve Cipronatin ile QT izlenir). Urorec ortostatik HT & kataraktta IFIS yapar; Metamizol hızlı İV hipotansiyon ve agranülositoz yapar! Sağ 6×8 / Sol 6×5 cm Evre 1 topuk bası yarası için baldır altına destekle topuk-yatak teması tamamen kesilir (KD: 1A). Watson-Jones (anterolateral) yaklaşımda aşırı EKSTANSİYON + DIŞ ROTASYON birlikte yasaktır!',
    backKeyRuleOrNumber: 'Antipsikotikler Ani Kesilmez · Topuk Elevasyonu (KD: 1A) · Ekstansiyon+Dış Rotasyon YASAK!'
  },
  {
    id: 'fc-tkp-03',
    code: 'FC-TKP-03',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu (11. Hafta TKP — Hasta M.A.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'TKP Yağ Embolisi Triad/Peteşi (s. 49), DVT Oranları (%40–84 vs %0.4), ERAS "1 kg = 4x Yük" & RNOH Taburculuk Kuralları',
    frontHint: 'Yağ embolisi peteşi bölgesi, DVT pik günü, merdiven sırası ve cinsel yaşam süresi',
    backConciseAnswer:
      'Yağ Embolisi (s. 49 · KD IV): Ani dispne/SpO₂ düşüşü + bilinç değişikliği/konfüzyon + göğüs/boyun/aksillada peteşi -> acil O₂ & bildirim! DVT en sık 7–14. günde görülür (profilaksisiz %40–84 -> profilaksiyle semptomatik %0.4; Homans & Pratt). ERAS: İlk 4–6 st oral alım, 1.2–1.5 g/kg/gün protein, alınan her 1 kg proteze 4 KAT yük bindirir! RNOH: Tuvaletten ASLA yürüteçten destek alarak kalkılmaz; merdiven çıkarken SAĞLAM, inerken AMELİYATLI bacak önde; ilk 2 ay arka koltuk; cinsel yaşam 3 aydan önce önerilmez!',
    backKeyRuleOrNumber: 'Yağ Embolisi: Göğüs-Boyun-Aksilla Peteşi · 1 kg = 4x Yük · Cinsel Yaşam ≥3 Ay!'
  },
  {
    id: 'fc-skol-02',
    code: 'FC-SKOL-02',
    deckType: 'komplikasyon_belirtileri',
    deckTypeLabel: 'Komplikasyon Belirtileri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu [Revizesiz Taslak] (14. Hafta Skolyoz — Hasta S.N.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Konjenital Skolyozda En Kötü Prognozlu Tip, %90 Eşlik Eden Sistemik Anomaliler ve 8–10 Yaş Füzyon Kuralı',
    frontHint: 'Yılda 14° ilerleyen anomali, tüm spinal aks MR yüzdesi ve torasik yetmezlik sınırı',
    backConciseAnswer:
      'En kötü prognoz: UNİLATERAL BAR + KONTRALATERAL HEMİVERTEBRA (yılda 14° ilerler!) > Multipl hemivertebra > Tam segmente hemivertebra (2–3°/yıl) > Kama (1–2°/yıl) > Blok vertebra (en stabil). ~%90 ek anomali bulunur: Kaburga %57,4, İntraspinal %21,8–35 (ayrık omurilik %36,4, siringomiyeli %18,2 -> TÜM SPİNAL AKS MR ŞART!), Kalp %25, Renal %20. Korse rijit KS’de sınırlıdır; uzun segment füzyon torasik yetmezliği önlemek için 8–10 YAŞINDAN ÖNCE YAPILMAZ (uzayan rod/VEPTR/Shilla kullanılır).',
    backKeyRuleOrNumber: 'Unilateral Bar + Hemivertebra (14°/yıl) · İntraspinal %21,8–35 (MR Şart!) · <8–10 Yaş Uzun Füzyon YOK!'
  },
  {
    id: 'fc-skol-03',
    code: 'FC-SKOL-03',
    deckType: 'acil_mudahale',
    deckTypeLabel: 'Acil Müdahale Protokolleri',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu [Revizesiz Taslak] (14. Hafta Skolyoz — Hasta S.N.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Hasta S.N.Ö. (12/K · T5–L4 + Ponte L1–L4 + Sağ 5–6–7 Kostoplasti): #1 Öncelik, Dren/Foley Yokluğu, Harizmi II (18p) & NVT',
    frontHint: 'AKG pO₂ 72,6, Hgb 9,6, pediatrik düşme ölçeği ve ilk 3 saat uyuşukluk seyri',
    backConciseAnswer:
      'Sağ 5–6–7 kostoplasti (plevra/hemotoraks-pnömotoraks riski) + AKG pO₂ 72,6 ↓ nedeniyle #1 hayati öncelik ETKİSİZ SOLUNUM ÖRÜNTÜSÜ RİSKİ; dren olmamasına rağmen Hgb 9,6 g/dL ↓ / Htc %27,7 ↓ nedeniyle #2 öncelik KANAMA RİSKİDİR (gizli/epidural hematom!). 12 yaş pediatrik olduğu için Harizmi II (18p >10p Yüksek Risk) kullanılır. DEÜ NVT’de 15:00–17:00 uyuşukluk/soğukluk -> 02:00 tamamen normalleşti; Foley olmadan spontan 6–7 kez/gün idrar sfinkter bütünlüğünü doğrular; 2 saatte bir 2–3 kişiyle log-rolling uygulanır.',
    backKeyRuleOrNumber: '#1 Solunum (Kostoplasti pO₂ 72,6 ↓) · Dren Yok (Hgb 9,6) · Harizmi II: 18p · NVT 02:00 Normal!'
  },
  {
    id: 'fc-skol-04',
    code: 'FC-SKOL-04',
    deckType: 'cerrahi_bakim',
    deckTypeLabel: 'Cerrahi Bakım Adımları',
    categoryId: 'ortopedi',
    categoryLabel: 'Ortopedi & Travmatoloji',
    sourceTag: 'Final Sunumu [Revizesiz Taslak] (14. Hafta Skolyoz — Hasta S.N.Ö.)',
    examPeriod: 'final',
    frontTermOrQuestion:
      'Skolyoz Cerrahisi İlaç (NSAİİ Yasağı, Granitron, Enox/SOFCOT), ERAS (Su 2024), Geç Enfeksiyon & BLT 6–12 Hafta Kuralları',
    frontHint: 'Kemik füzyonunu bozan ilaç grubu, SOFCOT PLT günü, geç enfeksiyon etkeni ve 4 dönem',
    backConciseAnswer:
      'TABURCULUKTA CERRAH ONAYI OLMADAN NSAİİ YASAKTIR (osteoblastik spinal füzyonu bozar -> psödoartroz!). Granitron 3 mg IV QT uzaması & konstipasyon yapar (S.N.Ö. -5. gün). Odent (2020) SOFCOT ≥4p: DMAH + 5–15. günlerde PLT takibi, >40 kg çorap. Su (2024) ERAS: İlk 3 gün ağrı/IL-6 ve >38,5°C ateş düşük (%14,1 vs %33,3), yatış 7 vs 8 gün. Geç (>6 ay) enfeksiyon etkeni: Cutibacterium acnes! 6–12 hf BLT (eğilme yok, >2,5–4 kg yok, dönme yok, >30–45 dk oturma yok); 2–4 hf yarı zamanlı okul, 5–7. gün ayakta ılık duş, 6. ay koşu, 12. ay tam spor.',
    backKeyRuleOrNumber: 'Taburculukta NSAİİ YASAK (Füzyon!) · SOFCOT 5–15. Gün PLT · Geç C. acnes · BLT 6–12 Hf!'
  }
];

export function getFlashcardExamPeriod(card: FlashcardItem): ExamPeriod {
  if (card.examPeriod) return card.examPeriod;
  const tag = normalizeTurkish(`${card.id} ${card.sourceTag} ${card.frontTermOrQuestion}`);
  if (
    card.id.startsWith('fc-amp-') ||
    card.id.startsWith('fc-anv-') ||
    card.id.startsWith('fc-tkp-') ||
    card.id.startsWith('fc-cocuk-') ||
    card.id.startsWith('fc-pah-') ||
    card.id.startsWith('fc-tdp-') ||
    card.id.startsWith('fc-skol-') ||
    card.id.startsWith('fc-kapak-') ||
    tag.includes('final') ||
    tag.includes('amputasyon') ||
    tag.includes('anevrizma') ||
    tag.includes('fantom')
  ) {
    return 'final';
  }
  return 'vize';
}

export interface FlashcardFilterParams {
  deckType?: FlashcardDeckType | 'all';
  categoryId?: CategoryId | 'all';
  examPeriod?: ExamPeriodFilter;
  masteryFilter?: 'all' | 'known' | 'review' | 'unseen';
  searchQuery?: string;
}

export function filterFlashcards(
  cards: FlashcardItem[],
  params: FlashcardFilterParams,
  masteryMap: Record<string, FlashcardMasteryStatus> = {}
): FlashcardItem[] {
  return cards.filter((card) => {
    if (params.deckType && params.deckType !== 'all' && card.deckType !== params.deckType) {
      return false;
    }

    if (
      params.categoryId &&
      params.categoryId !== 'all' &&
      card.categoryId !== params.categoryId
    ) {
      return false;
    }

    if (params.examPeriod && params.examPeriod !== 'all') {
      if (!matchesExamPeriod(getFlashcardExamPeriod(card), params.examPeriod)) {
        return false;
      }
    }

    if (params.masteryFilter && params.masteryFilter !== 'all') {
      const status = masteryMap[card.id];
      if (params.masteryFilter === 'known' && status !== 'known') return false;
      if (params.masteryFilter === 'review' && status !== 'review') return false;
      if (params.masteryFilter === 'unseen' && status !== undefined) return false;
    }

    if (params.searchQuery && params.searchQuery.trim().length > 0) {
      const q = normalizeTurkish(params.searchQuery.trim());
      const searchable = normalizeTurkish(
        [
          card.code,
          card.deckTypeLabel,
          card.categoryLabel,
          card.sourceTag,
          card.frontTermOrQuestion,
          card.frontHint,
          card.backConciseAnswer,
          card.backKeyRuleOrNumber
        ].join(' ')
      );
      if (!searchable.includes(q)) return false;
    }

    return true;
  });
}

export function computeFlashcardProgress(
  cards: FlashcardItem[],
  masteryMap: Record<string, FlashcardMasteryStatus>
): {
  total: number;
  knownCount: number;
  reviewCount: number;
  unseenCount: number;
  masteryPercentage: number;
} {
  let knownCount = 0;
  let reviewCount = 0;
  for (const card of cards) {
    const status = masteryMap[card.id];
    if (status === 'known') knownCount += 1;
    else if (status === 'review') reviewCount += 1;
  }
  const total = cards.length;
  const unseenCount = Math.max(0, total - knownCount - reviewCount);
  const masteryPercentage = total > 0 ? Math.round((knownCount / total) * 100) : 0;

  return {
    total,
    knownCount,
    reviewCount,
    unseenCount,
    masteryPercentage
  };
}
