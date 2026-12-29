"use client";

import { motion } from "framer-motion";
import { ArrowDown, BookOpen, GitCommitHorizontal, Github, Star } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function HeroConstellation() {
  const { lang, github } = useApp();
  const copy = UI_COPY[lang].hero;
  const ticker = UI_COPY[lang].ticker;

  return (
    <>
      <section id="top" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Playful Saweria Headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#18181b] bg-[#82e4d8] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#18181b] shadow-[3px_3px_0_#18181b]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              {copy.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl"
            >
              {copy.titleStart}{" "}
              <span className="inline-block -rotate-1 rounded-xl border-2 border-[#18181b] bg-[#faae2b] px-3 py-0.5 text-[#18181b] shadow-[4px_4px_0_#18181b]">
                {copy.titleHighlight}
              </span>{" "}
              <span className="mt-1.5 block">{copy.titleEnd}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base lg:text-lg"
            >
              {copy.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href="#catalog"
                className="neo-btn inline-flex items-center gap-2 rounded-xl bg-[#faae2b] px-5 py-3 text-sm font-extrabold text-[#18181b]"
              >
                {copy.ctaCatalog}
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#deep-dive"
                className="neo-btn-surface inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold"
              >
                <BookOpen className="h-4 w-4" />
                {copy.ctaDeepDive}
              </a>
            </motion.div>
          </div>

          {/* Right: Shadowed Saweria Ecosystem Snapshot Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="neo-card-lg rounded-2xl p-5">
              <div className="flex items-center justify-between border-b-2 border-[var(--border-color)] pb-3">
                <span className="font-display text-sm font-extrabold">{copy.summaryTitle}</span>
                <span className="rounded-md border-2 border-[#18181b] bg-[#bbf7d0] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
                  {copy.liveBadge}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <motion.div
                  whileHover={{ rotate: -1.5, scale: 1.03 }}
                  className="rounded-xl border-2 border-[#18181b] bg-[#a5f3fc] p-3.5 text-[#18181b] shadow-[3px_3px_0_#18181b]"
                >
                  <div className="font-display text-2xl font-black leading-none">{APPS.length}</div>
                  <div className="mt-1.5 text-xs font-bold opacity-85">{copy.statApps}</div>
                </motion.div>

                <motion.div
                  whileHover={{ rotate: 1.5, scale: 1.03 }}
                  className="rounded-xl border-2 border-[#18181b] bg-[#fef08a] p-3.5 text-[#18181b] shadow-[3px_3px_0_#18181b]"
                >
                  <div className="flex items-center gap-1 font-display text-2xl font-black leading-none">
                    <span>{github.totalStars.toLocaleString()}</span>
                    <Star className="h-4 w-4 fill-[#18181b]" />
                  </div>
                  <div className="mt-1.5 text-xs font-bold opacity-85">{copy.statStars}</div>
                </motion.div>

                <motion.div
                  whileHover={{ rotate: 1.5, scale: 1.03 }}
                  className="rounded-xl border-2 border-[#18181b] bg-[#fed7aa] p-3.5 text-[#18181b] shadow-[3px_3px_0_#18181b]"
                >
                  <div className="font-display text-2xl font-black leading-none">
                    {github.mydeviceTotalDownloads.toLocaleString()}+
                  </div>
                  <div className="mt-1.5 text-xs font-bold opacity-85">{copy.statDownloads}</div>
                </motion.div>

                <motion.div
                  whileHover={{ rotate: -1.5, scale: 1.03 }}
                  className="rounded-xl border-2 border-[#18181b] bg-[#fecdd3] p-3.5 text-[#18181b] shadow-[3px_3px_0_#18181b]"
                >
                  <div className="flex items-center gap-1 font-display text-2xl font-black leading-none">
                    <span>{github.totalContributions.toLocaleString()}</span>
                    <GitCommitHorizontal className="h-4 w-4" />
                  </div>
                  <div className="mt-1.5 text-xs font-bold opacity-85">{copy.statContrib}</div>
                </motion.div>
              </div>

              <a
                href="https://github.com/mosyahi"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-between rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono text-xs font-bold transition hover:bg-[#faae2b] hover:text-[#18181b]"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  github.com/mosyahi
                </span>
                <span>{github.publicRepos} repos →</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Playful Saweria Neo-Brutalist Moving Ticker */}
      <div className="overflow-hidden border-y-2 border-[#18181b] bg-[#faae2b] py-2.5 text-[#18181b]">
        <div className="flex w-max animate-neo-ticker items-center gap-8 font-mono text-xs font-extrabold uppercase tracking-wide">
          {[...ticker, ...ticker].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="h-2 w-2 rounded-full bg-[#18181b]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
