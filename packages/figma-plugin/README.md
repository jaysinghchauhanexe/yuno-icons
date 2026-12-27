# Yuno icons — Figma Plugin

Browse all **15,098** Yuno icons with intent search, customize them across all **6 signature styles**, and insert crisp editable vector nodes directly onto your Figma or FigJam canvas.

## Build

From the repo root:

```bash
node packages/figma-plugin/scripts/build.mjs
```

Or watch while developing:

```bash
node packages/figma-plugin/scripts/build.mjs --watch
```

This outputs `dist/code.js` and `dist/ui.html`.

## Load in Figma Desktop

1. Open **Figma Desktop**.
2. Go to **Plugins → Development → Import plugin from manifest…**.
3. Select `packages/figma-plugin/manifest.json`.
4. Run **Yuno icons** from **Plugins → Development → Yuno icons**.

## API URL

- Defaults to `http://localhost:3000` for local testing.
- Click the **gear icon** inside the plugin header to switch to your deployed domain (e.g. `https://yuno-icons.vercel.app`).
- CORS headers are already enabled on `app/api/icons/route.ts`.

## Publish to Figma Community

1. Update `networkAccess.allowedDomains` in `manifest.json` to your production domain only (e.g. `["https://yuno-icons.vercel.app"]`).
2. Prepare a `128×128` plugin icon and a `1920×960` cover image.
3. In Figma Desktop, go to **Plugins → Manage plugins → Publish**.
