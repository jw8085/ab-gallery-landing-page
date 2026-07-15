# AB Gallery promotional landing-page preview

This is a package/runtime-free, source-safe promotional landing-page preview built from the visual direction in the referenced conversation. No verified company, artwork, exhibition, contact, or performance source files were present in the workspace, so unsupported facts are deliberately marked as `확인 필요`.

## Preview

From this folder, run:

```powershell
py -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173/`.

## Main files

- `index.html`: responsive landing-page preview
- `showcase.html`: approved primitive/component showcase
- `styles/tokens.css`: design tokens
- `styles/base.css`: global and accessibility foundations
- `styles/components.css`: shared components and states
- `styles/page.css`: landing-page composition
- `scripts/page.js`: closes the native mobile menu after in-page navigation
- `assets/hero-clay.png`: generated 3D hero artwork
- `CONTENT_AUDIT.md`: source inventory and verification gaps
- `DESIGN.md`: design system and implementation rationale
- `qa/`: browser screenshots at 375px, 768px, and 1280px

## Before publishing

1. Add official company or brand introductions.
2. Add approved artwork and space images with captions and rights credits.
3. Add exhibition or program names, dates, participants, and reservation details.
4. Add verified address, hours, and official contact channels.
5. Replace every `확인 필요`, `보류`, and `승인 필요` placeholder.
6. Remove `noindex,nofollow` only after factual and rights review.

The current footer contact control is intentionally disabled because no approved contact route was supplied.
