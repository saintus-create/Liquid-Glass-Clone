# AstroDeck

## Overview

AstroDeck is an open-source component library and starter kit for building Astro.js websites. It provides 15+ pre-built, production-ready section components (heroes, CTAs, pricing tables, testimonials, etc.) for launching landing pages, SaaS websites, and marketing sites. The project is designed to be AI-friendly, following the AGENTS.md standard for guiding AI coding assistants. It includes a blog system with content collections, multiple layout templates, dark mode support, and shadcn/ui component integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **Astro 5.x/6.x** as the core framework using file-based routing (`src/pages/`)
- Static site generation with Astro's zero-JS-by-default approach for optimal performance
- **React 18** integrated via `@astrojs/react` for interactive UI components (forms, sidebars, tooltips)
- **TypeScript** with strict mode enabled throughout; path alias `@/*` maps to `./src/*`

### Styling System
- **Tailwind CSS v4** with the Vite plugin (`@tailwindcss/vite`) — note: this is Tailwind v4 which uses CSS-based configuration, not the traditional `tailwind.config.ts` (that file exists but may be legacy)
- **OKLCH color format** for all design tokens defined in `src/styles/globals.css`
- CSS custom properties for theming with `:root` (light) and `.dark` (dark mode) variants
- Dark mode via class-based toggling (`darkMode: ["class"]`)
- **Geist** and **Geist Mono** custom fonts loaded via `@font-face`
- `@tailwindcss/typography` plugin for prose styling

### Component Architecture
- **Section components** in `src/components/sections/` — full page sections (Hero, CTA, Features, Pricing, FAQ, etc.)
- **UI components** in `src/components/ui/` — shadcn/ui pattern using Radix UI primitives + class-variance-authority (CVA) for variants
- Utility function `cn()` in `src/lib/utils.ts` combining `clsx` and `tailwind-merge`
- Components use CSS variables exclusively — no hardcoded colors

### Layout System
Four layout templates available:
- `BaseLayout` — standard pages
- `FullWidthLayout` — edge-to-edge content
- `MinimalLayout` — stripped-down pages
- `AuthLayout` — login/signup pages

### Content Management
- **Astro Content Layer API** (modern, v6-compatible) configured in `src/content.config.ts`
- Blog collection using `glob` loader reading Markdown files from `src/content/blog/`
- Schema validation with Zod (title, description, pubDate, author, image, tags)
- RSS feed generation via `@astrojs/rss` at `/rss.xml`
- Sitemap generation via `@astrojs/sitemap`

### Build & Dev
- Dev server runs on **port 5000** bound to `0.0.0.0` (configured for Replit compatibility)
- Build command: `astro build` (static output)
- ESLint with astro and typescript-eslint plugins
- Prettier with astro plugin for formatting
- A `script/build.ts` exists with esbuild/vite build logic (appears to be scaffolding for a potential server component, not currently active in the Astro workflow)

### AI Development Support
- `AGENTS.md` serves as the single source of truth for AI assistants
- `PROJECT.md` allows project-specific overrides (highest priority)
- `.claude/` directory contains agent configs, commands (audit, new-page, new-section, theme), and skills
- Priority hierarchy: PROJECT.md > AGENTS.md > README.md

### Key Conventions
- Always use `@/` import alias, never relative paths
- Use CSS variables for colors, never hardcoded Tailwind color classes
- All components should define TypeScript Props interfaces
- Mobile-first responsive design
- Both light and dark mode must work

## External Dependencies

### Core Dependencies
- **Astro 5.x** — static site generator
- **React 18** + **ReactDOM** — interactive component islands
- **Tailwind CSS 4** — utility-first CSS framework
- **Radix UI** — accessible headless primitives (label, separator, slot, tooltip)
- **class-variance-authority** — component variant management
- **clsx** + **tailwind-merge** — conditional class composition
- **lucide-react** — icon library

### Astro Integrations
- `@astrojs/react` — React component support
- `@astrojs/rss` — RSS feed generation
- `@astrojs/sitemap` — automatic sitemap

### Analytics & Deployment
- `@vercel/analytics` — Vercel analytics integration
- Primary deployment target is Vercel (also supports Netlify, Cloudflare Pages)

### Dev Tooling
- **TypeScript 5.x** — type checking
- **ESLint 9** with `eslint-plugin-astro` and `typescript-eslint`
- **Prettier** with `prettier-plugin-astro`
- **tailwindcss-animate** — animation utilities

### Other
- `liquid-glass-react` — visual effect library (loaded from GitHub)
- No database — purely static site with Markdown content
- No authentication system — the auth layout and login form are demo/template components