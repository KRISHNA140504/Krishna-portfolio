# Krishna Mahajan — Portfolio

Modern, animated, accessible portfolio built with Next.js (App Router) + TypeScript, Tailwind CSS, and Framer Motion. Content is editable via JSON in `/content`.

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with CSS variables for theming
- Framer Motion animations, NProgress route bar, lucide-react icons
- next-themes for light/dark mode (respects prefers-color-scheme)
- Privacy-friendly analytics (Plausible) behind a consent banner
- Contact via Formspree (no server required)

## Getting Started
1. Install deps: `npm install`
2. Run dev server: `npm run dev`
3. Open http://localhost:3000

## Content Editing (no code)
Update JSON files in `/content`:
- `about.json`: name, role, bio, headshot
- `education.json`: institution, degree, years, cgpa
- `experience.json`: timeline items
- `projects.json`: list with stack, bullets, links
- `certifications.json`: issuer, title, year, url
- `skills.json`: grouped chips
- `social.json`: LinkedIn, GitHub (replace TODOs)
- `contact.json`: emails, phone

Place role PDFs into `/public/resumes` as:
`product.pdf`, `swe.pdf`, `da.pdf`, `ds.pdf`, `marketing.pdf`, `sales.pdf`.

## Env Vars
Create `.env.local`:
```
NEXT_PUBLIC_FORMSPREE_ID=your_form_id   # optional
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com   # optional
```

## Deployment (Vercel)
- Push to GitHub and import on Vercel
- Framework: Next.js; Build: `npm run build`
- Set env vars as needed
- Preview URL will populate OG/SEO canonical when updated in `lib/site-meta.ts`

## Tests
- Playwright smoke tests: `npm run test`

## Accessibility & Performance
- Keyboard navigable header, skip-to-content, focus rings
- Reduced motion support
- Images optimized via next/image-ready layout
- Targets: Lighthouse ≥95 across categories

## License
Personal portfolio; content © Krishna Mahajan.

