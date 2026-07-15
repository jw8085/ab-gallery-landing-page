# AB Gallery Landing Design System

## 0. Research Log

- Embedded reference: user-supplied Clay-inspired design-system overview; used as the visual contract for palette, typography, radius, spacing, card rhythm, responsive behavior, and warm cream footer.
- Content evidence: workspace audit found no source PDF, PPTX, DOCX, XLSX, image, or website copy. Business claims remain `확인 필요`.
- Generated visual: `assets/hero-clay.png`; selected as the dimensional hero focal object because it preserves the cream canvas, clay texture, asymmetric 7:5 composition, and pink/teal/lavender/peach/ochre story.
- Direction: warm editorial gallery preview with tactile clay depth. The memorable moment is a sculptural clay exhibition landscape that makes the otherwise transparent content-readiness state feel intentional.

## 1. Atmosphere & Identity

AB Gallery feels warm, curious, and carefully made. The signature is “a gallery assembled in clay”: generous cream space, rounded display type, saturated editorial cards, and one tactile 3D scene. Until source materials are supplied, the page must be honest rather than speculative; missing business content is presented as a calm, deliberate readiness state instead of invented marketing proof.

## 2. Color

### Palette

| Role | Token | Value | Usage |
|---|---|---:|---|
| Canvas | `--color-canvas` | `#fffaf0` | Page floor, navigation |
| Surface soft | `--color-surface-soft` | `#faf5e8` | Footer, quiet bands |
| Surface card | `--color-surface-card` | `#f5f0e0` | Secondary cards |
| Surface strong | `--color-surface-strong` | `#ebe6d6` | Dividers, emphasis |
| Ink | `--color-ink` | `#0a0a0a` | Headlines, primary actions |
| Body | `--color-body` | `#3a3a3a` | Running copy |
| Muted | `--color-muted` | `#6a6a6a` | Supporting copy |
| Hairline | `--color-hairline` | `#ded8c8` | Borders |
| Pink | `--color-pink` | `#ff4d8b` | Primary saturated feature |
| Teal | `--color-teal` | `#1a3a3a` | Dark saturated feature |
| Lavender | `--color-lavender` | `#b8a4ed` | AI/editorial feature |
| Peach | `--color-peach` | `#ffb084` | Warm content feature |
| Ochre | `--color-ochre` | `#e8b94a` | Archive/community feature |
| Mint | `--color-mint` | `#a4d4c5` | Small positive accent |
| Coral | `--color-coral` | `#ff6b5a` | Focus accent |
| Focus | `--color-focus` | `#b84435` | High-contrast keyboard focus ring |
| Success | `--color-success` | `#167c45` | Complete state |
| Warning | `--color-warning` | `#8a5700` | Confirm-needed state |

### Rules

- The page remains warm-light from header through footer; no dark page-wide band or dark footer.
- Saturated cards follow pink → teal → lavender → peach → ochre and never repeat consecutively.
- Dark text is used on lavender, peach, ochre, mint, and cream. White text is reserved for teal and sufficiently dark ink surfaces.
- Raw color values live only in this document and `styles/tokens.css`.

## 3. Typography

### Scale

| Level | Token | Size | Weight | Line Height | Tracking | Usage |
|---|---|---:|---:|---:|---:|---|
| Display XL | `--type-display-xl` | `clamp(3rem, 7vw, 5.5rem)` | 500 | 0.98 | `-0.055em` | Hero |
| Display LG | `--type-display-lg` | `clamp(2.5rem, 5vw, 4rem)` | 500 | 1.02 | `-0.045em` | Major sections |
| Display MD | `--type-display-md` | `clamp(2rem, 3.5vw, 3rem)` | 500 | 1.08 | `-0.035em` | CTA, content bands |
| Title LG | `--type-title-lg` | `1.5rem` | 600 | 1.25 | `-0.015em` | Card titles |
| Title MD | `--type-title-md` | `1.125rem` | 600 | 1.4 | `0` | Small cards |
| Body LG | `--type-body-lg` | `1.125rem` | 400 | 1.65 | `0` | Lead copy |
| Body MD | `--type-body-md` | `1rem` | 400 | 1.65 | `0` | Default copy |
| Body SM | `--type-body-sm` | `0.875rem` | 400 | 1.55 | `0` | Supporting copy |
| Caption | `--type-caption` | `0.8125rem` | 600 | 1.4 | `0.02em` | Status, labels |
| Overline | `--type-overline` | `0.75rem` | 650 | 1.4 | `0.12em` | Section labels |

### Font Stack

- Display and body: `Inter`, `Pretendard`, `Noto Sans KR`, `Apple SD Gothic Neo`, system sans-serif.
- Display text stays at weight 500; rounded forms and negative tracking supply character.
- Body text never drops below 14px.

## 4. Spacing & Layout

### Base Unit

All intent-level spacing derives from 4px.

| Token | Value | Usage |
|---|---:|---|
| `--space-1` | `4px` | Icon details |
| `--space-2` | `8px` | Compact inline gap |
| `--space-3` | `12px` | Small control gap |
| `--space-4` | `16px` | Standard gap |
| `--space-5` | `20px` | Button horizontal padding |
| `--space-6` | `24px` | Content-card padding |
| `--space-8` | `32px` | Feature-card padding |
| `--space-10` | `40px` | Group separation |
| `--space-12` | `48px` | Large internal gap |
| `--space-16` | `64px` | Compact section padding |
| `--space-20` | `80px` | CTA/footer padding |
| `--space-24` | `96px` | Major section rhythm |

### Grid

