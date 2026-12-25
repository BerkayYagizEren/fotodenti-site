/**
 * Sitedeki tüm metinler burada. Bileşenlerde metin yazmayın.
 *
 * DİL KURALI: Proje PoC aşamasında. Klinik ve teknik performans rakamları
 * "hedef" olarak yazılır, kanıtlanmış sonuç gibi yazılmaz.
 * `kaynak bekliyor` notlu satırlar yayından önce kaynakla doğrulanmalı.
 */

export const nav = {
  brand: 'FotoDenti',
  status: 'İNTRAORAL PBM',
  links: [
    { label: 'Mekanizma', href: '#mekanizma' },
    { label: 'Donanım', href: '#donanim' },
    { label: 'Klinik Etki', href: '#klinik-etki' },
    { label: 'Ekip', href: '#ekip' },
  ],
  cta: 'Pilot Klinik Başvurusu',
  menu: 'Menü',
}

export const hero = {
  eyebrow: '660 NM KIRMIZI + 850 NM NIR · GÜNLÜK 10 DAKİKA',
  title: 'Ortodontik tedaviyi hücresel düzeyde',
  titleAccent: 'hızlandırın.',
  body: 'Sabit tel ve şeffaf plak kullanan hastalar için geliştirilen çift dalga boylu ağız içi fotobiyomodülasyon cihazı. Hedefimiz diş hareketini %30–50 hızlandırmak, tel aktivasyonu sonrası ilk 48 saatteki akut ağrıyı %60’a kadar azaltmak.',
  primary: 'Nasıl Çalışır ↓',
  secondary: 'Teknik Dosyayı İncele',
}

export const problem = {
  title: 'İki yıl beklemek biyolojik bir zorunluluk değil.',
  items: [
    {
      value: '18–24 AY',
      label: 'Ortalama tedavi süresi',
      body: 'Uzun süren sabit tel ve plak tedavileri hasta uyumunu düşürür, çürük ve periodontal kayıp riskini artırır.',
    },
    {
      // kaynak bekliyor: %85
      value: '%85',
      label: 'İlk 48 saatte ağrı yaşayan hasta',
      body: 'Tel sıkılması sonrası yaşanan akut ağrı beslenmeyi bozar. NSAİİ grubu ağrı kesiciler kemik remodelasyonunu yavaşlatabilir.',
    },
    {
      // kaynak bekliyor: rakip fiyatı. Brief'teki "%98'i için erişilemez" iddiası kaynaksız olduğu için yazılmadı.
      value: '60.000+ TL',
      label: 'İthal cihaz bariyeri',
      body: 'Kanada ve ABD menşeili muadillerin 1.500–2.000 USD bandındaki fiyatı, Türkiye’deki klinikler için erişimi zorlaştırır.',
    },
  ],
}

export const stage = {
  phases: [
    {
      tag: 'ERGONOMİK İNTRAORAL U-ARK',
      title: 'Shore 20A sıvı silikon, dişe baskı yapmadan sarar.',
      body: 'Sert plastik ağızlıkların aksine yumuşak LSR gövde, dişlere ve diş etine travmatik baskı yapmayacak biçimde tasarlandı. ISO 10993 biyouyumluluk ve IP68 sızdırmazlık hedefleniyor. Günde 10 dakikalık tek seans iki çeneyi birlikte kapsar.',
    },
    {
      tag: 'ESNEK FPCB VE ESP32-C3',
      title: '0.10 mm esnek devre, kapalı çevrim güvenlik.',
      body: 'ESP32-C3 mikrodenetleyici, AMC7135 sabit akım sürücüsü ve yumuşak açılışlı PWM, her dişe eşit güç yoğunluğu iletmek için birlikte çalışır. Hedef 50 mW/cm².',
    },
    {
      tag: 'ÇİFT SPEKTRUMLU PENETRASYON',
      title: 'Yüzey ve derin kemik aynı seansta.',
      body: 'FotoDenti iki dalga boyunu tek devrede birleştirir.',
      list: [
        { k: '660 nm', v: 'Diş eti mukozasında mikrosirkülasyonu artırmayı, ödemi ve akut ağrıyı baskılamayı hedefler.' },
        { k: '850 nm', v: 'Yumuşak dokuyu aşarak 5–10 mm derinlikteki periodontal ligament ve alveolar kemiğe ulaşır.' },
      ],
    },
    {
      tag: 'HÜCRESEL TETİKLEME',
      title: 'Foton enerjisi mitokondride ATP’ye dönüşür.',
      body: 'Işık, Sitokrom c Oksidaz enzimini uyararak ATP üretimini yükseltir. Dişin ilerlediği yönde RANKL ile kemik döngüsü hızlanır, geride kalan bölgede OPG ile yeni kemik yapımı desteklenir. İlaç kullanılmaz.',
    },
  ],
  callouts: {
    mcu: 'ESP32-C3',
    fpcb: 'FPCB 0.10 mm',
    led: 'SMD 3535 LED',
  },
  hud: {
    title: 'NTC CUT-OFF: 41.0°C MAX',
    ok: 'SEANS AKTİF',
    cut: 'AKIM KESİLDİ',
    note: 'Temsili simülasyon',
  },
  tissue: {
    layers: ['DİŞ ETİ MUKOZASI', 'ALVEOLAR KEMİK', 'PERİODONTAL LİGAMENT'],
    depth: 'DERİNLİK',
    note: 'Şematik kesit. Katman kalınlıkları temsilidir.',
    nir: 'gözle görünmez',
  },
  cell: {
    mito: 'MİTOKONDRİ',
    cco: 'Sitokrom c Oksidaz',
    atp: 'ATP',
    tension: 'GERİLİM TARAFI',
    opg: 'OPG',
    build: 'kemik yapımı',
    pressure: 'BASINÇ TARAFI',
    rankl: 'RANKL',
    resorb: 'kemik döngüsü',
    move: 'DİŞ HAREKETİ',
  },
}

