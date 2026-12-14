# Clean Front-End Architecture Specification

**Project:** ALHassan Baligh ALShami — Personal Portfolio Platform  
**Target Platform:** Next.js 16 (App Router) / React 19 / TypeScript Strict / Vercel  
**Status:** Canonical & Active

---

## 1. Architectural Philosophy & Principles

This architecture applies **Clean Architecture Principles** tailored specifically for a static, content-driven, high-performance web application. Rather than introducing ceremonial backend enterprise patterns (e.g., fake domain services, repositories, or ORM layers), the system enforces strict, single-direction dependency boundaries between:

1. **Contracts & Content (Truth):** Pure data schemas and verified facts.
2. **Section Presentation (Composition):** Pure presentational components consuming typed props.
3. **UI Primitives (Building Blocks):** Context-agnostic reusable design elements.
4. **App Shell & Routing (Integration):** Page composition, metadata injection, and platform wiring.

### Core Architecture Axioms:
- **Zero Professional Hallucination:** No fake employers, roles, projects, or metrics are ever fabricated. Absence of data is represented honestly through explicit nullable contracts and graceful fallback rendering.
- **Content Decoupled from Presentation:** Modifying verified professional history requires editing only modular files in `src/content/`. Layout and section components do not own business or biographical truth.
- **Server Components by Default:** All sections render as pure Server Components on the server/build time. Client Components (`"use client"`) are restricted strictly to browser-driven interactivity (such as the responsive mobile navigation drawer and focus management).
- **Design Tokens as Source of Truth:** Centralized CSS custom properties govern colors, typography scales, spacing, radii, and transitions. Component-specific magic numbers are prohibited.

---

## 2. Dependency Direction & Layer Boundaries

```
┌─────────────────────────────────────────────────────────┐
│              src/contracts (TypeScript Types)           │
└──────────────────────────┬──────────────────────────────┘
                           │ satisfies
┌──────────────────────────▼──────────────────────────────┐
│              src/content (Canonical Fact Data)          │
└──────────────────────────┬──────────────────────────────┘
                           │ injected into
┌──────────────────────────▼──────────────────────────────┐
│          src/app/page.tsx (Route Assembly Shell)        │
└──────────────┬───────────────────────────┬──────────────┘
               │ props                     │ props
┌──────────────▼───────────┐  ┌────────────▼──────────────┐
│  src/components/layout   │  │  src/components/sections  │
│  (Header, Footer, Nav)   │  │  (Hero, Projects, Skills) │
└──────────────┬───────────┘  └────────────┬──────────────┘
               │                           │
               │ consumes                  │ consumes
               ▼                           ▼
┌─────────────────────────────────────────────────────────┐
│        src/components/ui (Primitives: Button, Tag, etc) │
└──────────────────────────┬──────────────────────────────┘
                           │ styles via
┌──────────────────────────▼──────────────────────────────┐
│       src/styles (tokens.css, reset.css, globals.css)   │
└─────────────────────────────────────────────────────────┘
```

### Dependency Rules:
1. `src/contracts` has **zero dependencies** on React, Next.js, or DOM.
2. `src/content` depends **only** on `src/contracts`.
3. `src/components/ui` knows **nothing** about portfolio content or sections.
4. `src/components/sections` receive typed data via props adhering to `src/contracts`. They do **not** import content directly.
5. `src/app/page.tsx` acts as the composition root, importing canonical content and injecting it into sections.
6. Client Components are used only where browser state, focus management, or progressive observer behavior is unavoidable (`Header.tsx`, `CommandPalette.tsx`, `ExperienceExplorer.tsx`, `ProjectExplorer.tsx`, `BackToProjectsLink.tsx`, `CopyEmailButton.tsx`, `HeroPortraitStage.tsx`, and `Reveal.tsx`); page shells, `HeroSection`, and `Brandmark` remain pure Server Components.

---

## 3. Directory Layout & Responsibilities

