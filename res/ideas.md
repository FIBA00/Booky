# Booky Design Direction

## Three Visual Approaches Considered

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| Editorial Reading Room | A literary, tactile product that evokes the margins and rhythm of a thoughtfully annotated book. It would make browsing feel calm, personal, and intentional. | 0.07 |
| Modern Library Atelier | A refined service dashboard where warm paper tones meet ink-dark navigation and vivid library green. It treats commerce and community as equally first-class experiences. | 0.04 |
| Midnight Bookmark | A dark, cinematic community space with ink-blue panels and copper highlights, designed around late-night discovery and conversation. | 0.09 |

## Chosen Approach: Modern Library Atelier

### Design Movement

Booky will use **contemporary editorial design** adapted for a multi-tenant SaaS product: warm surfaces, confident typography, considered density, and a deliberate contrast between the public discovery experience and operational management screens.

### Core Principles

1. **Books are tactile objects.** Covers, paper-like surfaces, and restrained serif display type establish the emotional center of the product.
2. **Operations stay legible.** Tenant data is organized with strong spatial rhythm, high-contrast numeric hierarchy, and clear status language.
3. **Community is visible, not noisy.** Presence, discussion, and review signals use small, purposeful markers rather than disruptive social UI.
4. **Every screen has an anchor.** Asymmetrical feature panels, a strong left rail, and recurring catalog-card geometry provide orientation across the app.

### Color Philosophy

The default canvas is **Parchment** (#F7F5EF): warm enough to feel literary without becoming nostalgic. **Ink** (#1D2B29) carries navigation and high-attention text, creating a trustworthy contrast. **Library Green** (#1F6B59) is the ownable action color; it signals read, save, rent, and progress. A muted **Sienna** (#C86B4A) marks live, due-soon, and high-energy moments without turning the interface into a warning system. Pale moss and mist-blue support charts, filters, and secondary surfaces.

### Layout Paradigm

The interface uses a **catalog spine** rather than a conventional centered SaaS grid. A fixed, ink-dark navigation rail acts as the book spine. Pages unfold into an asymmetric reading field: a flexible primary column for content, a narrower contextual column for activity, filters, or next actions. The public landing page uses staggered editorial bands rather than repeated centered blocks.

### Signature Elements

1. **Spine rail:** a dark vertical rail with a brass-like Booky monogram and thin rule details.
2. **Margin notes:** compact contextual tiles with a small label and a meaningful metric, used for live room activity, reading streaks, and financial summaries.
3. **Chapter markers:** small section captions with a round index and a fine horizontal line, giving long pages a clear editorial rhythm.

### Interaction Philosophy

Interactions should feel like turning to the right page: immediate, anchored, and never showy. Hover states lift cards by only a few pixels, selection is expressed through a green edge or fill, and feedback appears in clear, human language. Quick actions surface in context instead of moving users to opaque modal flows whenever possible.

### Animation

Use a maximum 220 ms snappy ease-out transition for card elevation, menu states, and input focus. Page content can enter with a single 60 ms staggered fade-and-rise sequence after navigation. Live discussion indicators use a quiet opacity pulse, but metrics and charts do not animate continuously. All nonessential movement is disabled under `prefers-reduced-motion`.

### Typography System

**DM Serif Display** is used for page-level editorial emphasis, book titles, and selected numeric callouts. **Manrope** is used for navigation, data tables, forms, and body copy. Headlines use a compact, confident scale; descriptions maintain a readable 1.55 line-height. Labels are Manrope semibold uppercase with generous tracking, never body text styled as faux labels.

### Brand Essence

**Booky is the operating system for readers and independent book businesses who want discovery, discussion, and commerce in one considered place.**

Personality: **literate, dependable, connected.**

### Brand Voice

Booky headlines are specific, inviting, and grounded in the reader’s next decision. CTAs make the outcome clear; microcopy explains status without generic filler.

> “Your next chapter is already in the room.”

> “Reserve your copy before the discussion starts.”

### Wordmark & Logo

The Booky mark is a bold, text-free **open-book monogram**: two simplified page arcs form a subtle “B” in the negative space, with a small bookmark notch in Library Green. The textual wordmark pairs its custom angular page motif with a restrained serif display treatment.

### Signature Brand Color

**Library Green — #1F6B59.**

## Style Decisions

- Every authenticated route uses the ink spine rail, an asymmetric content field, and at least one margin-note metric or catalog-card surface.
- The Library Green bookmark notch remains the recurring signature in the logo treatment and active states.
- Operational screens use DM Serif Display only for page anchors and selected callouts, while Manrope carries data, tables, controls, and status language.

## Preview Findings

The public landing page renders successfully through the managed preview. The first authenticated-route inspection showed an empty React root despite loading route modules. The issue was isolated to the application shell treating React Router’s location object as an array; this has been corrected to use `location.pathname` before the final preview pass.
