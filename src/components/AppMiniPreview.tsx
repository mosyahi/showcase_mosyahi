"use client";

import { motion } from "framer-motion";
import { type AppProject } from "@/lib/i18n";

export function AppMiniPreview({
  appId,
  tall = false,
}: {
  appId: AppProject["id"];
  tall?: boolean;
}) {
  const heightClass = tall ? "h-56 sm:h-60" : "h-48";

  // 1. JaboTransit — Bold Neo-Brutalist Jakarta transit tracks with moving trains
  if (appId === "jabotransit") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-[#18181b] bg-[#ecfeff]`}
      >
        {/* Subtle map grid */}
        <svg viewBox="0 0 360 160" className="h-full w-full" fill="none">
          {[32, 64, 96, 128].map((y) => (
            <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#a5f3fc" strokeWidth="1" />
          ))}
          {[60, 120, 180, 240, 300].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="160" stroke="#a5f3fc" strokeWidth="1" />
          ))}

          {/* MRT / KRL / LRT tracks */}
          <path
            d="M22 128 L108 128 L168 78 L266 78 L342 30"
            stroke="#18181b"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 128 L108 128 L168 78 L266 78 L342 30"
            stroke="#06b6d4"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 36 L112 36 L168 78 L226 126 L338 126"
            stroke="#18181b"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 36 L112 36 L168 78 L226 126 L338 126"
            stroke="#faae2b"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M168 78 L244 36 L342 36"
            stroke="#16a34a"
            strokeWidth="3"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          {/* Moving Train Capsule 1 */}
          <motion.circle
            r="6.5"
            fill="#faae2b"
            stroke="#18181b"
            strokeWidth="2.5"
            initial={{ cx: 22, cy: 128 }}
            animate={{ cx: [22, 108, 168, 266, 342], cy: [128, 128, 78, 78, 30] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Moving Train Capsule 2 */}
          <motion.circle
            r="5.5"
            fill="#ffffff"
            stroke="#18181b"
            strokeWidth="2.2"
            initial={{ cx: 338, cy: 126 }}
            animate={{ cx: [338, 226, 168, 112, 26], cy: [126, 126, 78, 36, 36] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Pulsing Dukuh Atas Interchange */}
          <motion.circle
            cx="168"
            cy="78"
            r="12"
            fill="#18181b"
            initial={{ opacity: 0.14 }}
            animate={{ opacity: [0.22, 0.04, 0.22] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <circle cx="168" cy="78" r="6" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
          <circle cx="108" cy="128" r="4.5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <circle cx="266" cy="78" r="4.5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
        </svg>

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-lg border-2 border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b] shadow-[2px_2px_0_#18181b]">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          MRT · 2 mnt
        </div>
        <div className="absolute right-2.5 bottom-2.5 rounded-lg border-2 border-[#18181b] bg-[#faae2b] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
          7.045+ HALTE
        </div>
      </div>
    );
  }

  // 2. Anteroid — Comic-framed deep indigo Solar System with spinning orbits & radar
  if (appId === "anteroid") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-[#18181b] bg-[#1e1b4b] flex items-center justify-center`}
      >
        {/* Radar sweep */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute h-44 w-44 rounded-full opacity-35"
          style={{
            background: "conic-gradient(from 0deg, #82e4d8 0deg, transparent 70deg)",
          }}
        />
        {/* Orbit 1: Earth */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute h-24 w-24 rounded-full border-2 border-dashed border-[#a5b4fc]/60"
        >
          <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#18181b] bg-[#38bdf8]" />
        </motion.div>
        {/* Orbit 2: Ringed Saturn */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute h-36 w-36 rounded-full border-2 border-[#c4b5fd]/50"
        >
          <div className="absolute top-2 right-0 flex items-center justify-center">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#18181b] bg-[#fde047]" />
            <span className="absolute h-1.5 w-7 -rotate-12 rounded-full border border-[#fde047]" />
          </div>
        </motion.div>
        {/* Pulsing Golden Sun */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 h-10 w-10 rounded-full border-2 border-[#18181b] bg-[#faae2b] shadow-[0_0_20px_rgba(250,174,43,0.65)]"
        />

        <div className="absolute top-2.5 left-2.5 rounded-lg border-2 border-[#18181b] bg-[#ddd6fe] px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b] shadow-[2px_2px_0_#18181b]">
          ISS · SATRIA-1
        </div>
        <div className="absolute right-2.5 bottom-2.5 rounded-lg border-2 border-[#18181b] bg-[#82e4d8] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
          NASA NeoWs
        </div>
      </div>
    );
  }

  // 3. MyDevice — Chunky Rust monitor card with animated waveform & BLAKE3 spinner
  if (appId === "mydevice") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-[#18181b] bg-[#fff7ed] p-3 flex flex-col justify-between gap-2`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            CPU 0.2%
          </span>
          <span className="rounded-md border-2 border-[#18181b] bg-[#fed7aa] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
            ~3.7 MB
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-2">
          <div className="col-span-8 rounded-lg border-2 border-[#18181b] bg-white p-2 shadow-[2px_2px_0_#18181b]">
            <svg viewBox="0 0 200 50" className="h-11 w-full" fill="none">
              <motion.path
                d="M0 38 Q22 24 44 30 T88 18 T132 26 T176 12 L200 18 L200 50 L0 50 Z"
                fill="#fed7aa"
                animate={{ opacity: [0.55, 0.9, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              <motion.path
                d="M0 38 Q22 24 44 30 T88 18 T132 26 T176 12 L200 18"
                stroke="#18181b"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0.25 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              />
            </svg>
          </div>
          <div className="col-span-4 flex flex-col items-center justify-center rounded-lg border-2 border-[#18181b] bg-[#18181b] p-2 text-white shadow-[2px_2px_0_#f97316]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-[#faae2b] font-mono text-[8px] font-bold text-[#faae2b]"
            >
              B3
            </motion.div>
            <span className="mt-1 font-mono text-[8px] text-[#fed7aa]">BLAKE3</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9.5px] font-bold text-[#7c2d12]">
          <span>RUST + TAURI v2</span>
          <span>RAM ~18 MB</span>
        </div>
      </div>
    );
  }

  // 4. Urusin — Playful yellow civic wizard with sequentially ticking green checks
  if (appId === "urusin") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-[#18181b] bg-[#fef9c3] p-3 flex flex-col justify-between gap-2`}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-md border-2 border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b]">
            DECISION WIZARD
          </span>
          <span className="rounded-md border-2 border-[#18181b] bg-[#faae2b] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
            54 WIL
          </span>
        </div>

        <div className="my-auto space-y-1.5">
          {[
            { label: "e-KTP & KK", tag: "Asli", delay: 0 },
            { label: "Paspor RI · M-Paspor", tag: "Online", delay: 0.55 },
            { label: "Coretax SPT & NIB", tag: "Print", delay: 1.1 },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border-2 border-[#18181b] bg-white px-2.5 py-1 shadow-[2px_2px_0_#18181b]"
            >
              <div className="flex min-w-0 items-center gap-2">
                <motion.span
                  animate={{
                    scale: [0.85, 1.18, 1],
                    backgroundColor: ["#fde68a", "#4ade80", "#22c55e"],
                  }}
                  transition={{ duration: 2.2, delay: row.delay, repeat: Infinity, repeatDelay: 0.8 }}
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#18181b] text-[10px] font-black text-[#18181b]"
                >
                  ✓
                </motion.span>
                <span className="truncate text-[11px] font-bold text-[#18181b]">{row.label}</span>
              </div>
              <span className="ml-2 shrink-0 rounded bg-[#fef08a] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#18181b]">
                {row.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[9.5px] font-bold text-[#713f12]">
          <span>24 LAYANAN RI</span>
          <span>10 LIFE EVENTS</span>
        </div>
      </div>
    );
  }

  // 5. RuangOrtu — Soft rose pediatric box with animated filling syringe & pulsing triage pills
  if (appId === "ruangortu") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-[#18181b] bg-[#ffe4e6] p-3 flex flex-col justify-between gap-2`}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-md border-2 border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b]">
            IDAI · WHO
          </span>
          <span className="rounded-md border-2 border-[#18181b] bg-[#fecdd3] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
            0–60 BLN
          </span>
        </div>

        <div className="my-auto rounded-lg border-2 border-[#18181b] bg-white p-2 shadow-[3px_3px_0_#18181b]">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#18181b]">
            <span>Spuit Parasetamol</span>
            <span className="font-mono text-rose-600">4.5 ml</span>
          </div>
          <div className="mt-1.5 flex items-center gap-1">
            <div className="h-5 w-1.5 rounded-sm bg-[#18181b]" />
            <div className="h-1.5 w-2.5 bg-[#18181b]" />
            <div className="relative h-6 flex-1 overflow-hidden rounded-md border-2 border-[#18181b] bg-[#fff1f2]">
              <motion.div
                animate={{ width: ["25%", "76%", "52%"] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="h-full bg-[#fb7185]"
              />
              <div className="pointer-events-none absolute inset-0 flex justify-evenly">
                {[1, 2, 3, 4].map((t) => (
                  <span key={t} className="h-2.5 w-0.5 bg-[#18181b]/45" />
                ))}
              </div>
            </div>
            <div className="h-2 w-2 rounded-r bg-[#18181b]" />
          </div>
          <div className="mt-2 flex gap-1.5 font-mono text-[9px] font-extrabold text-[#18181b]">
            <span className="flex-1 rounded border border-[#18181b] bg-[#bbf7d0] py-0.5 text-center">
              Pantau
            </span>
            <span className="flex-1 rounded border border-[#18181b] bg-[#fef08a] py-0.5 text-center">
              Dokter
            </span>
            <motion.span
              animate={{ opacity: [1, 0.55, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="flex-1 rounded border border-[#18181b] bg-[#fda4af] py-0.5 text-center"
            >
              IGD 119
            </motion.span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9.5px] font-bold text-[#881337]">
          <span>TRIAGE 30 DTK</span>
          <span>MPASI 7 HARI</span>
        </div>
      </div>
    );
  }

  // 6. CATSimulasi — Mint exam box with pulsing active question & TWK/TIU/TKP bars
  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl border-2 border-[#18181b] bg-[#dcfce7] p-3 flex flex-col justify-between gap-2`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-md border-2 border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b]">
          CAT SKD · BKN
        </span>
        <motion.span
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="rounded-md border-2 border-[#18181b] bg-[#faae2b] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]"
        >
          98:45
        </motion.span>
      </div>

      <div className="my-auto grid grid-cols-12 items-center gap-2">
        <div className="col-span-6 grid grid-cols-5 gap-1 rounded-lg border-2 border-[#18181b] bg-white p-1.5 shadow-[2px_2px_0_#18181b]">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <motion.div
              key={n}
              animate={n === 8 ? { scale: [1, 1.16, 1] } : undefined}
              transition={{ duration: 1.3, repeat: Infinity }}
              className={`flex h-5 items-center justify-center rounded border border-[#18181b] font-mono text-[9px] font-extrabold text-[#18181b] ${
                n === 4
                  ? "bg-[#fef08a]"
                  : n < 8
                    ? "bg-[#86efac]"
                    : n === 8
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#f4f4f5]"
              }`}
            >
              {n}
            </motion.div>
          ))}
        </div>

        <div className="col-span-6 space-y-1.5 rounded-lg border-2 border-[#18181b] bg-white p-2 shadow-[2px_2px_0_#18181b]">
          {[
            { label: "TWK", pct: "82%", color: "#7dd3fc" },
            { label: "TIU", pct: "92%", color: "#c4b5fd" },
            { label: "TKP", pct: "88%", color: "#86efac" },
          ].map((s, i) => (
            <div key={s.label}>
              <div className="flex justify-between font-mono text-[8.5px] font-bold text-[#18181b]">
                <span>{s.label}</span>
                <span>Lulus ✓</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded border border-[#18181b] bg-[#f4f4f5]">
                <motion.div
                  initial={{ width: "20%" }}
                  animate={{ width: s.pct }}
                  transition={{ duration: 1.9, delay: i * 0.25, repeat: Infinity, repeatType: "reverse" }}
                  style={{ backgroundColor: s.color }}
                  className="h-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9.5px] font-bold text-[#14532d]">
        <span>110 SOAL PENUH</span>
        <span>6 JALUR PG</span>
      </div>
    </div>
  );
}