```
alhassan-portfolio/
├── .github/                      # CI/CD workflows, issue/PR templates, dependabot
│   └── workflows/ci.yml          # Automated lint, typecheck, verify gates, build, E2E pipeline
├── docs/                         # Canonical documentation suite
│   ├── architecture/             # Architectural specs and ADRs
│   ├── content/                  # Content source matrix and CV parity rules
│   ├── evidence/                 # Project & credential provenance hub
│   ├── quality/                  # Test strategy, release gates, definition of done
│   ├── operations/               # Local dev, deployment, site management, rollback runbooks
│   ├── standards/                # Universal execution playbook
│   ├── REPOSITORY-ASSET-MANIFEST.md
│   ├── CONTENT-EDITING-GUIDE.md  # Step-by-step verified content editing manual
│   └── DESIGN-EXTENSION-GUIDE.md # Token extension & motion guide
├── public/                       # Static public assets
│   ├── cv/                       # 6 official PDF CV variants (EN, AR, DE × Standard/ATS)
│   └── images/                   # Structured media folders
│       ├── og-preview.png        # Social Open Graph preview image
│       └── profile/              # Headshots and portrait assets
├── src/
│   ├── app/                      # Next.js App Router root (EN default, /ar RTL, /de)
│   │   ├── layout.tsx            # Global HTML shell, fonts, theme bootstrap, Vercel telemetry
│   │   ├── page.tsx              # English homepage composition shell
│   │   ├── robots.ts             # Programmatic robots.txt route
│   │   ├── sitemap.ts            # Programmatic sitemap.xml route (69 indexable URLs)
│   │   └── globals.css           # Global reset and layout utilities
│   ├── components/
│   │   ├── capabilities/         # Interactive capabilities filter matrix
│   │   ├── experience/           # Responsive timeline / accordion explorer
│   │   ├── layout/               # Header, Footer, navigation & locale menus
│   │   ├── media/                # Portrait presentation & media stages
│   │   ├── projects/             # Filterable case-study explorer & back navigation
│   │   ├── sections/             # Server presentational sections (HeroSection, etc.)
│   │   └── ui/                   # Reusable UI primitives (CommandPalette, Reveal, etc.)
│   ├── content/                  # Single Source of Truth (EN default + ar/ + de/ + cv/)
│   │   ├── cv/                   # Immutable canonical CV model + verified MiB sizes
│   │   ├── identity.ts           # Name, title, headline, location
│   │   ├── navigation.ts         # Navigation items and destinations
│   │   ├── about.ts              # Bio narrative, pillars, Twintech education
│   │   ├── experience.ts         # Career roles, dates, bullets, technologies
│   │   ├── experienceJourneys.ts # Grouped multi-stage journey paths & hash aliases
│   │   ├── projects.ts           # 17 case studies, links, highlights, tags
│   │   ├── skills.ts             # Technical skills grouped by competency
│   │   ├── proof.ts              # Metrics and verifiable artifacts
│   │   ├── contact.ts            # Email, channels, and 6 CV download entries
│   │   ├── social.ts             # Verified external profiles (GitHub, LinkedIn, etc.)
│   │   └── siteMetadata.ts       # Canonical URLs, OG data, SEO constants
│   ├── contracts/                # Strict TypeScript interfaces defining the data model
│   │   ├── identity.ts
│   │   ├── navigation.ts
│   │   ├── about.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── proof.ts
│   │   ├── contact.ts
│   │   ├── social.ts
│   │   └── siteMetadata.ts
│   └── styles/                   # Design system tokens and styling foundations
│       ├── tokens.css            # CSS custom properties (color, space, typography)
│       └── reset.css             # Modern CSS reset and accessibility rules
├── scripts/                      # Deterministic CV, evidence, release-doc, production, & visual gates
├── tests/                        # Automated testing suite
│   └── e2e/                      # Playwright E2E and Axe accessibility tests
├── next.config.ts                # Next.js compiler settings, CSP, and HTTP security headers
└── tsconfig.json                 # TypeScript strict configuration
```

---

## 4. State Management & Hydration Architecture

- **Zero Global State Libraries:** For a static presentation portfolio, Redux, Zustand, or Jotai are unwarranted overhead.
- **Local Interactivity:** Browser state is isolated to local React hooks (`useState`, `useEffect`, `useSyncExternalStore`) and session/URL filter parameters inside Client Components.
- **Static Prerendering & Image Optimization:** All portfolio pages prerender statically at build time via Next.js App Router (`○` / `●`) and deploy on Vercel's Edge Network with `sharp`-backed Next.js image optimization.

---

## 5. Extensibility Roadmap

The system is engineered to absorb future expansion without architectural demolition:

1. **Project Detail Pages (`/projects/[slug]`):**  
   Add `slug` to `ProjectItem` contract, convert `src/content/projects.ts` to expose slug lookups, and add `src/app/projects/[slug]/page.tsx` with `generateStaticParams`.
2. **Technical Blog (`/blog`):**  
   Mount an MDX or local markdown pipeline under `src/content/posts/` without altering portfolio sections.
3. **Multilingual / RTL Support:**  
   Tokens and layout utilize CSS Logical Properties (`margin-inline`, `padding-block`, `inset-inline`). The content layer can be keyed by locale (`src/content/en/`, `src/content/ar/`) with zero UI primitive restructuring.
4. **Headless CMS Migration:**  
   The `contracts/` layer defines the exact payload interface. Replacing `src/content/*.ts` with API calls (`fetchFromCMS()`) matching the same contracts leaves all section components completely untouched.
