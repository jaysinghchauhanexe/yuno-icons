import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { NextResponse } from "next/server";

interface ParsedIcon {
  name: string;
  viewBox: string;
  body: string;
}

let cachedIcons: Map<string, ParsedIcon> | null = null;
let cachedNames: string[] | null = null;

function loadGeneratedIcons(): {
  map: Map<string, ParsedIcon>;
  names: string[];
} {
  if (cachedIcons && cachedNames) {
    return { map: cachedIcons, names: cachedNames };
  }

  const filePath = resolve(
    process.cwd(),
    "packages/yuno-icons/src/generated.ts"
  );
  const content = readFileSync(filePath, "utf8");
  const map = new Map<string, ParsedIcon>();
  const names: string[] = [];

  const regex =
    /export const (\w+) = createYunoIcon\("\1", "([^"]+)", `([\s\S]*?)`\);/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content)) !== null) {
    const [, name, viewBox, rawBody] = match;
    const body = rawBody.replace(/\\`/g, "`").replace(/\\\$/g, "$");
    map.set(name, { name, viewBox, body });
    names.push(name);
  }

  cachedIcons = map;
  cachedNames = names;
  return { map, names };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { map, names } = loadGeneratedIcons();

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
    return NextResponse.json({ icons });
  }

  const query = searchParams.get("query")?.trim().toLowerCase();
  if (query) {
    const tokens = query.split(/[\s\-_/]+/).filter(Boolean);
    const matches = names.filter((n) => {
      const lower = n.toLowerCase();
      return tokens.every((t) => lower.includes(t));
    });
    const limit = Number(searchParams.get("limit") ?? 300);
    return NextResponse.json({
      icons: matches.slice(0, limit),
      total: matches.length,
    });
  }

  return NextResponse.json({
    total: names.length,
    names,
  });
}
