"use client";

import { useState } from "react";
import { Coffee, Crown, Heart, Trophy, Users } from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import { formatDonationDate, formatIdr } from "@/lib/saweria";
import { useApp } from "./AppProvider";

const AVATAR_PASTELS = [
  "#bbf7d0",
  "#fef08a",
  "#bae6fd",
  "#fed7aa",
  "#ddd6fe",
  "#fecdd3",
];

const RANK_PASTELS: Record<number, string> = {
  2: "#bae6fd",
  3: "#fed7aa",
  4: "#ddd6fe",
  5: "#bbf7d0",
};

function getInitial(name: string): string {
  const clean = name.trim();
  return (clean[0] || "S").toUpperCase();
}

export function SaweriaSupporters() {
  const { lang, saweria } = useApp();
  const copy = UI_COPY[lang].saweria;
  const [expanded, setExpanded] = useState(false);

  const topFive = saweria.leaderboard.slice(0, 5);
  const champion = topFive[0];
  const runnersUp = topFive.slice(1);
  const maxRankAmount = Math.max(1, champion?.totalAmount ?? 1);

  const desktopHasMore = saweria.donations.length > 6;

  return (
    <section
      id="supporters"
      className="scroll-mt-20 border-y-2 border-[var(--border-color)] bg-[var(--bg-band)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + KPI Stickers + Saweria CTA */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="neo-sticker-sm inline-flex items-center gap-1.5 rounded-md bg-[#faae2b] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
                <Coffee aria-hidden="true" className="h-3.5 w-3.5" />
                {copy.eyebrow}
              </span>
              <span className="rounded-md border-2 border-[#18181b] bg-[#bbf7d0] px-2 py-0.5 font-mono text-[10px] font-black text-[#18181b]">
                {copy.liveBadge}
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {copy.subtitle}
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold text-[var(--muted)]">
              {copy.privacyNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="neo-sticker rounded-xl bg-[#fef08a] px-3.5 py-2 text-[#18181b]">
              <div className="flex items-center gap-1.5 font-display text-base font-black leading-none sm:text-lg">
                <Heart aria-hidden="true" className="h-4 w-4 fill-[#18181b]" />
                <span>{formatIdr(saweria.totalAmount)}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] font-bold opacity-85">
                {copy.totalLabel}
              </div>
            </div>

            <div className="neo-sticker rounded-xl bg-[#a5f3fc] px-3.5 py-2 text-[#18181b]">
              <div className="flex items-center gap-1.5 font-display text-base font-black leading-none sm:text-lg">
                <Users aria-hidden="true" className="h-4 w-4" />
                <span>{saweria.supporterCount}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] font-bold opacity-85">
                {copy.countLabel}
              </div>
            </div>

            <a
              href="https://saweria.co/mosyahi"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center gap-2 rounded-xl bg-[#faae2b] px-4 py-3 text-sm font-black text-[#18181b] sm:px-5"
            >
              <Coffee aria-hidden="true" className="h-4 w-4" />
              {copy.ctaBtn}
            </a>
          </div>
        </div>

        {/* 12-col Split: Ranking Leaderboard (5) + Compact Support Messages (7) */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Top Supporters Leaderboard */}
          <div className="neo-card-lg rounded-2xl p-4 sm:p-5 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
              <div className="flex items-center gap-2">
                <div className="neo-sticker-sm flex h-8 w-8 items-center justify-center rounded-lg bg-[#faae2b] text-[#18181b]">
                  <Trophy aria-hidden="true" className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-black sm:text-lg">
                  {copy.rankingTitle}
                </h3>
              </div>
              <span className="rounded-md border-2 border-[#18181b] bg-[#fef08a] px-2 py-0.5 font-mono text-[10px] font-black text-[#18181b]">
                {copy.rankingBadge}
              </span>
            </div>

            {/* #1 Champion Spotlight */}
            {champion && (
              <div className="neo-sticker mb-3 flex items-center justify-between gap-3 rounded-xl bg-[#faae2b] p-3.5 text-[#18181b]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181b] bg-white font-display text-sm font-black text-[#18181b]">
                    <Crown aria-hidden="true" className="h-5 w-5 fill-[#faae2b] text-[#18181b]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded border border-[#18181b] bg-[#18181b] px-1.5 py-0.5 font-mono text-[9px] font-black text-[#faae2b]">
                        #1
                      </span>
                      {champion.count > 1 && (
                        <span className="font-mono text-[10px] font-bold opacity-80">
                          {champion.count} {copy.timesUnit}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-sm font-black">
                      {champion.displayName}
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg border-2 border-[#18181b] bg-white px-2.5 py-1 font-mono text-xs font-black text-[#18181b]">
                  {formatIdr(champion.totalAmount)}
                </span>
              </div>
            )}

            {/* #2 - #5 Ranked Rows with Proportional Bars */}
            <div className="space-y-2.5">
              {runnersUp.map((entry) => {
                const badgeBg = RANK_PASTELS[entry.rank] || "#f5f0e6";
                const pct = Math.max(
                  8,
                  Math.round((entry.totalAmount / maxRankAmount) * 100)
                );
                return (
                  <div
                    key={`rank-${entry.rank}-${entry.displayName}`}
                    className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ backgroundColor: badgeBg }}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181b] font-mono text-xs font-black text-[#18181b]"
                        >
                          #{entry.rank}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-mono text-xs font-extrabold sm:text-[13px]">
                            {entry.displayName}
                          </div>
                          {entry.count > 1 && (
                            <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                              {entry.count} {copy.timesUnit}
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-black">
                        {formatIdr(entry.totalAmount)}
                      </span>
                    </div>

                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full border border-[#18181b] bg-[var(--bg-card)]">
                      <div
                        style={{ width: `${pct}%`, backgroundColor: badgeBg }}
                        className="h-full border-r border-[#18181b]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 7 cols: Latest Support Notes (Horizontal Swipe on Mobile, 2-col Grid on Desktop) */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-black sm:text-lg">
                {copy.recentTitle}
              </h3>
              <span className="font-mono text-[10px] font-bold text-[var(--muted)] md:hidden">
                {copy.swipeHint}
              </span>
            </div>

            <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-3.5 md:overflow-visible md:pb-0">
              {saweria.donations.map((donation, idx) => {
                const avatarBg = AVATAR_PASTELS[idx % AVATAR_PASTELS.length];
                const isTop = donation.amount_raw >= 100000;
                const hideOnDesktopCollapsed = !expanded && idx >= 6;
                return (
                  <article
                    key={donation.id}
                    className={`neo-card flex w-[265px] shrink-0 snap-start flex-col justify-between rounded-2xl p-3.5 md:w-auto md:shrink ${
                      hideOnDesktopCollapsed ? "md:hidden" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <div
                            style={{ backgroundColor: avatarBg }}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#18181b] font-display text-xs font-black text-[#18181b]"
                          >
                            {getInitial(donation.donator_name)}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate font-mono text-xs font-extrabold">
                              {donation.donator_name}
                            </div>
                            <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                              {formatDonationDate(donation.donated_at, lang)}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-md border-2 border-[#18181b] px-2 py-0.5 font-mono text-[10px] font-black text-[#18181b] ${
                            isTop ? "bg-[#faae2b]" : "bg-[#fef08a]"
                          }`}
                        >
                          {formatIdr(donation.amount_raw)}
                        </span>
                      </div>

                      {donation.message && (
                        <p className="mt-2.5 rounded-xl border border-[var(--border-color)]/25 bg-[var(--bg-subtle)] px-3 py-2 text-xs leading-relaxed">
                          &ldquo;{donation.message}&rdquo;
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {desktopHasMore && (
              <div className="mt-4 hidden justify-center md:flex">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="neo-btn-surface rounded-xl px-5 py-2 font-mono text-xs font-extrabold"
                >
                  {expanded
                    ? copy.showLess
                    : `${copy.showAll} (${saweria.donations.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
