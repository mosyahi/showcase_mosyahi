"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { APPS, UI_COPY, type AppProject, type CategoryId } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { AppMiniPreview } from "./AppMiniPreview";

function ProjectNeoCard({ app, idx }: { app: AppProject; idx: number }) {
  const { lang, setSelectedApp } = useApp();
  const copy = UI_COPY[lang].catalog;
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(app.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: idx * 0.05 }}
      className="neo-card neo-interactive flex h-full flex-col justify-between rounded-2xl p-4"
    >
      <button
        type="button"
        onClick={() => setSelectedApp(app)}
        aria-label={`${copy.detail} ${app.name}`}
        className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-color)] rounded-xl"
      >
        {/* Colored Saweria-style header strip (always vibrant pastel with crisp ink) */}
        <div
          style={{ backgroundColor: app.pastelBg }}
          className="mb-3 flex items-center justify-between rounded-xl border-2 border-[#18181b] px-3 py-2 text-[#18181b]"
        >
          <span className="font-display text-xs font-extrabold">{app.badge[lang]}</span>
          <span className="rounded-md border border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181b]">
            {app.version}
          </span>
        </div>

        {/* Live moving Saweria-style preview */}
        <AppMiniPreview appId={app.id} />

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-black tracking-tight">{app.name}</h3>
            <span className="truncate font-mono text-[10px] font-bold text-[var(--muted)]">
              {app.platform[lang]}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
            {app.shortDesc[lang]}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {app.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] font-semibold"
            >
              {tech}
            </span>
          ))}
        </div>
      </button>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--border-color)] pt-3.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-1.5 font-mono text-[11px] font-bold transition hover:bg-[#faae2b] hover:text-[#18181b]"
          >
            {copied ? (
              <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            {copied ? copy.copied : copy.copy}
          </button>
          <button
            type="button"
            onClick={() => setSelectedApp(app)}
            className="rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-extrabold transition hover:bg-[var(--bg-subtle)]"
          >
            {copy.detail}
          </button>
        </div>

        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="neo-btn inline-flex items-center gap-1 rounded-lg bg-[#faae2b] px-3 py-1.5 text-xs font-extrabold text-[#18181b]"
        >
          {copy.visit}
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}

export function BentoShowcase() {
  const { lang } = useApp();
  const copy = UI_COPY[lang].catalog;
  const [category, setCategory] = useState<CategoryId>("all");

  const filtered = category === "all" ? APPS : APPS.filter((a) => a.category === category);
  const categories: CategoryId[] = ["all", "3d", "tools", "life"];

  return (
    <section id="catalog" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="neo-sticker-sm inline-block rounded-md bg-[#ddd6fe] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
            {copy.badge}
          </span>
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">{copy.subtitle}</p>
        </div>

        {/* Saweria-style Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition ${
                  active
                    ? "neo-sticker bg-[#faae2b] text-[#18181b]"
                    : "border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {copy.categories[cat]}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((app, idx) => (
          <ProjectNeoCard key={app.id} app={app} idx={idx} />
        ))}
      </motion.div>
    </section>
  );
}
