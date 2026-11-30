# AGENTS.md

A guide for AI agents (and new humans) working on the NexaHubTech website. Read
it before changing anything. `README.md` covers setup and scripts. This file
covers how the code is organised, the patterns to follow and the decisions
behind them.

## What this is

One website for one company with two arms:

- **The studio** (`/`, `/services`, `/work`, `/approach`): designs, builds and
  maintains software for businesses and founders.
- **NexaHubTech Academy** (`/academy`, `/courses`, `/pricing`, `/cbt`, `/enrol`,
  `/for-business`): live courses, virtual and in-house at the centre in Kubwa,
  Abuja, plus CBT Training (computer-based test practice) for WAEC and JAMB.

There is no switch between the two arms. The Academy is a *section* of the site.
Which routes belong to it is decided in one place, `ACADEMY_ROUTES` in
`src/lib/site.ts`. Pages inside it get the Academy's second nav row, its doodle
pattern behind the opening section, its name in titles and share cards, and
"Enrol" as the header's action. `/about`, `/contact`, `/privacy` and `/terms`
serve both arms.

How the company describes itself (`DEFINITION`, `ONE_LINER`, summaries, thesis)
lives once, in `src/lib/company.ts`. Where `nexahubtech-website-brief.md`
disagrees with the code, the code wins.

## Stack

TanStack Start (React 19, TanStack Router, file routes) on Vite and Nitro, with
Tailwind v4, the React Compiler, Biome, Vitest and Playwright. Bun is the
package manager and script runner. **Every route renders on the server**: a test
fails on `ssr: false`, because Google could not index client-only pages.

## Commands

```bash
bun run dev                  # :3000
npx tsc --noEmit -p .        # typecheck (no script for it)
bun run check                # Biome format + lint; `bunx biome check --write` fixes
bun run test                 # Vitest, src/__tests__/
bun run build                # production build
bun run test:e2e             # Playwright on a production build (E2E_PORT to move off :3000)
bun run generate-discovery   # after any content change (see "Content changes ripple")
bun run design-system        # after changing an exported component (see below)
```

A change is done when typecheck, `check`, `test` and `build` all pass.

## Map

```
src/routes/        file routes. Thin: they compose components and own page-only copy
src/components/
  layout/          Header (+ AcademyBar, MenuButton), Footer, Logo, ThemeToggle, SocialIcon
  ui/              shared building blocks, listed below
  sections/        the two front pages' sections: studio.tsx, studio-hero.tsx, academy.tsx, hero.tsx
  evidence/        Figure (+ placeholder.tsx) and cards: TextSlot, LogoRow, CaseStudyCard, Quote, PersonCard
  courses/         CourseIcon/TrackIcon, CourseCard, fees.tsx (PriceBox, FeeLines), CourseSummary, SessionTimes
  forms/           fields.tsx, form-status.tsx, ContactForm, EnrolForm
  cbt/, about/     pieces used by a single page
  legal/           LegalDocument: the layout /privacy and /terms share
src/hooks/         usePathname, useMenuLock, useMarkGlow/useOpeningGlow, useDelivery
src/lib/           content and logic, no React. Server-only files end in .server.ts
src/__tests__/     Vitest, mirroring src/ (lib/…). Setup in src/__tests__/setup.ts
src/styles.css     every token and component style (not linted by Biome)
e2e/               Playwright specs
docs/              course curricula (docs/courses/) and project specs (docs/<course>/)
scripts/           generators: discovery files, OG images, design-system bundle, project specs
```

`src/routeTree.gen.ts` is generated, so never edit it by hand.

## Conventions

- **Formatting**: Biome. Tabs, double quotes, imports organised by Biome.
- **Imports**: relative paths (`../../lib/courses`). The `#/` alias exists in
  config but the codebase does not use it. No barrel `index.ts` files: import
  from the module that defines the thing.
- **Layering**: `lib/` never imports React or components. The one exception is
  `import type { FigureSpec }` in `lib/evidence.ts`. Components read content
  from `lib/` and receive the rest as props. Routes compose components.
- **Content data shape**: short keys, used everywhere: `t` (title), `d`
  (description), `n` (number label, e.g. `"01"`). Keep to them in new arrays.
