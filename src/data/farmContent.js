export const WHATSAPP_NUMBER = '6283846506812';
export const WHATSAPP_DISPLAY = '0838-4650-6812';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Cara Pesan', href: '#cara-pesan' },
  { label: 'Kontak', href: '#kontak' },
];

export const HERO_CONTENT = {
  locationLabel: 'Peternakan Sapi Keluarga · Tengaran, Kabupaten Semarang',
  headline: 'Sapi Sehat Langsung dari Kandang, Terpantau Transparan.',
  subheadline:
    'NMK Farm menyediakan sapi hidup berkualitas untuk kurban, akikah, hajatan, dan pedagang, dirawat dengan pengalaman beternak keluarga, tanpa perantara pengepul, dan mudah dipantau langsung dari kandang.',
  primaryCta: 'Konsultasi via WhatsApp',
  secondaryCta: 'Kenali NMK Farm',
  image: {
    src: 'https://images.unsplash.com/photo-1566527462180-4431f043c85d?auto=format&fit=crop&w=1600&q=80',
    alt: 'Sapi ternak sehat di peternakan keluarga NMK Farm',
    width: 1600,
    height: 1065,
    caption: 'Sapi Ternak NMK Farm · Tengaran',
  },
};

export const ABOUT_CONTENT = {
  kicker: 'Tentang Kami',
  title: 'Tradisi Beternak Keluarga yang Dibawa Lebih Transparan',
  story:
    'NMK Farm adalah usaha peternakan sapi lokal di Duren, Tengaran, Kabupaten Semarang yang dikelola oleh Nanang Marvin Kurniawan. Berawal dari pengalaman keluarga yang telah beternak sapi sejak zaman kakek, kami hadir untuk menghadirkan jual beli sapi yang jujur, amanah, dan mudah diakses lewat layanan digital.',
  visionTitle: 'Visi',
  vision:
    'Menjadi usaha peternakan sapi lokal tepercaya yang menghadirkan hewan kurban dan akikah sehat secara transparan melalui perpaduan pengalaman beternak keluarga dan teknologi digital.',
  missionTitle: 'Misi',
  missions: [
    'Memelihara sapi yang sehat, jelas asal-usulnya, serta terpantau bobot dan kesehatannya secara rutin.',
    'Menjual langsung dari kandang tanpa perantara dengan harga yang wajar, surat keterangan sehat, dan layanan antar.',
    'Memanfaatkan website, media sosial, dan WhatsApp Business agar calon pembeli mudah mencari informasi dan memantau kondisi sapi.',
    'Mengembangkan usaha peternakan keluarga secara berkelanjutan bersama mitra dan petani sekitar.',
  ],
};

export const SERVICES_CONTENT = {
  kicker: 'Layanan Kami',
  title: 'Layanan untuk Berbagai Kebutuhan',
  items: [
    {
      id: 'kurban',
      name: 'Sapi Kurban',
      description: 'Untuk keluarga, perorangan, masjid, mushola, dan panitia kurban.',
      ctaLabel: 'Tanya Stok Sapi Kurban',
      inquiryTopic: 'Sapi Kurban',
      featured: true,
      image: {
        src: 'https://images.unsplash.com/photo-1477865400751-2de3e6080518?auto=format&fit=crop&w=1600&q=80',
        alt: 'Sapi potong berwarna cokelat keemasan untuk kebutuhan kurban',
        width: 1600,
        height: 1067,
      },
    },
    {
      id: 'akikah',
      name: 'Sapi Akikah & Hajatan',
      description: 'Pilihan sapi sehat sesuai kebutuhan acara keluarga.',
      ctaLabel: 'Konsultasi Sapi Akikah',
      inquiryTopic: 'Sapi Akikah & Hajatan',
      featured: false,
      image: {
        src: 'https://images.unsplash.com/photo-1666878125618-ed3dddd1ab36?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sapi sehat terawat di dalam kandang untuk kebutuhan akikah dan hajatan',
        width: 1200,
        height: 800,
      },
    },
    {
      id: 'pedagang',
      name: 'Kemitraan Pedagang',
      description: 'Penyediaan sapi hidup bagi pedagang sapi dan daging lokal.',
      ctaLabel: 'Diskusi Kemitraan Pedagang',
      inquiryTopic: 'Kemitraan Pedagang',
      featured: false,
      image: {
        src: 'https://images.unsplash.com/photo-1773415286235-9bc1c1fd66ae?auto=format&fit=crop&w=1200&q=80',
        alt: 'Kawanan sapi siap salur untuk kemitraan pedagang lokal',
        width: 1200,
        height: 800,
      },
    },
  ],
};

