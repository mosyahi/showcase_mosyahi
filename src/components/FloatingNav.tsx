"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Menu, Moon, Search, Sun, X } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function FloatingNav() {
  const { lang, setLang, theme, toggleTheme, setCommandOpen, scrollToSection } = useApp();
  const copy = UI_COPY[lang].nav;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    e.preventDefault();
    if (closeMobile) {
      setMenuOpen(false);
      window.setTimeout(() => {
        scrollToSection(href);
      }, 220);
      return;
    }
    scrollToSection(href);
  };

  const links = [
    { href: "#catalog", label: copy.catalog },
    { href: "#deep-dive", label: copy.deepDive },
    { href: "#stats", label: copy.stats },
    { href: "#supporters", label: copy.supporters },
    { href: "#about", label: copy.about },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-[var(--border-color)] bg-[var(--bg-card)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top", menuOpen)}
          className="group flex items-center gap-2.5"
        >
          <div className="neo-sticker-sm flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white transition-transform group-hover:-translate-y-0.5">
            <img src="/logo.svg" alt="Mosyahi" width={24} height={24} className="h-6 w-6" />
          </div>
          <div className="leading-none">
            <div className="font-display text-base font-extrabold tracking-tight">Mosyahi</div>
            <div className="font-mono text-[10px] text-[var(--muted)]">indie builder</div>
          </div>
        </a>

        {/* Center Links */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-6 text-xs font-extrabold md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleNavClick(e, l.href)}
              className="rounded-md px-2 py-1 transition hover:bg-[#faae2b] hover:text-[#18181b]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Search apps"
            className="neo-btn-surface hidden h-9 w-9 items-center justify-center rounded-lg sm:flex"
          >
            <Search aria-hidden="true" className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            className="neo-btn-surface h-9 rounded-lg px-2.5 font-mono text-xs font-bold uppercase"
            aria-label="Switch language"
          >
            {lang}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="neo-btn-surface flex h-9 w-9 items-center justify-center rounded-lg"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" className="h-4 w-4 text-[#faae2b]" />
            ) : (
              <Moon aria-hidden="true" className="h-4 w-4" />
            )}
          </button>

          <a
            href="https://saweria.co/mosyahi"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#faae2b] px-3 text-xs font-extrabold text-[#18181b] sm:px-3.5"
          >
            <Coffee aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copy.support}</span>
            <span className="sm:hidden">{copy.supportShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="neo-btn-surface flex h-9 w-9 items-center justify-center rounded-lg md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t-2 border-[var(--border-color)] bg-[var(--bg-card)] md:hidden"
          >
            <div className="space-y-1.5 px-4 py-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleNavClick(e, l.href, true)}
                  className="block rounded-lg border-2 border-transparent px-3 py-2 text-sm font-bold hover:border-[#18181b] hover:bg-[#faae2b] hover:text-[#18181b]"
                >
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setCommandOpen(true);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-bold hover:bg-[var(--bg-subtle)]"
              >
                <Search className="h-4 w-4" />
                <span>{lang === "id" ? "Cari aplikasi…" : "Search apps…"}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
