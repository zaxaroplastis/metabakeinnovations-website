# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

MetaBake Innovations — a professional marketing website for a food innovation startup focused on upcycling bakery surplus into premium dessert experiences. Built with TanStack Start and deployed on Netlify. Single-page design with anchor-linked sections.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
├── public/
│   ├── favicon.ico
│   └── placeholder.png
├── src/
│   ├── data/
│   │   └── products.ts        # (unused legacy file from template)
│   ├── routes/
│   │   ├── __root.tsx         # HTML shell, meta tags, Google Fonts
│   │   └── index.tsx          # Full homepage — all sections as components
│   └── styles.css             # Tailwind import + custom utility classes
├── AGENTS.md
├── README.md
├── netlify.toml
├── package.json
└── vite.config.ts
```

## Key Architecture Decisions

- **Single route**: All homepage sections live in `src/routes/index.tsx` as co-located function components. No sub-routes needed for a marketing site.
- **Anchor navigation**: Sections use `id` attributes and `href="#section-id"` — no client-side router navigation between sections.
- **Image placeholders**: Every image area is a styled `<div>` with a camera SVG. To replace: swap with `<img src="/your-image.jpg" />` and put assets in `/public/`.
- **Brand colors**: Primary orange `#F28C28` applied via inline `style` props and Tailwind arbitrary values (`text-[#F28C28]`, `border-[#F28C28]`).
- **Tailwind v4**: `@import "tailwindcss" source("../")` in `styles.css` — no `tailwind.config.js`.

## Custom CSS Classes (styles.css)

| Class | Purpose |
|-------|---------|
| `.btn-primary` | Orange filled CTA button |
| `.btn-outline` | White bordered CTA button |
| `.accent-line` | Orange gradient horizontal rule |
| `.section-tag` | Small all-caps orange label above headings |
| `.grain` | Adds SVG noise texture via `::before` |

## Homepage Sections (in order)

1. `<Navbar />` — Fixed top nav with anchor links
2. `<HeroSection />` — Full-screen hero with headline + CTAs
3. `<AboutSection />` — Company mission + stats grid
4. `<ProductsSection />` — 5 product cards (My Way Platform)
5. `<TechnologySection />` — 5 tech pillars
6. `<InvestorsSection />` — Partner opportunity cards + CTA
7. `<ContactSection />` — Email contact
8. `<Footer />` — Logo + nav links

## Data Arrays (in index.tsx)

- `products[]` — My Way Platform product definitions (name, description, emoji)
- `technologies[]` — Tech pillar definitions (title, description, icon)

## Conventions

- Components: PascalCase function components
- No external state management — static content
- TypeScript strict mode; `@/` path alias for `src/`

## Environment Variables

None required for the base marketing site.

## Directory Structure

```
├── public
│   ├── favicon.ico
│   ├── logo.png
│   ├── tanstack-circle-logo.png
│   └── tanstack-word-logo-white.svg  # TanStack wordmark logo (white) used in header/nav.
├── src
│   ├── components
│   │   ├── Header.tsx  # Header.
│   │   ├── HeaderNav.tsx  # Navigation sidebar template: mobile menu, Home link, add-on routes; EJS-driven for dynamic route generation.
│   │   ├── ProductAIAssistant.tsx  # AI marketing assistant.
│   │   └── ProductRecommendation.tsx  # Product recommendation card.
│   ├── data
│   │   └── products.ts  # Product catalog data template.
│   ├── lib
│   │   ├── product-ai-hook.ts  # useProductChat hook.
│   │   └── product-tools.ts  # AI tools: getProducts, recommendProduct.
│   ├── routes
│   │   ├── products
│   │   │   └── $productId.tsx  # Product detail page with recommendation.
│   │   ├── __root.tsx  # Root layout: Header, styles.
│   │   ├── api.product-chat.ts  # POST handler for product AI chat.
│   │   └── index.tsx  # Marketing home with ProductAIAssistant.
│   ├── store
│   │   └── product-assistant.ts  # Zustand store for assistant state.
│   ├── router.tsx  # TanStack Router setup: creates router from generated routeTree with scroll restoration.
│   └── styles.css  # Global styles.
├── .gitignore  # Template for .gitignore: node_modules, dist, .env, .netlify, .tanstack, etc.
├── AGENTS.md  # This document provides an overview of the project structure for developers and AI agents working on this codebase.
├── netlify.toml  # Netlify deployment config: build command (vite build), publish directory (dist/client), and dev server settings (port 8888, target 3000).
├── package.json  # Project manifest with TanStack Start, React 19, Vite 7, Tailwind CSS 4, and Netlify plugin dependencies; defines dev and build scripts.
├── pnpm-lock.yaml
├── tsconfig.json  # TypeScript config: ES2022 target, strict mode, @/* path alias for src/*, bundler module resolution.
└── vite.config.ts  # Vite config template: TanStack Start, React, Tailwind, Netlify plugin, and optional add-on integrations; processed by EJS.
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `api.*.ts` - Server API endpoints (e.g., `api.resume-chat.ts` → `/api/resume-chat`)

### Component Architecture

**UI Primitives** (`src/components/ui/`):
- Radix UI-based, Tailwind-styled
- Card, Badge, Checkbox, Separator, HoverCard

**Feature Components** (`src/components/`):
- Header, HeaderNav, ResumeAssistant

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs and education frontmatter |
| `styles.css` | Tailwind imports + CSS custom properties (oklch colors) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- `cn()` helper for conditional class merging
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation
- Type-only imports with `type` keyword

### State Management
- React hooks for local state
- Zustand if you need it for global state
### Marketing Site with AI Assistant

Marketing site with TanStack AI chat assistant. No Stripe checkout.

**AI tools available:**
- `getProducts` - Get all products from catalog
- `recommendProduct` - Display product recommendation card (MUST use for recommendations)

**Components:** ProductAIAssistant, ProductRecommendation

**Dependencies:** @tanstack/ai, streamdown

## Environment Variables

For AI: ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY, or OLLAMA_BASE_URL (same as ai add-on).

## Application Name

This starter uses "Application Name" as a placeholder throughout the UI and metadata. Replace it with the user's desired application name in the following locations:

### UI Components
- `src/components/Header.tsx` — app name displayed in the header
- `src/components/HeaderNav.tsx` — app name in the mobile navigation header

### SEO Metadata
- `src/routes/__root.tsx` — the `title` field in the `head()` configuration

Search for all occurrences of "Application Name" in the `src/` directory and replace with the user's application name.