export const ADVANTAGES_CONTENT = {
  title: 'Kenapa Memilih NMK Farm?',
  items: [
    {
      number: '01',
      title: 'Langsung dari Kandang',
      description:
        'Tanpa pengepul, harga lebih transparan dan bisa ditawar langsung dengan pemilik.',
    },
    {
      number: '02',
      title: 'Boleh Survei & Pantau Rutin',
      description:
        'Pembeli bebas melihat langsung ke kandang atau memantau perkembangan lewat foto dan video di WhatsApp & Instagram.',
    },
    {
      number: '03',
      title: 'Terjamin Sehat',
      description:
        'Perawatan harian terukur, pemeriksaan berkala bersama Puskeswan, dan dilengkapi Surat Keterangan Sehat.',
    },
    {
      number: '04',
      title: 'Siap Antar',
      description:
        'Sapi bisa diambil sendiri di kandang atau diantar langsung ke lokasi pembeli.',
    },
  ],
};

export const ORDER_STEPS_CONTENT = {
  kicker: 'Alur Pemesanan',
  title: '4 Langkah Singkat Pesan Sapi di NMK Farm',
  steps: [
    {
      number: '01',
      title: 'Hubungi Kami',
      description:
        'Klik tombol WhatsApp atau DM Instagram untuk menanyakan ketersediaan dan kisaran harga.',
    },
    {
      number: '02',
      title: 'Lihat Sapi',
      description:
        'Cek lewat foto/video terbaru atau datang langsung ke kandang kami di Tengaran.',
    },
    {
      number: '03',
      title: 'Sepakati Harga',
      description:
        'Negosiasi langsung dengan pemilik dan lakukan pembayaran (tunai atau transfer).',
    },
    {
      number: '04',
      title: 'Pengambilan / Pengantaran',
      description:
        'Surat keterangan sehat kami siapkan, lalu sapi siap diambil atau diantar ke lokasi Anda.',
    },
  ],
};

export const CONTACT_CONTENT = {
  kicker: 'Kontak & Lokasi',
  title: 'Siap Berkunjung atau Berkonsultasi?',
  ctaCopy:
    'Hubungi kami kapan saja untuk tanya stok sapi atau jadwalkan kunjungan langsung ke kandang.',
  primaryCta: `Chat WhatsApp Sekarang (${WHATSAPP_DISPLAY})`,
  address: 'Krajan (dekat MTs Negeri), Duren, Kec. Tengaran, Kab. Semarang, Jawa Tengah 50775',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Krajan+Duren+Kec+Tengaran+Kab+Semarang+Jawa+Tengah+50775',
  whatsappDisplay: WHATSAPP_DISPLAY,
  image: {
    src: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=1200&h=900&q=80',
    alt: 'Suasana peternakan sapi NMK Farm yang asri dan terbuka',
    width: 1200,
    height: 900,
  },
};

export const TICKER_PHRASES = [
  'NMK FARM – TERNAK SAPI',
  'LANGSUNG DARI KANDANG',
  'SURAT KETERANGAN SEHAT PUSKESWAN',
  'DUREN, TENGARAN, KAB. SEMARANG',
];
