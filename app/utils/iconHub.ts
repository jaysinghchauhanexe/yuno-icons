export interface IconSearchResult {
  icons: string[];
  total: number;
}

const svgCache = new Map<string, string>();
const pendingNames = new Map<string, Array<(svg: string | null) => void>>();
let batchScheduled = false;

async function flushBatch() {
  batchScheduled = false;
  const snapshot = new Map(pendingNames);
  pendingNames.clear();

  const names = Array.from(snapshot.keys());
  const chunks: string[][] = [];
  for (let i = 0; i < names.length; i += 100) {
    chunks.push(names.slice(i, i + 100));
  }

  await Promise.all(
    chunks.map(async (chunk) => {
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
    })
  );
}

let metaPromise: Promise<{ total: number; names: string[] } | null> | null = null;

function fetchHubMeta(): Promise<{ total: number; names: string[] } | null> {
  if (!metaPromise) {
    metaPromise = fetch("/api/icons")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { total?: number; names?: string[] } | null) => {
        if (!data) return null;
        return {
          total: typeof data.total === "number" ? data.total : 0,
          names: Array.isArray(data.names) ? data.names : [],
        };
      })
      .catch(() => {
        metaPromise = null;
        return null;
      });
  }
  return metaPromise;
}

export async function fetchTotalFreeIcons(): Promise<number | null> {
  const meta = await fetchHubMeta();
  return meta ? meta.total : null;
}

export async function fetchAllHubIconIds(): Promise<string[]> {
  const meta = await fetchHubMeta();
  return meta ? meta.names : [];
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

export function getCachedIconSvg(iconId: string): string | null {
  return svgCache.get(iconId) ?? null;
}

export async function prefetchIconSvgs(names: string[]): Promise<void> {
  const missing = names.filter((n) => !svgCache.has(n)).slice(0, 100);
  if (missing.length === 0) return;
  try {
    const res = await fetch(
      `/api/icons?names=${missing.map(encodeURIComponent).join(",")}`
    );
    if (!res.ok) return;
    const data = (await res.json()) as { icons?: Record<string, string> };
    for (const name of missing) {
      const svg = data.icons?.[name];
      if (svg) svgCache.set(name, svg);
    }
  } catch {
    // Ignore prefetch failure
  }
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

    if (!batchScheduled) {
      batchScheduled = true;
      queueMicrotask(flushBatch);
    }
  });
}
