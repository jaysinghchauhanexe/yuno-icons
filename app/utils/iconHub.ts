export interface IconSearchResult {
  icons: string[];
  total: number;
}

const svgCache = new Map<string, string>();
const pendingNames = new Map<string, Array<(svg: string | null) => void>>();
let batchTimer: ReturnType<typeof setTimeout> | null = null;

async function flushBatch() {
  batchTimer = null;
  const snapshot = new Map(pendingNames);
  pendingNames.clear();

  const names = Array.from(snapshot.keys());
  for (let i = 0; i < names.length; i += 60) {
    const chunk = names.slice(i, i + 60);
    try {
      const res = await fetch(
        `/api/icons?names=${chunk.map(encodeURIComponent).join(",")}`
      );
      if (!res.ok) throw new Error("Batch failed");
      const data = (await res.json()) as { icons?: Record<string, string> };
      for (const name of chunk) {
        const svg = data.icons?.[name] ?? null;
        if (svg) svgCache.set(name, svg);
        snapshot.get(name)?.forEach((resolve) => resolve(svg));
      }
    } catch {
      for (const name of chunk) {
        snapshot.get(name)?.forEach((resolve) => resolve(null));
      }
    }
  }
}

export async function fetchTotalFreeIcons(): Promise<number | null> {
  try {
    const res = await fetch("/api/icons");
    if (!res.ok) return null;
    const data = (await res.json()) as { total?: number };
    return typeof data.total === "number" ? data.total : null;
  } catch {
    return null;
  }
}

export async function fetchAllHubIconIds(): Promise<string[]> {
  try {
    const res = await fetch("/api/icons");
    if (!res.ok) return [];
    const data = (await res.json()) as { names?: string[] };
    return Array.isArray(data.names) ? data.names : [];
  } catch {
    return [];
  }
}

export async function searchIcons(
  query: string,
  limit = 300,
  signal?: AbortSignal
): Promise<IconSearchResult> {
  const trimmed = query.trim();
  if (!trimmed) return { icons: [], total: 0 };

  const res = await fetch(
    `/api/icons?query=${encodeURIComponent(trimmed)}&limit=${limit}`,
    { signal }
  );
  if (!res.ok) return { icons: [], total: 0 };
  const data = (await res.json()) as { icons?: string[]; total?: number };
  return {
    icons: Array.isArray(data.icons) ? data.icons : [],
    total: typeof data.total === "number" ? data.total : 0,
  };
}

export function fetchIconSvg(iconId: string): Promise<string | null> {
  const cached = svgCache.get(iconId);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve) => {
    let waiters = pendingNames.get(iconId);
    if (!waiters) {
      waiters = [];
      pendingNames.set(iconId, waiters);
    }
    waiters.push(resolve);

    if (!batchTimer) {
      batchTimer = setTimeout(flushBatch, 16);
    }
  });
}
