"use client";

const ITEMS = [
  "WebGL 3D Real-Jakarta",
  "NASA Open APIs & CelesTrak",
  "Rust & Tauri v2 Native (~3.7 MB)",
  "MapLibre GL · 7,045+ GTFS Stops",
  "BLAKE3 Parallel Disk Engine",
  "IDAI · Kemenkes · WHO Formulas",
  "BKN CAT CPNS 110-Q Simulator",
  "54 Regional Civic Overrides",
  "Next.js 16 · React 19 · Tailwind v4",
];

export function TechMarquee() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-[var(--border-subtle)] bg-white/[0.02] py-4 backdrop-blur-xl">
      <div className="flex w-max animate-marquee items-center gap-6">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[var(--text-secondary)] shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
            <span className="whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
