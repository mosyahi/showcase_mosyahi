"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy, X } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

export function AppDetailModal() {
  const { lang, selectedApp, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].modal;
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedApp) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [selectedApp]);

  const handleCopy = async () => {
    if (!selectedApp) return;
    await navigator.clipboard.writeText(selectedApp.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {selectedApp && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedApp(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedApp.name}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="neo-card-lg relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl p-5 sm:p-7"
          >
            <button
              type="button"
              onClick={() => setSelectedApp(null)}
              aria-label={copy.close}
              className="neo-btn-surface absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181b]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-12">
              <span
                style={{ backgroundColor: selectedApp.pastelBg }}
                className="rounded-lg border-2 border-[#18181b] px-2.5 py-0.5 text-xs font-extrabold text-[#18181b]"
              >
                {selectedApp.badge[lang]}
              </span>
              <span className="font-mono text-xs font-bold">{selectedApp.version}</span>
              <span className="font-mono text-xs text-[var(--muted)]">
                · {selectedApp.subdomain}
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl font-black">{selectedApp.name}</h3>

            <div className="mt-4">
              <AppMiniPreview appId={selectedApp.id} tall />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {selectedApp.metrics.map((m) => (
                <div
                  key={m.label.en}
                  className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 text-center"
                >
                  <div className="font-display text-base font-black">{m.value}</div>
                  <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <div className="font-mono text-[10px] font-extrabold uppercase">{copy.story}</div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {selectedApp.story[lang]}
                </p>
              </div>
              <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                <div className="font-mono text-[10px] font-extrabold uppercase">
                  {copy.solution}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {selectedApp.solution[lang]}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 font-mono text-[10px] font-extrabold uppercase">
                {copy.highlights}
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {selectedApp.highlights[lang].map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedApp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-bold"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t-2 border-[var(--border-color)] pt-4">
              <a
                href={selectedApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#faae2b] px-5 py-3 text-sm font-extrabold text-[#18181b]"
              >
                {copy.launch}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="neo-btn-surface inline-flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-xs font-bold"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                {copied ? copy.copied : copy.copy}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
