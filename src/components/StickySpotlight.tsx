"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

export function StickySpotlight() {
  const { lang, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].spotlight;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = APPS[activeIndex];

  return (
    <section id="spotlight" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-400">
            {copy.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {APPS.map((app, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group relative w-full rounded-2xl p-4 text-left transition-all glass-card ${
                    selected
                      ? "border-cyan-400/60 shadow-lg shadow-cyan-500/15 ring-1 ring-cyan-400/30"
                      : "opacity-85 hover:opacity-100 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${app.accentFrom} ${app.accentTo}`}
                      />
                      <span className="font-display text-base font-bold">{app.name}</span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                        {app.version}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {app.tagline[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Morphing Device Mockup Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeApp.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="liquid-glass overflow-hidden rounded-[32px] p-5 sm:p-7 shadow-2xl"
              >
                {/* Browser / Window Chrome */}
                <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-black/25 px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="truncate font-mono text-xs text-[var(--text-secondary)]">
                    https://{activeApp.subdomain}
                  </div>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    LIVE
                  </span>
                </div>

                {/* Live Animated Preview Stage */}
                <AppMiniPreview appId={activeApp.id} tall />

                {/* Details */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block rounded-full bg-gradient-to-r ${activeApp.accentFrom} ${activeApp.accentTo} px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white`}
                      >
                        {activeApp.badge[lang]}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold">{activeApp.name}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      {activeApp.metrics.map((m) => (
                        <div
                          key={m.label.en}
                          className="rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-3 py-1.5 text-center"
                        >
                          <div className="font-display text-sm font-bold">{m.value}</div>
                          <div className="font-mono text-[9px] text-[var(--text-muted)]">
                            {m.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeApp.summary[lang]}
                  </p>

                  <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.025] p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                      {copy.problemLabel}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {activeApp.problemSolved[lang]}
                    </p>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeApp.highlights[lang].map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={activeApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${activeApp.accentFrom} ${activeApp.accentTo} px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.02]`}
                    >
                      {copy.openApp}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedApp(activeApp)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2.5 text-xs font-medium transition hover:border-cyan-400/50"
                    >
                      <Layers className="h-3.5 w-3.5 text-cyan-400" />
                      {copy.inspectDetails}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
