import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { AppProvider } from "@/components/AppProvider";
import { fetchGitHubEcosystem } from "@/lib/github";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mosyahi — Ekosistem Produk Digital & Indie Builder",
  description:
    "Ekosistem enam aplikasi praktis karya Mosyahi: JaboTransit 3D, Anteroid Space Explorer, MyDevice Rust Desktop Utility, Urusin, RuangOrtu, dan CATSimulasi.",
  metadataBase: new URL("https://mosyahi.my.id"),
  verification: {
    google: "UiJFN5tpAGz_GE6zcoSrVNe8LEs-uap1kf7j2IwzQfY",
  },
  openGraph: {
    title: "Mosyahi — Ekosistem Produk Digital",
    description:
      "Enam aplikasi praktis untuk mobilitas, eksplorasi antariksa, utilitas Windows, birokrasi, parenting, dan latihan CAT CPNS.",
    url: "https://mosyahi.my.id",
    siteName: "Mosyahi",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialGithub = await fetchGitHubEcosystem();

  return (
    <html
      lang="id"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#faae2b] selection:text-[#18181b]">
        <AppProvider initialGithub={initialGithub}>{children}</AppProvider>
        <Analytics />
      </body>
    </html>
  );
}
