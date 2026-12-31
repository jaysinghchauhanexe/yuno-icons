# Yuno icons — Figma Plugin

**Browse, search, and drag all 15,098 Yuno icons directly onto your Figma or FigJam canvas — zero setup required.**

One consistent icon system inside Figma: normalized 24px icons with smart intent search, 7 signature styles, automatic infinite scroll, and instant click-or-drag vector insertion.

---

## Features

- **15,098 consistent icons** — synced directly with the Yuno icons hub and `yuno-icons` npm package.
- **Smart intent search** — search by meaning, plurals, or typos (`"sales"`, `"revenue"`, `"clear"`, `"charts"`, `"calender"`).
- **7 signature styles** — switch effortlessly between **Plain** (default), **Pastel**, **Obsidian**, **Diamond**, **Spotlight**, **Metallic**, and **Droplet**.
- **Click or drag-and-drop** — click any icon to insert at viewport center, or drag directly onto your canvas or frame.
- **Infinite scroll** — seamlessly loads more icons as you scroll with zero pagination buttons.
- **Theme-aware UI** — adapts automatically to Figma's dark and light themes.
- **Zero user setup** — no API keys, no settings, no configuration needed.

---

## 7 Signature Styles

| Style | Description |
| :--- | :--- |
| **Plain** | Unboxed, normalized 24px vector icon (default). |
| **Pastel** | Glossy vertical gradient badge with a 2px concentric inner rim. |
| **Obsidian** | 145° surface with an inner glass circle. |
| **Diamond** | Rotated 4-quadrant Figma diamond SVG. |
| **Spotlight** | Floating icon above a pixel-grid radial glow. |
| **Metallic** | Conic anodized sheen with a soft center scrim. |
| **Droplet** | Glossy liquid-glass orb with dual shines and a crisp meniscus ring. |

---

## Local Development

### 1. Build the plugin

From the repo root:

```bash
node packages/figma-plugin/scripts/build.mjs
```

Or watch for changes:

```bash
node packages/figma-plugin/scripts/build.mjs --watch
```

This generates `dist/code.js` and `dist/ui.html` (with the Yuno logo mark inlined as base64).

### 2. Configure the API URL (Developer Only)

Copy `.env.example` to `.env` inside `packages/figma-plugin/`:

```env
YUNO_API_BASE=https://your-yuno-domain.vercel.app
```

When omitted, the build defaults to `http://localhost:3000`.

### 3. Load in Figma Desktop

1. Open **Figma Desktop**.
2. Go to **Plugins → Development → Import plugin from manifest…**.
3. Select `packages/figma-plugin/manifest.json`.
4. Run **Yuno icons** from **Plugins → Development → Yuno icons**.

---

## Publish to Figma Community

1. Set `YUNO_API_BASE` in `packages/figma-plugin/.env` to your deployed production URL and rebuild:
   ```bash
   node packages/figma-plugin/scripts/build.mjs
   ```
2. Update `networkAccess.allowedDomains` in `packages/figma-plugin/manifest.json` to your production domain only:
   ```json
   "networkAccess": {
     "allowedDomains": ["https://your-yuno-domain.vercel.app"]
   }
   ```
3. Prepare store assets:
   - **`128×128`** plugin icon (Figma replaces the dev `</>` icon automatically after publishing).
   - **`1920×960`** cover image.
4. In **Figma Desktop**, go to **Plugins → Manage plugins → Publish**.

---

## Links

- **Website:** [yuno-icons.vercel.app](https://yuno-icons.vercel.app)
- **GitHub:** [jaysinghchauhanexe/yuno-icons](https://github.com/jaysinghchauhanexe/yuno-icons)
- **npm Package:** [yuno-icons](https://www.npmjs.com/package/yuno-icons)
- **Support:** `work@jaysinghchauhan.com`
- **Author:** [Jay Singh Chauhan](https://jaysinghchauhan.com)

---

## License

MIT © [Jay Singh Chauhan](https://jaysinghchauhan.com)
