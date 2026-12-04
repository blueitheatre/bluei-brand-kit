# Blue-i brand kit

Colours, backgrounds, type and logos for anything carrying the Blue-i brand: apps, web pages, slides, screens and signage. **[See it rendered](https://blueitheatre.github.io/bluei-brand-kit/).**

## The brand in five lines

1. **Monochrome blue.** Three blues, white and black. No other brand colours. Red, green and amber are for **status only** (errors, success, warnings).
2. **Dark first.** Default to the ink background `#000814` with white text. Light layouts are the exception.
3. **Light blue is the accent.** `#61C9FF` for links, highlights and glows on dark. Never as text on white.
4. **Mid blue is for action.** `#0070C6` for buttons and large text, never small body text on dark.
5. **The logo is artwork.** Use the files in [`logos/`](logos/). Never typeset "Blue-i", recolour part of the mark, or stretch it.

## Palette

| Name | Hex | RGB | Pantone | CMYK | RAL | Use |
|---|---|---|---|---|---|---|
| Ink | `#000814` | 0, 8, 20 | | 100, 60, 0, 92 | | Default dark background |
| Navy (BLUE01) | `#002152` | 0, 33, 82 | 655 C | 100, 56, 0, 67 | 5026 | Logo, headers, brand panels, app icon tiles |
| Blue (BLUE02) | `#0070C6` | 0, 112, 198 | 285 C | 100, 45, 0, 19 | 5015 | Buttons, links on light, large text |
| Light blue (BLUE03) | `#61C9FF` | 97, 201, 255 | 297 C | 51, 15, 0, 9 | 240 70 30 | Accent and glow; text on dark only |
| Label tint | `#B5D4F4` | 181, 212, 244 | | | | Labels and captions on dark |
| White | `#FFFFFF` | 255, 255, 255 | White | 0, 0, 0, 0 | 9010 | Text on dark |
| Black | `#000000` | 0, 0, 0 | Process Black | 0, 0, 0, 100 | 9005 | Text on light, single-colour print |

CMYK values are references only. Confirm against your print vendor's profile.

## What's here

| Need | Use |
|---|---|
| Colours, spacing, type, radii, motion in CSS | [`tokens/tokens.css`](tokens/tokens.css). Import it once and use `var(--bluei-*)` |
| Same, for Tailwind | [`tokens/tailwind.preset.cjs`](tokens/tailwind.preset.cjs), plus `tokens.css` for the variables |
| Every value, with print references | [`tokens/tokens.json`](tokens/tokens.json) (the source of truth) |
| Just the hexes | [`tokens/colours.json`](tokens/colours.json) |
| Background images | [`backgrounds/`](backgrounds/): SVG, plus 1920×1080 and 3840×2160 PNG |
| Logos | [`logos/`](logos/): the mark and the Blue-i Group lockup in navy, white and black SVG |
| App icons | [`icons/`](icons/): a worked example (Support-i) and blank templates |

## Using it on the web

```html
<link rel="stylesheet" href="tokens.css">
<body class="bluei">   <!-- ink background, white text, Helvetica stack, focus rings -->
```

For light mode, put `data-theme="light"` on `<html>` or on any container, and every semantic variable switches.

Tailwind:

```js
// tailwind.config.js
module.exports = { presets: [require('./tailwind.preset.cjs')] }
```

Then use classes like `bg-bluei-bg`, `text-bluei-text-secondary`, `bg-bluei-action` and `bg-bluei-full`.

## Which colour for what

In components, use the semantic names (`--bluei-bg`, `--bluei-text`…) rather than the raw hexes, so light mode works.

| Role | Dark (default) | Light |
|---|---|---|
| Page background `bg` | `#000814` | `#FFFFFF` |
| Cards, panels `surface` | `#0A1628` | `#F2F7FC` |
| Inputs, hover rows, menus `surface-raised` | `#12223A` | `#ECF3FB` |
| Header or nav bar `surface-brand` | `#002152` | `#002152` (with white text) |
| Dividers `border` / input edges `border-strong` | `#1E3150` / `#2C4570` | `#C8D3E0` / `#8FA3BF` |
| Headings and body `text` | `#FFFFFF` | `#000814` |
| Labels, captions `text-secondary` | `#B5D4F4` | `#002152` |
| Hints, timestamps `text-muted` | `#8FA3BF` | `#4A6488` |
| Links, accent, focus ring | `#61C9FF` | `#0070C6` |
| Primary button / hover / pressed | `#0070C6` / `#005DA6` / `#004A85`, white label | same |
| Error | `#FF5C5C` | `#B42318` |
| Success | `#3DD68C` | `#067647` |
| Warning | `#FDB022` | `#B54708` |

Every text colour passes WCAG AA (4.5:1) on `bg`, `surface` and `surface-raised` in its theme.

**Never:** navy or ink text on dark; white or light blue text on white; `#0070C6` for small text on dark; red or green as decoration.

## Backgrounds

Text on all three: white headlines, `#B5D4F4` captions.

| | Use for | CSS | Image |
|---|---|---|---|
| **Full gradient** | Covers, title and closing slides, sign-in and splash screens. Low text only | `.bluei-bg-full` | `backgrounds/full-gradient.*` |
| **Subtle glow** | Agenda, stat and summary pages, dashboards | `.bluei-bg-glow` | `backgrounds/subtle-glow.*` |
| **Flat dark** | Tables, dense lists, forms. The default | `.bluei-bg-flat` | `backgrounds/flat-dark.*` |

The glow always sits bottom-right. The CSS gradients are tuned for roughly 16:9 areas. For other shapes, use the SVG with `background-size: cover`.

## App icons

Each app icon is the full Blue-i mark, unchanged, on a square tile, with one object drawn around it that says what the app is (a headset for support, a clock for scheduling, a calendar for planning).

| | Rule |
|---|---|
| Tile | Navy `#002152` for production. Mid blue `#0070C6` for staging and test builds, picked by build configuration. Never red or green: those mean status |
| Mark | White, from `logos/mark-white.svg`, at the same size and position in every app. Start from [`icons/template.svg`](icons/template.svg), which has it in place |
| Object | One per app, in light blue `#61C9FF`, with one stroke weight across the set. Keep it around the mark, not over it |
| Favicon | At 16–32px the full icon turns to mush, so make a small-size cut: thicker strokes, simpler shapes. Test it in a real browser tab |
| Corners | Draw the tile square; the platform rounds it. For the web, round it yourself (about 22% of the width) |

Every app icon in use is in [`icons/`](icons/), each with a `-staging` version: sign-in (gatehouse), Van-i driver (steering wheel), Support-i (headset), events planner (calendar), transport (box truck), Crew-i (clock face), requests (clipboard), LED-i Bench (LED tiles), LED calculator (calculator) and show stream (video camera). Before drawing a new one, check its object can't be mistaken for any of these, including at 29px. The [page](https://blueitheatre.github.io/bluei-brand-kit/#app-icons) shows them side by side.

Worked example with a favicon cut: [`icons/support-i.svg`](icons/support-i.svg), its [staging tile](icons/support-i-staging.svg) and [favicon](icons/support-i-favicon.svg).

## Typography

There's no dedicated brand typeface. Use Helvetica (`"Helvetica Neue", Helvetica, Arial, system-ui…`): Regular 400 for body, Bold 700 for headlines. The token sizes are 12, 14, 16 (body), 20, 24, 32, 40 and 56px.

## Changing values

Edit `tokens/tokens.json`, then regenerate the CSS, the Tailwind preset, `colours.json` and the background SVGs:

```bash
node scripts/build-tokens.mjs
```

The build fails if any text and background pair drops below WCAG AA.

## Usage

The Blue-i name, logos and wordmark belong to Blue-i Group. Use them only to refer to Blue-i, or in work made for or with Blue-i, following the rules above. The tokens and build script are free to reuse.
