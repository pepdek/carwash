# Carwash.directory design

Chosen system: **airbnb** (friendly, rounded, local browsing), from the Open Design package in the Dec 29 audit archive. Aesthetic inspiration only. This site does not use Airbnb’s name, logo, or layout.

## Tokens

Shared tokens live at the top of `src/styles.ts`. Neutrals carry the page. One accent is used for Search, primary buttons, and the wordmark dot-directory.

Documented adjustments from the package:

- Accent is `#d70466`, not Rausch `#ff385c`. White text on `#ff385c` is about 3.5:1 and fails WCAG AA. White on `#d70466` passes.
- `--meta` uses `#6a6a6a` instead of `#929292` so small text still meets 4.5:1 on white.
- Font is self-hosted **Manrope**. Airbnb Cereal is proprietary. Playbook substitute: Manrope or DM Sans.
- `--focus-ring` stays Ink Black, as the package specifies.

## Layout

Search first, then city guides as a text catalogue. No fake listing photos. No invented washes. Header collapses optional nav links under 760px and stacks the search field under 480px so 320px does not clip.

## What stays

All URLs, copy, forms, GA4 on the production host, and **noindex** until Pep says go.
