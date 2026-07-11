# AgenciaBK design system

A **dark-theme, high-contrast** brand system with a single lime accent. Reverse-engineered
from the "Presença Digital Completa" landing page. Every screen sits on a near-black
background; the lime accent (`#C8F04A`) carries all emphasis — CTAs, figures, highlights,
active borders.

## Setup — dark background is mandatory

Components render **light text and dark surfaces**, so they are invisible on a white page.
Always place them on the brand background. There is no provider to wrap — just set the
backdrop and load the tokens:

```jsx
import { SectionHeader, FeatureCard, Button } from 'agenciabk';

<div style={{ background: 'var(--abk-bg)', color: 'var(--abk-text)', minHeight: '100vh' }}>
  <SectionHeader
    eyebrow="O que você recebe"
    title={<>Uma máquina de credibilidade <span style={{ color: 'var(--abk-accent)' }}>24h por dia</span>.</>}
  />
  <Button size="lg" glow href="#">Quero minha presença digital →</Button>
</div>
```

## Styling idiom — tokens as CSS variables, composed via props

There are **no utility classes and no className API**. Components are styled internally with
inline styles that reference CSS custom properties; you theme and extend them by (a) using
their props and (b) reusing the same `var(--abk-*)` tokens in your own layout glue. The
tokens (and the brand `@font-face` import) are defined in `_ds_bundle.css`, which
`styles.css` imports — read it before styling. Every component also accepts a `style` prop
for one-off overrides.

Token vocabulary (exact names, all defined in `_ds_bundle.css`):

| Group | Tokens |
|---|---|
| Accent | `--abk-accent` `#C8F04A` · `--abk-accent-hover` `#E4FF8A` · `--abk-accent-ink` `#0B0C0E` (text on accent) |
| Surfaces | `--abk-bg` `#0B0C0E` · `--abk-bg-alt` `#0E0F12` · `--abk-surface` `#131417` · `--abk-surface-2` `#16181C` |
| Text | `--abk-text` `#F2F3F0` · `--abk-text-muted` `#9CA0A8` · `--abk-text-subtle` `#C9CCD2` · `--abk-danger` `#FF6B5E` |
| Borders | `--abk-border` · `--abk-border-strong` · `--abk-accent-border` (+ `-soft`, `-strong`) |
| Radii | `--abk-radius-sm` 12 · `-md` 16 · `-lg` 20 · `-xl` 28 · `-pill` 99 |
| Fonts | `--abk-font-display` (Space Grotesk — headings/figures/CTAs) · `--abk-font-body` (Instrument Sans — copy) |

**Rule of thumb:** headings, prices, stats and CTA labels use the *display* font; body copy
uses the *body* font. Accent is for one thing per view — don't flood a screen with lime.

## Components (import from `agenciabk`)

- **Actions** — `Button` (pill CTA; `variant` primary/outline, `size` sm/md/lg/xl, `glow`).
- **Badges** — `Eyebrow` (uppercase section label, bordered pill), `Pill` (status chip: solid/soft, `uppercase`).
- **Cards** — `Surface` (base panel, `accent` for highlight), `StatCard` (figure + caption),
  `FeatureCard` (icon tile + title + desc, `centered`/`iconShape`), `BonusCard` (labeled header + body).
- **Content** — `ChecklistItem` (✓/✕ row via `tone`), `PriceDisplay` (currency + amount + period),
  `SectionHeader` (eyebrow + heading + subtitle).
- **Brand** — `Logo` (AgenciaBK wordmark).

Each component's props are in its `.d.ts`; read `<Name>.prompt.md` for usage. Inline `<span
style={{ color: 'var(--abk-accent)' }}>` inside a heading is the canonical way to accent a
word — `SectionHeader` and `Button` labels expect it.
