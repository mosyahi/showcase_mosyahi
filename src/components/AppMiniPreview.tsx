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
  const heightClass = tall ? "h-56 sm:h-64" : "h-44 sm:h-48";

  // 1. JABOTRANSIT — Live Jakarta 3D Transit Map with moving MRT/KRL trains & interchanges
  if (appId === "jabotransit") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#050e1a] border border-cyan-500/25`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(6,182,212,0.22),transparent_62%)]" />

        {/* Live ETA floating pill */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] text-cyan-300 border border-cyan-400/25 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          MRT Bundaran HI · 2 mnt
        </div>

        <svg viewBox="0 0 420 190" className="h-full w-full">
          <defs>
            <linearGradient id="mrtLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="krlLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <linearGradient id="lrtLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>

          {/* 3D City Isometric Grid */}
          {[32, 64, 96, 128, 160].map((y) => (
            <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          ))}
          {[52, 104, 156, 208, 260, 312, 364].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="190" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          ))}

          {/* Stylized 3D Jakarta skyline blocks */}
          {[
            { x: 162, y: 36, w: 16, h: 36 },
            { x: 184, y: 24, w: 18, h: 48 },
            { x: 208, y: 42, w: 14, h: 30 },
            { x: 318, y: 50, w: 16, h: 28 },
          ].map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="3"
              fill="rgba(56,189,248,0.12)"
              stroke="rgba(56,189,248,0.28)"
              strokeWidth="1"
            />
          ))}

          {/* MRT Track */}
          <path d="M 28 148 L 125 148 L 195 92 L 305 92 L 385 44" fill="none" stroke="url(#mrtLine)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* KRL Track */}
          <path d="M 30 56 L 140 56 L 195 92 L 260 144 L 388 144" fill="none" stroke="url(#krlLine)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
          {/* LRT Track */}
          <path d="M 195 92 L 268 48 L 385 48" fill="none" stroke="url(#lrtLine)" strokeWidth="2.5" strokeDasharray="5 5" />

          {/* Animated Moving Train 1 (MRT Cyan) */}
          <motion.circle
            r="5.5"
            fill="#ffffff"
            stroke="#22d3ee"
            strokeWidth="2.5"
            initial={{ cx: 28, cy: 148 }}
            animate={{ cx: [28, 125, 195, 305, 385], cy: [148, 148, 92, 92, 44] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Animated Moving Train 2 (KRL Amber) */}
          <motion.circle
            r="5"
            fill="#fef08a"
            stroke="#f59e0b"
            strokeWidth="2"
            initial={{ cx: 388, cy: 144 }}
            animate={{ cx: [388, 260, 195, 140, 30], cy: [144, 144, 92, 56, 56] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Interchange Stations */}
          {[
            { cx: 125, cy: 148, label: "Lebak Bulus", c: "#22d3ee" },
            { cx: 195, cy: 92, label: "Dukuh Atas", c: "#ffffff" },
            { cx: 260, cy: 144, label: "Manggarai", c: "#f59e0b" },
            { cx: 305, cy: 92, label: "HI", c: "#38bdf8" },
          ].map((st, i) => (
            <g key={st.label}>
              <motion.circle
                cx={st.cx}
                cy={st.cy}
                r="10"
                fill={st.c}
                initial={{ opacity: 0.2 }}
                animate={{ opacity: [0.35, 0.06, 0.35] }}
                transition={{ duration: 2.2, delay: i * 0.4, repeat: Infinity }}
              />
              <circle cx={st.cx} cy={st.cy} r="4" fill={st.c} />
              <text x={st.cx} y={st.cy + 16} textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                {st.label}
              </text>
            </g>
          ))}
        </svg>

        <div className="absolute bottom-2.5 left-3 flex items-center gap-2 rounded-lg bg-black/65 px-2.5 py-1 font-mono text-[10px] text-cyan-300 border border-cyan-400/20">
          8 MODA · 7.045 HALTE · REAL-JAKARTA 3D
        </div>
      </div>
    );
  }

  // 2. ANTEROID — 3D Solar System + Sweeping NASA Asteroid Radar + ISS/SATRIA-1 Orbit
  if (appId === "anteroid") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#050312] border border-violet-500/30 flex items-center justify-center`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.25),transparent_65%)]" />

        {/* Sweeping NASA NeoWs Radar Cone */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute h-48 w-48 rounded-full opacity-35"
          style={{
            background: "conic-gradient(from 0deg, rgba(34,211,238,0.45) 0deg, transparent 65deg)",
          }}
        />

        {/* Orbit 1: Earth + ISS */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute h-24 w-24 rounded-full border border-cyan-400/35"
        >
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
            <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-sky-300 to-blue-600 shadow-[0_0_12px_#38bdf8]" />
          </div>
        </motion.div>

        {/* Orbit 2: Saturn with ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute h-36 w-36 rounded-full border border-violet-400/30 border-dashed"
        >
          <div className="absolute top-3 right-1 flex items-center justify-center">
            <span className="h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_10px_#fcd34d]" />
            <span className="absolute h-1.5 w-6 -rotate-12 rounded-full border border-amber-200/80" />
          </div>
        </motion.div>

        {/* Orbit 3: Asteroid NeoWs blip */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="absolute h-48 w-48 rounded-full border border-fuchsia-500/20"
        >
          <span className="absolute bottom-6 left-3 h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_10px_#fb7185]" />
        </motion.div>

        {/* Pulsing Fresnel Sun Core */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 h-9 w-9 rounded-full bg-gradient-to-br from-yellow-200 via-amber-500 to-orange-600 shadow-[0_0_32px_rgba(245,158,11,0.85)]"
        />

        {/* HUD Telemetry Callouts */}
        <div className="absolute top-2.5 left-3 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[9px] text-cyan-300 border border-cyan-400/25">
          ISS · 420 KM · 27.6K KM/H
        </div>
        <div className="absolute top-2.5 right-3 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[9px] text-fuchsia-300 border border-fuchsia-400/25">
          SATRIA-1 · LIVE
        </div>
        <div className="absolute bottom-2.5 left-3 rounded-lg bg-black/65 px-2.5 py-1 font-mono text-[10px] text-violet-300 border border-violet-400/25">
          NASA NeoWs · TATA SURYA 3D · 6-DOF
        </div>
      </div>
    );
  }

  // 3. MYDEVICE — Live Rust Telemetry Waveform + BLAKE3 Scan Ring
  if (appId === "mydevice") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#04100d] border border-emerald-500/30 p-3.5 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.22),transparent_60%)]" />

        <div className="relative flex items-center justify-between font-mono text-[10px] text-emerald-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            MYDEVICE.EXE · RUST + TAURI v2
          </span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 border border-emerald-400/30">
            ~3.7 MB
          </span>
        </div>

        {/* Live Animated CPU/RAM Waveform + BLAKE3 Ring */}
        <div className="relative my-auto grid grid-cols-12 items-center gap-2.5">
          <div className="col-span-8 rounded-xl bg-black/45 p-2.5 border border-emerald-500/20">
            <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
              <span>WIN32/PDH MONITOR</span>
              <span className="text-emerald-400">CPU 0.2% · RAM 18 MB</span>
            </div>
            <svg viewBox="0 0 220 56" className="mt-1.5 h-12 w-full overflow-visible">
              <defs>
                <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0 42 Q 20 34, 40 38 T 80 26 T 120 32 T 160 18 T 200 28 L 220 22 L 220 56 L 0 56 Z"
                fill="url(#waveFill)"
                animate={{ opacity: [0.55, 0.9, 0.55] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
              <motion.path
                d="M0 42 Q 20 34, 40 38 T 80 26 T 120 32 T 160 18 T 200 28 L 220 22"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.35 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              />
            </svg>
          </div>

          {/* BLAKE3 Parallel Scanner Ring */}
          <div className="col-span-4 flex flex-col items-center justify-center rounded-xl bg-black/45 p-2.5 border border-emerald-500/20">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-emerald-500/20 border-t-emerald-400"
              />
              <span className="font-mono text-[9px] font-bold text-emerald-300">BLAKE3</span>
            </div>
            <span className="mt-1 font-mono text-[8.5px] text-slate-400">4.2 GB/s</span>
          </div>
        </div>

        <div className="relative flex items-center justify-between font-mono text-[9.5px] text-emerald-300/90">
          <span>SAFE & DEV CLEANER</span>
          <span>0% TELEMETRY</span>
        </div>
      </div>
    );
  }

  // 4. URUSIN — Animated Civic Document Checklist + Regional Rules Sweeper
  if (appId === "urusin") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#130c04] border border-amber-500/30 p-3.5 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.22),transparent_60%)]" />

        <div className="relative flex items-center justify-between font-mono text-[10px] text-amber-300">
          <span>DECISION WIZARD · 24 LAYANAN</span>
          <span className="rounded bg-amber-500/20 px-1.5 py-0.5 border border-amber-400/30">
            54 WILAYAH
          </span>
        </div>

        {/* Interactive-looking animated document checklist */}
        <div className="relative my-auto space-y-2">
          {[
            { doc: "e-KTP & Kartu Keluarga", tag: "Asli + Digital", delay: 0 },
            { doc: "Paspor RI (M-Paspor) · PP 45/2024", tag: "Online", delay: 0.6 },
            { doc: "Coretax SPT & NIB UMKM", tag: "Siap Cetak / WA", delay: 1.2 },
          ].map((row) => (
            <div
              key={row.doc}
              className="flex items-center justify-between gap-2 rounded-xl bg-black/45 px-3 py-1.5 border border-amber-400/20"
            >
              <div className="flex items-center gap-2 min-w-0">
                <motion.span
                  animate={{ scale: [0.85, 1.15, 1], backgroundColor: ["rgba(245,158,11,0.2)", "rgba(16,185,129,0.9)", "rgba(16,185,129,0.85)"] }}
                  transition={{ duration: 2.6, delay: row.delay, repeat: Infinity, repeatDelay: 1 }}
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                >
                  ✓
                </motion.span>
                <span className="truncate text-[11px] font-medium text-slate-100">{row.doc}</span>
              </div>
              <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[8.5px] text-amber-300">
                {row.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between font-mono text-[9.5px] text-amber-300/90">
          <span>19 PROVINSI OVERRIDES</span>
          <span>10 LIFE EVENTS</span>
        </div>
      </div>
    );
  }

  // 5. RUANGORTU — Animated Visual Medical Syringe (Spuit SVG) + 30s Triage Heartbeat
  if (appId === "ruangortu") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#160710] border border-rose-500/30 p-3.5 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(244,63,94,0.24),transparent_60%)]" />

        <div className="relative flex items-center justify-between font-mono text-[10px] text-rose-300">
          <span>IDAI · KEMENKES · WHO</span>
          <span className="rounded bg-rose-500/20 px-1.5 py-0.5 border border-rose-400/30">
            0–60 BLN
          </span>
        </div>

        {/* Real Animated Visual SVG Syringe (Spuit Parasetamol) */}
        <div className="relative my-auto rounded-xl bg-black/45 p-3 border border-rose-400/20">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-medium text-slate-200">Spuit Parasetamol (BB 11 kg)</span>
            <span className="font-mono font-bold text-rose-300">4.5 ml · Aman</span>
          </div>

          <div className="mt-2.5 flex items-center gap-1">
            {/* Plunger handle */}
            <div className="h-5 w-1.5 rounded-sm bg-slate-400/70" />
            <div className="h-1.5 w-3 bg-slate-400/60" />
            {/* Syringe Barrel */}
            <div className="relative h-6 flex-1 overflow-hidden rounded-md border border-rose-300/40 bg-white/10">
              <motion.div
                animate={{ width: ["28%", "74%", "56%"] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-rose-500 via-pink-400 to-rose-300"
              />
              {/* ml tick marks */}
              <div className="pointer-events-none absolute inset-0 flex justify-evenly">
                {[1, 2, 3, 4, 5].map((tick) => (
                  <span key={tick} className="h-2.5 w-px bg-white/45" />
                ))}
              </div>
            </div>
            {/* Syringe Tip */}
            <div className="h-2 w-2.5 rounded-r-sm bg-rose-200/70" />
          </div>

          {/* 3-Color Triage Indicator */}
          <div className="mt-2.5 flex items-center justify-between gap-1.5 font-mono text-[8.5px]">
            <span className="flex-1 rounded-md bg-emerald-500/20 py-0.5 text-center text-emerald-300 border border-emerald-400/30">
              ● PANTAU
            </span>
            <span className="flex-1 rounded-md bg-amber-500/20 py-0.5 text-center text-amber-300 border border-amber-400/30">
              ● DOKTER 24J
            </span>
            <motion.span
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="flex-1 rounded-md bg-rose-500/25 py-0.5 text-center text-rose-200 border border-rose-400/45"
            >
              ● IGD 119
            </motion.span>
          </div>
        </div>

        <div className="relative flex items-center justify-between font-mono text-[9.5px] text-rose-300/90">
          <span>TRIAGE 30 DETIK</span>
          <span>MPASI 7 HARI</span>
        </div>
      </div>
    );
  }

  // 6. CATSIMULASI — Authentic BKN CAT Exam Grid + Passing Grade Bars
  return (
    <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#070b1c] border border-indigo-500/30 p-3.5 flex flex-col justify-between`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(99,102,241,0.26),transparent_60%)]" />

      <div className="relative flex items-center justify-between font-mono text-[10px] text-indigo-300">
        <span>CAT CPNS SKD · BKN</span>
        <motion.span
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="rounded bg-indigo-500/25 px-2 py-0.5 border border-indigo-400/35 text-white"
        >
          ⏱ 98:45
        </motion.span>
      </div>

      {/* Mini CAT Question Navigator + Score Meters */}
      <div className="relative my-auto grid grid-cols-12 gap-2.5 items-center">
        {/* 10-number question grid */}
        <div className="col-span-6 rounded-xl bg-black/45 p-2 border border-indigo-400/20">
          <div className="mb-1.5 font-mono text-[8px] text-slate-400">NAVIGASI SOAL (110)</div>
          <div className="grid grid-cols-5 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
              const isFlag = num === 4;
              const isDone = num <= 7 && num !== 4;
              return (
                <motion.div
                  key={num}
                  animate={num === 8 ? { scale: [1, 1.15, 1] } : undefined}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className={`flex h-5 items-center justify-center rounded font-mono text-[8.5px] font-bold ${
                    isFlag
                      ? "bg-amber-500/35 text-amber-200 border border-amber-400/50"
                      : isDone
                        ? "bg-emerald-500/30 text-emerald-200 border border-emerald-400/40"
                        : num === 8
                          ? "bg-indigo-500 text-white"
                          : "bg-white/10 text-slate-400"
                  }`}
                >
                  {num}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* TWK / TIU / TKP Passing Grade Bars */}
        <div className="col-span-6 space-y-1.5 rounded-xl bg-black/45 p-2 border border-indigo-400/20">
          {[
            { label: "TWK", score: "110", pct: "84%", color: "from-sky-400 to-blue-500" },
            { label: "TIU", score: "135", pct: "92%", color: "from-indigo-400 to-violet-500" },
            { label: "TKP", score: "194", pct: "88%", color: "from-emerald-400 to-teal-500" },
          ].map((s, i) => (
            <div key={s.label}>
              <div className="flex justify-between font-mono text-[8.5px]">
                <span className="text-slate-300">{s.label}</span>
                <span className="text-emerald-300">{s.score} ✓</span>
              </div>
              <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "25%" }}
                  animate={{ width: s.pct }}
                  transition={{ duration: 2, delay: i * 0.25, repeat: Infinity, repeatType: "reverse" }}
                  className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[9.5px] text-indigo-300/90">
        <span>6 JALUR PASSING GRADE</span>
        <span>REMEDIAL & PEMBAHASAN</span>
      </div>
    </div>
  );
}
