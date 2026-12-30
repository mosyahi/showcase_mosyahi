"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import { type ContributionDay } from "@/lib/github";
import { useApp } from "./AppProvider";

const LEVEL_COLORS: Record<ContributionDay["level"], string> = {
  0: "var(--contrib-0)",
  1: "var(--contrib-1)",
  2: "var(--contrib-2)",
  3: "var(--contrib-3)",
  4: "var(--contrib-4)",
};

const BAR_COLORS = ["#82e4d8", "#bae6fd", "#ddd6fe", "#fed7aa", "#bbf7d0", "#faae2b"];

export function GitHubStatsSection() {
  const { lang, github } = useApp();
  const copy = UI_COPY[lang].stats;
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  // Organize contribution days into 7-row week columns (Sunday -> Saturday)
  const weeks = useMemo(() => {
    const days = github.contributions;
    if (!days.length) return [];
    const cols: (ContributionDay | null)[][] = [];
    let currentWeek: (ContributionDay | null)[] = [];

    const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    for (let i = 0; i < firstWeekday; i++) {
      currentWeek.push(null);
    }

    for (const d of days) {
      currentWeek.push(d);
      if (currentWeek.length === 7) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      cols.push(currentWeek);
    }

    return cols;
  }, [github.contributions]);

  const maxDownloads = Math.max(1, ...github.releaseBars.map((r) => r.downloads));

  return (
    <section id="stats" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 max-w-2xl">
        <span className="neo-sticker-sm inline-block rounded-md bg-[#bae6fd] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
          {copy.badge}
        </span>
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">{copy.subtitle}</p>
      </div>

      {/* Card 1: Full-Width GitHub Contributions in the Last Year Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4 }}
        className="neo-card-lg rounded-2xl p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-col justify-between gap-3 border-b-2 border-[var(--border-color)] pb-3.5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="neo-sticker-sm rounded-lg bg-[#bbf7d0] px-2.5 py-0.5 font-display text-2xl font-black text-[#18181b]">
              {github.totalContributions.toLocaleString("en-US")}
            </span>
            <span className="font-display text-base font-extrabold sm:text-lg">
              {copy.contribTitle}
            </span>
          </div>

          <a
            href="https://github.com/mosyahi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs font-bold transition hover:bg-[#faae2b] hover:text-[#18181b] sm:self-auto"
          >
            <Github className="h-3.5 w-3.5" />
            @mosyahi
          </a>
        </div>

        {/* Scrollable 53-week Heatmap Grid */}
        <div
          className="overflow-x-auto pb-2"
          role="img"
          aria-label={`GitHub contribution heatmap for mosyahi: ${github.totalContributions.toLocaleString("en-US")} ${copy.contribTitle}`}
        >
          <div className="inline-grid grid-flow-col gap-1">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1">
                {week.map((day, dIdx) =>
                  day ? (
                    <span
                      key={day.date}
                      onMouseEnter={() => setHoveredDay(day)}
                      onClick={() => setHoveredDay(day)}
                      title={`${day.date}: ${day.count} ${copy.contribWord}`}
                      style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                      className="block h-3 w-3 cursor-pointer rounded-[3px] border border-[var(--border-color)]/25 transition-transform hover:z-10 hover:scale-125 hover:border-[var(--border-color)] sm:h-3.5 sm:w-3.5"
                    />
                  ) : (
                    <span key={`empty-${wIdx}-${dIdx}`} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Hover Readout + Legend */}
        <div className="mt-3 flex flex-col justify-between gap-2 border-t border-[var(--border-color)]/30 pt-3 text-xs sm:flex-row sm:items-center">
          <div className="font-mono font-bold">
            {hoveredDay ? (
              <span className="inline-flex items-center gap-2 rounded-md border border-[#18181b] bg-[#fef08a] px-2 py-0.5 text-[#18181b]">
                <span>{hoveredDay.date}</span>
                <span>·</span>
                <span>
                  {hoveredDay.count} {copy.contribWord}
                </span>
              </span>
            ) : (
              <span className="text-[var(--muted)]">{copy.contribHint}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)]">
            <span>{copy.contribLess}</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                className="h-3 w-3 rounded-[3px] border border-[var(--border-color)]/35"
              />
            ))}
            <span>{copy.contribMore}</span>
          </div>
        </div>
      </motion.div>

      {/* Bottom Row: Release Downloads Bar Chart + Ecosystem Tech Bars */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Card 2 (7 cols): Animated Vertical Bar Chart of MyDevice Releases */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="neo-card rounded-2xl p-5 lg:col-span-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-extrabold">{copy.downloadsTitle}</h3>
              <p className="font-mono text-xs text-[var(--muted)]">
                {copy.downloadsSub}: {github.mydeviceTotalDownloads.toLocaleString("en-US")}+
              </p>
            </div>
            <span className="rounded-md border-2 border-[#18181b] bg-[#bbf7d0] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
              {copy.liveApi}
            </span>
          </div>

          <div className="flex h-48 items-end justify-between gap-2 border-b-2 border-[var(--border-color)] px-1 pb-2 sm:gap-4 sm:px-3">
            {github.releaseBars.map((bar, idx) => {
              const heightPct = Math.max(10, Math.round((bar.downloads / maxDownloads) * 100));
              const fill = BAR_COLORS[idx % BAR_COLORS.length];
              return (
                <div key={bar.tag} className="flex flex-1 flex-col items-center justify-end gap-1.5 h-full">
                  <span className="font-mono text-[10px] font-extrabold sm:text-xs">
                    {bar.downloads}
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${heightPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={{ backgroundColor: fill }}
                    className="w-full max-w-[46px] rounded-t-lg border-2 border-[#18181b] shadow-[2px_0_0_var(--shadow-color)]"
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 px-1 sm:gap-4 sm:px-3">
            {github.releaseBars.map((bar) => (
              <span
                key={`lbl-${bar.tag}`}
                className="flex-1 truncate text-center font-mono text-[10px] font-bold text-[var(--muted)]"
              >
                {bar.tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Card 3 (5 cols): Horizontal Tech Composition Bars */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="neo-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-5"
        >
          <div>
            <h3 className="mb-4 font-display text-base font-extrabold">{copy.stackTitle}</h3>
            <div className="space-y-4">
              {copy.stackBars.map((item, idx) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
                    <span>{item.label}</span>
                    <span className="font-mono">{item.pct}%</span>
                  </div>
                  <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[#18181b] bg-[var(--bg-subtle)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      style={{ backgroundColor: item.color }}
                      className="h-full border-r-2 border-[#18181b]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 border-t-2 border-[var(--border-color)] pt-4">
            <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-center">
              <div className="font-display text-lg font-black">{github.publicRepos}</div>
              <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                {copy.repoSummary}
              </div>
            </div>
            <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-center">
              <div className="flex items-center justify-center gap-1 font-display text-lg font-black">
                {github.totalStars}
                <Star className="h-3.5 w-3.5 fill-[#faae2b] text-[#18181b]" />
              </div>
              <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                {copy.starSummary}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
