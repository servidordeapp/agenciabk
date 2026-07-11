# design-sync notes

## Shape: off-script (hand-built)

This repo is a single static HTML landing page (`index.html`) with inline styles — no
`package.json`, no bundler, no React, no Storybook. The design-sync converter (which expects a
compiled React `dist/`) does not apply. The ds-bundle layout is produced by hand:

- A small React component library was reverse-engineered from the recurring patterns in
  `index.html` and compiled with esbuild into `ds-bundle/_ds_bundle.js`
  (global `window.AgenciaBK`).
- Tokens, `styles.css`, previews, `.d.ts`, and `.prompt.md` authored by hand.
- No `_ds_sync.json` anchor with the converter's storybook/package recipe — verification is
  a manual absolute-rubric grade of each preview. A re-sync will re-verify everything.

## Design system source of truth

- Colors, fonts, radii, type scale all live inline in `index.html` `<style>` + element styles.
- Fonts: Space Grotesk (display/headings), Instrument Sans (body) — Google Fonts.
- Accent: `#C8F04A` (lime), hover `#E4FF8A`, ink-on-accent `#0B0C0E`.

## To re-sync after HTML changes

Re-run the build scripts under `ds-build/`, re-grade previews, re-upload.
Project: https://claude.ai/design/p/907ef8c2-7749-4404-91ac-d1fcf2b60546
