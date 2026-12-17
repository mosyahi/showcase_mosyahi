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
  accentFrom: string;
  accentTo: string;
  accentHex: string;
  badge: BilingualText;
  tagline: BilingualText;
  summary: BilingualText;
  problemSolved: BilingualText;
  highlights: { id: string[]; en: string[] };
  metrics: { label: BilingualText; value: string }[];
  techStack: string[];
  platform: BilingualText;
  bentoSpan?: string;
}

export const APPS: AppProject[] = [
  {
    id: "jabotransit",
    name: "JaboTransit",
    subdomain: "jabotransit.mosyahi.my.id",
    url: "https://jabotransit.mosyahi.my.id",
    version: "v3.5.0",
    category: "3d",
    accentFrom: "from-cyan-400",
    accentTo: "to-blue-600",
    accentHex: "#06b6d4",
    badge: { id: "Mobilitas & Kota 3D", en: "3D Transit & Mobility" },
    tagline: {
      id: "Peta multimoda Jabodetabek + Dunia Kota 3D WebGL Real-Jakarta.",
      en: "Greater Jakarta multimodal transit map + Real-Jakarta 3D WebGL City.",
    },
    summary: {
      id: "PWA mobile-first yang memetakan 8 moda transportasi Jabodetabek (228 stasiun inti, 54 koridor + 241 rute & 7.045 halte GTFS resmi), lengkap dengan perencana rute hingga 5 titik singgah dan Showroom Armada 3D 360°.",
      en: "Mobile-first PWA mapping 8 Greater Jakarta transit modes (228 core stations, 54 main corridors + 241 routes & 7,045 official GTFS stops), complete with 5-stop multimodal routing and an interactive 360° 3D Fleet Showroom.",
    },
    problemSolved: {
      id: "Menyatukan jadwal, jalur transit KRL, MRT, LRT, TransJakarta, dan panduan peron/pintu keluar dalam satu peta interaktif ultra-cepat.",
      en: "Unifies KRL, MRT, LRT, TransJakarta routes, and platform/exit guides into one ultra-fast interactive map.",
    },
    highlights: {
      id: [
        "8 moda transit · 7.045 halte GTFS resmi Jabodetabek",
        "Perencana rute multimoda hingga 5 titik singgah (A → E)",
        "Dunia Kota 3D WebGL Real-Jakarta & 18 armada nyata 360°",
        "Panduan peron, pintu keluar, & suara kabin imersif",
      ],
      en: [
        "8 transit modes · 7,045 official Greater Jakarta GTFS stops",
        "Multimodal route planner with up to 5 waypoints (A → E)",
        "Real-Jakarta 3D WebGL City & 18 realistic 360° fleet models",
        "Platform/exit guides & immersive cabin audio announcements",
      ],
    },
    metrics: [
      { label: { id: "Halte GTFS", en: "GTFS Stops" }, value: "7,045+" },
      { label: { id: "Moda Transit", en: "Transit Modes" }, value: "8" },
      { label: { id: "Armada 3D", en: "3D Fleets" }, value: "18" },
    ],
    techStack: ["Next.js 15", "React 19", "MapLibre GL", "WebGL 3D", "Tailwind v4", "PWA"],
    platform: { id: "Web & PWA", en: "Web & PWA" },
    bentoSpan: "md:col-span-2",
  },
  {
    id: "anteroid",
    name: "Anteroid",
    subdomain: "asteroid.mosyahi.my.id",
    url: "https://asteroid.mosyahi.my.id",
    version: "v2.0",
    category: "3d",
    accentFrom: "from-violet-400",
    accentTo: "to-fuchsia-600",
    accentHex: "#a855f7",
    badge: { id: "Antariksa 3D Real-Time", en: "Real-Time 3D Space" },
    tagline: {
      id: "Mission Control 3D Tata Surya, ISS, satelit Indonesia & radar asteroid NASA.",
      en: "3D Solar System Mission Control, ISS, Indonesian satellites & NASA asteroid radar.",
    },
    summary: {
      id: "Penjelajahan antariksa 3D berbasis data real-time NASA Open APIs dan CelesTrak. Melacak ISS serta 5 satelit Indonesia (SATRIA-1, Telkom-4, BRIsat, LAPAN-A3), radar asteroid NeoWs, hingga mode terbang bebas 6-DOF.",
      en: "Interactive 3D space explorer powered by live NASA Open APIs & CelesTrak. Tracks the ISS and 5 Indonesian satellites (SATRIA-1, Telkom-4, BRIsat, LAPAN-A3), NASA NeoWs asteroid radar, and 6-DOF Free-Fly mode.",
    },
    problemSolved: {
      id: "Menghadirkan data astronomi NASA yang kompleks menjadi pengalaman HUD Mission Control 3D yang memukau dan edukatif di browser.",
      en: "Transforms complex NASA telemetry into an awe-inspiring, educational 3D Mission Control HUD directly in the browser.",
    },
    highlights: {
      id: [
        "Tata Surya 3D bertekstur 2K + shader siang-malam Bumi & corona Matahari",
        "Pelacak orbit SGP4 real-time untuk ISS & 5 satelit Indonesia",
        "Radar Asteroid NASA (NeoWs) & monitor badai Matahari (DONKI)",
        "Mesin Waktu planet, Mode Free-Fly 6-DOF, & Ambient Space Audio",
      ],
      en: [
        "2K-textured 3D Solar System with Earth day-night & Fresnel Sun shaders",
        "Real-time SGP4 orbit tracking for ISS & 5 Indonesian satellites",
        "NASA Asteroid Radar (NeoWs) & Solar Storm monitor (DONKI)",
        "Planetary Time Machine, 6-DOF Free-Fly mode, & Web Audio ambient",
      ],
    },
    metrics: [
      { label: { id: "Satelit ID + ISS", en: "ID Satellites + ISS" }, value: "6 Live" },
      { label: { id: "Integrasi NASA", en: "NASA APIs" }, value: "6 Feeds" },
      { label: { id: "Grafis 3D", en: "3D Engine" }, value: "R3F v9" },
    ],
    techStack: ["Next.js 16", "Three.js", "R3F v9", "satellite.js", "NASA APIs", "Web Audio"],
    platform: { id: "Web 3D & PWA", en: "Web 3D & PWA" },
  },
  {
    id: "mydevice",
    name: "MyDevice",
    subdomain: "mydevice.mosyahi.my.id",
    url: "https://mydevice.mosyahi.my.id",
    version: "v3.0.1",
    category: "tools",
    accentFrom: "from-emerald-400",
    accentTo: "to-teal-600",
    accentHex: "#10b981",
    badge: { id: "Aplikasi Desktop Windows", en: "Windows Desktop App" },
    tagline: {
      id: "Monitor sistem, pembersih aman & audit keamanan Windows berbasis Rust & Tauri v2.",
      en: "Lightweight Windows system monitor, safe cleaner & security center built with Rust & Tauri v2.",
    },
    summary: {
      id: "Utilitas desktop Windows open-source ultra-ringan (~3.7 MB installer, ~18 MB RAM) tanpa iklan dan 0% telemetri. Menggabungkan live hardware monitoring, developer cache cleaner, mesin duplikat BLAKE3, dan audit keamanan lokal.",
      en: "Ultra-lightweight open-source Windows desktop utility (~3.7 MB installer, ~18 MB RAM) with zero ads and zero telemetry. Combines live hardware monitoring, developer cache cleaning, BLAKE3 duplicate engine, and local security auditing.",
    },
    problemSolved: {
      id: "Menggantikan aplikasi cleaner Windows yang berat, penuh iklan, dan boros RAM dengan satu aplikasi native Rust super cepat.",
      en: "Replaces bloated, ad-heavy Windows cleaners with a single blazing-fast native Rust & Tauri v2 application.",
    },
    highlights: {
      id: [
        "Installer hanya ~3.7 MB (NSIS LTO) · Idle CPU 0.1–0.3% · Tray RAM ~18 MB",
        "Safe & Developer Cleaner (Temp >24j, npm, Cargo, Pip, Windows Update)",
        "Mesin Disk & Duplikat paralel Rust (jwalk + BLAKE3 + rayon)",
        "System Tools, S.M.A.R.T., Battery Wattage, Command Palette (Ctrl+K)",
      ],
      en: [
        "Tiny ~3.7 MB installer (NSIS LTO) · 0.1–0.3% idle CPU · ~18 MB tray RAM",
        "Safe & Developer Cleaner (Temp >24h, npm, Cargo, Pip, Windows Update)",
        "Parallel Rust Disk & Duplicate Engine (jwalk + BLAKE3 + rayon)",
        "System Tools, S.M.A.R.T., Battery Wattage, & Command Palette (Ctrl+K)",
      ],
    },
    metrics: [
      { label: { id: "Installer", en: "Installer" }, value: "~3.7 MB" },
      { label: { id: "Tray RAM", en: "Tray RAM" }, value: "~18 MB" },
      { label: { id: "Telemetri", en: "Telemetry" }, value: "0%" },
    ],
    techStack: ["Rust", "Tauri v2", "Win32 / PDH", "BLAKE3", "React", "MIT Open Source"],
    platform: { id: "Windows 10/11 x64", en: "Windows 10/11 x64" },
  },
  {
    id: "urusin",
    name: "Urusin",
    subdomain: "urusin.mosyahi.my.id",
    url: "https://urusin.mosyahi.my.id",
    version: "v1.0",
    category: "tools",
    accentFrom: "from-amber-400",
    accentTo: "to-orange-600",
    accentHex: "#f59e0b",
    badge: { id: "Panduan Birokrasi RI", en: "Civic Bureaucracy Guide" },
    tagline: {
      id: "Panduan & checklist interaktif 24 layanan dokumen resmi Indonesia tanpa bolak-balik.",
      en: "Interactive guide & smart checklist for 24 official Indonesian civic services.",
    },
    summary: {
      id: "Membantu warga mengurus e-KTP, Paspor, SIM, STNK, Coretax SPT, NIB UMKM hingga Apostille dengan Interactive Decision Wizard, Smart Checklist siap cetak/salin ke WhatsApp, aturan 54 wilayah lintas 19 provinsi, dan 10 Life Events.",
      en: "Helps citizens navigate e-KTP, Passport, SIM, STNK, Coretax SPT, NIB, and Apostille with an Interactive Decision Wizard, WhatsApp-ready Smart Checklists, 54 regional rule overrides across 19 provinces, and 10 Life Events bundles.",
    },
    problemSolved: {
      id: "Menghilangkan kebingungan syarat dokumen dan perbedaan aturan antar daerah saat mengurus administrasi negara.",
      en: "Eliminates confusing document requirements and regional rule differences when dealing with public administration.",
    },
    highlights: {
      id: [
        "24 panduan layanan resmi terverifikasi (Kependudukan, Pajak, Imigrasi, dll)",
        "Interactive Decision Wizard: filter syarat, alur online, & tarif PNBP",
        "Hierarki aturan berlapis: 54 wilayah & 55 regional overrides (19 provinsi)",
        "10 Bundling Situasi Hidup (Dompet Hilang, Baru Menikah, Mulai UMKM, dll)",
      ],
      en: [
        "24 verified official civic guides (Civil Registry, Tax, Immigration, etc.)",
        "Interactive Decision Wizard: dynamic docs, online flow & official fees",
        "Layered regional rules: 54 regions & 55 overrides across 19 provinces",
        "10 Life Events bundles (Lost Wallet, Newlywed, Starting SME, etc.)",
      ],
    },
    metrics: [
      { label: { id: "Layanan Resmi", en: "Civic Guides" }, value: "24" },
      { label: { id: "Wilayah RI", en: "Regions" }, value: "54" },
      { label: { id: "Life Events", en: "Life Events" }, value: "10" },
    ],
    techStack: ["Next.js 16", "React 19", "Tailwind v4", "TypeScript", "Local-First"],
    platform: { id: "Web App", en: "Web App" },
    bentoSpan: "md:col-span-2",
  },
  {
    id: "ruangortu",
    name: "RuangOrtu",
    subdomain: "ruangortu.mosyahi.my.id",
    url: "https://ruangortu.mosyahi.my.id",
    version: "v1.2.0",
    category: "life",
    accentFrom: "from-rose-400",
    accentTo: "to-pink-600",
    accentHex: "#f43f5e",
    badge: { id: "Parenting & Kesehatan Anak", en: "Parenting & Child Health" },
    tagline: {
      id: "Pendamping digital orang tua & tumbuh kembang 0–60 bulan berbasis Kemenkes, IDAI & WHO.",
      en: "Digital parenting & 0–60m child growth companion based on Kemenkes, IDAI & WHO.",
    },
    summary: {
      id: "Merangkum alat hitung medis harian tanpa wajib login: Kalkulator Parasetamol & Oralit dengan visual spuit SVG otomatis, Triage Cepat 30 Detik, dan Generator Jadwal MPASI 7 Hari + daftar belanja pasar.",
      en: "Zero-login daily pediatric tools: Paracetamol & Oralit dosing calculator with animated SVG syringe visual, 30-Second Symptom Triage, and 7-Day MPASI Meal Plan & market grocery generator.",
    },
    problemSolved: {
      id: "Memberikan panduan medis anak yang cepat, tenang, dan tervalidasi saat orang tua panik di tengah malam atau di Posyandu.",
      en: "Provides calm, fast, clinically grounded child health guidance when parents need answers urgently without digging through myths.",
    },
    highlights: {
      id: [
        "Kalkulator Parasetamol & Oralit (rumus IDAI/WHO) + visual spuit SVG",
        "Triage Cepat 'Cek Gejala 30 Detik' (Hijau / Kuning / Merah + IGD 119)",
        "Generator Jadwal MPASI 7 Hari lengkap dengan daftar belanja pasar",
        "Ringan, bisa dipakai langsung tanpa daftar akun, & ramah sinyal lemah",
      ],
      en: [
        "Paracetamol & Oralit calculator (IDAI/WHO formula) + visual SVG syringe",
        "30-Second Symptom Triage (Green / Yellow / Red + Emergency 119)",
        "7-Day MPASI Meal Plan generator with automated grocery checklist",
        "Lightweight, guest-first with zero sign-up required, offline-friendly",
      ],
    },
    metrics: [
      { label: { id: "Rentang Usia", en: "Age Range" }, value: "0–60 Bln" },
      { label: { id: "Pedoman", en: "Guidelines" }, value: "IDAI/WHO" },
      { label: { id: "Triage Cepat", en: "Quick Triage" }, value: "30 Detik" },
    ],
    techStack: ["Next.js", "React 19", "Tailwind v4", "Interactive SVG", "Guest-First"],
    platform: { id: "Web Mobile-First", en: "Mobile-First Web" },
  },
  {
    id: "catsimulasi",
    name: "CATSimulasi",
    subdomain: "catsimulasi.mosyahi.my.id",
    url: "https://catsimulasi.mosyahi.my.id",
    version: "v1.0",
    category: "life",
    accentFrom: "from-sky-400",
    accentTo: "to-indigo-600",
    accentHex: "#6366f1",
    badge: { id: "Simulasi Ujian CPNS", en: "CPNS Exam Simulator" },
    tagline: {
      id: "Simulasi CAT CPNS SKD (TWK, TIU, TKP) gratis & guest-first sesuai standar BKN.",
      en: "Free, guest-first CPNS SKD CAT exam simulator aligned with BKN & KepmenPANRB.",
    },
    summary: {
      id: "Platform latihan ujian CAT realistis: 110 soal penuh (30 TWK · 35 TIU · 45 TKP) dalam 100 menit, 6 jalur passing grade, pengacakan soal & opsi setiap sesi, pembahasan rinci, mode remedial, dan auto-save progres.",
      en: "Realistic CAT exam practice: full 110 questions (30 TWK · 35 TIU · 45 TKP) in 100 minutes, 6 passing grade tracks, randomized sessions, detailed explanations, remedial mode, and browser auto-save.",
    },
    problemSolved: {
      id: "Memberikan akses latihan simulasi CAT CPNS berkualitas tinggi secara gratis, cepat, dan tanpa hambatan login.",
      en: "Gives CPNS candidates high-fidelity, zero-friction CAT exam simulation for free without mandatory account walls.",
    },
    highlights: {
      id: [
        "110 soal standar BKN (30 TWK · 35 TIU · 45 TKP) · 100/130 menit",
        "6 Jalur Passing Grade: Umum, Cumlaude, Diaspora, Disabilitas, Papua, Kaltim",
        "Navigasi nomor interaktif, penanda Ragu-ragu, & pintasan keyboard (A–E, R)",
        "Mode remedial khusus soal salah + auto-save progres otomatis di browser",
      ],
      en: [
        "110 BKN-standard questions (30 TWK · 35 TIU · 45 TKP) · 100/130 mins",
        "6 Passing Grade tracks: General, Cumlaude, Diaspora, Disability, Papua, Kalimantan",
        "Interactive question map, Flag-for-Review, & keyboard shortcuts (A–E, R)",
        "Targeted remedial mode + automatic browser progress persistence",
      ],
    },
    metrics: [
      { label: { id: "Total Soal", en: "Questions" }, value: "110" },
      { label: { id: "Jalur PG", en: "PG Tracks" }, value: "6" },
      { label: { id: "Durasi CAT", en: "Duration" }, value: "100 Min" },
    ],
    techStack: ["Next.js", "React 19", "Tailwind v4", "TypeScript", "Auto-Save"],
    platform: { id: "Desktop & Mobile Web", en: "Desktop & Mobile Web" },
  },
];

