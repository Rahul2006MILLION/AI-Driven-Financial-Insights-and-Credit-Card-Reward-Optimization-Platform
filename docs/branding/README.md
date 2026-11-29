# CLIQ README branding

Assets used by the root [README](../../README.md). Every graphic has an editable **SVG source** next to a **2× PNG render**. The README references the PNGs so text renders identically everywhere, independent of the viewer's installed fonts.

```text
docs/branding/
├── banner/
│   ├── cliq-readme-banner.svg|png   # hero banner (1600 × 560)
│   └── band-*.svg|png               # section bands: product, experience, engineering, build
├── identity/
│   ├── cliq-mark.svg|png            # the spark mark (256 × 256)
│   ├── cliq-logo-sheet.svg|png      # wordmark + mark at three sizes
│   └── cliq-palette.svg|png         # colour system
└── screenshots/                     # genuine captures of the running app and Swagger UI (1440 × 900)
```

## Identity

| Token | Hex | Role |
| :--- | :--- | :--- |
| Midnight | `#020B12` | Background |
| Deep Teal | `#071923` | Secondary background |
| Surface | `#0B202A` | Cards and panels |
| Border | `#133240` | Subtle borders |
| CLIQ Cyan | `#00E5E5` | Primary accent |
| Turquoise | `#00F5C8` | Highlights |
| Emerald | `#00D69B` | Positive value |
| White | `#FFFFFF` | Primary text |
| Mist | `#A9BBC5` | Secondary text |

The README graphics are set in **Inter**. The spark mark mirrors the mark in the app's navigation bar (`frontend/components/Navbar.tsx`). The app's Tailwind theme currently uses an emerald-led variant of this palette from its "liquid glass" redesign.

## Regenerating PNGs

```bash
# from docs/branding — requires librsvg and the Inter font
for f in banner/*.svg identity/cliq-palette.svg identity/cliq-logo-sheet.svg; do rsvg-convert -z 2 -o "${f%.svg}.png" "$f"; done
rsvg-convert -o identity/cliq-mark.png identity/cliq-mark.svg
```

## Screenshots

Only add **real captures of the running application**: no mock-ups and no edited figures. The current set was captured on 2026-11-29 with Playwright (Chromium, 1440 × 900 viewport) against a local build, using an account created through `/register` and the dashboard's built-in **Sample Portfolio**. Next.js's development-mode error indicator was hidden in the assistant capture.

Screens without a capture yet: `/login`, `/register`, `/onboarding`, `/cards/new`, `/transactions`, `/profile`, `/admin/offers`. Name new files after the route (for example `transactions.png`) and add them to the gallery in the root README.

`architecture/` is reserved for exported diagrams if Mermaid sources in the README ever need static counterparts.
