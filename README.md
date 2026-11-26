# Ankit Deshpande — Portfolio

A one-page Next.js portfolio for Ankit Deshpande, built around a glassy light/dark interface, an orange accent, marker tiles, and evidence-backed case studies. The visual direction is inspired by [dilum.dev](https://dilum.dev/), with original content, eleven real projects, a coming-soon card, and a responsive single-page flow.

**Canonical site:** https://ankitdeshpande.vercel.app  
**Source:** https://github.com/AnkitDeshpande/AnkitDeshpande.github.io

---

## What is included

- Single-page home route `/` with sticky pill navigation, hero, work, about, stack, and contact sections
- Eleven real project case study routes under `/projects/[slug]`
- Deep-link pages at `/about` and `/projects`
- Light/dark theme with a no-flash inline theme script
- Responsive mobile dock and desktop header navigation
- Accessible contact form with labels, validation, and `role="status"` feedback
- Live GitHub and LeetCode figures through a cached `/api/stats` endpoint with skeletons and retry
- SEO metadata, Open Graph image, robots, and sitemap
- Privacy policy and terms of service pages
- Downloadable resume PDF at `/Ankit-Deshpande-Resume.pdf`

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript 7 |
| Styling | Tailwind CSS v4 + custom CSS design system |
| Motion | CSS keyframes and transitions |
| Fonts | DM Sans, JetBrains Mono via `next/font/google` |
| Email | Resend (optional, enabled with environment variables) |
| Validation | Zod |
| Deployment | Vercel |

---

## Getting started

```bash
bun install
bun run build
```

To start the local dev server yourself:

```bash
bun run dev
```

The app runs on `http://localhost:3000`.

---

## Environment variables

Copy these into Vercel project settings or a local `.env.local` file:

```bash
NEXT_PUBLIC_SITE_URL=https://ankitdeshpande.vercel.app
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL="Portfolio <verified@yourdomain.com>"
CONTACT_TO_EMAIL=ankitdeshpande1998@gmail.com
```

`RESEND_API_KEY` is required for live contact delivery but not for the build. Without it, `/api/contact` validates input and returns a clear service-unavailable response so the visitor can use the email link instead. With it, messages are delivered through Resend. The `from` address must be verified in Resend for production delivery. The endpoint also applies basic honeypot and per-IP throttling.

---

## Project structure

```text
app/
├── api/contact/route.ts       # Validated contact endpoint
├── projects/[slug]/page.tsx   # Eleven generated case study pages
├── about/, projects/          # Deep-link pages
├── privacy/, terms/           # Legal pages
├── globals.css                # Reference-derived design system
├── layout.tsx                 # Metadata, fonts, header, footer
└── page.tsx                   # One-page portfolio

components/                    # Header, sections, cards, forms, icons
lib/                           # Site config, projects, skills, experience
public/images/                 # Profile photos and project hero images
```

---

## Professional links

- GitHub: https://github.com/AnkitDeshpande
- LinkedIn: https://www.linkedin.com/in/ankit-deshpande/
- LeetCode: https://leetcode.com/u/Ankitdeshpande/
- YouTube: https://www.youtube.com/@ankitdeshpande
- Email: ankitdeshpande1998@gmail.com

A square profile photo suitable for GitHub and LinkedIn is available at `public/images/profile/ankit-avatar.jpg`.

All external links open in a new tab with `noopener noreferrer`.
