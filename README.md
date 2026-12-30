# ui

The shared look of my apps as a shadcn registry: one theme, 67 components and a hook, copied into your project as source. Nothing to depend on at runtime.

![Theme sheet, light and dark: a heading in hand-drawn lettering, twelve colour tokens from warm paper to forest green, and two buttons](docs/theme.webp)

The headings are my own handwriting, made into a font. The sheet is drawn from the theme file itself, [`identity.css`](registry/theme/identity.css).

I made this because my apps kept drifting apart. The theme decides everything an app should not decide for itself: warm paper with a slate-night dark mode, forest green, hairline borders where others put shadows, a fluid type scale, three motion durations, and a faint paper grain over all of it.

An app gets two knobs:

```css
:root {
  --primary: 262 60% 35%;  /* your accent, as an hsl triplet */
  --radius: 0.5rem;        /* how round the corners are */
}
```

The focus ring and the whole radius scale follow from those. Everything else stays put. That is the point.

## Install

> [!NOTE]
> The registry's own address, `ui.lscaturchio.xyz`, was not serving on 30 December 2026. The commands below read the same files from GitHub.

Start with the theme, in a project that already uses Tailwind 4 and shadcn:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/gr8monk3ys/ui/main/public/r/theme.json
```

Import it:

```css
/* app/globals.css */
@import 'tailwindcss';
@import 'tw-animate-css';
@import './identity.css';
```

```tsx
// app/layout.tsx
import { fontVariables } from "@/lib/fonts";
// <html className={fontVariables} suppressHydrationWarning>
```

A registry cannot ship a font file, so copy the handwriting yourself. Until you do, headings fall back to Fraunces.

```bash
mkdir -p public/fonts
curl -o public/fonts/LorenzoHand-Bold.woff2 \
  https://raw.githubusercontent.com/gr8monk3ys/ui/main/public/fonts/LorenzoHand-Bold.woff2
```

Then add any component:

```bash
npx shadcn@latest add \
  https://raw.githubusercontent.com/gr8monk3ys/ui/main/public/r/button.json \
  https://raw.githubusercontent.com/gr8monk3ys/ui/main/public/r/card.json
```

<details>
<summary>Seventeen items that need the registry's own address</summary>

These pull in other items by their `ui.lscaturchio.xyz` URL, so they will not install while it is down: `alert-dialog` `attachment` `button-group` `calendar` `carousel` `chart` `combobox` `command` `dialog` `field` `form` `input-group` `item` `message-scroller` `pagination` `sidebar` `toggle-group`.

</details>

## What is in it

| Category | Items |
|---|---|
| Theme | `theme` (identity.css + fonts.ts; add `@import 'tw-animate-css';` alongside) |
| Identity primitives | `button` `card` `badge` `accordion` `avatar` `section` `theme-toggle` `skeleton` |
| Patterns | `reveal` `active-nav-link` `breadcrumb-nav` `scroll-to-top` |
| Forms & inputs | `button-group` `calendar` `checkbox` `combobox` `field` `form` `input` `input-group` `input-otp` `label` `native-select` `radio-group` `select` `slider` `switch` `textarea` `toggle` `toggle-group` |
| Overlays | `alert-dialog` `command` `context-menu` `dialog` `drawer` `dropdown-menu` `hover-card` `menubar` `popover` `sheet` `sonner` `tooltip` |
| Navigation | `breadcrumb` `direction` `navigation-menu` `pagination` `sidebar` `tabs` |
| Data display | `aspect-ratio` `carousel` `chart` `empty` `item` `kbd` `marker` `table` |
| Feedback | `alert` `progress` `spinner` |
| Layout | `collapsible` `resizable` `scroll-area` `separator` |
| AI chat | `attachment` `bubble` `message` `message-scroller` |
| Hooks | `use-mobile` |

Upstream lists `toast` and `questionnaire` but publishes no installable item for them. They will be added when it does.

Fixes do not arrive by version bump. Run `shadcn add` again to pick one up. [Why a registry and not a package](docs/adr/0002-distribute-source-through-a-shadcn-registry.md) has the trade.

## Development

```bash
bun install
bun run dev            # the gallery, at localhost:3000
bun run check          # ratchet, lint, types, import boundaries, tests, registry rebuild, build
bun run test:e2e       # Playwright, boots the gallery
bun run smoke          # installs from the registry into a fresh app and builds it
bun run registry:build # rebuild public/r/*.json, then commit the output
```

## License

GPL-3.0, see [LICENSE](LICENSE). Made by [Lorenzo Scaturchio](https://lscaturchio.xyz).
