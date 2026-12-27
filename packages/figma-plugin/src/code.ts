// Minimal Figma Plugin API declarations (avoids requiring @figma/plugin-typings).
declare const figma: {
  showUI: (
    html: string,
    options?: { width?: number; height?: number; themeColors?: boolean }
  ) => void;
  ui: {
    postMessage: (msg: unknown) => void;
    onmessage: ((msg: PluginMessage) => void) | undefined;
  };
  on: (
    type: "drop",
    callback: (event: DropEvent) => boolean | void
  ) => void;
  createNodeFromSvg: (svg: string) => FrameNode;
  viewport: { center: { x: number; y: number } };
  currentPage: {
    appendChild: (node: SceneNode) => void;
    selection: SceneNode[];
  };
  notify: (message: string, options?: { error?: boolean; timeout?: number }) => void;
  clientStorage: {
    getAsync: (key: string) => Promise<unknown>;
    setAsync: (key: string, value: unknown) => Promise<void>;
  };
};

declare const __html__: string;
declare const __YUNO_API_BASE__: string;

interface SceneNode {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface FrameNode extends SceneNode {
  resize: (width: number, height: number) => void;
  appendChild?: (node: SceneNode) => void;
}

interface DropEvent {
  x: number;
  y: number;
  absoluteX: number;
  absoluteY: number;
  items: { type: string; data: string }[];
  dropMetadata?: { name?: string; svg?: string };
  node?: SceneNode & { appendChild?: (node: SceneNode) => void };
}

type PluginMessage =
  | { type: "insert-svg"; name: string; svg: string }
  | { type: "get-config" }
  | { type: "save-config"; apiBase: string }
  | { type: "notify"; message: string; error?: boolean };

const STORAGE_KEY = "yuno_api_base";
const DEFAULT_API_BASE = __YUNO_API_BASE__;

figma.showUI(__html__, { width: 392, height: 560, themeColors: true });

function insertSvgNode(name: string, svg: string, x?: number, y?: number) {
  const node = figma.createNodeFromSvg(svg);
  node.name = name || "Yuno icon";
  const targetX = x !== undefined ? x - node.width / 2 : figma.viewport.center.x - node.width / 2;
  const targetY = y !== undefined ? y - node.height / 2 : figma.viewport.center.y - node.height / 2;
  node.x = Math.round(targetX);
  node.y = Math.round(targetY);
  figma.currentPage.appendChild(node);
  figma.currentPage.selection = [node];
  figma.notify(`Inserted ${node.name}`, { timeout: 1600 });
}

figma.on("drop", (event: DropEvent) => {
  const metaSvg = event.dropMetadata?.svg;
  const itemSvg = event.items.find((item) => item.type === "image/svg+xml")?.data;
  const svg = metaSvg || itemSvg;
  if (!svg) return false;

  try {
    const name = event.dropMetadata?.name || "Yuno icon";
    insertSvgNode(name, svg, event.absoluteX, event.absoluteY);
    return false;
  } catch (err) {
    figma.notify(`Failed to drop icon: ${String(err)}`, { error: true });
    return false;
  }
});

figma.ui.onmessage = async (msg: PluginMessage) => {
  if (msg.type === "get-config") {
    const saved = await figma.clientStorage.getAsync(STORAGE_KEY);
    figma.ui.postMessage({
      type: "config",
      apiBase: typeof saved === "string" && saved.trim() ? saved : DEFAULT_API_BASE,
    });
    return;
  }

  if (msg.type === "save-config") {
    const cleaned = msg.apiBase.trim().replace(/\/+$/, "");
    await figma.clientStorage.setAsync(STORAGE_KEY, cleaned || DEFAULT_API_BASE);
    figma.notify("Saved Yuno API URL");
    return;
  }

  if (msg.type === "notify") {
    figma.notify(msg.message, { error: msg.error, timeout: 2200 });
    return;
  }

  if (msg.type === "insert-svg" && msg.svg) {
    try {
      insertSvgNode(msg.name, msg.svg);
    } catch (err) {
      figma.notify(`Failed to insert icon: ${String(err)}`, { error: true });
    }
  }
};
