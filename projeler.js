/* TÜBİTAK 2204-A 2026–2027 proje verisi.
   Özetler ve öğrenci ihtiyaç ağırlıkları, proje raporları okunarak yapay zekâ (Claude) ile hazırlanmıştır.
   req: her beceri için 0 (gerekmez) – 3 (çok önemli). */

const DIMS = [
  { k: 'yazilim', ad: 'Yazılım / Programlama', kisa: 'Yazılım' },
  { k: 'yz', ad: 'Yapay Zekâ, Görüntü ve Ses İşleme', kisa: 'YZ' },
  { k: 'elektronik', ad: 'Elektronik & Mikrodenetleyici', kisa: 'Elektronik' },
  { k: 'cad', ad: '3B Tasarım & Baskı (CAD)', kisa: '3B/CAD' },
  { k: 'mekanik', ad: 'Mekanik & Deney Düzeneği', kisa: 'Mekanik' },
  { k: 'fizik', ad: 'Fizik', kisa: 'Fizik' },
  { k: 'biyoloji', ad: 'Biyoloji · Kimya · Sağlık', kisa: 'Biyo/Kimya' },
  { k: 'veri', ad: 'Veri Analizi & İstatistik', kisa: 'Veri' },
  { k: 'saha', ad: 'Saha Çalışması & İnsan Katılımcı', kisa: 'Saha' },
  { k: 'yazim', ad: 'Literatür & Akademik Yazım', kisa: 'Yazım' },
  { k: 'arayuz', ad: 'Arayüz & Erişilebilirlik Tasarımı', kisa: 'Arayüz' },
  { k: 'sosyal', ad: 'Sosyal Bilimler (Dil, Tarih, Eğitim)', kisa: 'Sosyal' }
];

const KAT = {
  A: { ad: 'Yazılım & Yapay Zekâ', dims: ['yazilim', 'yz', 'arayuz'] },
  B: { ad: 'Donanım & Elektronik', dims: ['elektronik', 'yazilim'] },
  C: { ad: '3B Tasarım & Mekanik', dims: ['cad', 'mekanik'] },
  D: { ad: 'Fen Deneycisi (Fizik/Biyoloji/Kimya)', dims: ['fizik', 'biyoloji', 'mekanik'] },
  E: { ad: 'Veri & Ölçme-Değerlendirme', dims: ['veri', 'yazim'] },
  F: { ad: 'Sosyal Bilim & Saha Araştırmacısı', dims: ['saha', 'sosyal', 'yazim'] }
};

const ZORLUK = { 1: 'Orta', 2: 'Orta-Yüksek', 3: 'Yüksek' };

