"use client";

import { motion } from "framer-motion";
import { Github, Heart } from "lucide-react";
import { APPS, UI_COPY } from "@/lib/i18n";
import { useApp } from "./AppProvider";

export function EcosystemFooter() {
  const { lang } = useApp();
  const copy = UI_COPY[lang].footer;

  return (
    <footer id="about" className="relative z-10 overflow-hidden border-t border-[var(--border-subtle)] pt-20 pb-32">
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-violet-500/15 to-emerald-500/15 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-400">
              {copy.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.desc}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6">
            {copy.stats.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-4 text-center"
              >
                <div className="font-display text-2xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Subdomain quick index */}
        <div className="mt-12 flex flex-wrap gap-2 border-y border-[var(--border-subtle)] py-5">
          {APPS.map((app) => (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)]"
            >
              {app.subdomain}
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>{copy.rights}</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/mosyahi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" />
              github.com/mosyahi
            </a>
            <a
              href="https://saweria.co/mosyahi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-amber-400 transition hover:text-amber-300"
            >
              <Heart className="h-3.5 w-3.5" />
              Saweria
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
