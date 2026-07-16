# מורן רוזנטל — landing page

A bilingual (Hebrew default, English secondary) one-page site for Moran Rosenthal, emotional
body-mind therapist and workshop facilitator. Static HTML/CSS/JS — no build step, no dependencies.

## Layout

```
index.html            the page
styles.css script.js
assets/moran.jpg      the photo
assets/favicon.svg
assets/fonts/         self-hosted woff2 (SIL OFL 1.1)
assets/fonts.css      the @font-face rules
material/             the original inputs (local only — gitignored)
```

## Design

**From the green into the light.** The page opens dark — the photo full-bleed in the shade — and
lifts step by step to open near-white at the contact section, mirroring the arc Moran's own copy
describes. Each section sits on a solid, contrast-checked colour; the transitions happen in the
silent bands between them. The palette is sampled from the photo itself: forest, moss, the denim of
his shirt, dappled sun.

**Typography.** Frank Ruhl Libre for display, IBM Plex Sans Hebrew for body — both carry Hebrew and
Latin, so the voice is the same in either language. Fonts are self-hosted rather than loaded from
Google: no third-party request at runtime, and the page works offline. Frank Ruhl Libre is a
variable font, so one file per subset covers every weight.

**Language switching.** Both languages sit in the DOM (`data-lang="he"` / `data-lang="en"`); the
toggle flips `hidden` and sets `lang`/`dir` on `<html>`, storing the choice in `localStorage`.
Hebrew renders correctly with JavaScript disabled. Layout uses CSS logical properties, so RTL↔LTR
needs no separate stylesheet — the hero photo sits on the left in Hebrew and mirrors to the right
in English.

## Running it

Any static server, e.g. `python3 -m http.server 4173`, then <http://localhost:4173/>.
(`.claude/launch.json` wires that up for the in-editor preview.) Deploys as-is to Netlify, GitHub
Pages, or Cloudflare Pages — no build.

## Before it goes live

- `og:image` is a relative path. Social previews need an absolute URL, so set it to the real domain
  once one exists.
- The photo is 1040×1434, thin for a full-bleed desktop hero. If it looks soft on a large display,
  replace `assets/moran.jpg` with the original at full resolution.
- The English copy is an adaptation, not a literal translation — the Hebrew is poetic and a
  word-for-word version reads badly. Moran should review it.
- In the About section, the source says "כלים מדמויות", translated as "imagery". If it meant
  character or figure work (psychodrama-style), the English needs to change.
- Contact is WhatsApp + email links only. No form, so no backend.
