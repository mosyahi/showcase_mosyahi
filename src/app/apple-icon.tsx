import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8fafc",
          borderRadius: "40px",
          border: "4px solid #e2e8f0",
        }}
      >
        <svg width="136" height="136" viewBox="0 0 100 100" fill="none">
          <path
            d="M22 68 C19 68 18 63 20 57 L28 33 C31 24 39 24 44 31 L56 49 C60 55 57 65 50 65 C43 65 40 57 35 49 C30 42 25 45 22 53"
            stroke="#1d4ed8"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M78 68 C81 68 82 63 80 57 L72 33 C69 24 61 24 56 31 L44 49 C40 55 43 65 50 65 C57 65 60 57 65 49 C70 42 75 45 78 53"
            stroke="#1d4ed8"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M20 59 C18 68 27 72 34 65 L42 54"
            stroke="#1d4ed8"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M80 59 C82 68 73 72 66 65 L58 54"
            stroke="#1d4ed8"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
