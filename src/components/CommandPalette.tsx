"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Moon, Search, Sun } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function CommandPalette() {
  const { lang, toggleLang, theme, toggleTheme, commandOpen, setCommandOpen, setSelectedApp } =
    useApp();
  const copy = UI_COPY[lang].cmd;
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!commandOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [commandOpen]);

  const q = query.trim().toLowerCase();
  const filteredApps = APPS.filter(
    (a) =>
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.subdomain.toLowerCase().includes(q) ||
      a.shortDesc[lang].toLowerCase().includes(q) ||
      a.techStack.some((t) => t.toLowerCase().includes(q))
  );

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-[9999] flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={copy.placeholder}
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="neo-card-lg w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b-2 border-[var(--border-color)] bg-[#faae2b] px-4 py-3 text-[#18181b]">
              <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                aria-label={copy.placeholder}
                className="w-full bg-transparent text-sm font-bold text-[#18181b] outline-none placeholder:text-[#18181b]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181b]"
              />
              <kbd className="rounded border-2 border-[#18181b] bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold">
                ESC
              </kbd>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[60vh] overflow-y-auto overscroll-contain p-3"
            >
              <div className="px-2 py-1 font-mono text-[10px] font-extrabold uppercase text-[var(--muted)]">
                {copy.appsGroup}
              </div>

              {filteredApps.length === 0 ? (
                <div className="py-6 text-center text-xs font-bold text-[var(--muted)]">
                  {copy.empty}
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredApps.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 border-transparent px-2.5 py-2 transition hover:border-[var(--border-color)] hover:bg-[var(--bg-subtle)]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCommandOpen(false);
                          setSelectedApp(app);
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            style={{ backgroundColor: app.pastelBg }}
                            className="h-3 w-3 shrink-0 rounded-full border border-[#18181b]"
                          />
                          <span className="font-display text-sm font-extrabold">{app.name}</span>
                          <span className="font-mono text-[10px] font-bold text-[var(--muted)]">
                            {app.version}
                          </span>
                        </div>
                        <div className="truncate pl-5 text-xs text-[var(--muted)]">
                          {app.shortDesc[lang]}
                        </div>
                      </button>

                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-card)] p-1.5 transition hover:bg-[#faae2b] hover:text-[#18181b]"
                        aria-label={`Open ${app.name}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 px-2 py-1 font-mono text-[10px] font-extrabold uppercase text-[var(--muted)]">
                {copy.actionsGroup}
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    toggleLang();
                    setCommandOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-bold transition hover:bg-[var(--bg-subtle)]"
                >
                  <Globe className="h-4 w-4" />
                  {copy.switchLang}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setCommandOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-bold transition hover:bg-[var(--bg-subtle)]"
                >
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {theme === "dark" ? copy.switchThemeLight : copy.switchThemeDark}
                </button>
              </div>
            </div>

            <div className="border-t-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-[10px] font-bold text-[var(--muted)]">
              {copy.hint}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
