"use client";

import { useState } from "react";
import {
  HomeLu,
  LeftArrowLu,
  ShoppingCartLu,
  type YunoStyleVariant,
} from "yuno-icons";
import {
  diamond,
  metallic,
  obsidian,
  pastel,
  plain,
  spotlight,
} from "yuno-icons/styles";

const SHOWCASE_CARDS: {
  id: string;
  styleName: string;
  iconName: string;
  snippet: string;
  variant: YunoStyleVariant;
  Icon: typeof HomeLu;
}[] = [
  {
    id: "plain",
    styleName: "Plain",
    iconName: "LeftArrowLu",
    snippet: "<LeftArrowLu variant={plain} />",
    variant: plain,
    Icon: LeftArrowLu,
  },
  {
    id: "pastel",
    styleName: "Pastel",
    iconName: "ShoppingCartLu",
    snippet: "<ShoppingCartLu variant={pastel} />",
    variant: pastel,
    Icon: ShoppingCartLu,
  },
  {
    id: "obsidian",
    styleName: "Obsidian",
    iconName: "HomeLu",
    snippet: "<HomeLu variant={obsidian} />",
    variant: obsidian,
    Icon: HomeLu,
  },
  {
    id: "diamond",
    styleName: "Diamond",
    iconName: "ShoppingCartLu",
    snippet: "<ShoppingCartLu variant={diamond} />",
    variant: diamond,
    Icon: ShoppingCartLu,
  },
  {
    id: "spotlight",
    styleName: "Spotlight",
    iconName: "HomeLu",
    snippet: "<HomeLu variant={spotlight} />",
    variant: spotlight,
    Icon: HomeLu,
  },
  {
    id: "metallic",
    styleName: "Metallic",
    iconName: "LeftArrowLu",
    snippet: "<LeftArrowLu variant={metallic} />",
    variant: metallic,
    Icon: LeftArrowLu,
  },
];

export default function TestPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <main className="min-h-screen bg-[#0f0f0f] px-6 py-16 text-white">
      <div className="mx-auto max-w-[960px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-white/70">
              yuno-icons · local package
            </span>
            <h1 className="mt-3 font-serif text-3xl tracking-[-0.01em] text-white sm:text-4xl">
              Style Showcase
            </h1>
            <p className="mt-1.5 text-sm text-white/55">
              Tree-shakable named icon exports paired with 6 signature styles.
            </p>
          </div>
          <code className="rounded-[10px] border border-white/10 bg-[#141414] px-3.5 py-2 font-mono text-xs text-white/80">
            npm add yuno-icons
          </code>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_CARDS.map(({ id, styleName, iconName, snippet, variant, Icon }) => {
            const isCopied = copiedId === id;
            return (
              <div
                key={id}
                className="group flex flex-col justify-between rounded-[16px] border border-white/10 bg-[#141414] p-5 transition hover:border-white/25 hover:bg-[#171717]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-[16px] text-white">
                    {styleName}
                  </span>
                  <span className="rounded-[6px] border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/50">
                    {iconName}
                  </span>
                </div>

                <div className="my-7 flex h-[88px] items-center justify-center rounded-[12px] border border-white/5 bg-[#0e0e0e]">
                  <div className="transition-transform duration-150 group-hover:scale-105">
                    <Icon variant={variant} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(id, snippet)}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-[9px] border border-white/10 bg-[#1a1a1a] px-3 py-2 text-left font-mono text-[11px] text-white/70 transition hover:border-white/25 hover:text-white"
                >
                  <span className="truncate">{snippet}</span>
                  <span className="shrink-0 text-[10px] text-white/45">
                    {isCopied ? "Copied!" : "Copy"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
