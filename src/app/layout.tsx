import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { AppProvider } from "@/components/AppProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mosyahi — Digital Product Ecosystem",
  description:
    "Interactive showcase of digital products crafted by Mosyahi: JaboTransit 3D, Anteroid Space Explorer, MyDevice Rust Desktop Utility, Urusin, RuangOrtu, and CATSimulasi.",
  metadataBase: new URL("https://mosyahi.my.id"),
  verification: {
    google: "UiJFN5tpAGz_GE6zcoSrVNe8LEs-uap1kf7j2IwzQfY",
  },
  openGraph: {
    title: "Mosyahi — Digital Product Ecosystem",
    description:
      "Explore 6 interactive web, 3D WebGL, and native Rust applications built for Indonesia and beyond.",
    url: "https://mosyahi.my.id",
    siteName: "Mosyahi",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <AppProvider>{children}</AppProvider>
        <Analytics />
      </body>
    </html>
  );
}
