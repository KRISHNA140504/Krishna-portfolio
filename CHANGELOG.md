# Changelog — Krishna Mahajan Portfolio

Date: 2025-09-04

## Overview
Implemented a modern, animated, accessible portfolio using Next.js 14 (App Router) + TypeScript, Tailwind CSS theming, next-themes for dark/light mode, Framer Motion for tasteful motion, and lucide-react icons. All site content is driven from JSON files under `/content` so edits require no code changes.

## Key Decisions
- Tech: Next.js App Router for routing/SEO, Tailwind with CSS variables for theme tokens (`--bg`, `--fg`, `--muted`, `--accent`, `--accent-contrast`), next-themes for persistence/respect system.
- UI: shadcn-inspired primitives (Button/Badge/Card) to keep footprint small; custom components for Timeline, Project, Certification.
- Motion: Page fade/translate, hero gradient shimmer, subtle 3D tilt on cards, reduced-motion aware.
- Content Model: `/content/*.json` for about, education, experience, projects, certifications, skills, social, contact.
- Forms: Formspree integration via `NEXT_PUBLIC_FORMSPREE_ID` with honeypot; fallback mailto/tel actions displayed.
- Analytics: Optional Plausible loaded only after explicit consent (privacy-friendly). Consent stored in `localStorage`.
- SEO: Per-site metadata, OG/Twitter, `robots.txt`, dynamic `sitemap.xml` (`/api/sitemap`), seed JSON-LD. Canonical base kept as TODO until deploy URL is known.

## Data Consolidation (from resumes)
- Name/Contact: "Krishna Mahajan" with emails `km8764@srmist.edu.in`, `krishna.mahajan8764@gmail.com`, phone `8082016676`.
- Education: B.Tech CSE, SRM IST (2022–2026), CGPA ~8.83/10.
- Experience: Eduonix Sales & HR Intern (Mar–May 2024), Python/Software Intern training (Jun–Jul 2025), Data/Business Intern training (2025). Impact bullets emphasize CRM usage, outreach optimization, SQL perf, KPI dashboards.
- Projects: NeuroShield, AI Disease Predictor, Data Analysis Dashboard, Student Task Manager, Sales KPIs & Playbooks with stacks and 2–3 impact bullets.
- Skills: Grouped by Languages, Frontend, Backend, Data/ML, Databases, Tools, CRM/Marketing.
- Certifications: Duke AI PM, UVA DPM, AWS ML Foundations, NPTEL Java, Coursera MySQL, 365 Careers DS Bootcamp, 100 Days of Code.
- Socials: LinkedIn and GitHub set.

## Acceptance Criteria Coverage
- Dark mode: Toggle in header/footer, persisted; initial mode respects system.
- Motion: Page transitions + micro-interactions; honors reduced motion.
- Pages: Home, About, Experience, Projects (filterable), Certifications, Contact, Resume, Uses, custom 404.
- SEO: Metadata, OG/Twitter image; `robots.txt` and `sitemap.xml` endpoints present.
- Performance: SVG assets, code-splitting by route, minimal deps. Targets achievable (pending real images/hosting).
- Tests: Playwright smoke tests for nav, theme toggle, form submit, 404.

## TODOs / Post-Deploy
- Update canonical base URL in `lib/site-meta.ts`, `public/robots.txt`, and `/api/sitemap` with the production domain or Vercel preview URL.
- Place resume PDFs into `public/resumes/` (`product.pdf`, `swe.pdf`, `da.pdf`, `ds.pdf`, `marketing.pdf`, `sales.pdf`).
- Optionally enable Formspree (`NEXT_PUBLIC_FORMSPREE_ID`) and Plausible (`NEXT_PUBLIC_PLAUSIBLE_DOMAIN`).
- Optional enhancements: dynamic per-page OG images, project “Case Study” modals, confetti on contact submit.

