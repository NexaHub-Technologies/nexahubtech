# NexaHubTech

Website for NexaHubTech, a Nigerian software company with two arms: a software
studio that designs, builds and maintains software for businesses, and
NexaHubTech Academy, which teaches live courses, virtual and in-house at its
centre in Kubwa, Abuja. It is one website: the studio's pages live at `/`, and the Academy
is a section of the site at `/academy`, `/courses` and the other routes listed
in `ACADEMY_ROUTES` (`src/lib/site.ts`). How the company describes itself is
defined once, in `src/lib/company.ts`.

Built with [TanStack Start](https://tanstack.com/start) (React 19, TanStack
Router, Vite, Nitro, Tailwind v4), with the React Compiler, Vitest and Playwright.
Formatted and linted with [Biome](https://biomejs.dev). Every page is rendered on
the server.

> Working on this codebase with an AI agent? Its conventions, patterns and design
> decisions are in [`AGENTS.md`](AGENTS.md).

## Getting started

```bash
bun install
cp .env.example .env   # only needed for the contact and enrol forms to send
bun run dev            # http://localhost:3000
```

## Scripts

| Command                          | What it does                                                        |
| -------------------------------- | ------------------------------------------------------------------- |
| `bun run dev`                    | Dev server on port 3000                                             |
| `bun run build`                  | Production build (into `.output/`)                                  |
| `bun run preview`                | Serve the production build locally                                  |
| `bun run check`                  | Biome format + lint                                                 |
| `bun run test`                   | Unit tests (Vitest, `src/__tests__/`)                               |
| `bun run test:e2e`               | End-to-end tests (Playwright, `e2e/`) against a production build    |
| `bun run generate-routes`        | Regenerate `src/routeTree.gen.ts` from `src/routes/`                |
| `bun run generate-discovery`     | Rewrite robots.txt, sitemap, llms.txt, schema.json and the `.md` page mirrors in `public/` |
| `bun run generate-og-images`     | Rewrite the per-page share cards in `public/og/`                    |
| `bun run design-system`          | Build the design system's `bundle.css`/`bundle.js` (see `scripts/design-system/README.md`) |
| `bun run generate-project-specs` | Regenerate the course project specs under `docs/`                   |

Before you push: `bun run check`, `bun run test` and `bun run build` should all
pass. A content change usually also needs `bun run generate-discovery`, and the
discovery test fails until it is run.

## Layout

```
src/
  routes/              file-based routes (TanStack Router); each composes components
    __root.tsx         document shell, <head> meta, header/footer
    courses/, services/  listings + $slug detail pages
  components/
    layout/            header, footer, logo, theme toggle, social icons
    ui/                shared building blocks: headings (Eyebrow, SectionHead,
                       PageHead), links (ViewLink, ExternalLink), lists, CTAs
    sections/          the front pages' sections (studio and Academy)
    evidence/          Figure slots and the cards that show evidence
    courses/           course icons, cards, fees, the enrol summary
    forms/             the contact and enrol forms and their fields
    cbt/, about/       pieces used by one page
  hooks/               React hooks (pathname, menu lock, pointer glow, form delivery)
  lib/                 content and logic, no React. courses.ts is the content store
  __tests__/           unit tests (Vitest), mirroring the tree they test
  styles.css           design tokens + component styles
e2e/                   end-to-end tests (Playwright)
docs/                  the full course curricula and project specs
scripts/               discovery, share-card and design-system generators
public/                static files, including the generated discovery files
```

`src/routeTree.gen.ts` is generated: edit files in `src/routes/`, not that file.

## Content

There is no CMS. All page content lives in source:

- **Courses**: `src/lib/courses.ts` (`COURSES`). An entry there adds a card to
  `/courses`, a row on `/pricing` and a full `/courses/$slug` page. Each course also
  has a full curriculum in `docs/courses/`, and a test keeps the two in step.
- **Pages' titles and descriptions**: `src/lib/pages.ts` (`PAGES`). A route's
  `<head>`, the sitemap, the schema graph, llms.txt and the markdown mirrors all
  read from there.
- **Contact details and socials**: `CONTACT` and `SOCIALS` in
  `src/lib/contact.ts`. Header, footer and the contact page all read from there.
- **Navigation**: `NAV`, `ACADEMY_NAV` and `FOOTER_COLUMNS` in
  `src/lib/navigation.ts`.
- **Everything else**: the modules in `src/lib/` (`company.ts`, `services.ts`,
  `work.ts`, `approach.ts`, `cbt.ts`, `business.ts`, `teaching.ts`, …), and the
  short arrays at the top of a route or section file.

### Evidence: photos, logos, quotes and results

Every photo, screenshot, client logo, testimonial, team portrait and case-study
result is a slot listed in `src/lib/evidence.ts`. Until a slot has real material
it renders a labelled placeholder, so the layout is finished and only the
material is missing. Filling one is a file under `public/images/` and one line
in that file. Filled so far: the two case studies (DOMICOOP's landing page, a
Sign Me Out signing space with the signer's details blurred, and each public
website on a phone) and the Academy's pictures: the centre in Kubwa (the room, a session and the
front window) and a live virtual class, shown on the Academy page, the front
page's Academy section, About and Contact. The rest are
still placeholders. Only real material goes in, and a client is named only with
their written permission.

## Forms

Both forms post to TanStack Start server functions, which email through
[Resend](https://resend.com) (`RESEND_API_KEY`, see `.env.example`):

- **Contact** (`/contact`): `src/lib/send-enquiry.ts`, to `ENQUIRY_TO`.
- **Enrol** (`/enrol`): `src/lib/send-enrolment.ts`, to `ENROLMENT_TO`. The
  application is also saved to the staff console's database when
  `DASH_DATABASE_URL` is set (`src/lib/save-application.server.ts`).

If sending fails, neither form loses anything: the visitor gets the same message
ready to send from their own mail app or WhatsApp. Every field is validated again
on the server, against the same option lists the form renders from. Secrets are
server-only, so never give them a `VITE_` prefix.

## End-to-end tests

`bun run test:e2e` builds the site and runs Playwright in a desktop and a phone
viewport, using the installed Google Chrome. The enrolment test also needs the
staff console's local database (`docker compose up -d` in nexahub-dash), and is
skipped when it isn't running.