export const UI_COPY = {
  id: {
    nav: {
      ecosystem: "Ekosistem",
      spotlight: "Sorotan",
      apps: "Aplikasi",
      about: "Tentang",
      searchPlaceholder: "Cari aplikasi...",
    },
    hero: {
      status: "6 Aplikasi Aktif di Ekosistem mosyahi.my.id",
      titleLine1: "Membangun Ekosistem",
      titleAccent: "Produk Digital",
      titleLine2: "Yang Cepat, Indah & Bermanfaat.",
      subtitle:
        "Dari simulasi kota 3D Jabodetabek, penjelajahan antariksa real-time NASA, utilitas Windows berbasis Rust, hingga panduan birokrasi & parenting — semuanya dirancang dengan presisi tinggi di bawah satu atap.",
      ctaExplore: "Jelajahi 6 Aplikasi",
      ctaCommand: "Buka Launcher",
      orbitHint: "Klik atau arahkan kursor ke node orbit untuk pratinjau",
    },
    spotlight: {
      eyebrow: "PENJABARAN MENDALAM",
      title: "Setiap Aplikasi Punya Cerita & Solusi Nyata",
      subtitle:
        "Pilih salah satu aplikasi di bawah atau gulir untuk melihat pratinjau interaktif, arsitektur, dan masalah yang dipecahkan.",
      problemLabel: "Masalah yang Diselesaikan",
      openApp: "Buka Aplikasi",
      inspectDetails: "Lihat Detail Lengkap",
    },
    bento: {
      eyebrow: "KATALOG EKOSISTEM",
      title: "Seluruh Aplikasi di mosyahi.my.id",
      subtitle:
        "Filter berdasarkan kategori, salin subdomain dalam 1 klik, atau buka panel detail untuk melihat fitur & tech stack.",
      categories: {
        all: "Semua (6)",
        "3d": "3D & Simulasi",
        tools: "Produktivitas & Sistem",
        life: "Keluarga & Edukasi",
      },
      copyUrl: "Salin URL",
      copied: "Tersalin!",
      details: "Detail",
      visit: "Kunjungi",
    },
    modal: {
      highlights: "Fitur Unggulan",
      problem: "Fokus Solusi",
      stack: "Teknologi Utama",
      launch: "Buka Aplikasi Sekarang",
      copy: "Salin Subdomain",
      close: "Tutup",
    },
    cmd: {
      placeholder: "Ketik nama aplikasi, fitur, atau perintah...",
      appsGroup: "Lompat ke Aplikasi",
      actionsGroup: "Aksi Cepat",
      switchLang: "Ganti Bahasa ke English",
      switchThemeDark: "Aktifkan Mode Gelap (Obsidian)",
      switchThemeLight: "Aktifkan Mode Terang (Daylight)",
      empty: "Tidak ada hasil yang cocok.",
      hint: "ESC tutup · ENTER pilih",
    },
    footer: {
      eyebrow: "ARSITEKTUR EKOSISTEM",
      title: "Dibangun untuk Kecepatan, Estetika & Akses Terbuka",
      desc: "Seluruh aplikasi di mosyahi.my.id dirancang guest-first, ringan, responsif di segala layar, dan bebas hambatan untuk digunakan sehari-hari.",
      stats: [
        { value: "6", label: "Produk Aktif" },
        { value: "100%", label: "Gratis & Guest-First" },
        { value: "60fps", label: "WebGL & Motion UI" },
        { value: "Edge", label: "Vercel Global Network" },
      ],
      rights: "Dirancang & dibangun oleh Moch Syarif Hidayat (Mosyahi).",
    },
  },
  en: {
    nav: {
      ecosystem: "Ecosystem",
      spotlight: "Spotlight",
      apps: "Apps",
      about: "About",
      searchPlaceholder: "Search apps...",
    },
    hero: {
      status: "6 Live Applications across mosyahi.my.id",
      titleLine1: "Crafting an Ecosystem of",
      titleAccent: "Digital Products",
      titleLine2: "Built for Speed, Craft & Impact.",
      subtitle:
        "From a 3D WebGL Greater Jakarta transit simulator, live NASA space mission control, and a native Rust Windows utility, to civic bureaucracy & parenting companions — engineered under one roof.",
      ctaExplore: "Explore 6 Apps",
      ctaCommand: "Open Launcher",
      orbitHint: "Hover or click any orbital node to preview",
    },
    spotlight: {
      eyebrow: "DEEP DIVE SPOTLIGHT",
      title: "Every Application Solves a Real-World Problem",
      subtitle:
        "Select any application below to inspect its interactive stage, core architecture, and key metrics.",
      problemLabel: "Problem Solved",
      openApp: "Launch App",
      inspectDetails: "Inspect Full Details",
    },
    bento: {
      eyebrow: "ECOSYSTEM DIRECTORY",
      title: "All Applications on mosyahi.my.id",
      subtitle:
        "Filter by domain, copy subdomain URLs in one click, or open the deep-dive drawer for features & tech stack.",
      categories: {
        all: "All (6)",
        "3d": "3D & Simulation",
        tools: "Productivity & Systems",
        life: "Life & Education",
      },
      copyUrl: "Copy URL",
      copied: "Copied!",
      details: "Details",
      visit: "Visit",
    },
    modal: {
      highlights: "Key Highlights",
      problem: "Core Focus",
      stack: "Tech Stack",
      launch: "Launch Application",
      copy: "Copy Subdomain",
      close: "Close",
    },
    cmd: {
      placeholder: "Search apps, features, or quick actions...",
      appsGroup: "Jump to Application",
      actionsGroup: "Quick Actions",
      switchLang: "Switch Language to Bahasa Indonesia",
      switchThemeDark: "Switch to Dark Mode (Obsidian)",
      switchThemeLight: "Switch to Light Mode (Daylight)",
      empty: "No matching results found.",
      hint: "ESC close · ENTER select",
    },
    footer: {
      eyebrow: "ECOSYSTEM ARCHITECTURE",
      title: "Engineered for Speed, Craft & Open Access",
      desc: "Every product on mosyahi.my.id is built guest-first, ultra-responsive across devices, and crafted with obsessive attention to interaction design.",
      stats: [
        { value: "6", label: "Live Products" },
        { value: "100%", label: "Free & Guest-First" },
        { value: "60fps", label: "WebGL & Motion UI" },
        { value: "Edge", label: "Vercel Global Network" },
      ],
      rights: "Designed & engineered by Moch Syarif Hidayat (Mosyahi).",
    },
  },
} as const;
