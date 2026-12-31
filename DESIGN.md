# Yuno icons — Design System (`DESIGN.md`)

> **Core Principle:** Consistency first. Every icon, badge, control, and surface must share the same grid, proportions, tokens, and motion language.

---

## 1. Design Tokens (`app/globals.css`)

### Dark Theme (`:root` default)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--yuno-bg` | `#0f0f0f` | Page background |
| `--yuno-surface` | `#141414` | Cards, filter bar |
| `--yuno-surface-elevated` | `#181818` | Dropdowns, popovers |
| `--yuno-surface-input` | `#1a1a1a` | Inputs, steppers, pills |
| `--yuno-surface-subtle` | `#111111` | Nested input wells |
| `--yuno-surface-active` | `#232323` | Selected style card |
| `--yuno-border` | `rgba(255, 255, 255, 0.10)` | Default borders |
| `--yuno-border-strong` | `rgba(255, 255, 255, 0.15)` | Popover & active borders |
| `--yuno-text` | `#f5f5f5` | Primary text |
| `--yuno-text-muted` | `rgba(255, 255, 255, 0.65)` | Secondary text |
| `--yuno-text-subtle` | `rgba(255, 255, 255, 0.45)` | Labels, placeholders |
| `--yuno-shadow-popover` | `0 14px 36px rgba(0, 0, 0, 0.7)` | Floating menus |

### Light Theme (`.light-theme`)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--yuno-bg` | `#f5f5f4` | Page background |
| `--yuno-surface` | `#ffffff` | Cards, filter bar |
| `--yuno-surface-elevated` | `#ffffff` | Dropdowns, popovers |
| `--yuno-surface-input` | `#f4f4f5` | Inputs, steppers, pills |
| `--yuno-border` | `rgba(0, 0, 0, 0.10)` | Default borders |
| `--yuno-border-strong` | `rgba(0, 0, 0, 0.18)` | Popover & active borders |
| `--yuno-text` | `#171717` | Primary text |
| `--yuno-text-muted` | `rgba(23, 23, 23, 0.70)` | Secondary text |
| `--yuno-text-subtle` | `rgba(23, 23, 23, 0.45)` | Labels, placeholders |
| `--yuno-shadow-card` | `0 2px 8px rgba(0, 0, 0, 0.04)` | Subtle card elevation |
| `--yuno-shadow-popover` | `0 14px 36px rgba(0, 0, 0, 0.12)` | Floating menus |

*Rule: The `.hero-section` is theme-invariant and always stays identical in both dark and light modes.*

---

## 2. Typography

- **Serif (`--font-serif`)**: `"Century", "Century Schoolbook", Georgia, serif` — used for hero `<h1>`, section headings, and category titles.
- **Sans (`--font-sans`)**: `Raleway` — used for UI labels, controls, and body copy.
- **Mono (`--font-mono`)**: `Geist Mono` — used for numeric steppers, hex codes, npm commands, and keyboard shortcuts.
- **Numerals**: Always apply `lining-nums tabular-nums` on numeric controls, counts, and badges.

---

## 3. Layout Widths

- **Hero Banner**: `max-w-[120rem]` (`1920px`), `rounded-[20px]`.
- **Header**: `max-w-[86.25rem]` (`1380px`).
- **Footer**: `max-w-[100rem]` (`1600px`).
- **Main Content (Filters, Styles, Icon Grid)**: `max-w-[86.25rem]` (`1380px`).

---

## 4. Icon Consistency Rules

- **Base Grid**: `24×24` default icon size inside a `52×52` badge (`rounded-[13px]`).
- **Proportional Scaling**: `boxSize = Math.round(iconSize * 2.15)` (e.g. `16→36`, `20→44`, `24→52`, `32→64`).
- **Concentric Inner Radius**: `innerRadius = Math.max(0, outerRadius - insetGap)` (e.g. `outerRadius - 2` for `2px` inset rings).
- **Default Stroke**: `1.75` (`0.5`–`4`, step `0.25`).
- **7 Signature Styles**:
  1. **Plain** — Unboxed normalized vector icon.
  2. **Pastel** — Glossy top-to-bottom gradient with `2px` concentric inner rim and soft 3D bevel.
  3. **Obsidian** — `145deg` radial/linear surface + `77%` inner Figma glass circle (dark in dark mode, porcelain white in light mode).
  4. **Diamond** — Rotated 4-quadrant Figma diamond SVG (`21.8°`) with `#55104f` icon.
  5. **Spotlight** — Floating icon above a U-shaped `5px×5px` pixel-grid glow.
  6. **Metallic** — Conic `135deg` anodized sheen with subtle dark center scrim and `2px` concentric inner rim.
  7. **Droplet** — Glossy liquid-glass orb with curved radial dome, dual directional shines, and masked `1px` `conic-gradient` meniscus ring.

---

## 5. Motion & Interaction

- **Haptic Spring**: `{ type: "spring", stiffness: 520, damping: 26, mass: 0.6 }` (`whileTap={{ scale: 0.92–0.96 }}`).
- **No `npm run dev`** without explicit user permission.
