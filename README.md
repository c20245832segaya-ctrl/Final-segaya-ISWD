# Iloilo Heritage Guide (HER-12)

A responsive cultural guide to Iloilo City, Philippines, featuring local landmarks, heritage churches, festivals, and a contact form for sharing stories.

## Project links

- **Live website:** [final-segaya-iswd.vercel.app](https://final-segaya-iswd.vercel.app)
- **GitHub repository:** [c20245832segaya-ctrl/Final-segaya-ISWD](https://github.com/c20245832segaya-ctrl/Final-segaya-ISWD)
- **Phase 3 implementation commit:** [Phase 3: GSAP Motion & QA](https://github.com/c20245832segaya-ctrl/Final-segaya-ISWD/commit/27bc47fb8dd0cf2f25f98177c888d8d108f280b3)

## Site pages

| Route | Description |
| --- | --- |
| `/` | Introduction and featured landmarks and festivals |
| `/places` | Iloilo City heritage places |
| `/festivals` | Dinagyang Festival, Paraw Regatta, Jaro Fiesta, and Molo Fiesta |
| `/about` | Background and purpose of the guide |
| `/contact` | Contact form for sharing an Iloilo story |

## Features

- Responsive navigation and layouts for desktop and mobile
- Light and dark themes with the visitor's preference saved in the browser
- GSAP entrance and scroll-reveal animations, with reduced-motion support
- Festival and landmark cards with descriptive image text
- Server-side contact form delivery through Resend

## Technology

- [Astro](https://astro.build/) with the Vercel adapter
- [Tailwind CSS 4](https://tailwindcss.com/) through the Vite plugin
- [GSAP](https://gsap.com/) and ScrollTrigger
- [Resend](https://resend.com/) for contact form email delivery

## Run locally

Requirements: Node.js `>=22.23.4` and npm.

```sh
npm ci
npm run dev
```

The development server is available at `http://localhost:4321`.

To configure contact form delivery, copy `.env.example` to `.env` and replace its placeholder values:

```sh
# Windows PowerShell
Copy-Item .env.example .env

# macOS, Linux, or Git Bash
cp .env.example .env
```

Set these server-side values in `.env` for local work and in the Vercel project settings for production:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Secret API key used to send contact form email through Resend |
| `CONTACT_TO_EMAIL` | Email address that receives contact form messages |

The values in `.env.example` are placeholders. Keep real credentials in `.env` or Vercel's environment settings; never commit them.

## Useful commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Deployment

The production site is deployed on Vercel from the GitHub repository's `main` branch. Vercel reports a successful deployment for the latest verified commit.

## Live verification

Verified against the live Vercel site on 2026-12-11:

- All five site routes returned HTTP 200.
- Light/dark theme selection persisted across navigation and a page reload.
- With reduced motion enabled, reveal content remained visible.
- At a 390 x 844 mobile viewport, every route had no horizontal overflow and the mobile navigation opened successfully.
- No browser page errors or failed same-origin requests were observed during these checks.
