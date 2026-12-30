import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { AppProvider } from "@/components/AppProvider";
import { fetchGitHubEcosystem } from "@/lib/github";
import { fetchSaweriaDonations } from "@/lib/saweria";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500", "700"],
  display: "swap",
});

const SITE_URL = "https://mosyahi.my.id";
const SITE_TITLE = "Mosyahi — Ekosistem 6 Produk Digital Gratis & Interaktif";
const SITE_DESCRIPTION =
  "Jelajahi 6 aplikasi gratis & guest-first karya Mosyahi: JaboTransit 3D Jabodetabek, Anteroid Tata Surya NASA, MyDevice Windows Rust, Urusin birokrasi RI, RuangOrtu tumbuh kembang anak, dan CATSimulasi CPNS BKN.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfaf4" },
    { media: "(prefers-color-scheme: dark)", color: "#16151c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Mosyahi",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Mosyahi",
  category: "Technology",
  keywords: [
    "Mosyahi",
    "Moch Syarif Hidayat",
    "ekosistem aplikasi Indonesia",
    "aplikasi gratis Indonesia",
    "guest-first web apps",
    "JaboTransit",
    "peta KRL MRT LRT TransJakarta 3D",
    "Anteroid",
    "simulasi tata surya NASA 3D",
    "MyDevice",
    "utilitas Windows Rust Tauri",
    "Urusin",
    "panduan dokumen birokrasi Indonesia",
    "RuangOrtu",
    "kalkulator dosis anak IDAI WHO",
    "CATSimulasi",
    "simulasi CAT CPNS SKD BKN",
    "indie builder Indonesia",
    "free web apps",
    "3D WebGL showcase",
  ],
  authors: [{ name: "Moch Syarif Hidayat (Mosyahi)", url: SITE_URL }],
  creator: "Moch Syarif Hidayat (Mosyahi)",
  publisher: "Mosyahi",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "id-ID": SITE_URL,
      "en-US": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "UiJFN5tpAGz_GE6zcoSrVNe8LEs-uap1kf7j2IwzQfY",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "Mosyahi",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@mosyahi",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Mosyahi",
      description: SITE_DESCRIPTION,
      inLanguage: ["id-ID", "en-US"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Moch Syarif Hidayat",
      alternateName: "Mosyahi",
      url: SITE_URL,
      jobTitle: "Indie Builder & Full-Stack Developer",
      sameAs: [
        "https://github.com/mosyahi",
        "https://saweria.co/mosyahi",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#apps`,
      name: "Ekosistem 6 Aplikasi Mosyahi",
      numberOfItems: 6,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "JaboTransit",
            url: "https://jabotransit.mosyahi.my.id",
            applicationCategory: "TravelApplication",
            operatingSystem: "Web, PWA",
            softwareVersion: "3.5.0",
            description:
              "Peta multimoda Jabodetabek dengan 8 moda, 7.045+ halte GTFS resmi, dan Dunia Kota 3D WebGL Real-Jakarta beserta 18 armada 3D.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "Anteroid",
            url: "https://asteroid.mosyahi.my.id",
            applicationCategory: "EducationalApplication",
            operatingSystem: "Web, PWA",
            softwareVersion: "2.0",
            description:
              "Mission Control 3D Tata Surya berbasis NASA Open APIs, pelacak orbit SGP4 real-time ISS dan 5 satelit Indonesia.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareApplication",
            name: "MyDevice",
            url: "https://mydevice.mosyahi.my.id",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Windows 10, Windows 11 (x64)",
            softwareVersion: "3.0.1",
            description:
              "Monitor sistem, pembersih aman & developer cleaner, dan audit keamanan Windows berbasis Rust & Tauri v2 (~3.7 MB, 0% telemetri).",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareApplication",
            name: "Urusin",
            url: "https://urusin.mosyahi.my.id",
            applicationCategory: "ReferenceApplication",
            operatingSystem: "Web",
            softwareVersion: "1.0",
            description:
              "Panduan & checklist interaktif 24 layanan dokumen resmi Indonesia lintas 54 wilayah dengan Interactive Decision Wizard.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "SoftwareApplication",
            name: "RuangOrtu",
            url: "https://ruangortu.mosyahi.my.id",
            applicationCategory: "HealthApplication",
            operatingSystem: "Web, Mobile Web",
            softwareVersion: "1.2.0",
            description:
              "Pendamping tumbuh kembang anak 0–60 bulan berbasis pedoman Kemenkes RI, IDAI & WHO: kalkulator dosis spuit SVG, triage 30 detik, dan menu MPASI.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "SoftwareApplication",
            name: "CATSimulasi",
            url: "https://catsimulasi.mosyahi.my.id",
            applicationCategory: "EducationalApplication",
            operatingSystem: "Web",
            softwareVersion: "1.0",
            description:
              "Simulasi ujian CAT CPNS SKD gratis & guest-first dengan 110 soal (TWK, TIU, TKP), 6 jalur passing grade BKN, dan auto-save.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
      ],
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [initialGithub, initialSaweria] = await Promise.all([
    fetchGitHubEcosystem(),
    fetchSaweriaDonations(),
  ]);

  return (
    <html
      lang="id"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#faae2b] selection:text-[#18181b]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <AppProvider
          initialGithub={initialGithub}
          initialSaweria={initialSaweria}
        >
          {children}
        </AppProvider>
        <Analytics />
      </body>
    </html>
  );
}
