"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Command, Moon, Sun } from "lucide-react";
import { useApp } from "./AppProvider";
import { UI_COPY } from "@/lib/i18n";

export function FloatingNav() {
  const { lang, setLang, theme, toggleTheme, setCommandOpen } = useApp();
  const copy = UI_COPY[lang].nav;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <>
      {/* Liquid Glass Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
      />

      <motion.header
        initial={{ y: -36, opacity: 0, scale: 0.94 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-0 right-0 z-50 mx-auto flex max-w-4xl items-center justify-center px-4"
      >
        {/* Dynamic Island Liquid Glass Pill */}
        <nav className="liquid-glass flex w-full items-center justify-between rounded-full px-3 py-2 sm:px-4">
          <a href="#top" className="group flex items-center gap-2.5 pl-1">
            <img
              src="/logo.svg"
              alt="Mosyahi Logo"
              className="h-8 w-8 rounded-full shadow-md shadow-cyan-500/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight">mosyahi</span>
              <span className="font-mono text-[10px] text-cyan-400">.my.id</span>
            </div>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-medium text-[var(--text-secondary)] md:flex">
            {[
              { href: "#top", label: copy.ecosystem },
              { href: "#spotlight", label: copy.spotlight },
              { href: "#apps", label: copy.apps },
              { href: "#about", label: copy.about },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 transition hover:bg-white/10 hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)]"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5 text-cyan-400" />
              <kbd className="hidden font-mono text-[10px] sm:inline">Ctrl K</kbd>
            </button>

            <div className="flex items-center rounded-full border border-white/15 bg-white/[0.06] p-0.5 font-mono text-[11px]">
              {(["id", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative rounded-full px-2.5 py-1 uppercase transition-colors ${
                    lang === code
                      ? "text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {lang === code && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-sm"
                    />
                  )}
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[var(--text-secondary)] transition hover:border-white/35 hover:text-[var(--text-primary)]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-500" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>
    </>
  );
}
