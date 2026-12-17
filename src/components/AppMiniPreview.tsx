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
  const heightClass = tall ? "h-56 sm:h-64" : "h-40 sm:h-44";

  if (appId === "jabotransit") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#07111d] border border-cyan-500/20`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(6,182,212,0.22),transparent_60%)]" />
        <svg viewBox="0 0 400 180" className="h-full w-full">
          <defs>
            <linearGradient id="jtLine1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="jtLine2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          {/* Isometric city grid */}
          {[30, 60, 90, 120, 150].map((y) => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          ))}
          {[50, 100, 150, 200, 250, 300, 350].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="180" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          ))}
          {/* MRT / KRL lines */}
          <motion.path
            d="M 24 140 C 100 135, 130 65, 200 72 C 270 79, 310 38, 378 44"
            fill="none"
            stroke="url(#jtLine1)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
          <motion.path
            d="M 35 42 C 110 48, 155 120, 230 116 C 295 112, 330 136, 376 130"
            fill="none"
            stroke="url(#jtLine2)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          />
          {[
            { cx: 70, cy: 120, c: "#22d3ee" },
            { cx: 200, cy: 72, c: "#38bdf8" },
            { cx: 318, cy: 48, c: "#60a5fa" },
            { cx: 230, cy: 116, c: "#f59e0b" },
          ].map((node, i) => (
            <g key={i}>
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r="11"
                fill={node.c}
                initial={{ opacity: 0.28 }}
                animate={{ opacity: [0.32, 0.08, 0.32] }}
                transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
              />
              <circle cx={node.cx} cy={node.cy} r="4.5" fill={node.c} />
            </g>
          ))}
        </svg>
        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/55 px-2.5 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur-md border border-cyan-400/20">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          WEBGL 3D · 8 MODA · 7.045 HALTE
        </div>
      </div>
    );
  }

  if (appId === "anteroid") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#070514] border border-violet-500/25 flex items-center justify-center`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.22),transparent_65%)]" />
        {/* Orbital rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="relative h-28 w-28 rounded-full border border-violet-400/35"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute h-44 w-44 rounded-full border border-fuchsia-400/20 border-dashed"
        >
          <span className="absolute top-6 right-1 h-2.5 w-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9]" />
        </motion.div>
        {/* Glowing Sun core */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-10 w-10 rounded-full bg-gradient-to-br from-amber-300 via-orange-500 to-fuchsia-600 shadow-[0_0_32px_rgba(245,158,11,0.7)]"
        />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/55 px-2.5 py-1 font-mono text-[10px] text-violet-300 backdrop-blur-md border border-violet-400/20">
          <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-ping" />
          NASA NeoWs · ISS + 5 SATELIT ID
        </div>
      </div>
    );
  }

  if (appId === "mydevice") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#06110e] border border-emerald-500/25 p-4 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.2),transparent_60%)]" />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-emerald-300">
          <span>RUST + TAURI v2</span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 border border-emerald-500/30">
            ~3.7 MB
          </span>
        </div>
        <div className="relative grid grid-cols-3 gap-2 my-auto">
          {[
            { label: "IDLE CPU", val: "0.2%", bar: "18%" },
            { label: "TRAY RAM", val: "18 MB", bar: "24%" },
            { label: "BLAKE3", val: "4.2 GB/s", bar: "88%" },
          ].map((m, idx) => (
            <div key={m.label} className="rounded-xl bg-white/5 p-2.5 border border-white/10">
              <div className="font-mono text-[9px] text-slate-400">{m.label}</div>
              <div className="mt-1 font-display text-sm font-bold text-white">{m.val}</div>
              <div className="mt-2 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: "10%" }}
                  animate={{ width: m.bar }}
                  transition={{ duration: 1.4, delay: idx * 0.2, repeat: Infinity, repeatType: "reverse" }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="relative flex items-center gap-2 font-mono text-[10px] text-emerald-300/90">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          0% TELEMETRY · WIN 10/11 x64
        </div>
      </div>
    );
  }

  if (appId === "urusin") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#140e06] border border-amber-500/25 p-4 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.22),transparent_60%)]" />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-amber-300">
          <span>DECISION WIZARD</span>
          <span>54 WILAYAH · 19 PROV</span>
        </div>
        <div className="relative space-y-2 my-auto">
          {[
            { step: "01", text: "e-KTP · KK · Paspor RI · Coretax", w: "92%" },
            { step: "02", text: "Smart Checklist & Regional Overrides", w: "78%" },
            { step: "03", text: "10 Life Events · Siap Cetak / WA", w: "100%" },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0.65, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity, repeatType: "reverse" }}
              className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-1.5 border border-amber-400/15"
            >
              <span className="font-mono text-[10px] font-bold text-amber-400">{item.step}</span>
              <span className="truncate text-[11px] text-slate-200">{item.text}</span>
            </motion.div>
          ))}
        </div>
        <div className="relative font-mono text-[10px] text-amber-300/90">
          24 PANDUAN BIROKRASI TERVERIFIKASI
        </div>
      </div>
    );
  }

  if (appId === "ruangortu") {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#160810] border border-rose-500/25 p-4 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(244,63,94,0.22),transparent_60%)]" />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-rose-300">
          <span>IDAI · KEMENKES · WHO</span>
          <span>0–60 BLN</span>
        </div>
        <div className="relative my-auto space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-slate-200">
            <span>Visual Spuit Parasetamol</span>
            <span className="font-mono text-rose-300">4.5 ml</span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
            <motion.div
              animate={{ width: ["35%", "72%", "52%"] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="h-full rounded-full bg-gradient-to-r from-rose-400 to-pink-500"
            />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300 border border-emerald-400/30">
              PANTAU
            </span>
            <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[9px] text-amber-300 border border-amber-400/30">
              DOKTER 24J
            </span>
            <span className="rounded-md bg-rose-500/20 px-2 py-0.5 font-mono text-[9px] text-rose-300 border border-rose-400/30">
              IGD 119
            </span>
          </div>
        </div>
        <div className="relative font-mono text-[10px] text-rose-300/90">
          TRIAGE 30 DETIK · GENERATOR MPASI 7 HARI
        </div>
      </div>
    );
  }

  // catsimulasi
  return (
    <div className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#090c1d] border border-indigo-500/25 p-4 flex flex-col justify-between`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(99,102,241,0.24),transparent_60%)]" />
      <div className="relative flex items-center justify-between font-mono text-[10px] text-indigo-300">
        <span>STANDAR BKN SKD</span>
        <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 border border-indigo-400/30">
          99:42
        </span>
      </div>
      <div className="relative grid grid-cols-3 gap-2 my-auto">
        {[
          { label: "TWK", val: "30", pct: "82%" },
          { label: "TIU", val: "35", pct: "90%" },
          { label: "TKP", val: "45", pct: "86%" },
        ].map((item, i) => (
          <div key={item.label} className="rounded-xl bg-white/5 p-2 border border-indigo-400/15 text-center">
            <div className="font-mono text-[9px] text-indigo-300">{item.label}</div>
            <div className="font-display text-sm font-bold text-white">{item.val}</div>
            <div className="mt-1.5 h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: "20%" }}
                animate={{ width: item.pct }}
                transition={{ duration: 1.8, delay: i * 0.25, repeat: Infinity, repeatType: "reverse" }}
                className="h-full bg-gradient-to-r from-sky-400 to-indigo-400"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="relative font-mono text-[10px] text-indigo-300/90">
        110 SOAL · 6 JALUR PASSING GRADE · GUEST-FIRST
      </div>
    </div>
  );
}
