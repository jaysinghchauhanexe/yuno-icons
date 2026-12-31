"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckLu, CopyLu } from "yuno-icons";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { useYunoTheme } from "../components/ThemeProvider";

const INSTALL_COMMANDS = {
  npm: "npm add yuno-icons",
  pnpm: "pnpm add yuno-icons",
  yarn: "yarn add yuno-icons",
} as const;

type PackageManager = keyof typeof INSTALL_COMMANDS;

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { id: "introduction", title: "Introduction" },
      { id: "getting-started", title: "Getting started" },
    ],
  },
  {
    label: "Using Icons",
    items: [
      { id: "customizing", title: "Customizing icons" },
      { id: "styles", title: "7 signature styles" },
      { id: "copying", title: "Copying & downloading" },
    ],
  },
  {
    label: "npm Package",
    items: [
      { id: "install", title: "Installation" },
      { id: "usage", title: "Basic usage" },
      { id: "props", title: "Props reference" },
    ],
  },
  {
    label: "Reference",
    items: [
      { id: "shortcuts", title: "Keyboard shortcuts" },
      { id: "figma-plugin", title: "Figma plugin" },
      { id: "license", title: "License" },
    ],
  },
];

export default function DocsPage() {
  const { isDarkMode, toggleTheme } = useYunoTheme();
  const [githubStars, setGithubStars] = useState<number | null>(null);
  const [activeId, setActiveId] = useState("introduction");
  const [pkgManager, setPkgManager] = useState<PackageManager>("npm");
  const [copiedInstall, setCopiedInstall] = useState(false);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS[pkgManager]);
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  useEffect(() => {
    fetch("https://api.github.com/repos/jaysinghchauhanexe/yuno-icons")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stargazers_count?: number } | null) => {
        if (typeof data?.stargazers_count === "number") {
          setGithubStars(data.stargazers_count);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const ids = NAV_GROUPS.flatMap((g) => g.items.map((i) => i.id));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main
      className={`min-h-screen px-4 pb-20 pt-5 transition-colors sm:px-7 ${
        isDarkMode ? "bg-[#0f0f0f] text-white" : "light-theme bg-[#f5f5f4] text-[#171717]"
      }`}
      style={{
        backgroundColor: "var(--yuno-bg)",
        color: "var(--yuno-text)",
      }}
    >
      <SiteHeader
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        githubStars={githubStars}
      />

      {/* Two-column layout (Yuno DESIGN.md width: 86.25rem) */}
      <div className="mx-auto mt-10 grid max-w-[86.25rem] grid-cols-1 gap-8 px-2 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12">
        {/* Sticky Left Index Card */}
        <aside className="hidden md:block">
          <nav
            aria-label="Documentation navigation"
            className="sticky top-8 space-y-6 rounded-[14px] border p-5"
            style={{
              backgroundColor: "var(--yuno-surface)",
              borderColor: "var(--yuno-border)",
              boxShadow: "var(--yuno-shadow-card)",
            }}
          >
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <div
                  className="mb-2 px-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.08em]"
                  style={{ color: "var(--yuno-text-subtle)" }}
                >
                  {group.label}
                </div>
                <ul className="space-y-0.5 font-sans text-[13px]">
                  {group.items.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setActiveId(item.id)}
                          className="block rounded-[8px] px-2.5 py-1.5 transition"
                          style={{
                            backgroundColor: isActive
                              ? "var(--yuno-surface-active)"
                              : "transparent",
                            color: isActive
                              ? "var(--yuno-text)"
                              : "var(--yuno-text-muted)",
                            fontWeight: isActive ? 600 : 400,
                          }}
                        >
                          {item.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <article className="min-w-0 max-w-[740px] space-y-12 font-sans text-[15px] leading-[1.72]">
          <header className="pb-2">
            <h1 className="font-serif text-[36px] font-normal leading-[1.12] tracking-[-0.015em] sm:text-[44px]">
              Documentation
            </h1>
            <p
              className="mt-3 text-[15px]"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              Everything you need to find, customize, and use{" "}
              <span className="font-mono lining-nums tabular-nums">15,098</span>{" "}
              consistent Yuno icons across web, React, and Figma.
            </p>
          </header>

          <section id="introduction" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Introduction
            </h2>
            <p className="mt-3" style={{ color: "var(--yuno-text-muted)" }}>
              Yuno icons is a unified library of 15,098 consistent 24px icons
              across 14 categories. Browse or search with intent matching, tune
              size, stroke, color, and border radius, apply any of the 6
              signature styles, then copy or install only what you need via the{" "}
              <code
                className="rounded-[6px] border px-1.5 py-0.5 font-mono text-[12px]"
                style={{
                  backgroundColor: "var(--yuno-surface-input)",
                  borderColor: "var(--yuno-border)",
                  color: "var(--yuno-text)",
                }}
              >
                yuno-icons
              </code>{" "}
              npm package.
            </p>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="getting-started" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Getting started
            </h2>
            <ul
              className="mt-4 list-disc space-y-2.5 pl-5"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              <li>
                <strong style={{ color: "var(--yuno-text)" }}>Search</strong> — use
                the search field in the toolbar, or press{" "}
                <kbd
                  className="rounded-[6px] border px-1.5 py-0.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--yuno-surface-input)",
                    borderColor: "var(--yuno-border-strong)",
                    color: "var(--yuno-text)",
                  }}
                >
                  ⌘K
                </kbd>{" "}
                /{" "}
                <kbd
                  className="rounded-[6px] border px-1.5 py-0.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--yuno-surface-input)",
                    borderColor: "var(--yuno-border-strong)",
                    color: "var(--yuno-text)",
                  }}
                >
                  Ctrl K
                </kbd>{" "}
                from anywhere. Search understands intent, plurals, and common typos.
              </li>
              <li>
                <strong style={{ color: "var(--yuno-text)" }}>
                  Browse by category
                </strong>{" "}
                — filter down to any of the 14 categories from the Category dropdown.
              </li>
              <li>
                <strong style={{ color: "var(--yuno-text)" }}>Explore page</strong>{" "}
                — open{" "}
                <Link
                  href="/explore"
                  className="underline underline-offset-4"
                  style={{ color: "var(--yuno-text)" }}
                >
                  Explore
                </Link>{" "}
                for a focused icon grid with just the filters and styles.
              </li>
            </ul>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="customizing" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Customizing icons
            </h2>
            <p className="mt-3" style={{ color: "var(--yuno-text-muted)" }}>
              All toolbar controls persist automatically in your browser and update
              every visible icon live:
            </p>
            <ul
              className="mt-4 list-disc space-y-2 pl-5 lining-nums tabular-nums"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              <li><strong style={{ color: "var(--yuno-text)" }}>Size</strong> — 12px to 48px (default 24px).</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Stroke</strong> — 0.5 to 4 in 0.25 steps (default 1.75).</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Variant</strong> — toggle Outline or Filled icon variants.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Color &amp; Bg Color</strong> — custom HSV color picker with live preview.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Radius</strong> — 0px to 32px (default 12px) for boxed styles.</li>
            </ul>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="styles" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              7 signature styles
            </h2>
            <ul
              className="mt-4 list-disc space-y-2 pl-5"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              <li><strong style={{ color: "var(--yuno-text)" }}>Plain</strong> — unboxed normalized vector icon (default).</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Pastel</strong> — glossy vertical gradient with concentric 2px inner rim.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Obsidian</strong> — 145° surface with an inner glass circle.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Diamond</strong> — rotated 4-quadrant Figma diamond SVG.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Spotlight</strong> — floating icon above a pixel-grid radial glow.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Metallic</strong> — conic anodized sheen with soft center scrim.</li>
              <li><strong style={{ color: "var(--yuno-text)" }}>Droplet</strong> — glossy liquid-glass orb with dual shines and crisp meniscus ring.</li>
            </ul>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="copying" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Copying &amp; downloading
            </h2>
            <ul
              className="mt-4 list-disc space-y-2 pl-5"
              style={{ color: "var(--yuno-text-muted)" }}
            >
              <li>
                <strong style={{ color: "var(--yuno-text)" }}>Copy SVG</strong> — writes both vector SVG code (Figma &amp; editors) and a high-res PNG (1024px+ for Canva, Notion, Slack, and slides) to your clipboard.
              </li>
              <li>
                <strong style={{ color: "var(--yuno-text)" }}>Copy JSX</strong> — copies the ready-to-paste React component snippet.
              </li>
              <li>
                <strong style={{ color: "var(--yuno-text)" }}>Download SVG / PNG</strong> — saves the styled icon directly to disk.
              </li>
            </ul>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="install" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Installation
            </h2>
            <div
              className="mt-4 overflow-hidden rounded-[12px] border"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-2 py-1.5"
                style={{ borderColor: "var(--yuno-border)" }}
              >
                <div role="tablist" aria-label="Package manager" className="flex items-center gap-1">
                  {(["npm", "pnpm", "yarn"] as const).map((pm) => {
                    const active = pkgManager === pm;
                    return (
                      <button
                        key={pm}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setPkgManager(pm);
                          setCopiedInstall(false);
                        }}
                        className={`cursor-pointer rounded-[7px] px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                          active
                            ? isDarkMode
                              ? "bg-white/15 text-white"
                              : "bg-[#171717] text-white"
                            : isDarkMode
                              ? "text-white/55 hover:text-white"
                              : "text-black/55 hover:text-[#171717]"
                        }`}
                      >
                        {pm}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href="https://www.npmjs.com/package/yuno-icons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-[7px] px-2 py-1 font-mono text-[11px] font-medium transition ${
                      isDarkMode
                        ? "text-white/55 hover:bg-white/10 hover:text-white"
                        : "text-black/55 hover:bg-black/[0.06] hover:text-[#171717]"
                    }`}
                  >
                    View on npm ↗
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyInstall}
                    aria-label={`Copy ${pkgManager} install command`}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] transition ${
                      isDarkMode
                        ? "text-white/60 hover:bg-white/10 hover:text-white"
                        : "text-black/60 hover:bg-black/[0.06] hover:text-[#171717]"
                    }`}
                  >
                    {copiedInstall ? (
                      <CheckLu size={13} className="text-emerald-500" />
                    ) : (
                      <CopyLu size={13} />
                    )}
                  </button>
                </div>
              </div>
              <pre
                className="overflow-x-auto p-4 font-mono text-[13px]"
                style={{ color: "var(--yuno-text)" }}
              >
                <code>{INSTALL_COMMANDS[pkgManager]}</code>
              </pre>
            </div>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="usage" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Basic usage
            </h2>
            <p className="mt-3" style={{ color: "var(--yuno-text-muted)" }}>
              Icons and styles are exported separately so unused icons and styles
              are never bundled:
            </p>
            <pre
              className="mt-4 overflow-x-auto rounded-[12px] border p-4 font-mono text-[13px] leading-relaxed"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
                color: "var(--yuno-text)",
              }}
            >
              <code>{`import { HomeLu, ShoppingCartLu, ArrowLeftLu } from "yuno-icons";
import { pastel, obsidian } from "yuno-icons/styles";

export function Example() {
  return (
    <>
      <ArrowLeftLu />
      <ShoppingCartLu variant={pastel} />
      <HomeLu variant={obsidian} size={32} strokeWidth={1.75} />
    </>
  );
}`}</code>
            </pre>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="props" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Props reference
            </h2>
            <div
              className="mt-4 overflow-x-auto rounded-[12px] border"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr
                    className="border-b"
                    style={{
                      borderColor: "var(--yuno-border)",
                      color: "var(--yuno-text-subtle)",
                    }}
                  >
                    <th className="px-4 py-3 font-medium">Prop</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Default</th>
                    <th className="px-4 py-3 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody style={{ color: "var(--yuno-text-muted)" }}>
                  {[
                    ["variant", "YunoStyleVariant", "plain", "Style preset from yuno-icons/styles"],
                    ["size", "number", "24", "Icon glyph size in pixels"],
                    ["strokeWidth", "number", "1.75", "SVG stroke width"],
                    ["color", "string", "currentColor", "Glyph color"],
                    ["theme", '"dark" | "light"', '"dark"', "Adapts styles like Obsidian & Spotlight"],
                    ["className", "string", "undefined", "Additional CSS classes"],
                  ].map(([prop, type, def, desc]) => (
                    <tr
                      key={prop}
                      className="border-b last:border-b-0"
                      style={{ borderColor: "var(--yuno-border)" }}
                    >
                      <td
                        className="px-4 py-3 font-mono text-[12px]"
                        style={{ color: "var(--yuno-text)" }}
                      >
                        {prop}
                      </td>
                      <td className="px-4 py-3 font-mono text-[12px]">{type}</td>
                      <td className="px-4 py-3 font-mono text-[12px]">{def}</td>
                      <td className="px-4 py-3">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="shortcuts" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Keyboard shortcuts
            </h2>
            <div
              className="mt-4 divide-y rounded-[12px] border"
              style={{
                backgroundColor: "var(--yuno-surface)",
                borderColor: "var(--yuno-border)",
              }}
            >
              {[
                ["Focus search bar", "⌘K / Ctrl K"],
                ["Close open dropdown or popover", "Esc"],
                ["Increment / decrement numeric filter", "↑ / ↓"],
              ].map(([label, keys]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-[13px]"
                  style={{ borderColor: "var(--yuno-border)" }}
                >
                  <span style={{ color: "var(--yuno-text-muted)" }}>{label}</span>
                  <kbd
                    className="rounded-[6px] border px-2 py-0.5 font-mono text-[11px]"
                    style={{
                      backgroundColor: "var(--yuno-surface-input)",
                      borderColor: "var(--yuno-border-strong)",
                      color: "var(--yuno-text)",
                    }}
                  >
                    {keys}
                  </kbd>
                </div>
              ))}
            </div>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="figma-plugin" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              Figma plugin
            </h2>
            <p className="mt-3" style={{ color: "var(--yuno-text-muted)" }}>
              Search all 15,099 icons, switch between all 7 styles, and click or
              drag-and-drop icons directly onto your Figma or FigJam canvas.
              Coming soon to the Figma Community.
            </p>
          </section>

          <hr style={{ borderColor: "var(--yuno-border)" }} />

          <section id="license" className="scroll-mt-10">
            <h2 className="font-serif text-[24px] font-normal tracking-[-0.01em]">
              License
            </h2>
            <p className="mt-3" style={{ color: "var(--yuno-text-muted)" }}>
              Released under the MIT License. Free for personal and commercial use.
            </p>
          </section>
        </article>
      </div>

      <SiteFooter isDarkMode={isDarkMode} />
    </main>
  );
}
