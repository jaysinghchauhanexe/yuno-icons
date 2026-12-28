export interface IconSearchResult {
  icons: string[];
  total: number;
}

type CompactIconEntry = string | [string, string];

const svgCache = new Map<string, string>();
let seedPromise: Promise<{ total: number; names: string[] }> | null = null;
let fullBundlePromise: Promise<void> | null = null;

function isFilledIcon(name: string, body: string): boolean {
  if (/(Fill|Filled|Solid)(?:Lu|Ta|Fe|Ic|Hi|My)?$/.test(name)) return true;
  return body.includes('fill="currentColor"') && !body.includes('stroke="currentColor"');
}

function expandIconSvg(name: string, entry: CompactIconEntry): string {
  const [viewBox, body] = Array.isArray(entry) ? entry : ["0 0 24 24", entry];
  const [, , w = "24", h = "24"] = viewBox.split(" ");
  if (isFilledIcon(name, body)) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}" fill="currentColor" stroke="none">${body}</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75">${body}</svg>`;
}

function loadFullBundle(): Promise<void> {
  if (!fullBundlePromise) {
    fullBundlePromise = fetch("/icons-all.json")
      .then((res) => {
        if (!res.ok) throw new Error("Full bundle unavailable");
        return res.json() as Promise<Record<string, CompactIconEntry>>;
      })
      .then((data) => {
        for (const [name, entry] of Object.entries(data)) {
          if (!svgCache.has(name)) {
            svgCache.set(name, expandIconSvg(name, entry));
          }
        }
      })
      .catch(() => {
        fullBundlePromise = null;
      });
  }
  return fullBundlePromise;
}

function loadSeed(): Promise<{ total: number; names: string[] }> {
  if (!seedPromise) {
    seedPromise = fetch("/icons-seed.json")
      .then((res) => {
        if (!res.ok) throw new Error("Seed unavailable");
        return res.json() as Promise<{
          total: number;
          names: string[];
          svgs: Record<string, CompactIconEntry>;
        }>;
      })
      .then((seed) => {
        for (const [name, entry] of Object.entries(seed.svgs ?? {})) {
          svgCache.set(name, expandIconSvg(name, entry));
        }
        // Silently prefetch all 15,099 SVGs in the background after first paint
        void loadFullBundle();
        return { total: seed.total, names: seed.names };
      })
      .catch(async () => {
        // Fallback directly to full bundle if seed is missing
        try {
          const res = await fetch("/icons-all.json");
          if (!res.ok) throw new Error("Bundle unavailable");
          const data = (await res.json()) as Record<string, CompactIconEntry>;
          const names = Object.keys(data);
          for (const name of names) {
            svgCache.set(name, expandIconSvg(name, data[name]));
          }
          fullBundlePromise = Promise.resolve();
          return { total: names.length, names };
        } catch {
          seedPromise = null;
          return { total: 0, names: [] };
        }
      });
  }
  return seedPromise;
}

export async function fetchTotalFreeIcons(): Promise<number | null> {
  const meta = await loadSeed();
  return meta.total > 0 ? meta.total : null;
}

export async function fetchAllHubIconIds(): Promise<string[]> {
  const meta = await loadSeed();
  return meta.names;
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

export async function prefetchIconSvgs(_names: string[]): Promise<void> {
  await loadFullBundle();
}

export function fetchIconSvg(iconId: string): Promise<string | null> {
  const cached = svgCache.get(iconId);
  if (cached) return Promise.resolve(cached);

  return loadFullBundle().then(() => svgCache.get(iconId) ?? null);
}
