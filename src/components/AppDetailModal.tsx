"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy, X } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

export function AppDetailModal() {
  const { lang, selectedApp, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].modal;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!selectedApp) return;
    await navigator.clipboard.writeText(selectedApp.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <AnimatePresence>
      {selectedApp && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedApp(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedApp(null)}
              aria-label={copy.close}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span
                className={`rounded-full bg-gradient-to-r ${selectedApp.accentFrom} ${selectedApp.accentTo} px-3 py-0.5 font-mono text-[10px] font-semibold text-white`}
              >
                {selectedApp.badge[lang]}
              </span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                {selectedApp.version}
              </span>
              <span className="font-mono text-xs text-cyan-400">
                {selectedApp.subdomain}
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl font-bold">{selectedApp.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedApp.summary[lang]}
            </p>

            <div className="mt-5">
              <AppMiniPreview appId={selectedApp.id} tall />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {selectedApp.metrics.map((m) => (
                <div
                  key={m.label.en}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-3 text-center"
                >
                  <div className="font-display text-lg font-bold">{m.value}</div>
                  <div className="font-mono text-[10px] text-[var(--text-muted)]">
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.025] p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                {copy.problem}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {selectedApp.problemSolved[lang]}
              </p>
            </div>

            <div className="mt-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {copy.highlights}
              </div>
              <ul className="mt-2.5 space-y-2">
                {selectedApp.highlights[lang].map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {copy.stack}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedApp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[var(--border-subtle)] bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              <a
                href={selectedApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r ${selectedApp.accentFrom} ${selectedApp.accentTo} px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01]`}
              >
                {copy.launch}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-white/5 px-4 py-3 font-mono text-xs transition hover:border-cyan-400/50"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : copy.copy}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
