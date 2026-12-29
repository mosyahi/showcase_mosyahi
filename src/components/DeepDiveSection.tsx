"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

export function DeepDiveSection() {
  const { lang, theme } = useApp();
  const copy = UI_COPY[lang].deepDive;
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const selected = APPS[activeIdx];
  const badgeBg = theme === "dark" ? selected.darkBg : selected.pastelBg;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(selected.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section
      id="deep-dive"
      className="scroll-mt-20 border-y-2 border-[var(--border-color)] bg-[var(--bg-band)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border-2 border-[#18181b] bg-[#82e4d8] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b] shadow-[2px_2px_0_#18181b]">
            {copy.badge}
          </span>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">{copy.subtitle}</p>
        </div>

        {/* Interactive App Selector Tabs (horizontally scrollable on narrow mobile) */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
          {APPS.map((app, i) => {
            const active = i === activeIdx;
            const bg = active ? (theme === "dark" ? app.darkBg : app.pastelBg) : undefined;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  setActiveIdx(i);
                  setCopied(false);
                }}
                style={active ? { backgroundColor: bg } : undefined}
                className={`shrink-0 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition ${
                  active
                    ? `border-[#18181b] shadow-[3px_3px_0_#18181b] ${theme === "dark" ? "text-white" : "text-[#18181b]"}`
                    : "border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                0{i + 1}. {app.name}
              </button>
            );
          })}
        </div>

        {/* Selected App Story Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="neo-card-lg mt-5 grid grid-cols-1 gap-6 rounded-2xl p-5 sm:p-7 lg:grid-cols-12"
          >
            {/* Left: Narrative Story & Solution */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ backgroundColor: badgeBg }}
                  className={`rounded-lg border-2 border-[#18181b] px-2.5 py-1 text-xs font-extrabold ${
                    theme === "dark" ? "text-white" : "text-[#18181b]"
                  }`}
                >
                  {selected.badge[lang]}
                </span>
                <span className="font-mono text-xs font-bold">{selected.version}</span>
                <span className="font-mono text-xs text-[var(--muted)]">· {selected.subdomain}</span>
              </div>

              <h3 className="font-display text-2xl font-black sm:text-3xl">{selected.name}</h3>

              <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider">
                  {copy.storyTitle}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {selected.story[lang]}
                </p>
              </div>

              <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-4">
                <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider">
                  {copy.solutionTitle}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {selected.solution[lang]}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selected.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Live Animated Preview, Metrics, Highlights & Actions */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-4">
                <AppMiniPreview appId={selected.id} tall />

                <div className="grid grid-cols-3 gap-2">
                  {selected.metrics.map((m) => (
                    <div
                      key={m.label.en}
                      className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 text-center"
                    >
                      <div className="font-display text-sm font-black sm:text-base">{m.value}</div>
                      <div className="font-mono text-[9.5px] font-semibold text-[var(--muted)]">
                        {m.label[lang]}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="mb-2 font-mono text-[11px] font-extrabold uppercase tracking-wider">
                    {copy.highlightsTitle}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {selected.highlights[lang].map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#faae2b] px-4 py-2.5 text-xs font-extrabold text-[#18181b] sm:text-sm"
                >
                  {copy.openBtn} {selected.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="neo-btn-surface inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-mono text-xs font-bold"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? copy.copiedBtn : copy.copyBtn}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
