# Project memory

## Product intent & audience

- Product: "Minchi" — a business-management app (HQ in your pocket) for small business owners in Sri Lanka.
- Audience: entrepreneurs who run their business themselves and feel overwhelmed; messaging should be empathetic ("You shouldn't carry it all") rather than feature-listing.
- Narrative arc comes from an attached PDF booklet: hook → problem ("Remember why you started") → solution → outcome ("More time for what matters", with six outcome cards).

## Brand personality & voice

- Warm, supportive, human; premium but simple and modern.
- Emotional storytelling over technical jargon.

## Visual design & UX direction

- Aesthetic: minimal, premium, unique; full-bleed real photography (tropical sunset / Sri Lanka feel via Pexels) as section backgrounds.
- Homepage built around a scroll narrative ending on an "outcomes" section with six outcome cards.
- Prefer generous whitespace, restrained components, warm imagery consistent with tropical brand mood.

## Decisions, constraints & rationale

- Stack: Vite + React.
- Old homepage content (product pillars, "Minchi difference", ecosystem steps) moved to `/solutions` as the Solutions Overview.
- New homepage replaces it with the PDF-derived narrative; Solutions nav dropdown gains an "Overview" entry at top; active-state path check includes `/solutions`.
- Route structure: `/` = new home, `/solutions` = overview of pillars/difference/ecosystem.

## Open questions & assumptions

- PDF is the source of truth for messaging and imagery direction; exact six outcome card contents assumed captured correctly from it.
- Assumed Pexels imagery is acceptable as placeholder until brand-owned assets exist.