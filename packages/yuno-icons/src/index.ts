export { createYunoIcon } from "./createIcon";
export type {
  YunoIconProps,
  YunoStyleContext,
  YunoStyleVariant,
} from "./types";

import { createYunoIcon } from "./createIcon";

export const HomeLu = createYunoIcon(
  "HomeLu",
  "0 0 24 24",
  '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'
);

export const ShoppingCartLu = createYunoIcon(
  "ShoppingCartLu",
  "0 0 24 24",
  '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>'
);

export const LeftArrowLu = createYunoIcon(
  "LeftArrowLu",
  "0 0 24 24",
  '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'
);
