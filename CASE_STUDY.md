# Yuno icons — Engineering & Design Case Study

> **One consistent icon system, 15,098 icons, 6 signature styles, a tree-shakable npm package, and a Figma plugin — built from a single source of truth.**

---

## 1. Overview & Problem Statement

Designers and developers often bounce between multiple free icon libraries (`Lucide`, `Tabler`, `Feather`, `Heroicons`, etc.) because no single library has every icon they need. Mixing them creates obvious visual inconsistency:

- Different stroke weights, scales, padding, and default colors.
- No single search hub that understands _what a user means_ rather than just matching literal filenames.

**Goal:** Build **Yuno icons** — a fast, lightweight, visually consistent hub to browse, customize, copy, download, install via npm, and drag-and-drop into Figma.

---

## 2. Architecture at a Glance

| Layer                      | Technology / Location                                | Purpose                                                                          |
| :------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------------- |
| **Single Source of Truth** | `packages/yuno-icons/src/generated.ts`               | 15,098 normalized icons (`*Lu`, `*Ta`, `*Fe`, `*Ic`, `*Hi`, `*My`)               |
| **Web Hub**                | Next.js 16 (Turbopack) — `app/page.tsx`              | Browse, filter, customize, copy, and download icons                              |
| **Intent Search Engine**   | `app/utils/iconSearch.ts` + `app/api/icons/route.ts` | Word-boundary, stemming, synonym, and typo-tolerant local search                 |
| **Export Pipeline**        | `app/utils/exportIcon.ts`                            | Styled SVG, 4×/1024px PNG, and dual-MIME clipboard copy                          |
| **Design System**          | `DESIGN.md` + `app/globals.css` (`--yuno-*`)         | Consistent dark & light theme tokens across all surfaces                         |
| **npm Package**            | `packages/yuno-icons` (`yuno-icons`)                 | Tree-shakable ESM/CJS React icon components + `yuno-icons/styles`                |
| **Figma Plugin**           | `packages/figma-plugin/`                             | Search, preview all 6 styles, infinite scroll, click & drag-and-drop onto canvas |

---

## 3. Problems We Faced & How We Solved Them

### Problem 1: Keeping Website & Package Icons in Sync

- **What happened:** Initially, I used an API to fetch icons for the website. I realized the icons displayed on the website could end up being different from the ones shipped in the npm package.
- **How we solved it:** I generated all 15,098 icons locally into a single file (`packages/yuno-icons/src/generated.ts`) and imported them into both the website and the npm package so both always show the exact same icons.

### Problem 2: Search Returned Garbage or Nothing

- **What happened:**
  1. Naive substring matching crossed word boundaries: searching `"clear"` returned `CircleArrowUpLu` (`cir`**`cleAr`**`rowUpLu`), and `"remove"` expanded to `"x"` and matched `BoxLu`, `TaxTa`, and `AxeLu`.
  2. Real-world product queries like `"sales"`, `"revenue"`, `"analyse"`, `"analysis"`, `"kpi"`, and `"charts"` returned **0 results** because those exact words barely exist in the 2,984 unique icon words (`chart` exists 187 times, `charts` 0 times, `revenue` 0 times, `profit` 0 times).
- **How we solved it:** Built a dedicated local intent engine in `app/utils/iconSearch.ts`:
  - **PascalCase word-boundary tokenization** (`splitPascalWords`) — zero cross-word collisions.
  - **UK/US spelling & shorthand normalization** (`analyse → analyze`, `colour → color`, `pct → percent`, `msg → message`).
  - **Safe morphological stemming** (`charts → chart`, `sales → sale`, `trending → trend`) with an exception list for words like `plus`, `minus`, `bus`, `loss`, and `status`.
  - **Domain-level `INTENT_PHRASES` & `INTENT_SYNONYMS`** covering analytics, sales, revenue, finance, commerce, navigation, UI actions, auth, files, media, and dev/AI.
  - **Exact-match-first tiered scoring** (so `line chart` puts `ChartLineLu` at #1, `back` puts `ArrowLeftLu` at #1, and `dark mode` puts `MoonLu` at #1).
  - **Damerau-Levenshtein typo fallback** (rescues `analitics`, `revnue`, `calender` when exact/intent returns 0).

### Problem 3: Custom Color Picker UI

- **What happened:** We needed a cohesive color picker experience that matched the Yuno icons interface in both dark and light themes.
- **How we solved it:** Built a custom HSV color picker (`app/components/ColorPickerPopover.tsx`) with a 2D saturation/brightness field, hue slider, pointer capture, preset swatches, EyeDropper support, hex input, and `--yuno-*` design tokens.

### Problem 4: Pasting Icons into Canva Showed Raw `<svg>` Code

- **What happened:** Unlike Figma (which parses raw `<svg>` text from the clipboard into vector layers), **Canva** treats pasted SVG text as a plain text box.
- **How we solved it:** Updated `copyRemoteStyledSvg()` in `app/utils/exportIcon.ts` to write a **multi-MIME `ClipboardItem`**:
  - `text/plain` → full SVG code (for **Figma** and code editors).
  - `image/png` → rendered PNG (for **Canva**, PowerPoint, Slack, Notion, Discord).
  - The initial PNG export was very low resolution, so we increased it to **`1024px+`** (`1040×1040px` for `52px` badges) directly from the vector SVG so it looks crisp instead of appearing blurry in Canva.

### Problem 5: Keeping the `yuno-icons` npm Package Lightweight & Tree-Shakable

- **Problem:** With 15,098 icons and 6 custom styles, bundling all style variants directly inside every icon component would make consumer apps heavy — even when a user only needs a single plain icon or one style.
- **Solution:** Separate icon definitions from style variants so users only import (and bundle) what they actually use.
- **How we solved it:** Structured `packages/yuno-icons` with `"sideEffects": false`, dual ESM/CJS builds, and two clean tree-shakable entrypoints:
  ```tsx
  import { HomeLu, ShoppingCartLu } from "yuno-icons";
  import { pastel, obsidian } from "yuno-icons/styles";
  ```
  Each icon is a standalone exported component generated by `createYunoIcon()`, and each style (`plain`, `pastel`, `obsidian`, `chrome`, `spotlight`, `metallic`) is exported individually from `yuno-icons/styles`.

---

## 4. Key Takeaways

1. **Single source of truth beats live external dependencies:** Generating `generated.ts` kept the website and npm package 100% aligned.
2. **Search quality is about user intent, not string matching:** With only 2,984 unique words across 15,098 icons, stemming + synonym/phrase mapping + typo fallback makes the difference between frustration and instant delight.
3. **Respect each target platform's clipboard rules:** Dual-MIME `ClipboardItem` solved Figma and Canva simultaneously without forcing users to choose.

---

## 5. Next Steps

- Rebuild & republish `packages/yuno-icons` to npm with the full 15,098-icon `generated.ts` bundle and updated Spotlight/Diamond styles.
- Deploy the Next.js app and lock `packages/figma-plugin/manifest.json`'s `networkAccess.allowedDomains` to the production URL.
- Publish the **Yuno icons** plugin to the Figma Community with `128×128` icon and `1920×960` cover assets.