const PROJELER = [
  {
    id: 'ailab', kod: 'AI-LAB',
    ad: '3D Baskılı Deney Kiti ve Simülasyonla Öğrenen Laboratuvar Sistemi',
    alan: 'Teknolojik Tasarım', tema: 'Yapay Zekâ',
    durum: 'Rapor taslağı · deneyler planlandı', sure: '12 hafta', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Üç boyutlu yazıcıyla basılan kafes kiriş numunelerini test eden modüler bir deney kiti ile QR kodla açılan bir simülasyon laboratuvarını birleştirir. Yapay zekâ (Bayesçi optimizasyon) önceki ölçümlere bakarak bir sonraki deneyde hangi geometrinin basılıp test edileceğini önerir. Amaç, az sayıda numuneyle en yüksek yük/kütle oranına sahip tasarımı bulmaktır.',
    soru: 'Bayesçi optimizasyonla deney seçimi, aynı başlangıç verisi ve aynı deney bütçesiyle, rastgele seçim ve ızgara taramasından daha iyi kafes tasarımları bulabilir mi?',
    ozellikler: [
      '60 aday kafes geometrisi (hücre aralığı, çubuk açısı, çubuk kalınlığı) otomatik üretilir',
      'Bayesçi optimizasyon, rastgele seçim ve ızgara taraması eşit bütçeyle karşılaştırılır',
      'Her tasarım 3 bağımsız baskıyla ölçülür; toplam yaklaşık 135 fiziksel numune',
      'Yük hücresi (HX711) ile sehim sınırına kadar yükleme ölçümü',
      'QR kodla açılan web simülasyon laboratuvarı; simülasyon ve gerçek deney ayrı tutulur',
      'Yeniden üretilebilir eğitim kiti: CAD dosyaları, kılavuz, sürümlenmiş veri'
    ],
    teknoloji: ['3B yazıcı (PLA)', 'CAD', 'Arduino + HX711 yük hücresi', 'Python', 'Bayesçi optimizasyon', 'Web / QR simülasyon'],
    izin: 'Gerekmiyor (insan katılımcı yok)', izinGerekli: false,
    req: { yazilim: 3, yz: 3, elektronik: 2, cad: 3, mekanik: 2, fizik: 2, biyoloji: 0, veri: 3, saha: 0, yazim: 2, arayuz: 2, sosyal: 0 },
    roller: [
      { kat: 'A', ad: 'Algoritma & Simülasyon Geliştirici', is: 'Python ile Bayesçi optimizasyon, aday geometri üretimi, QR simülasyon sayfası ve veri kaydı.' },
      { kat: 'C', ad: '3B Tasarım & Yükleme Deneyi Sorumlusu', is: 'CAD ile kit ve numune tasarımı, 3B baskı, yük hücresi kalibrasyonu ve numunelerin test edilmesi.' }
    ],
    kisilik: ['Matematiği güçlü; olasılık ve istatistiğe meraklı', 'Sabırlı ve düzenli: çok sayıda numuneyi aynı protokolle test edebilmeli', 'Okulun 3B yazıcısına haftalarca erişebilmeli'],
    dosya: 'AI_LAB_Proje.docx'
  },
  {
    id: 'akiskan', kod: 'AKIŞKAN',
    ad: 'Şamandıra Tahrikli Kendini Temizleyen Kanal Izgarası',
    alan: 'Teknolojik Tasarım', tema: '',
    durum: 'Araştırma önerisi · prototip üretilmedi', sure: '12 hafta', sinif: '9–12. sınıf', zorluk: 2,
    ozet: 'Su seviyesi yükseldiğinde şamandıranın kaldırma kuvvetiyle hareket eden, ızgarada biriken yaprak ve atığı toplama sepetine süpüren, motorsuz ve 3B baskılı bir kanal ızgarası. Kapalı devre deney kanalında klasik sabit ızgara ve hareketi kilitlenmiş aynı prototiple karşılaştırılır.',
    soru: 'Şamandıra tahrikli ızgara, standart bir atık yüklemesinden sonra, sabit ızgaraya göre su geçirme kapasitesini ne ölçüde koruyabilir?',
    ozellikler: [
      'Temizleme hareketi için elektrik motoru yok; enerji su seviyesinden (kaldırma kuvveti) gelir',
      'Değiştirilebilir ızgara kaseti, şamandıra, sıyırıcı tarak, tahliye oluğu ve çıkarılabilir sepet',
      'Üç düzenek karşılaştırılır: hareketli, kilitli ve klasik sabit ızgara',
      'Yaprak, dal ve karışık atık yükleri; iki farklı giriş debisi',
      'Sensörler yalnızca veri kaydı için: su seviyesi, tetiklenme süresi, temizleme çevrimi',
      'Sepete giden, ızgarada kalan ve aşağı kaçan atık ayrı ayrı tartılır'
    ],
    teknoloji: ['3B yazıcı (PLA/PETG)', 'CAD', 'Deney kanalı + pompa', 'Seviye ve debi ölçümü', 'Mikrodenetleyici ile veri kaydı', 'Video analizi'],
    izin: 'Gerekmiyor', izinGerekli: false,
    req: { yazilim: 1, yz: 0, elektronik: 2, cad: 3, mekanik: 3, fizik: 3, biyoloji: 0, veri: 2, saha: 0, yazim: 2, arayuz: 0, sosyal: 0 },
    roller: [
      { kat: 'C', ad: 'Mekanizma & CAD Tasarımcısı', is: 'Izgara kaseti, şamandıra bağlantısı, sıyırıcı ve sepetin tasarımı, baskısı; kuvvet ve sızdırmazlık testleri.' },
      { kat: 'D', ad: 'Hidrolik Deney & Sensör Sorumlusu', is: 'Deney kanalı ve pompanın kurulumu, seviye/debi ölçümü, atık yüklerinin hazırlanması ve veri kaydı.' }
    ],
    kisilik: ['El becerisi yüksek, atölyede çalışmaktan keyif alan', 'Fizikte kaldırma kuvveti ve akışkanlara ilgili', 'Islak ve dağınık deney ortamında bile titizlikle ölçüm alabilen'],
    dosya: 'AKISKAN_Proje_Raporu_v1.docx'
  },
  {
    id: 'besinradar', kod: 'BesinRadarı',
    ad: 'Gıda Etiketlerini Okuyarak Sağlık Uyarıları Sunan Yapay Zekâ Destekli Asistan',
    alan: 'Yazılım', tema: 'Yapay Zekâ',
    durum: 'Geliştirme sürüyor · test seti hazırlanıyor', sure: 'Nisan – Ocak (≈10 ay)', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Telefon kamerasıyla paketli gıdaların içindekiler listesini ve besin değerleri tablosunu okur; ürünün seçilen sağlık profiline uygunluğunu “Uygun / Dikkat / Önerilmez” olarak gerekçesiyle bildirir. Kararı dil modeli değil; Türk Gıda Kodeksi, AB mevzuatı, EFSA ve WHO kaynaklarına dayanan ve uzmanca doğrulanan bir kural tablosu verir.',
    soru: 'Kararı kural motorunun verdiği, dil modelinin yalnızca OCR düzeltme ve açıklama için kullanıldığı hibrit yaklaşım, kararı doğrudan dil modeline bırakan yaklaşımdan daha güvenilir mi?',
    ozellikler: [
      '9 sağlık profili: diyabet, kalp-damar, tansiyon, obezite, çocuk, bebek, gebelik, alerji, fenilketonüri',
      'OpenCV ile ön işleme (yön düzeltme, kırpma, kontrast) + Tesseract Türkçe OCR',
      'OCR güveni düşükse görsel dil modeli (Gemini), gerekirse barkoddan Open Food Facts yedeği',
      'E-kodları ve riskli bileşen tespiti; şeker-yağ-tuz eşik karşılaştırması',
      'Kolay / orta / zor etiket test seti; ana ölçüt “yanlış güvenli” sonuç oranı',
      'Cep telefonundan kullanılabilen mobil arayüz'
    ],
    teknoloji: ['Python', 'OpenCV', 'Tesseract OCR', 'Gemini (görsel dil modeli)', 'Open Food Facts', 'Mobil arayüz (Flutter / React Native)'],
    izin: 'İnsan katılımcı yok; kural tablosu için uzman (diyetisyen / gıda mühendisi) görüşü gerekli', izinGerekli: false,
    req: { yazilim: 3, yz: 3, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 2, veri: 2, saha: 1, yazim: 2, arayuz: 2, sosyal: 0 },
    roller: [
      { kat: 'A', ad: 'OCR / YZ Uygulama Geliştirici', is: 'Görüntü ön işleme, OCR, dil modeli entegrasyonu, kural motoru ve mobil arayüzün kodlanması.' },
      { kat: 'D', ad: 'Gıda Kuralları & Test Seti Sorumlusu', is: 'Mevzuattan kural tablosunun çıkarılması, E-kod listesi, etiket fotoğraflarının toplanması ve uzmanla iletişim.' }
    ],
    kisilik: ['Kimya, biyoloji ve sağlıklı beslenmeye ilgili', 'Resmî mevzuat ve İngilizce kaynak okumaktan çekinmeyen', 'API ve hazır kütüphanelerle çalışabilen yazılımcı'],
    dosya: 'BesinRadarı_Proje_Raporu.docx'
  },
  {
    id: 'ilac', kod: 'İlaç Doğrulama',
    ad: 'Görme Engelli Bireylerde Kişisel Tedavi Planına Dayalı Güvenli İlaç Doğrulama Sistemi',
    alan: 'Yazılım', tema: 'Erişilebilir Yaşam Teknolojileri',
    durum: 'Araştırma planı · prototip geliştirilecek', sure: 'Ekim – Aralık (3 ay)', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Görme engelli kullanıcının elindeki ilaç kutusunu karekodundan (DataMatrix) tanır; kişisel tedavi planı, planlanan saat ve doz geçmişiyle karşılaştırıp sonucu sesli bildirir. Yanlış ilaç, yanlış zaman ve tekrar doz durumlarında uyarır; veri yetersizse asla “doğru” demez.',
    soru: 'Plan, zaman ve doz geçmişini birlikte değerlendiren yöntem, yalnızca ürün kimliğini eşleştiren yönteme göre tehlikeli yanlış kabul oranını ne kadar düşürür?',
    ozellikler: [
      'Kutu kimliği karekoddan (DataMatrix / GTIN) çözülür, yerel deney kataloğuyla eşleşir',
      'OCR yalnızca yardımcı veri girişinde; kritik plan alanları doğrulanmadan etkinleşmez',
      'Sesli bildirim ve ekran okuyucu (TalkBack / VoiceOver) uyumlu akış',
      'Yanlış ilaç, yanlış zaman ve tekrar doz uyarıları',
      'Sentetik senaryolarla güvenlik testi; boş ambalajlarla teknik deney',
      'Ana ölçüt: uygunsuz senaryolarda tehlikeli yanlış kabul oranı'
    ],
    teknoloji: ['Mobil uygulama (Flutter vb.)', 'DataMatrix / barkod okuma', 'OCR', 'Metinden sese (TTS)', 'Yerel veri katmanı'],
    izin: 'Görme engelli kullanıcılarla değerlendirme için izin ve gönüllü onamı gerekli; teknik deneyler izinsiz yapılabilir', izinGerekli: true,
    req: { yazilim: 3, yz: 1, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 1, veri: 2, saha: 2, yazim: 2, arayuz: 3, sosyal: 1 },
    roller: [
      { kat: 'A', ad: 'Erişilebilir Mobil Uygulama Geliştirici', is: 'Karekod okuma, tedavi planı veri modeli, uyarı mantığı, sesli geri bildirim ve ekran okuyucu uyumu.' },
      { kat: 'F', ad: 'Senaryo & Erişilebilirlik Test Sorumlusu', is: 'Sentetik test senaryoları, ekran okuyucuyla test, görme engelliler kurumu/derneğiyle iletişim ve izin süreci.' }
    ],
    kisilik: ['Empati kurabilen; engelli bireylerle saygılı iletişim kurabilen', 'Güvenlik odaklı, hata senaryolarını düşünebilen dikkatli öğrenci', 'Mobil uygulama geliştirmeye hevesli yazılımcı'],
    dosya: 'Ilac_Dogrulama_Rapor_v1.docx'
  },
  {
    id: 'izge', kod: 'İZGE',
    ad: '3D Baskılı Düşük Maliyetli Görünür Bölge Spektrometresi',
    alan: 'Fizik', tema: 'STEAM',
    durum: 'Deney planı hazır', sure: '10 hafta', sinif: '11–12. sınıf (dalga optiği bilgisi avantaj)', zorluk: 2,
    ozet: 'Görünür ışığı dalga boylarına ayıran, 3B baskıyla üretilen ve web kamerasıyla ölçüm yapan modüler bir spektrometre. Yarık genişliği, yarık-ızgara mesafesi, kamera açısı ve ızgara-kamera mesafesinin spektral çözünürlüğe etkisi kontrollü deneylerle incelenir.',
    soru: '3B baskılı bir spektrometrede optik geometri değiştirildiğinde, dar bir referans çizgisinin (546,07 nm) ölçülen genişliği nasıl değişir?',
    ozellikler: [
      'Değiştirilebilir yarık kaseti, karanlık gövde, kolimatör mercek, geçirgen kırınım ızgarası',
      'Ayarlanabilir kamera yuvası (Logitech C920)',
      'Python yazılımı görüntüyü kalibre edilmiş dalga boyu eksenine çevirir',
      'Atomik ışık çizgileriyle kalibrasyon; ana ölçüt FWHM (yarı maksimumda tam genişlik)',
      'Yaklaşık 110 bağımsız kurulumla deney (45 + 45 + 20)',
      'Düşük maliyet iddiası kalem kalem maliyet kaydıyla desteklenir'
    ],
    teknoloji: ['3B yazıcı', 'CAD', 'Web kamerası (C920)', 'Kırınım ızgarası + mercek', 'Python (NumPy, görüntü analizi)', 'Referans ışık kaynakları'],
    izin: 'Gerekmiyor', izinGerekli: false,
    req: { yazilim: 2, yz: 0, elektronik: 1, cad: 2, mekanik: 2, fizik: 3, biyoloji: 0, veri: 3, saha: 0, yazim: 2, arayuz: 0, sosyal: 0 },
    roller: [
      { kat: 'D', ad: 'Optik Düzenek & Ölçüm Sorumlusu', is: 'Parça baskısı ve montaj, yarık ölçümleri, ışık kaynaklarıyla kalibrasyon ve bağımsız kurulumların yürütülmesi.' },
      { kat: 'A', ad: 'Spektrum Analiz Yazılımcısı', is: 'Python ile kamera görüntüsünden spektrum çıkarma, dalga boyu kalibrasyonu, FWHM hesabı ve grafikler.' }
    ],
    kisilik: ['Işık ve kırınım konusuna meraklı, sayısal yönü güçlü', 'Hassas ölçüme sabırlı; aynı kurulumu tekrar tekrar yapabilen', 'Temel Python bilen ya da öğrenmeye istekli'],
    dosya: 'IZGE_Proje.docx'
  },
  {
    id: 'kokiz', kod: 'KÖKİZ',
    ad: 'Genç Çay Bitkilerinde Nem Değişimine Bağlı Kök Gelişimini İzleme Sistemi',
    alan: 'Teknolojik Tasarım', tema: 'Tarım ve Hayvancılık Teknolojileri',
    durum: 'Deney planı hazır', sure: '12 hafta (bitki gelişimine göre uzayabilir)', sinif: '9–12. sınıf', zorluk: 2,
    ozet: 'Şeffaf gözlem pencereli, ışık geçirmez 3B baskılı kasetlerde yetiştirilen genç çay bitkilerinin köklerini Raspberry Pi kamerasıyla düzenli fotoğraflayan; görünür kök uzunluğu, dallanma ve yönelimi ölçen modüler sistem. Önce ölçüm doğruluğu elle işaretlemeyle doğrulanır, sonra üç nem düzeyinin kök gelişimine etkisi incelenir.',
    soru: 'Farklı yetiştirme ortamı nemleri genç çay bitkilerinin görünür kök uzunluğu, dallanması ve yönelimini nasıl etkiler ve bu ölçümler otomatik olarak doğru alınabilir mi?',
    ozellikler: [
      'Yeniden kullanılabilir kaset, değiştirilebilir şeffaf pencere, ışık geçirmez kapak',
      'Raspberry Pi görüntüleme birimi: bitki kimliği ve zaman damgalı görüntü arşivi',
      'Milimetre ölçeğinde kalibrasyon; otomatik ve elle düzeltilmiş ölçümler ayrı tutulur',
      'Üç nem düzeyine rastgele atanan bitkiler; her kasette tek bitki',
      'Günlük tartımla su kaybı takibi (gravimetrik kontrol)',
      'Cihaz doğruluğu ve biyolojik etki ayrı ayrı değerlendirilir'
    ],
    teknoloji: ['Raspberry Pi + kamera', '3B yazıcı', 'Görüntü işleme (Python)', 'Nem sensörü + hassas terazi', 'Çay fidanları'],
    izin: 'Gerekmiyor', izinGerekli: false,
    req: { yazilim: 2, yz: 2, elektronik: 2, cad: 2, mekanik: 1, fizik: 0, biyoloji: 3, veri: 2, saha: 1, yazim: 2, arayuz: 0, sosyal: 0 },
    roller: [
      { kat: 'D', ad: 'Bitki Yetiştirme & Deney Sorumlusu', is: 'Çay fidanlarının bakımı, nem gruplarının uygulanması, günlük tartım ve sulama kaydı, elle kök işaretleme.' },
      { kat: 'B', ad: 'Raspberry Pi Görüntüleme & Analiz', is: 'Kamera düzeneği, otomatik çekim, görüntü kalibrasyonu ve kök ölçüm yazılımı.' }
    ],
    kisilik: ['Biyolojiye ve tarıma ilgili (çay yetiştiren bir aileden gelmesi büyük avantaj)', 'Haftalarca her gün düzenli kayıt tutabilecek kadar sorumluluk sahibi', 'Raspberry Pi ve Python öğrenmeye açık'],
    dosya: 'KOKIZ_Proje_Raporu_v1.docx'
  },
  {
    id: 'korpe', kod: 'KÖRPE',
    ad: 'Çok Boyutlu Öğrenci Profiliyle Kariyer Rehberliği İçin Karar Destek Sistemi',
    alan: 'Yazılım', tema: 'Yapay Zekâ',
    durum: '82 öğrenciden başlangıç verisi var · izinli pilot bekleniyor', sure: 'İzin sürecine bağlı', sinif: '10–12. sınıf', zorluk: 2,
    ozet: 'Lise öğrencisinin ilgi alanı, öz-bildirimli becerileri, akademik eğilimi ve kariyer hedefini tek bir açıklanabilir profil sayfasında birleştiren web tabanlı karar destek sistemi. Meslek kararını yapay zekâya bırakmaz; öğrenci, veli ve rehber öğretmen görüşmesine hazırlık için gerekçeli bir öneri taslağı üretir.',
    soru: 'Açıklanabilir çoklu profil raporu, öğrencilerin kariyer hedefi netliğini ve raporun yararlılık algısını nasıl etkiler?',
    ozellikler: [
      'İlgi, beceri, ders eğilimi ve hedef girdileri açıklanabilir başlıklar altında',
      'Önerinin dayandığı girdiler görünür; çıktı karar değil, görüşme desteği',
      '82 lise öğrencisinden betimsel başlangıç verisi mevcut',
      'İzinli, eşleştirilmiş katılımcı koduyla ön test – son test deseni',
      'Farklı öğrenci gruplarında öneri dağılımı izlenerek önyargı denetimi'
    ],
    teknoloji: ['Web uygulaması', 'Öneri / puanlama algoritması', 'Anket ve ölçekler', 'İstatistik (eşleştirilmiş test)'],
    izin: 'MEB araştırma uygulama izni + veli onamı + öğrenci gönüllülüğü gerekli', izinGerekli: true,
    req: { yazilim: 3, yz: 2, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 0, veri: 3, saha: 3, yazim: 2, arayuz: 2, sosyal: 2 },
    roller: [
      { kat: 'A', ad: 'Web & Öneri Motoru Geliştirici', is: 'Profil formları, açıklanabilir öneri algoritması, rapor sayfası ve önyargı denetim kaydı.' },
      { kat: 'E', ad: 'Ölçek, Anket & İstatistik Sorumlusu', is: 'Ölçek seçimi, ön test – son test uygulaması, kodlama, istatistiksel analiz ve rehberlik servisiyle iş birliği.' }
    ],
    kisilik: ['Psikoloji, rehberlik ve insan davranışına ilgili', 'Akranlarıyla rahat iletişim kurabilen; anket uygulayabilen', 'Kişisel verilerin gizliliğine özen gösteren'],
    not: 'Drive’daki dosya yalnızca ilk çalışma taslağı; tam 2026–2027 raporu yerel klasördeki 02_KORPE içinde.',
    dosya: 'KORPE_Ilk_Calisma_v1.docx'
  },
  {
    id: 'kutuphane', kod: 'KÜTÜPHANE GÖZ',
    ad: 'Kitap Sırtı Görüntüleriyle Çevrimdışı Envanter ve Yanlış Raf Denetimi',
    alan: 'Yazılım', tema: 'Yapay Zekâ',
    durum: 'Araştırma ve prototip planı', sure: '10 hafta', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Kitaplara RFID etiketi eklemeden; mevcut barkodları, kitap sırtındaki yazıları (OCR) ve görsel benzerliği birleştirerek rafları tarayan, internetsiz çalışan bir envanter denetim sistemi. Kamera, 3B baskı parçalı motorlu bir ray üzerinde rafı tarar; yanlış raftaki ve eksik kitaplar raporlanır, emin olunamayan durumlarda görevliye sorulur.',
    soru: 'Kitap sırtı metni ve görsel özellikleri barkoda eklemek, yanlış raf tespitini ve envanter kontrolünü ne ölçüde iyileştirir?',
    ozellikler: [
      '80–100 cm lineer ray üzerinde adım motorlu USB kamera arabası',
      'Kitap sırtı ayrıştırma + barkod + Tesseract OCR + görsel eşleştirme',
      'Yerel katalog (SQLite) ile eşleştirme; tamamen çevrimdışı',
      'Belirsiz durumlarda kesin karar yerine “görevli incelemesi” isteği',
      '400 kitaplık deney havuzu (80 geliştirme + 320 test)',
      'Elle sayım ve yalnız-barkod yöntemiyle süre ve doğruluk karşılaştırması'
    ],
    teknoloji: ['Python', 'OpenCV', 'Tesseract OCR', 'Barkod okuma', 'SQLite', 'Adım motoru + mikrodenetleyici', '3B yazıcı'],
    izin: 'Kütüphane / okul yönetiminden kurum izni gerekli (insan katılımcı yok)', izinGerekli: false,
    req: { yazilim: 3, yz: 3, elektronik: 2, cad: 2, mekanik: 2, fizik: 0, biyoloji: 0, veri: 2, saha: 1, yazim: 2, arayuz: 1, sosyal: 0 },
    roller: [
      { kat: 'A', ad: 'Görüntü Tanıma (OCR/Barkod) Yazılımcısı', is: 'Kitap sırtı ayrıştırma, OCR, görsel eşleştirme, katalog eşleştirme ve sonuç paneli.' },
      { kat: 'B', ad: 'Motorlu Ray & Kamera Donanımı', is: 'Adım motoru, mikrodenetleyici, sınır anahtarları, LED aydınlatma ve 3B baskı taşıyıcı parçaları.' }
    ],
    kisilik: ['Kitap ve kütüphane ortamını seven, düzenli', 'Görüntü işleme ve yapay zekâya meraklı yazılımcı', 'Arduino ile motor sürmeyi bilen ya da öğrenmek isteyen'],
    dosya: 'KUTUPHANE_GOZ_Proje.docx'
  },
  {
    id: 'milliscope', kod: 'MİLLÎ-SCOPE',
    ad: 'Mikroskop Kamera Adaptörlerinin Görüntü Kalitesi ve Stoma Sayımına Etkisi',
    alan: 'Teknolojik Tasarım', tema: '',
    durum: 'Deney planı hazır · prototip yok', sure: '14 hafta', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Okul mikroskoplarına zarar vermeden takılan üç farklı 3B baskılı kamera adaptörü (sabit, ayarlanabilir, ışık siperli) geliştirilir. Adaptör tasarımının görüntü kalitesine ve yapay zekâ ile bitki stoması sayımının doğruluğuna etkisi karşılaştırılır.',
    soru: 'Aynı mikroskop, kamera, örnek ve yapay zekâ modeliyle adaptör geometrisini değiştirmek, görüntü kalitesini ve stoma sayım hatasını nasıl etkiler?',
    ozellikler: [
      'Üç adaptör: A sabit gövde, B merkezleme ve uzaklık ayarlı, C ayarlı + ışık siperli',
      'Kalibrasyon hedefleriyle keskinlik, bozulma, ışık homojenliği ve görüş alanı ölçümü',
      'Yeniden takma kararlılığı testi',
      'Aynı yaprak preparatı üç adaptörle görüntülenir',
      'Sabitlenmiş nesne algılama modeliyle stoma sayımı; bağımsız insan sayımıyla karşılaştırma',
      'Farklı mikroskop modellerine uyarlanabilir bağlantı'
    ],
    teknoloji: ['3B yazıcı (PLA/PETG)', 'CAD', 'Raspberry Pi kamera', 'Nesne algılama modeli (YZ)', 'Görüntü kalite metrikleri', 'Bitki preparatı'],
    izin: 'Gerekmiyor', izinGerekli: false,
    req: { yazilim: 2, yz: 3, elektronik: 1, cad: 3, mekanik: 2, fizik: 2, biyoloji: 2, veri: 2, saha: 0, yazim: 2, arayuz: 0, sosyal: 0 },
    roller: [
      { kat: 'C', ad: 'Adaptör Tasarımı & Mikroskopi', is: 'Üç adaptörün CAD tasarımı ve baskısı, mikroskop ölçümleri, preparat hazırlama ve görüntü çekimi.' },
      { kat: 'A', ad: 'Stoma Sayım Modeli (YZ) Geliştirici', is: 'Görüntü etiketleme, nesne algılama modelinin eğitimi ve sabitlenmesi, kalite metrikleri ve hata analizi.' }
    ],
    kisilik: ['Biyoloji laboratuvarında mikroskop kullanmayı seven', 'Detaycı: yüzlerce stomayı elle etiketleyebilecek sabırda', 'Yapay zekâ model eğitimi (Python) öğrenmeye istekli'],
    dosya: 'MILLI_SCOPE_Proje_Raporu_v1.docx'
  },
  {
    id: 'routex', kod: 'ROUTE-X',
    ad: 'Tarihî Yolların Topoğrafya ve Arşiv Verileriyle Modellenmesi ve Sanal Gerçeklikte İncelenmesi',
    alan: 'Coğrafya', tema: 'Kültürel Miras',
    durum: 'Araştırma ve prototip taslağı', sure: '12 hafta', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Maçka–Zigana–Torul tarihî yol kesiminin 1856 tarihli kış yolu anlatısına odaklanır. Sayısal yükseklik verisinden eğim ve hareket maliyeti hesaplanır; yalnız mesafe, arazi maliyeti ve arazi + belge kanıtı kullanan üç güzergâh modeli bağımsız tarihî kayıtlarla karşılaştırılır. Sonuçlar Meta Quest 2’de, kaynak kartlarıyla birlikte üç boyutlu incelenir.',
    soru: 'Arazi koşullarını ve belge kanıtlarını kullanan güzergâh modelleri, yalnızca mesafeye dayalı modele göre tarihî kayıtlarla daha iyi örtüşür mü?',
    ozellikler: [
      'Copernicus yükseklik verisiyle eğim ve yönlü hareket maliyeti',
      'Üç model karşılaştırması: M0 mesafe, M1 arazi, M2 arazi + belge',
      'Tarihî kaynaklar geliştirme ve bağımsız değerlendirme için ayrılır',
      'Konaklama yerleri, geçitler ve kontrol bölgelerine uzaklıkla başarı ölçümü',
      'Tarih ve konum belirsizliği ile duyarlılık analizi',
      'WebXR sahnesi: Meta Quest 2’de kaynak gösteren VR inceleme'
    ],
    teknoloji: ['QGIS', 'Copernicus DEM', 'Python (mekânsal analiz)', 'WebXR / Meta Quest 2', 'Arşiv ve seyahatname kaynakları'],
    izin: 'Gerekmiyor (arşiv ve açık veri)', izinGerekli: false,
    req: { yazilim: 2, yz: 0, elektronik: 0, cad: 1, mekanik: 0, fizik: 0, biyoloji: 0, veri: 2, saha: 1, yazim: 3, arayuz: 2, sosyal: 3 },
    roller: [
      { kat: 'F', ad: 'Tarih & Arşiv Araştırmacısı', is: 'Kaynakların bulunması, tarih ve konum güvenilirliğinin değerlendirilmesi, kanıt matrisi ve saha doğrulaması.' },
      { kat: 'A', ad: 'CBS Analizi & WebXR Geliştirici', is: 'QGIS/Python ile maliyet yüzeyi ve güzergâh hesabı, haritalar ve Meta Quest 2 için WebXR sahnesi.' }
    ],
    kisilik: ['Tarih ve coğrafyayı seven; Trabzon–Gümüşhane yöresini tanıyan', 'Eski metin okumaya sabırlı (Osmanlıca ilgisi büyük artı)', 'Harita, 3B ve VR teknolojilerine meraklı'],
    dosya: 'ROUTE_X_Proje.docx'
  },
  {
    id: 'sesigor', kod: 'SESİGÖR',
    ad: 'İşitme Engelli Bireyler İçin Videolarda Konuşma ve Ses Olaylarını Görselleştiren Chrome Eklentisi',
    alan: 'Yazılım', tema: 'Engelsiz Yaşam Teknolojileri',
    durum: 'Araştırma planı · prototip geliştirilecek', sure: '12 hafta', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'Tarayıcı sekmesindeki videonun sesini işleyerek Türkçe konuşmaları altyazıya; kapı zili, alarm, alkış ve gülme gibi sesleri zamanlı yazılı etiketlere dönüştüren bir Chrome eklentisi. Konuşma altyazısına ses olayı etiketi eklemenin işitme engelli izleyicinin anlamasına katkısı ölçülür.',
    soru: 'Konuşma altyazısına eklenen ses olayı etiketleri, yalnız konuşma altyazısına göre videodaki işitsel olayların anlaşılmasını artırır mı?',
    ozellikler: [
      'Manifest V3 mimarisinde sekme sesi yakalama; dosya yükleme veya video indirme yok',
      'Cihaz üzerinde Türkçe konuşma tanıma (Whisper türü model)',
      'Ses olayı sınıflandırma (YAMNet / TensorFlow)',
      'Yazı boyutu ve görünümü ayarlanabilir erişilebilir arayüz',
      'Kelime hata oranı, olay algılama başarısı ve gecikme ölçümü',
      'Gönüllü yetişkin katılımcılarla dengeli pilot karşılaştırma'
    ],
    teknoloji: ['JavaScript', 'Chrome Extension (Manifest V3)', 'Whisper (konuşma tanıma)', 'YAMNet / TensorFlow.js', 'Web Audio API'],
    izin: 'Gönüllü kullanıcı pilotu için izin ve onam gerekli (yetişkin katılımcılar)', izinGerekli: true,
    req: { yazilim: 3, yz: 3, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 0, veri: 2, saha: 2, yazim: 2, arayuz: 3, sosyal: 1 },
    roller: [
      { kat: 'A', ad: 'Chrome Eklentisi & Ses Modeli Geliştirici', is: 'Sekme sesi yakalama, yerel konuşma tanıma ve ses olayı modüllerinin entegrasyonu, altyazı arayüzü.' },
      { kat: 'F', ad: 'Video Veri Seti & Kullanıcı Pilotu Sorumlusu', is: 'Test videoları ve referans işaretleme, işitme engelliler derneğiyle iletişim, anlama soruları ve pilot uygulama.' }
    ],
    kisilik: ['JavaScript ve web teknolojilerinde deneyimli', 'İşaret diline ve işitme engellilere ilgili, empati sahibi', 'Video ve ses verisini sabırla etiketleyebilen'],
    dosya: 'SESIGOR_Proje.docx'
  },
  {
    id: 'sesizi', kod: 'SESİZİ',
    ad: 'Sesten Anlama Etkileşimli Okuma Yazma Yolculuğu',
    alan: 'Türk Dili ve Edebiyatı', tema: '',
    durum: '10 öğrenciyle pilot yapılmış · ham veri ve izin belgeleri eksik', sure: 'Aşamalı (veri tamamlama + analiz)', sinif: '9–12. sınıf', zorluk: 1,
    ozet: 'İlk okuma yazma sürecinde harfi tanıma, sesi dinleme, harf seçme, rehberli çizim, bağımsız yazma, hece-kelime oluşturma ve kısa cümle anlama etkinliklerini aşamalı olarak sunan dijital uygulama. 10 öğrencilik pilot yapılmış; bireysel puanlar ve izin belgeleri henüz rapora eklenmemiş.',
    soru: 'SESİZİ ile yapılan aşamalı dijital etkinlikler sırasında ve sonrasında öğrencilerin ses-harf eşleştirme, bağımsız harf yazma ve başlangıç okuma becerileri nasıl değişir?',
    ozellikler: [
      'Ses → harf → çizim → bağımsız yazma → hece/kelime → anlam aşamaları',
      'Rehberli çizimden bağımsız yazmaya kademeli geçiş',
      'Uygulama içi başarı ile kâğıt üzerindeki beceri ayrı ölçülür',
      'Ön test – son test ve öğretmen gözlemi',
      '10 öğrenciyle pilot uygulama yapılmış (veriler tamamlanmalı)'
    ],
    teknoloji: ['Dokunmatik ekranlı dijital uygulama (tablet / akıllı tahta)', 'Ses kayıtları', 'Ölçme araçları ve rubrik'],
    izin: 'MEB araştırma izni + veli onamı gerekli; pilot verileri ve izin belgeleri eklenmeli', izinGerekli: true,
    req: { yazilim: 1, yz: 0, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 0, veri: 2, saha: 3, yazim: 3, arayuz: 2, sosyal: 3 },
    roller: [
      { kat: 'F', ad: 'Dil & İlk Okuma Yazma Araştırmacısı', is: 'Etkinlik içeriklerinin dil açısından kontrolü, literatür, ilkokul öğretmeniyle iş birliği ve gözlem.' },
      { kat: 'E', ad: 'Ölçme-Değerlendirme & Veri Sorumlusu', is: 'Ön test – son test formları, rubrik, bireysel puanların kodlanması ve analiz.' }
    ],
    kisilik: ['Türkçe ve edebiyata ilgili, yazım becerisi güçlü', 'Küçük çocuklarla sabırlı ve sevecen iletişim kurabilen', 'Öğretmenlik veya eğitim alanını düşünen öğrenci için ideal'],
    not: '“Ekranı Okumaya Dönüştür” ile konu olarak çok yakın: ikisiyle aynı dönemde ayrı başvuru yapmak benzerlik riski taşır.',
    dosya: 'SESIZI_Proje_Raporu_v1.docx'
  },
  {
    id: 'structsense', kod: 'STRUCT-SENSE',
    ad: '3D Baskılı Kirişlerde Kusur Düzeyinin Titreşim Verileriyle Belirlenmesi',
    alan: 'Fizik', tema: 'Doğal Afetler ve Afet Yönetimi',
    durum: 'Deney planı hazır', sure: '10 hafta', sinif: '11–12. sınıf', zorluk: 3,
    ozet: '3B baskılı PLA kirişlerde %0, %10, %20 ve %30 yerel kesit kaybı oluşturulur; kontrollü darbeyle titreştirilen kirişlerin ivmeölçer verisinden frekans ve spektral özellikler çıkarılır. Kusur düzeyi; tek frekanslı basit yöntem, destek vektör makinesi ve rastgele ormanla sınıflandırılır. Sonuç bir yapısal sağlık izleme prototipidir.',
    soru: 'Yerel kesit kaybı arttıkça serbest titreşim frekansları nasıl değişir ve bu özellikler bağımsız kirişlerde dört kusur düzeyini ayırt edebilir mi?',
    ozellikler: [
      '4 grup × 12 = 48 bağımsız kiriş; her biri 3 montaj × 5 darbe ile ölçülür',
      'ADXL345 ivmeölçer, SPI destekli mikrodenetleyici, FIFO ile düzenli örnekleme',
      'FFT ile frekans ve spektral özellik çıkarımı',
      '32 kiriş model geliştirme; 16 yeni baskı kiriş kilitli son testte',
      'Basit eşik yöntemi, SVM ve rastgele orman (scikit-learn) karşılaştırması',
      'Ek kütle ve bağlantı değişimi deneyleriyle yanıltıcı etkenlerin incelenmesi'
    ],
    teknoloji: ['3B yazıcı (PLA)', 'ADXL345 ivmeölçer', 'Arduino / ESP32 (SPI)', 'Python (NumPy, FFT)', 'scikit-learn'],
    izin: 'Gerekmiyor', izinGerekli: false,
    req: { yazilim: 2, yz: 3, elektronik: 3, cad: 2, mekanik: 2, fizik: 3, biyoloji: 0, veri: 3, saha: 0, yazim: 2, arayuz: 0, sosyal: 0 },
    roller: [
      { kat: 'B', ad: 'İvmeölçer & Deney Düzeneği Sorumlusu', is: 'Sensör–mikrodenetleyici bağlantısı, örnekleme yazılımı, kiriş baskısı, sabitleme düzeneği ve darbe deneyleri.' },
      { kat: 'A', ad: 'Sinyal İşleme & Makine Öğrenmesi', is: 'FFT ile özellik çıkarımı, eğitim/test ayrımı, SVM ve rastgele orman modelleri, sonuç grafikleri.' }
    ],
    kisilik: ['Titreşim ve dalgalar konusunu seven, matematiği güçlü', 'Elektronik devre kurmaktan çekinmeyen', 'Deprem ve afet konusuna duyarlı'],
    dosya: 'STRUCT_SENSE_Proje.docx'
  },
  {
    id: 'verikoza', kod: 'VERİKOZA',
    ad: 'Yerel Yapay Zekâ ile Kaynak İzlenebilir Belge ve Tablo Analizi',
    alan: 'Yazılım', tema: 'Yapay Zekâ',
    durum: 'VeriKüp prototipi var · geliştirme planı', sure: '8 hafta', sinif: '10–12. sınıf', zorluk: 3,
    ozet: 'İnternetin sınırlı olduğu ortamlarda Türkçe PDF belgelerinden soru-cevap yapan yerel yapay zekâ sistemi. Belge, sayfa bilgisi korunarak parçalara ayrılır; soruyla ilgili parçalar seçilir ve yanıtın dayandığı kaynak gösterilir. Tablo hesapları dil modeline değil yazılım kurallarına yaptırılır.',
    soru: 'Belgenin ilk 2.000 karakteri yerine soruyla ilgili parçaları seçmek ve kaynak gösterme koşulu eklemek, Türkçe belge sorularında doğru ve kaynakla desteklenmiş yanıt oranını nasıl etkiler?',
    ozellikler: [
      'Tamamen yerel çalışan dil modeli (Ollama: Qwen / Llama 3 / Gemma)',
      'Sayfa bilgisi korunarak parçalama ve ilgili parça seçimi (RAG)',
      'Her yanıtta kaynak sayfa gösterimi; kanıt yoksa yanıt vermeme',
      'Toplam, ortalama ve değişim gibi tablo hesapları kural tabanlı',
      'Doğruluk, kaynak eşleşmesi, işlem süresi ve bellek ölçümü',
      'Sesli okuma (TTS) ve rapor dışa aktarma'
    ],
    teknoloji: ['Python', 'Ollama (yerel LLM)', 'RAG / metin parçalama', 'PDF işleme', 'TTS'],
    izin: 'Gerekmiyor', izinGerekli: false,
    req: { yazilim: 3, yz: 3, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 0, veri: 3, saha: 0, yazim: 2, arayuz: 1, sosyal: 0 },
    roller: [
      { kat: 'A', ad: 'Yerel YZ (RAG) Geliştirici', is: 'Parçalama, ilgili parça seçimi, Ollama entegrasyonu, kaynak gösterme ve tablo hesap modülü.' },
      { kat: 'E', ad: 'Soru Seti & Doğruluk Değerlendirme Sorumlusu', is: 'Türkçe belgelerden cevap anahtarlı soru seti, belgede olmayan sorular, yanıtların puanlanması ve analiz.' }
    ],
    kisilik: ['Güçlü bir bilgisayara (yerel model için) erişimi olan', 'Okuduğunu anlama ve Türkçe ifade becerisi yüksek', 'Yapay zekâ ve dil modellerine meraklı'],
    not: 'Yerel klasördeki 05_VeriKup projesinin devamı niteliğinde.',
    dosya: 'VERIKOZA_Proje_Raporu_v1.docx'
  },
  {
    id: 'ekranokuma', kod: 'Ekranı Okumaya Dönüştür',
    ad: 'İlk Okuma Yazma İçin Etkileşimli Öğrenme Sistemi',
    alan: 'Türk Dili ve Edebiyatı', tema: 'Eğitim Teknolojileri',
    durum: 'Prototip geliştirildi · MEB izni ve pilot bekleniyor', sure: 'İzin sürecine bağlı', sinif: '9–12. sınıf', zorluk: 2,
    ozet: 'İlkokul öğrencilerinin ilk okuma yazma sürecini harf-ses ilişkisi, harf biçimi, hece-kelime oluşturma ve kısa anlama görevleriyle aşamalı olarak destekleyen etkileşimli öğrenme prototipi. Amaç ekran süresini artırmak değil; öğretmen gözetiminde kısa, hedefli ve etkin katılımlı oturumlar sunmaktır.',
    soru: 'Aşamalı etkileşimli dijital öğrenme prototipi, izinli pilotta öğrencilerin temel okuryazarlık görev puanları ve kullanım deneyimiyle nasıl ilişkilidir?',
    ozellikler: [
      'Harf-ses, çizim-yazım, hece-kelime ve kısa anlama görevleri tek akışta',
      'Öğretmenin tekrar gereken basamağı görebildiği kısa görev kayıtları',
      'Ön test – son test, harf biçimi rubriği, öğretmen gözlem formu, kısa öğrenci görüşü',
      'Erişilebilirlik kontrolü: kontrast, okunabilirlik, dokunmatik kullanım',
      'Kişisel veri toplanmaz; kod anahtarı veri dosyasından ayrı tutulur',
      'Başvuru dosyası hazır: MEB izin metni taslağı ve kanıt kontrol listesi'
    ],
    teknoloji: ['Etkileşimli web / tablet uygulaması', 'Dokunmatik çizim', 'Ses kayıtları', 'Rubrik ve gözlem formları'],
    izin: 'MEB araştırma uygulama izni + veli onamı + öğrenci gönüllülüğü gerekli (taslak metin hazır)', izinGerekli: true,
    req: { yazilim: 2, yz: 0, elektronik: 0, cad: 0, mekanik: 0, fizik: 0, biyoloji: 0, veri: 2, saha: 3, yazim: 3, arayuz: 3, sosyal: 3 },
    roller: [
      { kat: 'F', ad: 'Eğitim İçeriği & Pedagoji Sorumlusu', is: 'Görev içerikleri, ilkokul öğretmeniyle iş birliği, izin ve onam süreci, ön test – son test uygulaması ve gözlem.' },
      { kat: 'A', ad: 'Etkileşimli Arayüz Geliştirici', is: 'Çocuk dostu arayüz, dokunmatik çizim, görev kayıtları ve öğretmen paneli.' }
    ],
    kisilik: ['Çocuklarla çalışmayı seven, sabırlı', 'Türkçe dil bilgisi ve yazımı güçlü', 'Basit web uygulaması geliştirebilen ya da hazır araçlarla prototip yapabilen'],
    not: 'SESİZİ ile çok benzer. Önceki metindeki “100 öğrenci” ifadesi ham veri olmadığı için raporda sonuç olarak kullanılmamış.',
    dosya: '06_Ekrani_Okumaya_Donustur (3 belge)'
  }
];