export const specs = {
  tag: 'TEKNİK DOSYA',
  title: 'Mukozaya değen her milimetrenin bir sınır değeri var.',
  note: 'Değerler tasarım hedefidir. Proje kavram kanıtlama (PoC) aşamasındadır, tezgâh üstü doğrulama testleri sürecektir.',
  rows: [
    { k: 'Kırmızı LED tepe dalga boyu', v: '660 ± 3 nm', d: 'Diş eti mukozası, 120° Lambertian yayılım' },
    { k: 'Yakın kızılötesi tepe dalga boyu', v: '850 ± 5 nm', d: 'Periodontal ligament ve alveolar kemik' },
    { k: 'Güç yoğunluğu', v: '50 mW/cm²', d: 'AMC7135 sabit akım sürücüsü, pil voltajından bağımsız' },
    { k: 'Termal kesme eşiği', v: '41.0°C', d: '10k NTC termistör, donanımsal kesme' },
    { k: 'Yumuşak açılış', v: '300 ms', d: 'PWM 0’dan tam güce kademeli yükselir' },
    { k: 'Devre kalınlığı', v: '0.10 mm', d: 'Çift katmanlı esnek polyimid FPCB' },
    { k: 'Gövde sertliği', v: 'Shore 20A', d: 'Tıbbi sınıf sıvı silikon (LSR), SLA kalıpta döküm' },
    { k: 'Seans süresi', v: '10:00', d: 'Günde bir kez, zamanlayıcı ESP32-C3 üzerinde' },
  ],
}

export const comparison = {
  title: 'Aynı ağızda üç farklı mühendislik kararı.',
  head: ['Kriter', 'FotoDenti', 'İthal rakip (OrthoPulse vb.)', 'Tüketici tipi LED ağızlık'],
  // kaynak bekliyor: rakip sütunlarının tamamı üretici belgeleriyle doğrulanmalı
  rows: [
    ['Dalga boyu', '660 nm kırmızı + 850 nm NIR', '850 nm NIR', 'Kalibrasyonsuz yüzey ışığı'],
    ['Termal güvenlik', '41°C donanımsal NTC kesici', 'Yazılım sınırlı', 'Aktif ısı kontrolü yok'],
    ['Gövde malzemesi', 'Shore 20A sıvı silikon (LSR)', 'Sert polimer gövde', 'Sert plastik'],
    ['Fiyat (TR)', '14.000–16.000 TL (hedef)', '60.000+ TL (1.500–2.000 USD)', 'Tıbbi cihaz sınıfında değil'],
  ],
  note: 'Rakip bilgileri FotoDenti ekibinin 2026 pazar araştırmasına dayanır.',
}

