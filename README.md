<div align="center">

<img src="./app/icon.png" alt="Yuno icons" width="80" height="80" />

# Yuno icons

**The only tool you will ever need for your icons.**

15,000+ free open-source icons normalized to a consistent `24×24` grid with 7 signature styles, **2,248 animated icons**, live customization, and zero-bloat tree-shakable React exports.

![Icons](https://img.shields.io/badge/Icons-15%2C000%2B-f2561d?style=flat-square)
![Animated](https://img.shields.io/badge/Animated-2%2C248-6366f1?style=flat-square)
![Styles](https://img.shields.io/badge/Styles-7-cc17bf?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)

</div>

---

<p align="center">
  <img src="./docs/screenshots/hero.jpg" alt="Yuno icons hero and filter bar" width="100%" />
</p>

## Install & Usage

```bash
npm add yuno-icons
```

Tree-shakable named imports with **zero wrapper components** — unused styles are completely dropped from your bundle:

```tsx
import { HomeLu, ShoppingCartLu, LeftArrowLu } from "yuno-icons";
import { pastel, obsidian } from "yuno-icons/styles";

export function App() {
  return (
    <>
      <LeftArrowLu />
      <ShoppingCartLu variant={pastel} />
      <HomeLu variant={obsidian} size={32} strokeWidth={1.75} theme="light" />
    </>
  );
}
```

---

## Why Yuno icons?

Most icon libraries either lack the icons you need or force you to mix different packs with mismatched sizes, stroke weights, and styles. **Yuno icons** solves both:

- **One Hub, 15,000+ Free Icons** — Self-contained MIT/Apache 24px stroke icons (`*Lu`, `*Ta`, `*Fe`, `*Ic`, `*Hi`, `*My`) served locally with batched loading.
- **Per-Icon Consistent Mode** — Keeps exactly 1 icon per concept across priority order (`Lu → Ta → My → Ic → Hi → Fe`), giving you **8,967** unique outline icons including Tabler brand icons (`BrandFacebookTa`, `BrandGithubTa`, etc.).
- **2,248 Animated Icons (`yuno-icons/animated`)** — Optional `framer-motion` animated React icons (2,199 UI + 49 Brand & Social), synced across the site and npm package.
- **Strict Design-System Consistency** — Tune **Size** (`16` / `20` / `24` / `32`), **Stroke** (`1`–`3`), **Variant** (`Outline` / `Filled`), **Color**, **Border Radius**, and **Bg Color** across every icon.
- **Dark & Light Themes** — Powered by global CSS design tokens (`--yuno-*`) with an instant header toggle.
- **One-Click Styled Export** — Click any icon to copy its complete standalone styled `<svg>` (or download SVG / PNG).
- **Instant Search (`⌘K` / `Ctrl+K`)** — Multi-word token search with infinite scroll pagination.

---

## 7 Signature Styles

| Style | Look & Feel | Best For |
| :--- | :--- | :--- |
| **Plain** | Clean, unboxed normalized `24×24` vector icons | Minimal UI, inline text, navigation |
| **Pastel** | Glossy multi-color gradients with subtle inner rim | App icons, feature cards, dashboards |
| **Obsidian** | Recessed radial dark/porcelain glass with inner circle | Dark-mode SaaS, pro tools, dock icons |
| **Diamond** | Crisp rotated 4-quadrant Figma diamond sheen | Highlighted badges, hero callouts |
| **Spotlight** | Floating icon above a U-shaped pixel-grid glow | Dark/light contrast cards, status pills |
| **Metallic** | Conic anodized sheen with dark center scrim | Premium badges, hardware/media UI |
| **Droplet** | Glossy liquid-glass orb with dual shines & meniscus ring | Floating actions, glassmorphic UI |

<p align="center">
  <img src="./docs/screenshots/styles-grid.jpg" alt="Yuno icons styles and grid" width="100%" />
</p>

---

<details>
<summary><strong>14 Built-in Categories</strong></summary>

`Interface` · `Arrows` · `Commerce` · `Communication` · `Media` · `Files & Folders` · `Development` · `Security` · `Users` · `Devices` · `Weather & Nature` · `Maps & Travel` · `Shapes` · `Brand & Social`

</details>

---

## Local Development

No `.env` file is required.

```bash
npm install
npm run dev
```
