# Project memory

## Product intent & audience

- Product: "Minchi" — a business-management app ("HQ in your pocket") for small business owners in Sri Lanka.
- Audience: self-running entrepreneurs who feel overwhelmed; messaging is empathetic ("You shouldn't carry it all") rather than feature-listing.
- Messaging source of truth: an attached PDF booklet — hook → problem ("Remember why you started") → solution → outcome ("More time for what matters", six outcome cards).
- Site includes `/solutions` (overview of pillars/difference/ecosystem, relocated from old homepage) and `/` (narrative homepage).

## Brand personality & voice

- Warm, supportive, human; premium yet simple.
- Emotional storytelling over technical jargon.

## Visual design & UX direction

- Current homepage (user requested a "totally different design" from the earlier white minimal scroll narrative) is now a dark/editorial, cinematic direction:
  - Full-dark hero: sunset photo under deep navy overlay, giant fluid-size two-line headline (white + orange) pinned to viewport bottom.
  - Dark client marquee strip directly below hero.
  - "Reality" pain-point section: white, centered, large italic statement headline with four pill-shaped tiles in a horizontal row.
  - Bento split section: dark card with product UI mockup, stacked image grid, mini info cards (People & Technology / Built for Sri Lanka).
  - "How it works": three steps in a connected grid with large ghost numbers, hover highlight.
  - Full-width dark photo quote break — single emotional line in large white type.
  - Outcomes as a bento grid (first card dark navy highlight, rest white).
  - Closing: wide testimonial card with resort image at ~30% opacity behind navy.
- Keep generous whitespace, restrained components, warm tropical photography (Pexels placeholders).

## Decisions, constraints & rationale

- Stack: Vite + React.
- User explicitly asked for a completely different design; previous white minimal homepage was replaced by the dark editorial direction above (old design documented only via `/solutions` content).
- Solutions nav dropdown has "Overview" at top; active-state check includes `/solutions`.

## Open questions & assumptions

- Six outcome card contents assumed captured correctly from the PDF.
- Pexels imagery treated as placeholder until brand-owned assets exist.
- Whether the dark editorial style should extend to `/solutions` and other pages (currently homepage-only) is undecided.