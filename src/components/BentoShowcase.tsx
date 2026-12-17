"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Maximize2 } from "lucide-react";
import { APPS, UI_COPY, type AppProject, type CategoryId } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

function SpotlightCard({ app }: { app: AppProject }) {
  const { lang, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].bento;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(app.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setMousePos((p) => ({ ...p, active: false }))}
      onClick={() => setSelectedApp(app)}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl glass-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 ${
        app.bentoSpan ?? ""
      }`}
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: mousePos.active
            ? `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, ${app.accentHex}24, transparent 55%)`
            : "none",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          {/* Top bar */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-block rounded-full bg-gradient-to-r ${app.accentFrom} ${app.accentTo} px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white`}
              >
                {app.badge[lang]}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {app.version}
              </span>
            </div>
            <span className="rounded-lg border border-[var(--border-subtle)] bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              {app.platform[lang]}
            </span>
          </div>

          <AppMiniPreview appId={app.id} />

          <div className="mt-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold tracking-tight">{app.name}</h3>
              <span className="font-mono text-[11px] text-cyan-400">{app.subdomain}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {app.tagline[lang]}
            </p>
          </div>

          {/* Tech pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {app.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  {copy.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {copy.copyUrl}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedApp(app);
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-white/30 hover:text-[var(--text-primary)]"
            >
              <Maximize2 className="h-3 w-3" />
              {copy.details}
            </button>
          </div>

          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl bg-gradient-to-r ${app.accentFrom} ${app.accentTo} px-3 py-1.5 text-xs font-semibold text-white shadow-md transition hover:scale-105`}
          >
            {copy.visit}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function BentoShowcase() {
  const { lang } = useApp();
  const copy = UI_COPY[lang].bento;
  const [category, setCategory] = useState<CategoryId>("all");

  const filteredApps =
    category === "all" ? APPS : APPS.filter((a) => a.category === category);

  const categories: CategoryId[] = ["all", "3d", "tools", "life"];

  return (
    <section id="apps" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-400">
              {copy.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "text-white"
                      : "border border-[var(--border-subtle)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20"
                    />
                  )}
                  {copy.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {filteredApps.map((app) => (
            <SpotlightCard key={app.id} app={app} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