- Maximum content width: `1280px`.
- Desktop: 12 columns, 24px gutters; hero uses a 7:5 conceptual split.
- Tablet: feature cards reduce to 2 columns.
- Mobile below 768px: single column, 20px gutters, hero visual below copy.
- Use intrinsic mechanics such as `minmax()`, `clamp()`, and percentages directly where they express responsive behavior rather than design intent.

## 5. Components

### Top Navigation

- **Structure**: `header > nav > brand + desktop links + primary action`; mobile uses native `details/summary`.
- **Variants**: desktop, mobile-open.
- **Spacing**: `--space-4`, `--space-5`, `--space-6`.
- **States**: default, hover, active, focus-visible; summary exposes open/closed state natively.
- **Accessibility**: semantic nav label, visible focus, 44px targets, no focus trap.
- **Motion**: color and transform only; reduced-motion safe.
- **Layout**: cluster.

### Button

- **Structure**: semantic `a` or `button` with label and optional inline SVG.
- **Variants**: primary ink, secondary cream, on-color white.
- **Spacing**: 44px minimum height, `--space-3` × `--space-5`.
- **States**: default, hover, active, focus-visible, disabled.
- **Accessibility**: descriptive labels, 3px focus ring with offset, high contrast.
- **Motion**: `transform` and color over standard timing.
- **Layout**: cluster.

### Status Badge

- **Structure**: short text label, optional dot.
- **Variants**: confirm-needed, source-backed.
- **Spacing**: `--space-2` × `--space-3`.
- **States**: static; not interactive.
- **Accessibility**: status meaning appears in text, never color alone.
- **Motion**: none.
- **Layout**: inline cluster.

### Feature Card

- **Structure**: overline/status, heading, description, supporting visual or content checklist.
- **Variants**: pink, teal, lavender, peach, ochre, cream.
- **Spacing**: `--space-8`, with `--space-6` internal rhythm.
- **States**: static cards; linked cards add hover, active, focus-visible.
- **Accessibility**: correct heading order, contrast verified, no decorative text in reading order.
- **Motion**: linked cards lift via `transform` only; static cards do not animate.
- **Layout**: stack within responsive grid.

### Section Header

- **Structure**: overline, heading, optional lead.
- **Variants**: left aligned, centered CTA.
- **Spacing**: `--space-3`, `--space-6`.
- **States**: static.
- **Accessibility**: heading level follows document outline.
- **Motion**: optional reveal via opacity/transform; disabled for reduced motion.
- **Layout**: stack.

### FAQ Disclosure

- **Structure**: native `details > summary + answer`.
- **Variants**: closed, open.
- **Spacing**: `--space-5`, `--space-6`.
- **States**: default, hover, focus-visible, open.
- **Accessibility**: native keyboard and expanded-state semantics.
- **Motion**: icon rotates with transform only.
- **Layout**: stack.

### Hero Media

- **Structure**: fixed-aspect `picture/img` with decorative treatment and explicit dimensions.
- **Variants**: desktop split, mobile stacked.
- **Spacing**: separated from copy by responsive grid gap.
- **States**: static.
- **Accessibility**: descriptive Korean alt text; no information is available only in the image.
- **Motion**: subtle initial fade/translate only; no continuous movement.
- **Layout**: media frame.

## 6. Motion & Interaction

| Type | Token | Duration | Easing | Usage |
|---|---|---:|---|---|
| Micro | `--motion-micro` | `140ms` | `ease-out` | Button press, icon turn |
| Standard | `--motion-standard` | `240ms` | `ease-in-out` | Menu and card state |
| Emphasis | `--motion-emphasis` | `520ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero entry |

- Only `transform`, `opacity`, and color/filter transitions animate.
- Motion communicates entry, interaction, or disclosure state; static decoration does not wiggle.
- `prefers-reduced-motion: reduce` removes non-essential motion and smooth scrolling.

## 7. Depth & Surface

Strategy: mixed tonal-shift plus soft editorial depth.

- Cream, soft-cream, and strong-cream surfaces create the main hierarchy.
- Saturated cards are flat color planes with no heavy shadow.
- The hero image supplies true material depth through clay texture, light, and contact shadows.
- Interactive elements may use one faint warm shadow on hover; no glassmorphism and no black drop-shadow stacks.
- Radius scale: 6px badge, 12px control, 16px content card, 24px feature/media card, full circle for dots.

## 8. Accessibility Constraints & Accepted Debt

### Constraints

- WCAG 2.2 AA target: 4.5:1 body contrast, 3:1 large text and non-text controls.
- All interactive targets are at least 44×44px.
- Full keyboard access, visible focus, native disclosure behavior, semantic landmarks, logical headings, and descriptive link text.
- Page remains usable at 200% zoom and 320px width without horizontal scrolling of primary content.
- Reduced motion, forced colors, and increased text size must not hide content.
- Korean language is declared at the document root; CJK line breaking uses `word-break: keep-all` with safe overflow fallback.

### Inclusive Personas

- **키보드 사용자**: navigates all links, mobile disclosure, and FAQ without a pointer.
- **저시력 방문자**: zooms to 200%, relies on strong contrast and visible focus.
- **인지 부하가 높은 방문자**: needs plain language, short sections, explicit `확인 필요` labels, and no fake proof.
- **모션 민감 사용자**: receives a stable page with non-essential movement disabled.

### Accepted Debt

| Item | Location | Why accepted | Owner / Exit |
|---|---|---|---|
| Business content is not source-backed | All marketing sections | No source files exist; fabricating copy would violate the brief | User supplies source documents, then replace every `확인 필요` field |
| Contact action cannot submit | CTA/footer | No email, form endpoint, or privacy text is provided | User supplies approved contact channel and privacy policy |