export const market = {
  tag: 'PAZAR VE TİCARİLEŞME',
  lead: {
    value: '350.000+',
    label: 'Türkiye’de yıllık yeni ortodontik vaka',
    body: 'Aligner Derneği (2023) verilerine göre yaklaşık 15 milyon kişilik tedavi ihtiyacı havuzu ve 2.500’den fazla aktif ortodontist ile diş hekimi pratiği.',
    facts: [
      { v: '1.2 Milyar+ TL', k: 'yıllık ulusal pazar' },
      { v: '4.2 Milyar USD', k: 'küresel pazar' },
      { v: '%12.4', k: 'yıllık bileşik büyüme' },
    ],
  },
  cost: {
    value: '1/4',
    label: 'Hedeflenen birim maliyet oranı',
    body: 'Yerli FPCB ve SLA/LSR kalıplama üretimiyle ithal cihaz fiyatının dörtte birine erişim.',
  },
  channels: {
    value: '4 kanal',
    label: 'Gelir mimarisi',
    items: [
      'Kliniklere doğrudan cihaz satışı',
      'Hekim reçeteli aylık kiralama',
      'Kişiye özel hijyenik LSR kılıf',
      'Klinik seans takip yazılımı aboneliği',
    ],
  },
}

export const team = {
  title: 'Devreyi, kliniği ve hücreyi aynı masada tutan üç kurucu.',
  members: [
    {
      name: 'Berkay Yağız Eren',
      role: 'Kurucu Ortak & CTO',
      field: 'Gömülü sistemler ve yapay zekâ',
      photo: './assets/berkay-yagiz-eren.webp',
      owns: 'ESP32-C3 firmware, 41°C NTC güvenlik devresi, optik simülasyon ve 3B dental modelleme',
      facts: [
        'İYTE Bilgisayar Mühendisliği, GPA 3.48',
        'Muğla Sıtkı Koçman Üniversitesi Yazılım Mühendisliği’nden 3.86 GPA ile yatay geçiş',
        'ZUT Polonya, Erasmus+ değişim programı',
        'BioRegerd Araştırma Grubu lisans araştırmacısı',
        'Ege Üniversitesi nanobiyoteknoloji bünyesinde Pregabalin biyosensör ve patent modelleme çalışması',
      ],
    },
    {
      name: 'Berke Subaşı',
      role: 'Kurucu Ortak & CMO',
      field: 'Klinik protokoller ve diş hekimliği',
      photo: './assets/berke-subasi.webp',
      owns: 'Ağız içi U-ark kavis optimizasyonu ve klinik validasyon süreçleri',
      facts: [
        'İzmir Tınaztepe Üniversitesi Diş Hekimliği Fakültesi öğrencisi',
        '1.5 yıllık klinik ve cerrahi saha tecrübesi, 20+ implant cerrahi asistanlığı',
        'CBCT radyolojisi, Exocad ve 3Shape uygulama deneyimi',
        'Diamond Challenge Türkiye 2.’liği',
        'Hackath10 Hack Medicine finalistliği',
      ],
    },
    {
      name: 'Arda Nayiş',
      role: 'Kurucu Ortak',
      field: 'Biyomalzeme ve hücre biyolojisi lideri',
      photo: './assets/arda-nayis.webp',
      owns: 'ISO 10993 sitotoksisite ve biyouyumluluk, mitokondriyal hücre kinetiği doğrulamaları',
      facts: [
        'İzmir Ekonomi Üniversitesi Genetik ve Biyomühendislik öğrencisi',
        'Constructor University (Almanya), Biyokimya ve Hücre Biyolojisi eğitimi',
        'Koç Üniversitesi Tıp Fakültesi KUTTAM araştırma stajı',
        'UMass Chan Tıp Fakültesi (ABD) staj kabulü',
      ],
    },
  ],
  ownsLabel: 'FotoDenti’de',
}

export const contact = {
  title: 'Klinik pilot veya Ar-Ge iş birliği',
  body: 'Ortodontistler, diş klinikleri ve yatırımcılar için. Kliniğinizi veya kurumunuzu birkaç cümleyle anlatın.',
  email: 'berkaybora2020@gmail.com',
  site: { label: 'bioregerd.com', href: 'https://bioregerd.com' },
  place: 'İzmir / İYTE & Teknopark Ekosistemi',
  form: {
    email: 'E-posta',
    org: 'Klinik veya kurum adı',
    message: 'Mesajınız',
    submit: 'Başvuruyu Gönder',
    submitMail: 'E-posta ile Gönder',
    sending: 'Gönderiliyor',
    sent: 'Başvurunuz ulaştı. Size e-posta ile döneceğiz.',
    mailOpened: 'E-posta uygulamanızda bir taslak açtık. Gönderdiğinizde başvurunuz bize ulaşır.',
    error: 'Başvuru gönderilemedi. Tekrar deneyin veya doğrudan e-posta yazın.',
  },
  wordmark: 'FOTODENTİ',
  legal: 'FotoDenti geliştirme aşamasındaki bir araştırma projesidir. Satışa sunulmuş veya CE belgeli bir tıbbi cihaz değildir. Bu sayfa tıbbi tavsiye içermez.',
}
