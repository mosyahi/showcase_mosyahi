import { NextResponse } from "next/server";
import { fetchGitHubEcosystem } from "@/lib/github";

export const revalidate = 600;

export async function GET() {
  const data = await fetchGitHubEcosystem();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
    },
  });
}
