# Arvind Varma — Full-Stack & GenAI Engineer Portfolio

A Futuristic Neo-Editorial, Swiss-Grid portfolio and interactive engineering case-study platform built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **Three.js**, and **Lucide React**.

## Architecture

```text
app/
  page.tsx                 # Editorial portfolio landing experience
  layout.tsx               # Typography, theme initialization, SEO & JSON-LD
  globals.css              # Swiss-grid tokens, dark/light themes, ticker animation
  resume/page.tsx          # Print / Save-as-PDF ATS-ready resume view
  projects/[slug]/page.tsx # Dedicated static-generated project case studies
  sitemap.ts & robots.ts   # Search engine indexing routes
components/
  layout/                  # Navbar, Footer, ThemeProvider, CustomCursor, ScrollProgress
  hero/                    # HeroSection, Three.js HeroSculpture, TechTicker
  about/                   # SnapshotSection, AboutSection
  experience/              # Interactive collapsible resume timeline
  projects/                # ProjectsSection, ArchitectureDiagram, ProjectDetailView
  gallery/                 # ProjectGallery with device frames & keyboard lightbox
  skills/                  # Filterable categorized engineering matrix
  education/               # Education timeline & Open Source NPM showcase
  contact/                 # Validated contact brief form & direct channels
data/
  profile.ts               # Personal details, headlines, snapshot metrics
  experience.ts            # Chronological work history
  projects.ts              # Case studies, architecture nodes, screenshot slots
  skills.ts                # Categorized skill matrix
  education.ts             # Academic & instruction credentials
```

## Adding Real Project Screenshots

Place your actual product screenshots in `public/images/projects/<slug>/<device>/` and assign the `src` path on the corresponding screenshot object in `data/projects.ts`:

- `public/images/projects/philblocks/desktop/dashboard.png`
- `public/images/projects/philblocks/mobile/attendance.png`
- `public/images/projects/philblocks/mobile/payments.png`
- `public/images/projects/playrz/desktop/dashboard.png`
- `public/images/projects/playrz/mobile/prediction-flow.png`
- `public/images/projects/rag-assistant/desktop/chat-ui.png`
- `public/images/projects/rag-assistant/desktop/upload-ui.png`

Until `src` is populated, `ProjectGallery` renders explicitly labeled placeholders so mockups are never misrepresented as live screenshots.

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Type Check, Lint & Production Build

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

## Deployment

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://arvindvarma.dev`) in your hosting environment (Vercel, Cloudflare, AWS, or Linux + Nginx/Caddy) so `sitemap.xml`, `robots.txt`, and Open Graph metadata resolve to your canonical domain.
