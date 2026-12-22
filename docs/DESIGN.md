# BOOKEASY Design System

Semantic token definitions live in `src/app/globals.css` (OKLCH values in `:root`, utility mappings in `@theme inline`).

## Surfaces & Color Pairing

Components consume semantic utilities (`bg-background`, `text-foreground`, `bg-primary`, `border-border`). Surface polarity lives in CSS scope:

- **Default (`:root`)**: BOOKEASY brand pages (`/`, `/terms`, `/privacy-policy`, `/not-found`) — warm ivory canvas with espresso-burgundy primary actions.
- **White-label (`[data-surface="storefront"]`)**: Master storefronts and booking details (`/m/*`, `/b/*`) — neutral monochrome tokens so the master's photography leads.

Rules:

- **Pair every surface with its foreground**: `bg-<role>` pairs with `text-<role>-foreground`; `text-muted-foreground` pairs with `bg-background` or `bg-card`.
- **Non-obvious brand tokens**: `bg-accent` / `bg-accent-strong` / `bg-surface-glow` supply warm section washes; `text-accent-foreground` styles small eyebrow labels.
- **Feedback statuses** (`success`, `warning`, `destructive`): use `bg-<status>-muted` + `text-<status>-muted-foreground` + `border-<status>-border` for banners and badges, and `text-<status>` / `border-<status>` for inline form errors.

## Materials, Borders & Shadows

- **Single solid borders**: Draw each divider once using solid `border-border` (`border-input` on form controls) and `ring-ring` for keyboard focus.
- **Translucent chrome**: Sticky headers and floating toolbars use `backdrop-blur` over a semi-transparent `bg-card` or `bg-background` layer over scrolling content; blocking modals pair a solid/elevated surface with a dimming scrim.
- **Translucent shadows**: Use low-alpha shadows so edges blend cleanly into warm or neutral canvases.

## Typography

- **Optical tracking & leading**: Use `font-display` with negative tracking (`tracking-tight`) and tight leading (`leading-[1.05]`) on display headings; `font-sans` with neutral tracking (`tracking-normal`) and `leading-relaxed` on body copy; positive tracking (`tracking-[0.2em]`) on small uppercase labels.

## Motion & Response

- **Instant press feedback**: Apply immediate `pointerdown` / `:active` feedback (`active:scale-[0.98]`) on interactive controls.
- **Interruptible springs**: Use critically damped springs (`bounce: 0`) for UI transitions, reserving bounce for momentum-driven interactions; keep enter and exit paths symmetric and anchored to their trigger.
- **Reduced motion**: Fall back to short opacity cross-fades when `prefers-reduced-motion: reduce` is active, and raise surface opacity when `prefers-reduced-transparency: reduce` is active.
