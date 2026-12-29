import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mosyahi — Ekosistem Produk Digital",
    short_name: "Mosyahi",
    description:
      "Ekosistem 6 aplikasi praktis, gratis, dan guest-first karya Mosyahi untuk Indonesia: JaboTransit, Anteroid, MyDevice, Urusin, RuangOrtu, dan CATSimulasi.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfaf4",
    theme_color: "#faae2b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