- **Comments**: `/* … */` in plain lowercase prose, saying *why* (the decision
  or constraint), not what the next line does. Match the surrounding voice.
- **React Compiler is on**: don't add `useMemo`/`useCallback`/`memo` for
  performance. Keep effects' dependencies honest and pass stable values. For
  example, `useMenuLock` takes the state setter, not a fresh closure.
- **Typed links**: use TanStack `Link` with real route paths so `to`, `params`
  and `search` are type-checked. A plain `<a>` is for in-page anchors, `mailto:`,
  `tel:`, files in `public/`, and external sites (via `ExternalLink`).
- **One component per idea, not per file**: a file holds a cohesive group (all
  the headings, all the form fields). Private helpers stay in the file that uses
  them. Extract to `ui/` once a pattern appears twice.

## Shared UI: use these, don't hand-roll

| Need | Use | Notes |
| --- | --- | --- |
| Label above a heading | `Eyebrow` | `arm="academy"`/`"studio"` when it names the *other* arm. `.pill` is a legacy alias with identical styling; prefer `Eyebrow` |
| Inner page's opening | `PageHead` | eyebrow, h1 title, 38rem intro; `children` for actions/nav under it |
| Section heading block | `SectionHead` | `size="lg"` (default, `.h2`) for main sections, `size="md"` (`.shout-md`) inside a page body; `intro` is one paragraph |
| "See more →" link | `ViewLink` | a router Link (built with `createLink`). Where the whole card is the link, put `<Arrow />` in a `<span className="view-link">` |
| Link to another site | `ExternalLink` | adds `target="_blank" rel="noreferrer"` |
| ✓ list of points | `CheckList` | `tone="learn"` (Academy) or `"build"` (studio) |
| Numbered steps | `StepList` | `size="sm"` when nested under a sub-heading |
| Page's closing call to action | `ClosingCTA` | the dark "stage" band; at most one per page |
| A lighter next-step banner | `CtaBanner` | actions as children; `tone="learn"` for the Academy tint |
| Unknown `$slug` | `NotFound` | |
| Brand doodle icon | `Doodle`, `DoodleTile`, `CourseIcon`, `TrackIcon` | doodle paths in `lib/doodles.ts` |
| Image of any kind | `Figure` | never a bare `<img>` for content (see Evidence) |
| Form controls | `TextField`, `TextArea`, `ChoiceGroup`, `FieldGroup`, `FormSection` | id doubles as name; `ChoiceGroup` drives real radio inputs |

## Patterns and the decisions behind them

### Content changes ripple

There is no CMS. Content is TypeScript in `src/lib/`, and several things are
derived from it and checked by tests:

- **Course counts are never written by hand.** Use `COURSE_COUNT_WORD` /
  `COURSE_COUNT_WORD_CAP`. A test fails if a route or component spells out
  "eleven courses" or "three tracks". Prices go through `formatNaira`,
  `priceLabel` and `lowestFee`, never typed literals.
- **Every page's title, description and share card** is in `PAGES`
  (`lib/pages.ts`). Routes call `head: () => pageMeta(PAGES.x)`. The sitemap,
  `schema.json`, `llms.txt` and the `public/*.md` mirrors are built from the
  same registry and **committed**. After a content change run
  `bun run generate-discovery`, or the discovery test fails.
- **A description must fit a mobile search result**: at most 680px in 14px
  Arial and 158 characters (`descriptions.test.ts`), which is roughly 100
  characters. A course's or service's `tagline` is its description, so the cap
  applies to taglines too. `pageMeta` writes it to `description`, `og:*` and
  `twitter:*` alike, because X reads its own tags first.
- **Share cards** (`public/og/*.jpg`) are drawn from each page's `card` by
  `bun run generate-og-images` (needs `rsvg-convert` and `magick`). Rerun it
  when a card's words change. Academy cards use the violet → orange gradient;
  studio cards keep the rose cue.
- **Each course has a full curriculum** in `docs/courses/<slug>.md` that must
  agree with `courses.ts` (`course-docs.test.ts`). Project names are registered
  in `docs/courses/NAMES.md`, so read it before inventing one.
