"use client";

import { Coffee, Github } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function EcosystemFooter() {
  const { lang } = useApp();
  const copy = UI_COPY[lang].footer;

  return (
    <footer id="about" className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 sm:pb-16">
      {/* Playful Saweria Support Callout Banner */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border-2 border-[#18181b] bg-[#faae2b] p-6 text-[#18181b] shadow-[6px_6px_0_#18181b] sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-black leading-tight sm:text-3xl">
            {copy.ctaTitle}
          </h2>
          <p className="mt-2 text-sm font-medium opacity-85">{copy.ctaDesc}</p>
        </div>

        <a
          href="https://saweria.co/mosyahi"
          target="_blank"
          rel="noopener noreferrer"
          className="neo-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#18181b]"
        >
          <Coffee className="h-4 w-4" />
          {copy.ctaBtn}
        </a>
      </div>

      {/* Subdomain Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {APPS.map((app) => (
          <a
            key={app.id}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1 font-mono text-xs font-bold transition hover:bg-[#82e4d8] hover:text-[#18181b]"
          >
            {app.subdomain}
          </a>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t-2 border-[var(--border-color)] pt-6 text-xs font-mono font-bold text-[var(--muted)] sm:flex-row">
        <span>{copy.rights}</span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/mosyahi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[var(--ink)]"
          >
            <Github className="h-4 w-4" />
            github.com/mosyahi
          </a>
          <a
            href="https://saweria.co/mosyahi"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--ink)]"
          >
            saweria.co/mosyahi
          </a>
        </div>
      </div>
    </footer>
  );
}
