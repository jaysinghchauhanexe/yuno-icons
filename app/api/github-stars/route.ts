import { NextResponse } from "next/server";

const REPO = "jaysinghchauhanexe/yuno-icons";
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

function parseShieldsCount(raw: string | undefined): number | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase().replace(/,/g, "");
  const num = parseFloat(cleaned);
  if (!Number.isFinite(num)) return null;
  if (cleaned.endsWith("k")) return Math.round(num * 1000);
  if (cleaned.endsWith("m")) return Math.round(num * 1_000_000);
  return Math.round(num);
}

export async function GET() {
  // 1. Primary: Live GitHub REST API (uses optional GITHUB_TOKEN if configured)
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "yuno-icons-site",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers,
      cache: "no-store",
    });

    if (res.ok) {
      const data = (await res.json()) as { stargazers_count?: number };
      if (typeof data.stargazers_count === "number") {
        return NextResponse.json(
          { stars: data.stargazers_count, source: "github" },
          { headers: NO_STORE_HEADERS }
        );
      }
    }
  } catch {
    // Fall through to live secondary endpoint
  }

  // 2. Fallback: Live Shields.io JSON (avoids browser/shared-IP 60/hr GitHub REST limit)
  try {
    const res = await fetch(
      `https://img.shields.io/github/stars/${REPO}.json`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const data = (await res.json()) as { value?: string; message?: string };
      const count = parseShieldsCount(data.value ?? data.message);
      if (count !== null) {
        return NextResponse.json(
          { stars: count, source: "shields" },
          { headers: NO_STORE_HEADERS }
        );
      }
    }
  } catch {
    // Fall through
  }

  return NextResponse.json(
    { stars: null, source: "unavailable" },
    { status: 502, headers: NO_STORE_HEADERS }
  );
}
