# yuno-icons

Consistent, lightweight 24px icons with tree-shakable styles.

## Install

```bash
npm add yuno-icons
```

## Usage

```tsx
import { HomeLu, ShoppingCartLu, LeftArrowLu } from "yuno-icons";
import { pastel, obsidian } from "yuno-icons/styles";

export function Example() {
  return (
    <>
      <LeftArrowLu />
      <ShoppingCartLu variant={pastel} />
      <HomeLu variant={obsidian} size={32} strokeWidth={1.75} theme="light" />
    </>
  );
}
```
