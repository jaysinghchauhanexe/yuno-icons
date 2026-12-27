import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { NextResponse } from "next/server";
import {
  type ParsedIcon,
  searchParsedIcons,
  splitPascalWords,
} from "../../utils/iconSearch";

let cachedIcons: Map<string, ParsedIcon> | null = null;
let cachedList: ParsedIcon[] | null = null;

function loadGeneratedIcons(): {
  map: Map<string, ParsedIcon>;
  list: ParsedIcon[];
} {
  if (cachedIcons && cachedList) {
    return { map: cachedIcons, list: cachedList };
  }

  const filePath = resolve(
    process.cwd(),
    "packages/yuno-icons/src/generated.ts"
  );
  const content = readFileSync(filePath, "utf8");
  const map = new Map<string, ParsedIcon>();
  const list: ParsedIcon[] = [];

  const regex =
    /export const (\w+) = createYunoIcon\(\s*"\1",\s*"([^"]+)",\s*`([\s\S]*?)`,?\s*\);/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content)) !== null) {
    const [, name, viewBox, rawBody] = match;
    const body = rawBody.replace(/\\`/g, "`").replace(/\\\$/g, "$");
    const { base, words, stems, pack } = splitPascalWords(name);
    const parsed: ParsedIcon = { name, base, words, stems, pack, viewBox, body };
    map.set(name, parsed);
    list.push(parsed);
  }

  cachedIcons = map;
  cachedList = list;
  return { map, list };
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const CACHE_HEADERS = {
  ...CORS_HEADERS,
  "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { map, list } = loadGeneratedIcons();

  const namesParam = searchParams.get("names");
  if (namesParam) {
    const requested = namesParam.split(",").filter(Boolean).slice(0, 100);
    const icons: Record<string, string> = {};
    for (const name of requested) {
      const item = map.get(name);
      if (item) {
        const [, , w = "24", h = "24"] = item.viewBox.split(" ");
        icons[name] = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${item.viewBox}">${item.body}</svg>`;
      }
    }
    return NextResponse.json({ icons }, { headers: CACHE_HEADERS });
  }

  const query = searchParams.get("query")?.trim();
  if (query) {
    const limit = Number(searchParams.get("limit") ?? 300);
    const result = searchParsedIcons(list, query, limit);
    return NextResponse.json(result, { headers: CACHE_HEADERS });
  }

  return NextResponse.json(
    {
      total: list.length,
      names: list.map((i) => i.name),
    },
    { headers: list.length > 0 ? CACHE_HEADERS : CORS_HEADERS }
  );
}
