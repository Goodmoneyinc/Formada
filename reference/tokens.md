# Formada: design tokens

Source: https://www.formadacon.com/ measured in Playwright at 1440px and 390px on 2026-12-31.
Values come from his own CSS and the browser's computed styles.

## How the site loads (important)

The homepage has two layouts:

1. An older Squarespace layout (Actor + Poppins, white and grey).
2. The current custom design (serif, cream and olive). A script swaps it in about half a second after load, but only once the contact form exists.

This file describes layout 2. The capture machine blocks Google reCAPTCHA, which stopped the form loading, so a no-op stand-in replaced that one script. Nothing was submitted.
His project pages (`/sierra-vista`, `/float-house`, `/greenspacing`) still use layout 1.

## Colors

| Token | Value | Use |
|---|---|---|
| `--cream` | `#e8e4de` | Page background, text on dark |
| `--ink` | `#252021` | Body text, footer background |
| `--olive` | `#5c6536` | Expertise section, focus outline, hover |
| `--blue` | `#7e859f` | Defined, not seen in use |
| `--line` | `rgba(37,32,33,.23)` | Hairline rules |
| muted text | `#595452` | Captions |
| button | `#282623` | Send inquiry |
| on-olive text | `rgba(232,228,222,.85)` | Paragraphs on olive |
| on-olive line | `rgba(232,228,222,.35)` | Rules on olive |
| footer line / text | `rgba(232,228,222,.25)` / `.7` | Footer |

H1, H2 and service H3 render pure black (`#000`), because Squarespace's heading color overrides his ink. On olive that is only about 3.4:1 contrast. The sample uses cream headings on olive.

## Fonts

| Role | Font | Loading |
|---|---|---|
| Headings | **Noto Serif Display**, 400 and 400 italic | Two WOFF files embedded in the page as base64 under the name `FormadaProductionSerif`, `font-display: swap`, fallback Georgia |
| Everything else | **Arial**, Helvetica, sans-serif | System font, no download |
| Form labels only | Poppins 400 | Squarespace font server (left over from layout 1) |

Noto Serif Display is an open-licence Google font, so the sample can self-host its own copy.
The capture machine has no Arial, so its screenshots show a metric-compatible stand-in.

## Type

| Element | CSS | At 1440 | At 390 | Line height | Tracking |
|---|---|---|---|---|---|
| H1 | `clamp(48px,5.2vw,82px)` | 74.9px | 40px | 1.12 | -.04em |
| H2 | `clamp(36px,3.4vw,56px)` | 49px | 40px (39 in some sections) | 1.12 | -.04em |
| H2 on photo band | `clamp(38px,4.3vw,66px)` | 61.9px | 40px | 1.12 | -.04em |
| H2, approach / inquiry | `clamp(34px,3vw,48px)` / `clamp(35px,3.1vw,50px)` | 43.2 / 44.6px | 38 / 39px | 1.12 | -.04em |
| Project title | 26px serif | 26px | 25px | 1.2 | -.02em |
| Serif statement | 26px serif | 26px | 25px | 1.5 | -.02em |
| Service title | 25px serif | 25px | 24px | 1.3 | -.02em |
| Section text | 14px | 14px | 12-13px | 1.5 | 0 |
| Service text | 13px | 13px | 12px | 1.7 | 0 |
| Nav, text links | 12px | 12px | 12px | | 0 |
| Eyebrow | 10px, weight 600, caps | 10px | 9px (8 in hero) | 1.5 | .15em |
| Photo label | 10px | 10px | 8px | 1.6 | .1em |
| Caption | 10px, `#595452` | 10px | 10px | 1.6 | 0 |

Signature habit: the last word or line of each heading is set in italic.

## Spacing and layout

| Item | 1440 | 390 |
|---|---|---|
| Header | 112px tall, padding `32px 4.5%`, hairline below | 95px, `25px 5%` |
| Logo width | 215px | 175px |
| Hero intro | padding `62px 4.5% 53px`, grid 1.6fr / 1fr, gap 7% | `42px 5% 32px`, stacked |
| Hero photo | side margin 2.1%, 620px tall | full width, 400px tall |
| Section | padding `110px 7%` | `65px 5%` |
| Two-column sections | 1fr / 1fr, gap 10% | stacked, 42px gap |
| Section heading to content | 48px | 32px |
| Project grid | 2 columns, gap `48px 36px`, photos 1.35:1 | 1 column, photos 1.16:1 |
| Photo band | full width, 515px, overlay `rgba(20,23,15,.52)` | 380px |
| Footer | padding `47px 4.5% 25px` | `40px 5% 23px` |

Breakpoints: 1700px (max width 1800, hero 730px), 1000px, 700px.

## Components

- **Text link:** 12px, 1px ink underline, 8px below, thin arrow at the right, 35px gap.
- **Arrow icon:** 24-unit viewBox, 1.4 stroke, round caps, path `M6 18 18 6M6 6h12v12`.
- **Round button on photos:** 38px circle, 1px `rgba(232,228,222,.65)`, fill `rgba(37,32,33,.3)`.
- **Main button:** `#282623`, white, square corners, padding `14px 24px`.
- **Numbered eyebrow:** `01 / SELECTED WORK`.
- **Corners:** square everywhere. No shadows except on photo-band text.
- **Mobile menu:** "Menu +" text toggle that opens a cream panel under the header.

## Motion

- Nav underline draws in over .2s.
- Project photo scales to 1.035 over .55s on hover.
- No scroll animation. Reduced-motion preference turns transitions off.

## Site title and assets

- Header logo: `formada-logo-header.webp` (1080 x 234). Footer logo: `formada-logo-footer.png` (1080 x 234).
