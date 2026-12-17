"use client";

import { motion } from "framer-motion";
import { Command, Moon, Sun } from "lucide-react";
import { useApp } from "./AppProvider";
import { UI_COPY } from "@/lib/i18n";

export function FloatingNav() {
  const { lang, setLang, theme, toggleTheme, setCommandOpen } = useApp();
  const copy = UI_COPY[lang].nav;

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-50 mx-auto flex max-w-5xl items-center justify-between px-4"
    >
      <nav className="glass-panel flex w-full items-center justify-between rounded-2xl px-3 py-2 shadow-2xl shadow-black/25 sm:px-5">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 font-display text-sm font-bold text-white shadow-md shadow-cyan-500/25 transition-transform duration-300 group-hover:scale-105">
            M
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight">mosyahi</span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">.my.id</span>
          </div>
        </a>

        <div className="hidden items-center gap-6 text-xs font-medium text-[var(--text-secondary)] md:flex">
          <a href="#top" className="transition-colors hover:text-[var(--text-primary)]">
            {copy.ecosystem}
          </a>
          <a href="#spotlight" className="transition-colors hover:text-[var(--text-primary)]">
            {copy.spotlight}
          </a>
          <a href="#apps" className="transition-colors hover:text-[var(--text-primary)]">
            {copy.apps}
          </a>
          <a href="#about" className="transition-colors hover:text-[var(--text-primary)]">
            {copy.about}
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)]"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span className="hidden sm:inline">{copy.searchPlaceholder}</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px]">
              Ctrl K
            </kbd>
          </button>

          <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-white/5 p-0.5 font-mono text-[11px]">
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`relative rounded-lg px-2 py-1 uppercase transition-colors ${
                  lang === code
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lang === code && (
                  <motion.span
                    layoutId="lang-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600"
                  />
                )}
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-500" />}
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
