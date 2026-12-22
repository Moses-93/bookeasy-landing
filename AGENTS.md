# BOOKEASY Landing

Public Next.js 16 (App Router, React 19) marketing site, legal pages, and SSR master storefronts / anonymous booking flow, fronted by a Cloudflare Worker router (`worker/`).

## Context Pointers

- **UI & Design**: Read `docs/DESIGN.md` and `src/app/globals.css` when building or modifying UI.
- **Production routing**: Read `worker/src/index.ts` when adding or renaming public routes, locale prefixes, or files in `public/` — only allowlisted paths proxy to Vercel.
- **SEO & metadata**: Read `src/i18n/seo.ts` when editing page metadata, canonical/hreflang alternates, or JSON-LD.
- **API contract**: Read `src/lib/api.ts` and `src/lib/types.ts` (backed by `src/lib/api/schema.d.ts`) when adding or changing backend calls, DTOs, or form schemas.

## Working Rules

- **Iterative checkpoints**: Execute multi-iteration plans one iteration at a time; stop after verification and wait for user approval before starting the next iteration.
- **Library-first**: Before writing custom validation, parsing, date/timezone/phone formatting, input masking, form state, or animation logic, check `package.json` and reuse an installed dependency or propose installing a proven package.
- **Clarify ambiguities**: Stop and ask before editing when requirements, API contracts, or routing/i18n boundaries are ambiguous or conflict with a rule here.
- **Verify external APIs**: Base Next.js 16, library, and backend contract decisions on official documentation, installed type definitions, and `src/lib/api/schema.d.ts` rather than existing code patterns.
- **Localization (`next-intl`)**:
  - Keep `messages/uk.json` (type source of truth via `src/global.d.ts`) and `messages/en.json` key-aligned; place all user-facing copy there.
  - Import locale-aware `Link`, `redirect`, `usePathname`, `useRouter`, and `getPathname` from `@/i18n/navigation`.
  - Keep `src/lib/` locale-agnostic: store i18n keys in Zod validation errors (e.g., `'validation.firstNameMin'`) and resolve translations at the UI boundary.
  - Keep `src/proxy.ts` as the Next.js 16 request proxy for `next-intl` routing (`localePrefix: 'as-needed'`, default `'uk'`).
- **API & Contract Types**:
  - Derive API DTOs and query parameters from `src/lib/api/schema.d.ts` (synced via `npm run api:sync`); treat generated schema types as read-only.
  - Route backend requests through `src/lib/api.ts` (`apiFetch`), which handles SSR `API_URL` + `x-internal-token` vs. client `NEXT_PUBLIC_API_URL` and throws typed `ApiError` subclasses.
- **Inline-first**: Keep form fields, callbacks, and helpers inline until a second active consumer requires extraction; remove dead code in touched files.

## Verification

Run in this exact order after code changes until all pass with zero errors and zero warnings:

```shell
npm run typecheck
npm run format
npm run build
```
