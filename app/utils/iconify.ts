export interface IconifySearchResult {
  icons: string[]; // e.g. ["lucide:home", "tabler:home"]
  total: number;
}

const svgCache = new Map<string, string>();

const CONSISTENT_FREE_PREFIXES =
  "lucide,tabler,feather,iconoir,heroicons,mynaui";

export async function fetchTotalFreeIcons(): Promise<number | null> {
  try {
    const res = await fetch(
      `https://api.iconify.design/collections?prefixes=${CONSISTENT_FREE_PREFIXES}`
    );
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, { total?: number }>;
    let sum = 0;
    for (const key of Object.keys(data)) {
      sum += data[key]?.total ?? 0;
    }
    return sum > 0 ? sum : null;
  } catch {
    return null;
  }
}

export async function fetchAllHubIconIds(): Promise<string[]> {
  const prefixes = CONSISTENT_FREE_PREFIXES.split(",");
  try {
    const results = await Promise.all(
      prefixes.map(async (prefix) => {
        const res = await fetch(
          `https://api.iconify.design/collection?prefix=${prefix}`
        );
        if (!res.ok) return [] as string[];
        const data = (await res.json()) as {
          uncategorized?: string[];
          categories?: Record<string, string[]>;
        };
        const names = new Set<string>();
        if (Array.isArray(data.uncategorized)) {
          for (const n of data.uncategorized) names.add(n);
        }
        if (data.categories) {
          for (const list of Object.values(data.categories)) {
            for (const n of list) names.add(n);
          }
        }
        return Array.from(names).map((n) => `${prefix}:${n}`);
      })
    );
    return results.flat();
  } catch {
    return [];
  }
}

export async function fetchDefaultHubIcons(): Promise<string[]> {
  const seedQueries = [
    "home",
    "arrow",
    "shop",
    "mail",
    "camera",
    "code",
    "lock",
    "chart",
    "user",
    "music",
  ];
  try {
    const results = await Promise.all(
      seedQueries.map(async (q) => {
        const res = await fetch(
          `https://api.iconify.design/search?query=${q}&limit=28&prefixes=${CONSISTENT_FREE_PREFIXES}`
        );
        if (!res.ok) return [] as string[];
        const data = (await res.json()) as { icons?: string[] };
        return Array.isArray(data.icons) ? data.icons : [];
      })
    );
    return Array.from(new Set(results.flat()));
  } catch {
    return [];
  }
}

export async function searchIconify(
  query: string,
  limit = 48,
  signal?: AbortSignal
): Promise<IconifySearchResult> {
  const trimmed = query.trim();
  if (!trimmed) return { icons: [], total: 0 };

  const url = `https://api.iconify.design/search?query=${encodeURIComponent(
    trimmed
  )}&limit=${limit}&prefixes=${CONSISTENT_FREE_PREFIXES}`;
  const res = await fetch(url, { signal });
  if (!res.ok) return { icons: [], total: 0 };
  const data = (await res.json()) as { icons?: string[]; total?: number };
  return {
    icons: Array.isArray(data.icons) ? data.icons : [],
    total: typeof data.total === "number" ? data.total : 0,
  };
}

const pendingByPrefix = new Map<
  string,
  Map<string, Array<(svg: string | null) => void>>
>();
let batchTimer: ReturnType<typeof setTimeout> | null = null;

async function flushBatch() {
  batchTimer = null;
  const snapshot = new Map(pendingByPrefix);
  pendingByPrefix.clear();

  await Promise.all(
    Array.from(snapshot.entries()).map(async ([prefix, nameMap]) => {
      const names = Array.from(nameMap.keys());
      const chunks: string[][] = [];
      for (let i = 0; i < names.length; i += 60) {
        chunks.push(names.slice(i, i + 60));
      }

      for (const chunk of chunks) {
        try {
          const url = `https://api.iconify.design/${encodeURIComponent(
            prefix
          )}.json?icons=${chunk.map(encodeURIComponent).join(",")}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Batch failed");
          const data = (await res.json()) as {
            width?: number;
            height?: number;
            icons?: Record<
              string,
              { body: string; width?: number; height?: number }
            >;
          };
          const defaultW = data.width ?? 24;
          const defaultH = data.height ?? 24;

          for (const name of chunk) {
            const iconData = data.icons?.[name];
            const id = `${prefix}:${name}`;
            if (iconData?.body) {
              const w = iconData.width ?? defaultW;
              const h = iconData.height ?? defaultH;
              const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${iconData.body}</svg>`;
              svgCache.set(id, svg);
              nameMap.get(name)?.forEach((resolve) => resolve(svg));
            } else {
              nameMap.get(name)?.forEach((resolve) => resolve(null));
            }
          }
        } catch {
          for (const name of chunk) {
            nameMap.get(name)?.forEach((resolve) => resolve(null));
          }
        }
      }
    })
  );
}

export function fetchIconifySvg(iconId: string): Promise<string | null> {
  const cached = svgCache.get(iconId);
  if (cached) return Promise.resolve(cached);

  const [prefix, name] = iconId.split(":");
  if (!prefix || !name) return Promise.resolve(null);

  return new Promise((resolve) => {
    let prefixMap = pendingByPrefix.get(prefix);
    if (!prefixMap) {
      prefixMap = new Map();
      pendingByPrefix.set(prefix, prefixMap);
    }
    let waiters = prefixMap.get(name);
    if (!waiters) {
      waiters = [];
      prefixMap.set(name, waiters);
    }
    waiters.push(resolve);

    if (!batchTimer) {
      batchTimer = setTimeout(flushBatch, 16);
    }
  });
}

export function extractIconifyParts(rawSvg: string, color: string): {
  viewBox: string;
  inner: string;
} {
  const viewBoxMatch = rawSvg.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : "0 0 24 24";
  const innerMatch = rawSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  const rawInner = innerMatch ? innerMatch[1] : "";
  const inner = rawInner.replace(/currentColor/g, color);
  return { viewBox, inner };
}