- **Session times** are data (`lib/timetable.ts`) and tested against the
  centre's opening hours in `lib/cbt.ts`.

### The fee rule

Show **one price at a time**. A card shows where a course starts (`priceLabel`).
A course page shows one way of taking it, with a switch (`PriceBox`). Instalments
are one quiet line, never a second headline figure. Both prices side by side
(`FeeLines`) only appear once someone is committing, on the enrol page.
Virtual is cheaper than in-house. The room seats `CENTRE_SEATS` (6), which the
timetable is checked against, but the cap is never advertised: it reads as a
limitation, so copy describes the centre, not the class size.

### Evidence slots, honest placeholders

Every photo, screenshot, client logo, quote, portrait and case-study result is a
slot in `lib/evidence.ts`. An empty slot renders a labelled placeholder
(`Figure` → `Placeholder`, `TextSlot` for missing text), so layouts are finished
before the material exists. Rules: **only real material** (no stock photos,
mocked screenshots or invented quotes), name a client only with written
permission, and photograph learners only with consent. Never fill a slot with
made-up content to make a page look finished.

### Forms never lose what was typed

`useDelivery(send, fallback)` runs both forms: it posts to a server function
(`lib/send-enquiry.ts`, `lib/send-enrolment.ts`, emailing via Resend). If that
fails it hands back a composed `mailto:`/WhatsApp message (`composeEnquiry`,
`composeEnrolment`) shown in `HandoffPanel`. The option lists in
`lib/enrolment.ts` are rendered by the form **and** validated against on the
server, because a direct POST skips the browser. Pill choices are radios the
browser can't enforce as a group, so `missingAnswer()` checks them. Secrets are
server-only: never prefix them `VITE_`.

### CBT is enrolled in like a course but isn't one

CBT packages live in `lib/cbt.ts`, not in `COURSES`. The enrol form recognises it
by slug via `isCbtSlug()` (`"cbt"` or `"cbt-training"`). Use the helper, not
string comparisons.

### WhatsApp is a primary channel

For this audience WhatsApp is often preferred over email. Pre-filled chats use
`whatsappLink(text)` from `lib/contact.ts`. Contact details and socials are only
ever read from `CONTACT` and `SOCIALS` there.

### The legal pages are data, and Google reads them

`/privacy` and `/terms` are the links on the Google OAuth consent screen of the
"NexaHubTech Classes" app, so they must stay public, server-rendered and
indexable. Their words live in `lib/legal.ts` (sections of paragraphs and
lists, with inline `[link](href)`, `**bold**` and `` `code` ``), rendered by
`LegalDocument` and printed as markdown mirrors. `legal.test.ts` pins Google's
Limited Use sentence word for word and checks every link. Every statement must
describe what the website, the staff console or the student portal actually
does: change the practice first, then the policy, and move `LEGAL_UPDATED`.

### Redirects keep old addresses alive

Retired routes (`/centre`, `/fees`, `/teaching`, `/timetable`, `/cbt-training`,
`/academy/about`, merged course slugs) are small route files that throw a `301`
`redirect` in `beforeLoad`. A paused course redirects `302` to `/courses`.
Don't delete these: old links and search results depend on them.

## Design system

The site follows the **NexaHubTech Brand** design system. Its tokens mirror
`:root` in `src/styles.css`, and `bun run design-system` bundles this repo's real
CSS and components for the system's previews (`scripts/design-system/README.md`).
A new exported component needs a line in `scripts/design-system/entry.ts`, a
name in `CARDS` in `build.ts`, and a preview card in the system. The bundle runs
on stand-ins for React and the router (`scripts/design-system/shims/`), so a
component that starts using a new React or router API (as `ViewLink` did with
`createLink`) needs that API added to the shim.

Decisions to keep:

- **Calm by default.** Light paper ground, deep-plum ink, one violet accent
  (`--accent`). No decorative glows, bursts or entrance animations: the words
  and the work carry the page.
