"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Moon, Search, Sun } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function CommandPalette() {
  const { lang, toggleLang, theme, toggleTheme, commandOpen, setCommandOpen, setSelectedApp } =
    useApp();
  const copy = UI_COPY[lang].cmd;
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filteredApps = APPS.filter(
    (a) =>
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.subdomain.toLowerCase().includes(q) ||
      a.tagline[lang].toLowerCase().includes(q) ||
      a.techStack.some((t) => t.toLowerCase().includes(q))
  );

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
              />
              <kbd className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {copy.appsGroup}
              </div>

              {filteredApps.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[var(--text-muted)]">
                  {copy.empty}
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredApps.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 transition hover:bg-white/[0.06]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCommandOpen(false);
                          setSelectedApp(app);
                        }}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r ${app.accentFrom} ${app.accentTo}`}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-sm font-semibold">{app.name}</span>
                            <span className="font-mono text-[10px] text-cyan-400">
                              {app.subdomain}
                            </span>
                          </div>
                          <div className="truncate text-xs text-[var(--text-secondary)]">
                            {app.tagline[lang]}
                          </div>
                        </div>
                      </button>

                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-2 text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-white"
                        aria-label={`Visit ${app.name}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {copy.actionsGroup}
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    toggleLang();
                    setCommandOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-xs text-[var(--text-secondary)] transition hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
                >
                  <Globe className="h-4 w-4 text-cyan-400" />
                  {copy.switchLang}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setCommandOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-xs text-[var(--text-secondary)] transition hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
                >
                  {theme === "dark" ? (
                    <Sun className="h-4 w-4 text-amber-300" />
                  ) : (
                    <Moon className="h-4 w-4 text-indigo-400" />
                  )}
                  {theme === "dark" ? copy.switchThemeLight : copy.switchThemeDark}
                </button>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              {copy.hint}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
