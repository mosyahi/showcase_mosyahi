export interface SaweriaDonation {
  id: string;
  donator_name: string;
  amount_raw: number;
  message: string;
  donated_at: string;
}

export interface SaweriaRankItem {
  rank: number;
  displayName: string;
  totalAmount: number;
  count: number;
  latestAt: string;
}

export interface SaweriaSummary {
  donations: SaweriaDonation[];
  leaderboard: SaweriaRankItem[];
  totalAmount: number;
  supporterCount: number;
}

const SUPABASE_URL =
  process.env.SUPABASE_URL || "https://rtuncmpfcytaifqlfopp.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_0svqduhMq6eNF7cHrwbjlg_6XRcMH68";

const FALLBACK_DONATIONS: SaweriaDonation[] = [
  {
    id: "seed-20261229-puji",
    donator_name: "puji",
    amount_raw: 25000,
    message: "maap bang cuma dikit",
    donated_at: "2026-12-29T13:47:00+07:00",
  },
  {
    id: "seed-20261229-ferdi",
    donator_name: "ferdi",
    amount_raw: 5000,
    message: "thank you bang",
    donated_at: "2026-12-29T01:41:00+07:00",
  },
  {
    id: "seed-20261228-fizzy",
    donator_name: "fizzy batam",
    amount_raw: 15000,
    message: "thannks for ut effort to makes my laptop fresh again, amazing WORK!",
    donated_at: "2026-12-28T23:12:00+07:00",
  },
  {
    id: "seed-20261225-someone",
    donator_name: "SomeOne",
    amount_raw: 100000,
    message: "Thanks tools-nya",
    donated_at: "2026-12-25T13:13:00+07:00",
  },
  {
    id: "seed-20261224-qdoth",
    donator_name: "Qdoth",
    amount_raw: 10000,
    message: "Terimakasih app yang sangat berguna",
    donated_at: "2026-12-24T00:12:00+07:00",
  },
  {
    id: "seed-20261222-redmirudi",
    donator_name: "redmirudi Maman Rudiawan",
    amount_raw: 25000,
    message: "Hallo",
    donated_at: "2026-12-22T12:00:00+07:00",
  },
  {
    id: "seed-20261216-setyadi",
    donator_name: "Setyadi",
    amount_raw: 10000,
    message: "Keren euy, sukses selalu ya",
    donated_at: "2026-12-16T15:00:00+07:00",
  },
  {
    id: "seed-20261216-aif",
    donator_name: "Aif",
    amount_raw: 10000,
    message: "Terima kasih. petanya sangat interaktif",
    donated_at: "2026-12-16T13:00:00+07:00",
  },
  {
    id: "seed-20261216-maman",
    donator_name: "Maman Rudiawan",
    amount_raw: 25000,
    message:
      "Sudah bagus app, mesti banyak riset lagi karena banyak jalur yang belum lengkap",
    donated_at: "2026-12-16T11:00:00+07:00",
  },
];

function maskWord(word: string): string {
  const len = word.length;
  if (len <= 1) return "*";
  if (len === 2) return `${word[0]}*`;
  if (len === 3) return `${word[0]}**`;
  if (len === 4) return `${word.slice(0, 2)}**`;
  if (len === 5) return `${word.slice(0, 2)}***`;
  if (len <= 8) return `${word.slice(0, 3)}${"*".repeat(len - 3)}`;
  return `${word.slice(0, len - 4)}****`;
}

export function maskSupporterName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "Anon****";
  return trimmed
    .split(/\s+/)
    .map((w) => maskWord(w))
    .join(" ");
}

function buildSaweriaSummary(rawRows: SaweriaDonation[]): SaweriaSummary {
  const grouped = new Map<
    string,
    { rawName: string; totalAmount: number; count: number; latestAt: string }
  >();

  for (const row of rawRows) {
    const key = row.donator_name.trim().toLowerCase() || "anonim";
    const existing = grouped.get(key);
    if (!existing) {
      grouped.set(key, {
        rawName: row.donator_name,
        totalAmount: row.amount_raw,
        count: 1,
        latestAt: row.donated_at,
      });
    } else {
      existing.totalAmount += row.amount_raw;
      existing.count += 1;
      if (Date.parse(row.donated_at) > Date.parse(existing.latestAt)) {
        existing.latestAt = row.donated_at;
      }
    }
  }

  const leaderboard: SaweriaRankItem[] = Array.from(grouped.values())
    .sort((a, b) => {
      if (b.totalAmount !== a.totalAmount) return b.totalAmount - a.totalAmount;
      return Date.parse(b.latestAt) - Date.parse(a.latestAt);
    })
    .map((item, idx) => ({
      rank: idx + 1,
      displayName: maskSupporterName(item.rawName),
      totalAmount: item.totalAmount,
      count: item.count,
      latestAt: item.latestAt,
    }));

  // Mask every donation name and emit opaque IDs before leaving the server layer
  const maskedDonations: SaweriaDonation[] = rawRows.map((row, idx) => ({
    ...row,
    id: `don-${idx + 1}`,
    donator_name: maskSupporterName(row.donator_name),
  }));

  return {
    donations: maskedDonations,
    leaderboard,
    totalAmount: rawRows.reduce((sum, d) => sum + d.amount_raw, 0),
    supporterCount: rawRows.length,
  };
}

export const FALLBACK_SAWERIA: SaweriaSummary =
  buildSaweriaSummary(FALLBACK_DONATIONS);

export async function fetchSaweriaDonations(): Promise<SaweriaSummary> {
  try {
    // Showcase displays all ecosystem donations (no app_scope filter)
    const endpoint = `${SUPABASE_URL}/rest/v1/saweria_donations?select=id,donator_name,amount_raw,message,donated_at&order=donated_at.desc&limit=50`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        Accept: "application/json",
      },
      next: {
        revalidate: 60,
        tags: ["saweria-donations"],
      },
    });

    if (!res.ok) return FALLBACK_SAWERIA;

    const rows = (await res.json()) as SaweriaDonation[];
    if (!Array.isArray(rows) || rows.length === 0) return FALLBACK_SAWERIA;

    const clean = rows.filter(
      (r) =>
        r &&
        typeof r.id === "string" &&
        typeof r.donator_name === "string" &&
        typeof r.amount_raw === "number" &&
        r.amount_raw > 0
    );

    if (clean.length === 0) return FALLBACK_SAWERIA;

    return buildSaweriaSummary(clean);
  } catch {
    return FALLBACK_SAWERIA;
  }
}

export function formatIdr(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${formatted}`;
}

const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatDonationDate(iso: string, lang: "id" | "en"): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return "";
  // Deterministic UTC+7 (WIB) formatting to prevent SSR/client hydration mismatch
  const wib = new Date(ts + 7 * 60 * 60 * 1000);
  const day = wib.getUTCDate();
  const month = (lang === "id" ? MONTHS_ID : MONTHS_EN)[wib.getUTCMonth()];
  const year = wib.getUTCFullYear();
  return `${day} ${month} ${year}`;
}
