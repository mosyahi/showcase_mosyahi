export type Lang = "id" | "en";
export type CategoryId = "all" | "3d" | "tools" | "life";

export interface BilingualText {
  id: string;
  en: string;
}

export interface AppProject {
  id: "jabotransit" | "anteroid" | "mydevice" | "urusin" | "ruangortu" | "catsimulasi";
  name: string;
  subdomain: string;
  url: string;
  version: string;
  category: Exclude<CategoryId, "all">;
  pastelBg: string;
  darkBg: string;
  accentHex: string;
  badge: BilingualText;
  shortDesc: BilingualText;
  story: BilingualText;
  solution: BilingualText;
  highlights: { id: string[]; en: string[] };
  metrics: { label: BilingualText; value: string }[];
  techStack: string[];
  platform: BilingualText;
}

export const APPS: AppProject[] = [
  {
    id: "jabotransit",
    name: "JaboTransit",
    subdomain: "jabotransit.mosyahi.my.id",
    url: "https://jabotransit.mosyahi.my.id",
    version: "v3.5.0",
    category: "3d",
    pastelBg: "#a5f3fc",
    darkBg: "#155e75",
    accentHex: "#0891b2",
    badge: { id: "3D & Mobilitas", en: "3D & Transit" },
    shortDesc: {
      id: "Peta multimoda Jabodetabek + Dunia Kota 3D WebGL Real-Jakarta.",
      en: "Greater Jakarta multimodal transit map + Real-Jakarta 3D WebGL City.",
    },
    story: {
      id: "Berangkat dari ribetnya bolak-balik aplikasi berbeda saat naik KRL, MRT, LRT, dan TransJakarta sekaligus. JaboTransit menyatukan 8 moda dalam satu peta interaktif cepat.",
      en: "Born from the frustration of juggling multiple apps across KRL, MRT, LRT, and TransJakarta. JaboTransit unifies all 8 transit modes inside one fast map.",
    },
    solution: {
      id: "Data GTFS resmi dipadukan perencana rute hingga 5 titik singgah (A → E), panduan peron & pintu keluar, serta Showroom Armada 3D 360° yang berjalan mulus di browser.",
      en: "Combines official GTFS feeds with a 5-stop multimodal router (A → E), platform/exit guides, and an interactive 360° 3D Fleet Showroom in the browser.",
    },
    highlights: {
      id: [
        "8 moda transit & 7.045+ halte GTFS resmi Jabodetabek",
        "Perencana rute multimoda hingga 5 titik singgah (A → E)",
        "Dunia Kota 3D WebGL Real-Jakarta & 18 armada nyata 360°",
        "Panduan peron, pintu keluar, & suara kabin imersif",
      ],
      en: [
        "8 transit modes & 7,045+ official Greater Jakarta GTFS stops",
        "Multimodal route planner with up to 5 waypoints (A → E)",
        "Real-Jakarta 3D WebGL City & 18 realistic 360° fleet models",
        "Platform/exit guides & immersive cabin audio announcements",
      ],
    },
    metrics: [
      { label: { id: "Halte GTFS", en: "GTFS Stops" }, value: "7.045+" },
      { label: { id: "Moda", en: "Modes" }, value: "8" },
      { label: { id: "Armada 3D", en: "3D Fleets" }, value: "18" },
    ],
    techStack: ["Next.js 15", "React 19", "MapLibre GL", "WebGL 3D", "PWA"],
    platform: { id: "Web & PWA", en: "Web & PWA" },
  },
  {
    id: "anteroid",
    name: "Anteroid",
    subdomain: "asteroid.mosyahi.my.id",
    url: "https://asteroid.mosyahi.my.id",
    version: "v2.0",
    category: "3d",
    pastelBg: "#ddd6fe",
    darkBg: "#4c1d95",
    accentHex: "#7c3aed",
    badge: { id: "Antariksa 3D", en: "3D Space" },
    shortDesc: {
      id: "Mission Control 3D Tata Surya, ISS, satelit Indonesia & radar NASA.",
      en: "3D Solar System Mission Control, ISS, Indonesian satellites & NASA radar.",
    },
    story: {
      id: "Data astronomi NASA sebenarnya gratis dan luar biasa seru, tapi sering sulit dinikmati karena tampil berupa tabel angka dan dokumen teknis yang kaku.",
      en: "NASA's open space telemetry is awesome and free, yet rarely approachable because it usually lives behind raw JSON and dense tables.",
    },
    solution: {
      id: "Anteroid mengubah feed real-time NASA Open APIs & CelesTrak menjadi ruang kendali Tata Surya 3D interaktif lengkap dengan pelacak orbit satelit Indonesia.",
      en: "Anteroid turns live NASA Open APIs and CelesTrak feeds into an interactive 3D Solar System mission control with live Indonesian satellite tracking.",
    },
    highlights: {
      id: [
        "Tata Surya 3D bertekstur 2K + corona Matahari & siang-malam Bumi",
        "Pelacak orbit SGP4 real-time untuk ISS & 5 satelit Indonesia",
        "Radar Asteroid NASA (NeoWs) & monitor badai Matahari (DONKI)",
        "Mesin Waktu planet, Mode Free-Fly 6-DOF, & Ambient Space Audio",
      ],
      en: [
        "2K-textured 3D Solar System with Fresnel Sun & Earth day-night shaders",
        "Real-time SGP4 orbit tracking for ISS & 5 Indonesian satellites",
        "NASA Asteroid Radar (NeoWs) & Solar Storm monitor (DONKI)",
        "Planetary Time Machine, 6-DOF Free-Fly mode, & Web Audio ambient",
      ],
    },
    metrics: [
      { label: { id: "Satelit + ISS", en: "Sats + ISS" }, value: "6 Live" },
      { label: { id: "Feed NASA", en: "NASA Feeds" }, value: "6" },
      { label: { id: "Engine 3D", en: "3D Engine" }, value: "R3F v9" },
    ],
    techStack: ["Next.js 16", "Three.js", "R3F v9", "satellite.js", "NASA APIs"],
    platform: { id: "Web 3D & PWA", en: "Web 3D & PWA" },
  },
  {
    id: "mydevice",
    name: "MyDevice",
    subdomain: "mydevice.mosyahi.my.id",
    url: "https://mydevice.mosyahi.my.id",
    version: "v3.0.1",
    category: "tools",
    pastelBg: "#fed7aa",
    darkBg: "#7c2d12",
    accentHex: "#ea580c",
    badge: { id: "Windows App", en: "Windows App" },
    shortDesc: {
      id: "Monitor sistem, pembersih aman & keamanan Windows berbasis Rust (~3.7 MB).",
      en: "Lightweight Windows monitor, cleaner & security center built with Rust (~3.7 MB).",
    },
    story: {
      id: "Banyak utilitas pembersih Windows penuh iklan, memakan ratusan MB RAM, dan diam-diam menjalankan layanan latar berat di komputer.",
      en: "Most Windows cleaners bundle ads, eat hundreds of megabytes of RAM, and install persistent background services nobody asked for.",
    },
    solution: {
      id: "Dibangun dari nol dengan Rust & Tauri v2: installer hanya ~3.7 MB, RAM ~18 MB di tray, 0% telemetri, plus mesin pemindai file duplikat BLAKE3 super kencang.",
      en: "Built from scratch in Rust & Tauri v2: ~3.7 MB installer, ~18 MB tray RAM, 0% telemetry, and a blazing multi-core BLAKE3 duplicate engine.",
    },
    highlights: {
      id: [
        "Installer ~3.7 MB (NSIS LTO) · Idle CPU 0.1–0.3% · Tray RAM ~18 MB",
        "Safe & Developer Cleaner (Temp >24j, npm, Cargo, Pip, WinUpdate)",
        "Mesin Disk & Duplikat paralel Rust (jwalk + BLAKE3 + rayon)",
        "Audit keamanan lokal 100% offline & berlisensi MIT Open Source",
      ],
      en: [
        "Tiny ~3.7 MB installer (NSIS LTO) · 0.1–0.3% idle CPU · ~18 MB tray RAM",
        "Safe & Developer Cleaner (Temp >24h, npm, Cargo, Pip, WinUpdate)",
        "Parallel Rust Disk & Duplicate Engine (jwalk + BLAKE3 + rayon)",
        "100% offline local security auditing under MIT Open Source license",
      ],
    },
    metrics: [
      { label: { id: "Installer", en: "Installer" }, value: "~3.7 MB" },
      { label: { id: "Tray RAM", en: "Tray RAM" }, value: "~18 MB" },
      { label: { id: "Telemetri", en: "Telemetry" }, value: "0%" },
    ],
    techStack: ["Rust", "Tauri v2", "BLAKE3", "Win32 / PDH", "MIT"],
    platform: { id: "Windows 10/11", en: "Windows 10/11" },
  },
  {
    id: "urusin",
    name: "Urusin",
    subdomain: "urusin.mosyahi.my.id",
    url: "https://urusin.mosyahi.my.id",
    version: "v1.0",
    category: "tools",
    pastelBg: "#fef08a",
    darkBg: "#713f12",
    accentHex: "#ca8a04",
    badge: { id: "Birokrasi RI", en: "Civic Guide" },
    shortDesc: {
      id: "Panduan & checklist interaktif 24 layanan dokumen resmi Indonesia.",
      en: "Interactive guide & smart checklist for 24 Indonesian civic services.",
    },
    story: {
      id: "Warga sering harus bolak-balik kantor layanan hanya karena syarat berkas tidak jelas, tersebar di berbagai portal, dan berbeda antar kota/provinsi.",
      en: "Citizens often waste trips to government offices because document rules are scattered across portals and differ by region.",
    },
    solution: {
      id: "Urusin merangkum 24 layanan resmi dalam Interactive Decision Wizard, Smart Checklist siap salin ke WhatsApp, dan hierarki aturan 54 wilayah lintas 19 provinsi.",
      en: "Urusin bundles 24 verified civic services into an Interactive Decision Wizard, WhatsApp-ready checklists, and 54 regional rule overrides.",
    },
    highlights: {
      id: [
        "24 panduan resmi (e-KTP, Paspor, SIM, STNK, Coretax, NIB, Apostille)",
        "Decision Wizard dinamis untuk syarat berkas, alur online & tarif PNBP",
        "54 wilayah & 55 regional overrides lintas 19 provinsi Indonesia",
        "10 bundling Life Events (Dompet Hilang, Menikah, Mulai UMKM, dll)",
      ],
      en: [
        "24 verified guides (e-KTP, Passport, SIM, STNK, Coretax, NIB, Apostille)",
        "Dynamic Decision Wizard for required docs, online flow & fees",
        "54 regions & 55 overrides spanning 19 Indonesian provinces",
        "10 Life Events bundles (Lost Wallet, Marriage, Starting SME, etc.)",
      ],
    },
    metrics: [
      { label: { id: "Layanan", en: "Guides" }, value: "24" },
      { label: { id: "Wilayah", en: "Regions" }, value: "54" },
      { label: { id: "Bundles", en: "Bundles" }, value: "10" },
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Local-First"],
    platform: { id: "Web App", en: "Web App" },
  },
  {
    id: "ruangortu",
    name: "RuangOrtu",
    subdomain: "ruangortu.mosyahi.my.id",
    url: "https://ruangortu.mosyahi.my.id",
    version: "v1.2.0",
    category: "life",
    pastelBg: "#fecdd3",
    darkBg: "#881337",
    accentHex: "#e11d48",
    badge: { id: "Keluarga & Anak", en: "Parenting Care" },
    shortDesc: {
      id: "Alat hitung medis & tumbuh kembang anak 0–60 bulan tanpa wajib login.",
      en: "Zero-login pediatric tools & 0–60m child growth companion.",
    },
    story: {
      id: "Saat anak demam tengah malam, orang tua butuh angka dosis aman dan panduan darurat yang tenang berdasarkan rujukan resmi — bukan mitos media sosial.",
      en: "When a child spikes a fever at midnight, parents need calm, accurate dosing math and triage guidance — not confusing social media myths.",
    },
    solution: {
      id: "Merangkum alat praktis berbasis pedoman Kemenkes RI, IDAI & WHO: Kalkulator Parasetamol & Oralit dengan spuit SVG otomatis, Triage 30 Detik, & menu MPASI 7 hari.",
      en: "Grounds daily tools in Kemenkes RI, IDAI & WHO rules: SVG syringe dosing calculator, 30-second symptom triage, and 7-day MPASI planner.",
    },
    highlights: {
      id: [
        "Kalkulator Parasetamol & Oralit (IDAI/WHO) + visual spuit SVG",
        "Triage Cepat 30 detik (Hijau / Kuning / Merah + tombol IGD 119)",
        "Generator jadwal MPASI 7 hari lengkap dengan daftar belanja pasar",
        "Guest-first tanpa akun, ringan, dan ramah saat sinyal lemah",
      ],
      en: [
        "Paracetamol & Oralit calculator (IDAI/WHO) + animated SVG syringe",
        "30-second Symptom Triage (Green / Yellow / Red + Emergency 119)",
        "7-day MPASI meal planner with automated grocery list",
        "Zero sign-up, lightweight, and friendly on weak connections",
      ],
    },
    metrics: [
      { label: { id: "Usia", en: "Age Range" }, value: "0–60 Bln" },
      { label: { id: "Acuan", en: "Guidelines" }, value: "IDAI/WHO" },
      { label: { id: "Triage", en: "Triage" }, value: "30 dtk" },
    ],
    techStack: ["Next.js", "React 19", "Interactive SVG", "Guest-First"],
    platform: { id: "Mobile-First Web", en: "Mobile-First Web" },
  },
  {
    id: "catsimulasi",
    name: "CATSimulasi",
    subdomain: "catsimulasi.mosyahi.my.id",
    url: "https://catsimulasi.mosyahi.my.id",
    version: "v1.0",
    category: "life",
    pastelBg: "#bbf7d0",
    darkBg: "#14532d",
    accentHex: "#16a34a",
    badge: { id: "Edukasi & CAT", en: "Exam Simulator" },
    shortDesc: {
      id: "Simulasi ujian CAT CPNS SKD gratis sesuai standar BKN terbaru.",
      en: "Free BKN-standard CPNS SKD CAT exam simulator.",
    },
    story: {
      id: "Banyak pejuang CPNS kesulitan mencari latihan simulasi CAT yang realistis karena sering terkunci login atau berbayar mahal.",
      en: "CPNS candidates often struggle to find realistic CAT exam simulators because most are locked behind accounts or paywalls.",
    },
    solution: {
      id: "Tryout penuh 110 soal (TWK, TIU, TKP) berdurasi 100 menit yang langsung bisa dikerjakan tanpa akun, soal teracak tiap sesi, dan progres tersimpan otomatis di browser.",
      en: "Full 110-question (TWK, TIU, TKP) 100-minute simulator playable immediately without login, randomized every run with browser auto-save.",
    },
    highlights: {
      id: [
        "110 soal penuh (30 TWK · 35 TIU · 45 TKP) · 100/130 menit",
        "6 jalur Passing Grade resmi sesuai KepmenPANRB terbaru",
        "Navigasi nomor, penanda Ragu-ragu & pintasan keyboard (A–E, R)",
        "Mode remedial khusus soal salah + pembahasan rinci",
      ],
      en: [
        "110 full questions (30 TWK · 35 TIU · 45 TKP) · 100/130 mins",
        "6 official Passing Grade tracks aligned with KepmenPANRB",
        "Interactive question grid, Flag-for-Review & keyboard shortcuts",
        "Targeted remedial mode + detailed answer explanations",
      ],
    },
    metrics: [
      { label: { id: "Soal", en: "Questions" }, value: "110" },
      { label: { id: "Jalur PG", en: "PG Tracks" }, value: "6" },
      { label: { id: "Durasi", en: "Duration" }, value: "100 Min" },
    ],
    techStack: ["Next.js", "React 19", "Tailwind v4", "Auto-Save"],
    platform: { id: "Desktop & Mobile", en: "Desktop & Mobile" },
  },
];

export const UI_COPY = {
  id: {
    nav: {
      catalog: "Katalog",
      deepDive: "Penjabaran",
      stats: "Statistik",
      supporters: "Dukungan",
      about: "Tentang",
      support: "Dukung di Saweria",
      supportShort: "Dukung",
    },
    hero: {
      badge: "6 Aplikasi Aktif · 100% Gratis & Guest-First",
      titleStart: "Bikin aplikasi",
      titleHighlight: "bermanfaat",
      titleEnd: "yang seru dipakai!",
      subtitle:
        "Kumpulan proyek web, 3D WebGL, dan aplikasi desktop Windows berbasis Rust buatan Mosyahi — dirancang ringan, tanpa iklan, dan terbuka untuk siapa saja.",
      ctaCatalog: "Jelajahi Katalog",
      ctaDeepDive: "Penjabaran Mendalam",
      summaryTitle: "Ringkasan Ekosistem",
      liveBadge: "LIVE",
      statApps: "Produk Aktif",
      statStars: "Bintang GitHub",
      statDownloads: "Unduhan MyDevice",
      statContrib: "Kontribusi / Thn",
    },
    ticker: [
      "JaboTransit v3.5.0 · 7.045+ Halte GTFS",
      "Anteroid v2.0 · NASA Live Telemetry",
      "MyDevice v3.0.1 · Rust + Tauri v2 (~3.7 MB)",
      "Urusin · 24 Panduan Birokrasi RI",
      "RuangOrtu · IDAI, Kemenkes & WHO",
      "CATSimulasi · 110 Soal Standar BKN",
    ],
    catalog: {
      badge: "KATALOG",
      title: "Seluruh Aplikasi Mosyahi",
      subtitle:
        "Filter berdasarkan kategori, lihat animasi unik tiap produk, salin tautan subdomain, atau buka detail lengkapnya.",
      categories: {
        all: "Semua (6)",
        "3d": "3D & Simulasi",
        tools: "Produktivitas",
        life: "Keluarga & Edukasi",
      },
      detail: "Detail",
      copy: "Salin URL",
      copied: "Tersalin!",
      visit: "Kunjungi",
    },
    deepDive: {
      badge: "PENJABARAN MENDALAM",
      title: "Setiap Aplikasi Punya Cerita & Solusi Nyata",
      subtitle:
        "Pilih salah satu aplikasi di bawah untuk membaca alasan pembuatannya, solusi teknis, fitur unggulan, dan metrik utamanya.",
      storyTitle: "1. Kenapa Dibuat (Masalah Nyata)",
      solutionTitle: "2. Solusi & Pendekatan",
      highlightsTitle: "Fitur Unggulan",
      openBtn: "Kunjungi",
      copyBtn: "Salin URL",
      copiedBtn: "Tersalin!",
    },
    stats: {
      badge: "DATA & TRANSPARANSI",
      title: "Statistik GitHub, Bar & Grafik",
      subtitle:
        "Aktivitas pengembangan nyata, kontribusi setahun terakhir, dan performa rilis yang ditarik langsung dari GitHub API.",
      contribTitle: "contributions in the last year",
      contribLess: "Sedikit",
      contribMore: "Banyak",
      contribHint: "Arahkan kursor atau ketuk kotak untuk melihat tanggal & jumlah kontribusi.",
      contribWord: "kontribusi",
      downloadsTitle: "Unduhan Rilis MyDevice (GitHub)",
      downloadsSub: "Total unduhan lintas rilis terbaru",
      liveApi: "LIVE API",
      stackTitle: "Komposisi Teknologi Ekosistem",
      stackBars: [
        { label: "Next.js & React 19", pct: 83, color: "#bae6fd" },
        { label: "3D WebGL / Three.js", pct: 33, color: "#ddd6fe" },
        { label: "Rust & Tauri v2 Native", pct: 17, color: "#fed7aa" },
        { label: "Bilingual / Guest-First", pct: 100, color: "#bbf7d0" },
      ],
      repoSummary: "Repo Publik",
      starSummary: "Total Stars",
    },
    modal: {
      story: "Kenapa Dibuat",
      solution: "Solusi",
      highlights: "Fitur Unggulan",
      stack: "Tech Stack",
      launch: "Buka Aplikasi",
      copy: "Salin URL",
      copied: "Tersalin!",
      close: "Tutup",
    },
    cmd: {
      placeholder: "Cari aplikasi, fitur, atau aksi...",
      appsGroup: "Lompat ke Aplikasi",
      actionsGroup: "Aksi Cepat",
      switchLang: "Ganti Bahasa ke English",
      switchThemeDark: "Aktifkan Night Paper (Dark)",
      switchThemeLight: "Aktifkan Saweria Cream (Light)",
      empty: "Tidak ada hasil yang cocok.",
      hint: "ESC tutup · Ctrl+K buka kapan saja",
    },
    saweria: {
      eyebrow: "DUKUNGAN SAWERIA",
      liveBadge: "LIVE",
      title: "Terima kasih para pendukung!",
      subtitle:
        "Setiap dukungan membantu biaya domain, pengembangan fitur baru, dan menjaga seluruh aplikasi Mosyahi tetap gratis tanpa iklan. Donasi baru masuk otomatis via webhook resmi Saweria.",
      privacyNote: "Nama donatur disensor sebagian demi privasi.",
      totalLabel: "Total Dukungan",
      countLabel: "Pendukung",
      rankingTitle: "Papan Ranking",
      rankingBadge: "TOP 5",
      recentTitle: "Pesan Dukungan Terbaru",
      swipeHint: "← Geser ke samping →",
      timesUnit: "x sawer",
      ctaBtn: "Traktir di Saweria",
      showAll: "Lihat Semua Dukungan",
      showLess: "Tampilkan Ringkas",
    },
    footer: {
      ctaTitle: "Suka dengan aplikasi buatan Mosyahi?",
      ctaDesc:
        "Semua aplikasi gratis & bebas iklan. Dukunganmu sangat membantu biaya domain, server, dan pengembangan fitur baru!",
      ctaBtn: "Traktir Kopi di Saweria ☕",
      rights: "© 2026 Mosyahi · Moch Syarif Hidayat",
    },
  },
  en: {
    nav: {
      catalog: "Catalog",
      deepDive: "Stories",
      stats: "Stats",
      supporters: "Supporters",
      about: "About",
      support: "Support on Saweria",
      supportShort: "Support",
    },
    hero: {
      badge: "6 Live Apps · 100% Free & Guest-First",
      titleStart: "Building",
      titleHighlight: "useful",
      titleEnd: "apps people enjoy using!",
      subtitle:
        "A collection of web apps, 3D WebGL worlds, and a native Rust Windows utility crafted by Mosyahi — lightweight, ad-free, and open for everyone.",
      ctaCatalog: "Explore Catalog",
      ctaDeepDive: "Deep Dive Stories",
      summaryTitle: "Ecosystem Snapshot",
      liveBadge: "LIVE",
      statApps: "Live Products",
      statStars: "GitHub Stars",
      statDownloads: "MyDevice Downloads",
      statContrib: "Contributions / Yr",
    },
    ticker: [
      "JaboTransit v3.5.0 · 7,045+ GTFS Stops",
      "Anteroid v2.0 · NASA Live Telemetry",
      "MyDevice v3.0.1 · Rust + Tauri v2 (~3.7 MB)",
      "Urusin · 24 Civic Service Guides",
      "RuangOrtu · IDAI, Kemenkes & WHO",
      "CATSimulasi · 110 BKN Exam Questions",
    ],
    catalog: {
      badge: "CATALOG",
      title: "All Mosyahi Applications",
      subtitle:
        "Filter by category, watch each app's custom animated preview, copy any subdomain URL, or inspect full specs.",
      categories: {
        all: "All (6)",
        "3d": "3D & Simulation",
        tools: "Productivity",
        life: "Life & Learning",
      },
      detail: "Details",
      copy: "Copy URL",
      copied: "Copied!",
      visit: "Visit",
    },
    deepDive: {
      badge: "DEEP DIVE STORIES",
      title: "Every App Has a Story & Real Solution",
      subtitle:
        "Pick any application below to explore why it was built, the solution behind it, key features, and headline metrics.",
      storyTitle: "1. Why It Exists (Real Problem)",
      solutionTitle: "2. Solution & Approach",
      highlightsTitle: "Key Highlights",
      openBtn: "Visit",
      copyBtn: "Copy URL",
      copiedBtn: "Copied!",
    },
    stats: {
      badge: "DATA & TRANSPARENCY",
      title: "GitHub Stats, Bars & Charts",
      subtitle:
        "Real coding activity, last-year contributions heatmap, and release download trends powered directly by the GitHub API.",
      contribTitle: "contributions in the last year",
      contribLess: "Less",
      contribMore: "More",
      contribHint: "Hover or tap any square to inspect date and contribution count.",
      contribWord: "contributions",
      downloadsTitle: "MyDevice Release Downloads (GitHub)",
      downloadsSub: "Combined downloads across recent releases",
      liveApi: "LIVE API",
      stackTitle: "Ecosystem Tech Composition",
      stackBars: [
        { label: "Next.js & React 19", pct: 83, color: "#bae6fd" },
        { label: "3D WebGL / Three.js", pct: 33, color: "#ddd6fe" },
        { label: "Rust & Tauri v2 Native", pct: 17, color: "#fed7aa" },
        { label: "Bilingual / Guest-First", pct: 100, color: "#bbf7d0" },
      ],
      repoSummary: "Public Repos",
      starSummary: "Total Stars",
    },
    modal: {
      story: "Why It Exists",
      solution: "Solution",
      highlights: "Key Highlights",
      stack: "Tech Stack",
      launch: "Open App",
      copy: "Copy URL",
      copied: "Copied!",
      close: "Close",
    },
    cmd: {
      placeholder: "Search apps, features, or actions...",
      appsGroup: "Jump to App",
      actionsGroup: "Quick Actions",
      switchLang: "Switch Language to Bahasa Indonesia",
      switchThemeDark: "Switch to Night Paper (Dark)",
      switchThemeLight: "Switch to Saweria Cream (Light)",
      empty: "No matching results found.",
      hint: "ESC close · Ctrl+K anytime",
    },
    saweria: {
      eyebrow: "SAWERIA SUPPORTERS",
      liveBadge: "LIVE",
      title: "Huge thanks to our supporters!",
      subtitle:
        "Every tip helps cover domains, new features, and keeps all Mosyahi apps free with zero ads. New donations appear automatically via Saweria's official webhook.",
      privacyNote: "Supporter names are partially masked for privacy.",
      totalLabel: "Total Support",
      countLabel: "Supporters",
      rankingTitle: "Top Supporters",
      rankingBadge: "TOP 5",
      recentTitle: "Latest Support Notes",
      swipeHint: "← Swipe sideways →",
      timesUnit: "tips",
      ctaBtn: "Support on Saweria",
      showAll: "Show All Supporters",
      showLess: "Show Less",
    },
    footer: {
      ctaTitle: "Enjoying apps built by Mosyahi?",
      ctaDesc:
        "Every app is free and ad-free. Your support helps cover domain renewals, hosting, and future updates!",
      ctaBtn: "Buy Me a Coffee on Saweria ☕",
      rights: "© 2026 Mosyahi · Moch Syarif Hidayat",
    },
  },
} as const;
