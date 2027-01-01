# yuno-icons

**15,098 consistent 24px React icons with 7 tree-shakable signature styles and 2,248 animated icons.**

[![npm version](https://img.shields.io/npm/v/yuno-icons?style=flat-square&color=f2561d)](https://www.npmjs.com/package/yuno-icons)
[![license](https://img.shields.io/npm/l/yuno-icons?style=flat-square&color=171717)](https://github.com/jaysinghchauhanexe/yuno-icons/blob/main/LICENSE)
[![tree-shakable](https://img.shields.io/badge/tree--shakable-yes-10b981?style=flat-square)](#why-yuno-icons)

One consistent icon system for React and Next.js — normalized stroke weights, proportions, and spacing across 6 free icon collections, paired with optional drop-in visual styles exported separately so your bundle stays tiny.

---

## Install

```bash
npm add yuno-icons
```

```bash
pnpm add yuno-icons
```

```bash
yarn add yuno-icons
```

---

## Quick Start

Import only the icons you need, and optionally import styles from `yuno-icons/styles`:

```tsx
import { ArrowLeftLu, HomeLu, ShoppingCartLu } from "yuno-icons";
import { obsidian, pastel } from "yuno-icons/styles";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {/* Plain (default — zero style bundle) */}
      <ArrowLeftLu />

      {/* With signature styles */}
      <ShoppingCartLu variant={pastel} />
      <HomeLu variant={obsidian} size={32} strokeWidth={1.75} />
    </div>
  );
}
```

---

## 7 Signature Styles

Import any style individually from `yuno-icons/styles`:

| Style | Export | Description |
| :--- | :--- | :--- |
| **Plain** | *(default)* | Unboxed, normalized 24px vector icon (`currentColor`). |
| **Pastel** | `pastel` | Glossy vertical gradient badge with a 2px concentric inner rim. |
| **Obsidian** | `obsidian` | 145° surface with an inner glass circle (adapts to dark & light themes). |
| **Diamond** | `chrome` | Rotated 4-quadrant diamond SVG with `#55104f` glyph contrast. |
| **Spotlight** | `spotlight` | Floating icon above a pixel-grid radial glow. |
| **Metallic** | `metallic` | Conic anodized sheen with a soft center scrim. |
| **Droplet** | `droplet` | Glossy liquid-glass orb with dual shines and a crisp meniscus ring. |

---

## 2,248 Animated Icons (`yuno-icons/animated`)

Optional smooth, semantic animated SVG icons powered by `framer-motion` — **2,199 Lucide-derived UI icons + 49 Tabler Brand & Social icons** (`BrandFacebookIcon`, `BrandGithubIcon`, `BrandInstagramIcon`, `BrandXIcon`, `BrandYoutubeIcon`, etc.). Install `framer-motion` only if you import from `yuno-icons/animated` — static imports from `yuno-icons` stay zero-dependency.

```bash
npm add framer-motion
```

```tsx
"use client";

import { useState } from "react";
import { FolderIcon, SparklesIcon } from "yuno-icons/animated";

export function Example() {
  const [active, setActive] = useState(false);

  return (
    <button
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <FolderIcon active={active} size={28} strokeWidth={1.75} duration={300} />
      <SparklesIcon active={active} size={28} />
    </button>
  );
}
```

### Animated Icon Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `active` | `boolean` | `false` | Plays the semantic animation when `true`. |
| `size` | `number` | `28` | Icon size in pixels. |
| `strokeWidth` | `number` | `1.75` | Uniform stroke thickness. |
| `duration` | `number` | `300` | Base animation duration in milliseconds. |
| `className` | `string` | `undefined` | Extra CSS classes applied to the SVG. |

---

## Icon Packs Included

Every icon is normalized to a consistent `24×24` grid with a suffix indicating its source pack:

| Suffix | Collection |
| :--- | :--- |
| `Lu` | Lucide |
| `Ta` | Tabler Icons |
| `Fe` | Feather |
| `Ic` | Ionicons / Icon set |
| `Hi` | Heroicons |
| `My` | Myna UI Icons |

Example: `HomeLu`, `ShoppingCartTa`, `ArrowLeftFe`.

---

## Props

Every icon component accepts these optional props:

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `YunoStyleVariant` | `plain` | Optional style imported from `yuno-icons/styles`. |
| `size` | `number` | `24` | Glyph size in pixels (boxed styles scale proportionally). |
| `strokeWidth` | `number` | `1.75` | Stroke thickness for outline icons. |
| `color` | `string` | `"currentColor"` | Icon glyph color. |
| `theme` | `"dark" \| "light"` | `"dark"` | Adapts styles like Obsidian and Spotlight. |
| `className` | `string` | `undefined` | Extra CSS classes applied to the wrapper or SVG. |

---

## Why `yuno-icons`?

- **15,098 icons, one API** — stop installing and mixing 5 different icon packages with mismatched weights and viewBoxes.
- **Strictly tree-shakable (`"sideEffects": false`)** — importing `HomeLu` only bundles `HomeLu`. Unused icons and styles are never shipped.
- **Dual ESM & CJS + TypeScript** — full `.d.ts` and `.d.cts` type definitions included out of the box.
- **Zero runtime dependencies** — only React `>=18` as a peer dependency.

---

## Links

- **Website:** [yuno-icons.vercel.app](https://yuno-icons.vercel.app)
- **GitHub:** [jaysinghchauhanexe/yuno-icons](https://github.com/jaysinghchauhanexe/yuno-icons)
- **Issues:** [Report a bug or request an icon](https://github.com/jaysinghchauhanexe/yuno-icons/issues)
- **Author:** [Jay Singh Chauhan](https://jaysinghchauhan.com) · `work@jaysinghchauhan.com`

---

## License

MIT © [Jay Singh Chauhan](https://jaysinghchauhan.com)
