"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { type AppProject, type Lang } from "@/lib/i18n";
import { FALLBACK_GITHUB, type GitHubEcosystemData } from "@/lib/github";
import { FALLBACK_SAWERIA, type SaweriaSummary } from "@/lib/saweria";

type Theme = "dark" | "light";

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedApp: AppProject | null;
  setSelectedApp: (app: AppProject | null) => void;
  github: GitHubEcosystemData;
  saweria: SaweriaSummary;
  scrollToSection: (href: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({
  children,
  initialGithub = FALLBACK_GITHUB,
  initialSaweria = FALLBACK_SAWERIA,
}: {
  children: React.ReactNode;
  initialGithub?: GitHubEcosystemData;
  initialSaweria?: SaweriaSummary;
}) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setTheme] = useState<Theme>("light");
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<AppProject | null>(null);
  const [github] = useState<GitHubEcosystemData>(initialGithub);
  const [saweria] = useState<SaweriaSummary>(initialSaweria);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("mosyahi_lang") as Lang | null;
    if (savedLang === "id" || savedLang === "en") {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    }
    const savedTheme = localStorage.getItem("mosyahi_saweria_theme") as Theme | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedApp || commandOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedApp, commandOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setSelectedApp(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("mosyahi_lang", next);
    document.documentElement.lang = next;
  };

  const toggleLang = () => setLang(lang === "id" ? "en" : "id");

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("mosyahi_saweria_theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const scrollToSection = useCallback((href: string) => {
    if (href === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.85 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      window.history.replaceState(null, "", "#top");
      return;
    }

    const target = document.querySelector(href);
    if (!(target instanceof HTMLElement)) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 0.85 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        commandOpen,
        setCommandOpen,
        selectedApp,
        setSelectedApp,
        github,
        saweria,
        scrollToSection,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
