import { ImageResponse } from "next/og";

export const alt =
  "Mosyahi — Ekosistem 6 Produk Digital Gratis & Guest-First untuk Indonesia";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const APP_CHIPS = [
  { name: "JaboTransit", bg: "#a5f3fc" },
  { name: "Anteroid", bg: "#ddd6fe" },
  { name: "MyDevice", bg: "#fed7aa" },
  { name: "Urusin", bg: "#fef08a" },
  { name: "RuangOrtu", bg: "#fecdd3" },
  { name: "CATSimulasi", bg: "#bbf7d0" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fdfaf4",
          backgroundImage:
            "radial-gradient(rgba(24, 24, 27, 0.14) 2px, transparent 2px)",
          backgroundSize: "28px 28px",
          padding: "44px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#ffffff",
            border: "5px solid #18181b",
            borderRadius: "28px",
            boxShadow: "12px 12px 0px #18181b",
            padding: "44px 52px",
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div
                style={{
                  width: "68px",
                  height: "68px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#f8fafc",
                  border: "3px solid #18181b",
                  borderRadius: "16px",
                  boxShadow: "4px 4px 0px #18181b",
                }}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <path
                    d="M22 68 C19 68 18 63 20 57 L28 33 C31 24 39 24 44 31 L56 49 C60 55 57 65 50 65 C43 65 40 57 35 49 C30 42 25 45 22 53"
                    stroke="#1d4ed8"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M78 68 C81 68 82 63 80 57 L72 33 C69 24 61 24 56 31 L44 49 C40 55 43 65 50 65 C57 65 60 57 65 49 C70 42 75 45 78 53"
                    stroke="#1d4ed8"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M20 59 C18 68 27 72 34 65 L42 54"
                    stroke="#1d4ed8"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M80 59 C82 68 73 72 66 65 L58 54"
                    stroke="#1d4ed8"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    color: "#18181b",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Mosyahi
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#52525b",
                  }}
                >
                  Indie Builder Ecosystem
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#faae2b",
                border: "3px solid #18181b",
                borderRadius: "999px",
                boxShadow: "4px 4px 0px #18181b",
                padding: "10px 22px",
                fontSize: "20px",
                fontWeight: 900,
                color: "#18181b",
              }}
            >
              mosyahi.my.id
            </div>
          </div>

          {/* Main Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                backgroundColor: "#82e4d8",
                border: "3px solid #18181b",
                borderRadius: "999px",
                padding: "8px 18px",
                fontSize: "18px",
                fontWeight: 800,
                color: "#18181b",
              }}
            >
              6 Aplikasi Gratis & Guest-First untuk Indonesia
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "58px",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#18181b",
              }}
            >
              <span>Mosyahi — Ekosistem</span>
              <span>Produk Digital</span>
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#52525b",
                maxWidth: "900px",
              }}
            >
              Aplikasi web, 3D WebGL, dan utilitas desktop Windows berbasis Rust — ringan, tanpa iklan, dan terbuka untuk siapa saja.
            </div>
          </div>

          {/* 6 Pastel App Chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {APP_CHIPS.map((app) => (
              <div
                key={app.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: app.bg,
                  border: "3px solid #18181b",
                  borderRadius: "12px",
                  boxShadow: "3px 3px 0px #18181b",
                  padding: "10px 18px",
                  fontSize: "19px",
                  fontWeight: 800,
                  color: "#18181b",
                }}
              >
                {app.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
