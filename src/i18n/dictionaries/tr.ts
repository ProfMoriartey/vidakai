import type { Dictionary } from "./en";

// Turkish. Visitors are addressed formally (siz). Same shape as en.ts; see the notes there.
export const tr: Dictionary = {
  meta: {
    title: "Web siteniz, kurulumundan bakımına",
    description:
      "İşletmeler, kuruluşlar ve kişiler için web hizmeti: web sitenizin tasarımı, geliştirilmesi, barındırılması ve bakımı, alan adından son güncellemeye kadar.",
    workDescription: "{name} tarafından tasarlanıp geliştirilen web siteleri ve web uygulamaları.",
    ogAlt: "Vidakai Studio: web sitenizin kurulumu, barındırması ve bakımı",
    ogTitle: "Web sitenizin kurulumu, barındırması ve bakımı",
    ogTagline: "Tasarım · Barındırma · Alan adı · Bakım",
  },
  common: {
    skip: "İçeriğe geç",
    homeLabel: "{name}, ana sayfa",
    newTab: " (yeni sekmede açılır)",
    language: "Dil",
  },
  nav: {
    main: "Ana menü",
    services: "Hizmetler",
    work: "Projeler",
    process: "Süreç",
    about: "Hakkında",
    contact: "İletişim",
    menu: "Menü",
    close: "Kapat",
  },
  steps: [
    {
      title: "Görüşme",
      duration: "1. gün",
      body: "Her şey işletmeniz, müşterileriniz ve sitenin ne yapması gerektiği üzerine bir sohbetle başlar. Logonuzu, fotoğraflarınızı ve metinlerinizi gönderirsiniz ya da metinleri yazmak için destek alırsınız.",
    },
    {
      title: "Geliştirme",
      duration: "2–6. gün",
      body: "Site, işletme türünüze uygun bir stüdyo tasarımından ya da boş bir sayfadan başlar. Önce sayfaları görür, sonra biten siteyi size özel bir bağlantı üzerinden incelersiniz.",
    },
    {
      title: "Yayın",
      duration: "7. gün",
      body: "Site, barındırması ve SSL sertifikası hazır olarak kendi alan adınızda yayına girer.",
    },
    {
      title: "Bakım",
      duration: "Sonrasında hep",
      body: "Alan adı yenilenir, sertifika geçerli kalır, güncellemeler yapılır, sorunlar giderilir. Siz işinize bakarsınız.",
    },
  ],
  hero: {
    title: ["Web sitenizin kurulumu,", "barındırması ve bakımı."],
    labels: "Nasıl çalışır",
    scroll: "Seçilmiş işler ↓",
    nowShowing: "Şu an gösterilen",
    viewProject: "Projeyi gör",
  },
  clients: {
    heading: "Projeler",
    city: "Bursa, Türkiye",
    all: "Tüm projeler",
  },
  about: {
    heading: "Stüdyo hakkında",
    statementLabel: "Artık zor olan web sitesi yapmak değil, ona bakmak.",
    statement: [
      [{ small: "Artık" }, "zor olan web sitesi yapmak", { small: "değil," }],
      ["ona bakmak."],
    ],
    paragraphs: [
      "Yapay zekâ artık dakikalar içinde bir web sitesi tasarlayabiliyor. Asıl iş ondan sonra başlıyor: alan adı, barındırma, sertifika, güncellemeler ve site çalışmadığında arayacağınız biri.",
      "Vidakai Studio, kişiler, şirketler ve kuruluşlar için bunların hepsini üstlenen bir web hizmetidir. Tasarım bunun bir parçası; yayından sonraki her şey de öyle.",
      "Yayındaki işler arasında Türkiye ve Finlandiya’daki müşterilerin siteleri ve 53’ten fazla ülkeden alıcıların kullandığı bir katalog var. Bursa merkezli stüdyo Arapça, İngilizce ve Türkçe çalışır.",
    ],
  },
  services: {
    heading: "Sizin için üstlenilenler",
    lead: "Siz işinizi yürütün. Bunlar sizin için halledilir.",
    items: [
      { title: "Tasarım ve geliştirme", body: "Bir stüdyo tasarımından ya da boş bir sayfadan yeni bir web sitesi veya web uygulaması." },
      { title: "Mevcut siteler", body: "Zaten bir siteniz mi var? Önce incelenir. Sonra net bir yanıt alırsınız: olduğu gibi devralınabilir, onarım gerekir ya da yeniden yapılması daha iyidir." },
      { title: "Alan adı", body: "Kaydedilir, sitenize bağlanır ve zamanında yenilenir." },
      { title: "SSL sertifikası", body: "Geçerli tutulur; tarayıcılar ziyaretçilerinizi uyarıyla karşılamaz." },
      { title: "Barındırma", body: "Kurulur ve yönetilir. Düşünmeniz gereken bir sunucu olmaz." },
      { title: "Yayında kalma", body: "Site kapanırsa ya da bir şey bozulursa sizin için düzeltilir." },
      { title: "Güncellemeler", body: "Sitenin arkasındaki yazılım güncel tutulur." },
      { title: "Değişiklikler", body: "Yeni fotoğraflar, fiyatlar, saatler ya da sayfalar: gönderin, site güncellensin." },
      { title: "Yapay zekâ", body: "Örneğin sık sorulan soruları yanıtlayan bir asistan ya da tekrarlanan ofis işlerinde destek." },
    ],
  },
  process: {
    heading: "Süreç: ilk görüşmeden sürekli bakıma",
    note: "Özel projeler daha uzun sürer; plan ilk görüşmede birlikte belirlenir.",
  },
  manifest: {
    source: `# studio.yml
# burada bir web sitesi böyle yapılır ve ayakta tutulur

studio:
  name: Vidakai Studio
  city: Bursa, TR
  languages: [en, ar, tr]

offer:
  studio_design: 1 haftadan itibaren
  custom_build: 3 haftadan itibaren

steps:
  - görüşme     # 1. gün
  - geliştirme  # 2–6. gün
  - yayın       # 7. gün
  - bakım       # sonrasında hep

care:
  - alan adı ve ssl yenileme
  - barındırma
  - güncellemeler ve onarım
  - içerik değişiklikleri

included:
  - tasarım, geliştirme, barındırma, bakım
  - telefon, tablet, masaüstü
  - iletişim formu, e-posta, whatsapp
  - başlıklar, açıklamalar, site haritası
  - istek üzerine arapça ve rtl

contact: baştan sona tek muhatap`,
    summary:
      "Vidakai Studio, Bursa, Türkiye. Diller: İngilizce, Arapça, Türkçe. Stüdyo tasarımı 1 haftadan, özel proje 3 haftadan itibaren. Adımlar: görüşme, geliştirme, yayın, bakım. Bakım; alan adı ve SSL yenilemeyi, barındırmayı, güncellemeleri, onarımı ve içerik değişikliklerini kapsar.",
  },
  work: {
    selected: "Seçilmiş işler",
    all: "Tüm projeler",
    title: "Projeler",
    lead: "Gerçek işletmeler ve kuruluşlar için yayındaki siteler, ayrıca demolar ve araçlar.",
    count: "{n} proje",
    phoneAlt: "{title}, telefonda",
  },
  project: {
    back: "Geri",
    allProjects: "← Tüm projeler",
    builtWith: "Kullanılan teknolojiler",
    visit: "Canlı siteyi ziyaret edin",
    next: "Sonraki proje",
  },
  gallery: {
    empty: "Henüz ekran görüntüsü yok",
    size: "Ekran görüntüsü boyutu",
    desktop: "Masaüstü",
    mobile: "Mobil",
    previous: "Önceki ekran görüntüsü",
    next: "Sonraki ekran görüntüsü",
    alt: "{title}, {view} ekran görüntüsü {i}/{n}",
  },
  offer: {
    heading: "Stüdyo tasarımları ve pakete dahil olanlar",
    statementLabel: "İşletmenize uygun bir stüdyo tasarımı ya da özel bir proje için boş bir sayfa.",
    statement: [
      ["İşletmenize uygun bir stüdyo tasarımı,"],
      [{ small: "ya da" }, "özel bir proje", { small: "için" }, "boş bir sayfa."],
    ],
    designsHeading: "İşletme türünüze göre stüdyo tasarımları",
    liveDemo: "Canlı demo",
    includedHeading: "Neler dahil",
    included: [
      "Tasarım, geliştirme, barındırma ve bakım tek elden",
      "Telefonda, tablette ve masaüstünde çalışır",
      "İletişim formu, e-posta ve WhatsApp düğmeleri",
      "Her talep doğrudan e-postanıza gelir",
      "İsteğe bağlı: müşteri yazdığında anında Telegram bildirimi",
      "Temel arama motoru ayarları: başlıklar, açıklamalar, site haritası",
      "İstek üzerine Arapça ve diğer sağdan sola diller",
      "Alan adı, SSL ve barındırma sizin için kurulur ve takip edilir",
    ],
    timelines: [
      { label: "Stüdyo tasarımı", value: "1 haftadan itibaren" },
      { label: "Özel proje", value: "3 haftadan itibaren" },
    ],
  },
  reel: {
    heading: "Tasarımları hareket halinde görün",
    open: "Canlı demoyu açın",
    pause: "Durdur",
    play: "Oynat",
    stageLabel: "{title} stüdyo tasarımı, canlı demo",
    strip: "Stüdyo tasarımları",
    soon: "Video yakında",
  },
  templates: {
    "template-01": { title: "Optik", summary: "Göz muayenesi, çerçeve koleksiyonları ve cam atölyesi" },
    "template-02": { title: "Cilt bakımı", summary: "Her formül için ayrı sayfası olan bir ürün yelpazesi" },
    "template-03": { title: "Çiçekçi", summary: "Ziyaretçilerin yeniden düzenleyebildiği kartlardan bir pano" },
    "template-04": { title: "Mimarlık", summary: "Siz izlerken kendini inşa eden bir stüdyo sitesi" },
    "template-05": { title: "Lojistik", summary: "Sayfayı kaydırdıkça anlatılan bir konteynerin yolculuğu" },
    "template-06": { title: "Klinik", summary: "Hizmetler, doktorlar ve randevu talepleri" },
    "template-07": { title: "Yazılım stüdyosu", summary: "Hizmetler, projeler ve tıklanabilir bir şema" },
    "template-08": { title: "Web stüdyosu", summary: "Teknik çizim setine dönüşmüş işler, süreç ve iletişim" },
    "template-09": { title: "Fırın", summary: "Günün ürünleri, her biri için bir sayfa ve sipariş" },
    "template-10": { title: "Perde", summary: "Bir pencereye asıp açıp kapatabileceğiniz kumaşlar" },
  },
  contact: {
    title: ["Web siteniz", "emin ellerde."],
    lead: "İşletmenizi ve web sitenizden ne beklediğinizi anlatın. Her mesaja kişisel olarak yanıt verilir.",
    email: "E-posta",
    name: "Adınız*",
    emailField: "E-posta*",
    message: "İşletmeniz ve ihtiyacınız hakkında*",
    send: "Mesajı gönder",
    sending: "Gönderiliyor…",
    sent: "Mesaj gönderildi.",
    messages: {
      success: "Teşekkürler, mesajınız gönderildi. Yanıtı e-postayla alacaksınız.",
      quietSuccess: "Teşekkürler, mesajınız yola çıktı.",
      checkFields: "Lütfen işaretli alanları kontrol edin.",
      rateLimited: "Kısa sürede çok fazla mesaj gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.",
      notConfigured: "Form şu anda çalışmıyor. Lütfen bunun yerine e-posta gönderin.",
      failed: "Mesaj gönderilemedi. Lütfen tekrar deneyin ya da e-posta gönderin.",
      nameRequired: "Lütfen adınızı yazın.",
      nameTooLong: "Lütfen adınızı 100 karakterin altında tutun.",
      emailInvalid: "Bu e-posta adresi doğru görünmüyor.",
      emailTooLong: "Lütfen e-posta adresini 200 karakterin altında tutun.",
      messageTooShort: "Lütfen projeniz hakkında en az bir cümle yazın.",
      messageTooLong: "Lütfen mesajı 5.000 karakterin altında tutun.",
    },
  },
  footer: {
    cta: ["Web siteniz", "emin ellerde."],
    index: "Sayfalar",
    home: "Ana sayfa",
    contact: "İletişim",
    studio: "Stüdyo",
    city: "Bursa, Türkiye",
    languages: "İngilizce, Arapça, Türkçe",
  },
  notFound: {
    title: "Bu sayfa burada değil.",
    body: "Aradığınız sayfa yok ya da taşınmış.",
    back: "Ana sayfaya dönün",
  },
  projects: {
    winbrella: {
      sector: "Kumaş · B2B",
      summary: "53’ten fazla ülkeden alıcıların kullandığı bir B2B kumaş kataloğu",
      highlight: "53+ ülkeden alıcılar",
      content: [
        "Winbrella, Bursa’daki Tüzemen Tekstil’in kumaş markasıdır. Dünyanın dört bir yanındaki alıcılarının, bir satış görüşmesini beklemeden geniş bir koleksiyona göz atıp numune isteyebileceği bir yola ihtiyacı vardı.",
        "Ortaya, alıcıların filtreleyip sıralayarak gezebildiği, 160’tan fazla desen ve 800’den fazla varyant içeren çok dilli bir katalog çıktı. Kumaşlar bir numune sepetine eklenir ve tek bir talep doğrudan satış ekibine ulaşır. Bir yönetim paneli stokları ve numune siparişlerini güncel tutar. Bugün 53’ten fazla ülkeden alıcılar kullanıyor.",
      ],
    },
    menupedia: {
      sector: "Restoranlar",
      summary: "Restoranların kendilerinin güncellediği, misafirin dilinde QR kod menüler",
      highlight: "5 dilde menüler",
      content: [
        "Basılı menüleri değiştirmek yavaş ve masraflıdır. Menupedia ile restoran yöneticileri fiyatları ve ürünlerin durumunu bir panelden günceller; masadaki QR kodu okutan misafirler güncel menüyü anında görür.",
        "Misafirler menüyü kendi dillerinde okur: İngilizce, Arapça, Türkçe, İspanyolca veya Rusça; Arapça için tam sağdan sola düzenle. İşletme sahipleri birden fazla şubeyi yönetebilir, personel davet edebilir, marka renklerini belirleyebilir, QR kod basabilir ve menünün ne sıklıkla okutulduğunu görebilir.",
      ],
    },
    hangflow: {
      sector: "Kuruluşlar",
      summary: "Finlandiya’daki bir gençlik kuruluşunun resmi web sitesi; 2024’ten beri bakımı yapılıyor",
      highlight: "2024’ten beri bakımda",
      content: [
        "Hangflow, Finlandiya’da bir gençlik kuruluşudur. Gençlerin ve paydaşların kuruluşun ne yaptığını görebileceği, yaklaşan etkinlikleri bulabileceği, yönetim kurulunu tanıyabileceği ve iletişime geçebileceği, Fince ve İngilizce tek bir yere ihtiyacı vardı.",
        "Site 2024’ten bu yana, kuruluşun tasarımcılarıyla birlikte, ihtiyaçlar değiştikçe bakımı yapılarak güncelleniyor. Bugün kuruluşun ana web sitesi.",
      ],
    },
    tuzemen: {
      sector: "Şirketler",
      summary: "Bir tekstil üreticisi ve ihracatçısı için iki dilli kurumsal web sitesi",
      highlight: "İngilizce ve Türkçe",
      content: [
        "Tüzemen Group, Bursa’da kumaş üretir ve ihraç eder. Grubu ve markalarını uluslararası alıcılara İngilizce ve Türkçe tanıtan kurumsal bir web sitesine ihtiyacı vardı.",
        "Ortaya, grubun hikâyesini, markalarını ve iletişim bilgilerini sunan hızlı, iki dilli bir site çıktı. Site, aynı grup için geliştirilen Winbrella kataloğuyla birlikte çalışıyor.",
      ],
    },
    "hayat-goz": {
      title: "Hayat Göz Kliniği (demo)",
      sector: "Klinikler · Demo",
      summary: "Demo: bir göz kliniği için üç dilde online randevu",
      highlight: "3 dilde randevu",
      content: [
        "Bir kliniğin online randevuyu nasıl alabileceğini gösteren bir demo. Hastalar doktoru, hizmeti, tarihi ve saati altı kısa adımda seçer; İngilizce, Arapça veya Türkçe, Arapça için tam sağdan sola düzenle.",
        "Yalnızca boş saatler gösterilir ve sunucu kaydetmeden önce yeniden kontrol eder; böylece iki hasta aynı saati alamaz. Personel doktorları, hizmetleri, çalışma saatlerini ve izin günlerini bir yönetim panelinden yönetir.",
      ],
    },
    hastory: {
      sector: "Sağlık · Yapay zekâ demosu",
      summary: "Demo: muayeneyi kaydedin, yapılandırılmış bir hasta öyküsü alın",
      highlight: "Muayeneden hasta öyküsüne",
      content: [
        "Yapay zekânın bir kliniğin günlük işinde nasıl kullanılabileceğini gösteren bir demo. Doktor muayeneyi tarayıcıda kaydeder; Hastory kaydı yazıya döker ve yapılandırılmış bir hasta öyküsüne dönüştürür.",
        "Her yapay zekâ yanıtı kaydedilmeden önce katı bir formata göre kontrol edilir; böylece eksik ya da bozuk bir çıktı hiçbir zaman hasta kaydına ulaşmaz. Her oturum incelenebilir ve PDF olarak indirilebilir; uygulama telefona veya bilgisayara kurulabilir.",
      ],
    },
    detour: {
      sector: "Araç · Açık kaynak",
      summary: "Ücretsiz, açık kaynaklı bir QR kod oluşturucu: kod basıldıktan sonra da nereye gittiğini değiştirin, okutmalarını görün",
      highlight: "Basıldıktan sonra da düzenlenebilir",
      content: [
        "Basılı bir QR kod genellikle değiştirilemez. Detour ise her kodu kısa bir bağlantıya yönlendirir; böylece basılı kod aynı kalırken hedefi basımdan sonra da değiştirilebilir: bir menü PDF’inden bir Instagram sayfasına, oradan bir bağlantı sayfasına.",
        "Kodlar bir bağlantıyı, bir Wi-Fi ağını veya bir telefon numarasını açabilir ve sahibinin renklerinde olabilir. Her okutma sayılır, günlük okutmalar bir grafikte gösterilir. Detour ayrıca biyografi bağlantı sayfaları da oluşturur. Kullanıcılar kodlarını kaydedip yönetmek için Google veya GitHub ile giriş yapar; uygulamanın kaynak kodu açıktır.",
      ],
    },
  },
};