- **One gradient on calm paper**: `--hot-light`, violet → orange
  (`--accent` → `--orange-ink`). It is for **one phrase per headline**
  (`.hot-text`), prices and big figures (`.price-figure`, `.figure-hot`), the
  hover edge of linked cards, the active nav underline and the Academy's name
  in its nav row. Nothing else gets a gradient, except the soft vignette on
  real photos (`.figure-photo` with an image): grape edges, with a faint
  violet and orange in opposite corners, so phone photos sit in the palette.
  The brighter `--hot` (rose → peach → yellow) belongs only to the dark "stage"
  (`.cta-stage`, the closing CTA), and the stage is the page's one loud moment.
- **Two arms, two cue colours**, used sparingly: the eyebrow rule is plum for
  the studio and violet for the Academy (rose and lilac in dark mode). Rose (`--rose-ink`)
  is the second accent, for step numbers and view-link arrows.
- **Tokens, not literals.** Use the CSS variables. The legacy names
  (`--marigold*`, `--teal*`, `--learn-ink`, `--build-ink`, `--mode-accent*`) are
  aliases kept so old classes resolve, so don't use them in new code.
- **Accessible contrast is a requirement**, and the token comments record the
  ratios. Text colours are chosen per theme. For example, `--orange-ink` is a
  deeper orange on light paper and the brand peach on dark.
- **Dark mode** is the `.dark` class on `<html>`, set before paint by an inline
  script in `__root.tsx` from `localStorage.theme` or the OS preference
  (`lib/theme.ts`). Every new colour needs a value under `.dark` and, where it
  appears, in `.band-plum`.
- **Type**: Cal Sans for display (one weight, so `font-synthesis-weight: none`),
  Hanken Grotesk for text. `.h1`/`.h2`/`.h3`/`.display` for headings,
  `.lead` for body copy.
- **Respect `forced-colors`**: gradient text falls back to plain text.

## Writing copy

The site's voice is plain, specific and candid. It says what something costs,
how long it takes and who it is for, and admits trade-offs ("It feels slower for
a fortnight, then it compounds"). When adding or editing copy:

- **British English**: organisation, organise, practise (verb), centre,
  colour, analyse, enrol.
- **Sentence case** for headings. Section headings usually end with a full stop
  ("What we have built.").
- **Lead with the visitor's problem**, not our features. Prefer short words
  and concrete nouns: "a session", "the centre", "₦95,000".
- **No hype or corporate filler**: avoid "cutting-edge", "world-class",
  "leverage", "solutions" as a noun on its own, and exclamation marks.
- **Explain jargon or keep it out of the main line.** The studio's technical
  detail (RLS, JWT claims, webhooks) is for readers who open it: put it in
  expandable details or the case-study body, not in headlines or the opening
  paragraph.
- **Keep naming consistent**: "in-house" / "virtual" / "hybrid (both in-house
  and virtual)" for how a course is taken (`DELIVERY_LABEL`, `TRAINING_MODES`),
  "CBT Training" for the CBT product, "Our Services" for the studio's
  services, "N Weeks" for a duration, numerals for counts ("6", not "six"),
  and "NexaHubTech Academy" in full on first mention. The studio is never "our
  parent company": the studio and the Academy are both NexaHubTech.

## Testing

- **Unit tests** (`src/__tests__/`, Vitest, node environment) cover `lib/`:
  content invariants, pricing, SEO and discovery output, email composition and
  validation. Add one when you add logic to `lib/`. A file that needs a DOM
  opts in with a `@vitest-environment jsdom` docblock.
- **E2E** (`e2e/`, Playwright, desktop and Pixel 7, installed Chrome) runs on a
  production build. Under heavy CPU load the mobile-menu test can click before
  hydration, so don't run it alongside other heavy jobs. The enrol spec needs
  the staff console's local Postgres and is skipped without it.
- For a pure refactor, compare the server-rendered HTML of each route before
  and after (`bun run build && bun run preview`, then `curl` each path). It is
  the quickest proof nothing visible changed.

## Before you finish

1. `npx tsc --noEmit -p .`, `bun run check`, `bun run test`, `bun run build`.
2. Content changed? `bun run generate-discovery` and commit `public/`.
3. Exported component added or renamed? Update the design-system entry and run
   `bun run design-system`.
4. New page? Add it to `PAGES`, use `pageMeta`, and add it to `ACADEMY_ROUTES`
   if it belongs to the Academy.
5. Update this file when you introduce a pattern others should follow.
