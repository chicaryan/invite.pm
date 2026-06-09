# Ryan Jr. A. Chica — Portfolio Website

> Ethical Hacking Educator & AI Systems Architect · Resource Speaker

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build && npm start
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| UI Components | shadcn/ui (manual, no CLI needed) |
| Animations | GSAP 3 · ScrollTrigger · ScrollSmoother · useGSAP |
| Icons | lucide-react |

---

## Project Structure

```
├── app/
│   ├── globals.css          # CSS vars, Tailwind directives, utility classes
│   ├── layout.tsx           # Root layout with metadata + SEO
│   └── page.tsx             # Main page — assembles all sections
│
├── components/
│   ├── SmoothScrollWrapper  # GSAP ScrollSmoother wrapper (client component)
│   ├── ui/                  # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── tabs.tsx
│   │   └── dialog.tsx
│   └── sections/            # Page sections
│       ├── Navbar.tsx        # Sticky nav with GSAP shrink-on-scroll
│       ├── Hero.tsx          # Full-viewport hero + GSAP parallax + particles
│       ├── About.tsx         # Bio + animated stat counters
│       ├── Journey.tsx       # Professional timeline cards
│       ├── Skills.tsx        # Tabs + animated skill bars
│       ├── Teachings.tsx     # Course/offering cards
│       ├── Certifications.tsx# Cert badge cards
│       ├── Projects.tsx      # Portfolio project cards
│       ├── SecurityResources # OWASP defense rules
│       ├── Contact.tsx       # Speaker booking form
│       ├── Footer.tsx        # Footer with links
│       └── FloatingCTA.tsx   # Sticky "Book Speaker" button
│
├── lib/utils.ts             # cn() helper (clsx + tailwind-merge)
├── tailwind.config.ts       # Custom cyber color palette + animations
├── next.config.ts           # Security headers (Helmet-equivalent)
└── components.json          # shadcn/ui config
```

---

## GSAP Implementation Notes

### Plugin Registration
All GSAP plugins are registered at the **module level** inside each component file that uses them:
```ts
gsap.registerPlugin(ScrollTrigger);
```
`SmoothScrollWrapper` registers `ScrollTrigger`, `ScrollSmoother`, and `useGSAP` globally.

### ScrollSmoother
- Requires `#smooth-wrapper` and `#smooth-content` IDs (set in `globals.css`)
- Falls back gracefully to native scroll if ScrollSmoother is unavailable
- **Note:** ScrollSmoother requires a [GSAP Club GreenSock](https://gsap.com/pricing/) license for production use. The free GSAP license covers ScrollTrigger + all other effects fully.

### Free Alternative (No License Needed)
To remove ScrollSmoother and use only free GSAP:
1. Delete `components/SmoothScrollWrapper.tsx`
2. In `app/page.tsx`, remove the `<SmoothScrollWrapper>` wrapper — keep all children
3. All ScrollTrigger animations continue working perfectly on native scroll

### Key Animation Patterns Used

| Section | GSAP Effect |
|---|---|
| Hero | Entrance timeline · Parallax grid · Fade-on-scroll · Floating indicator |
| Navbar | ScrollTrigger `toggleActions` shrink |
| About | Slide-in from sides · Counter `gsap.to()` |
| Journey | Stagger reveal · Timeline line `scaleX` draw |
| Skills | Tab-switch bar `scaleX` reveals (staggered) |
| Teachings | Stagger `y` reveal |
| Certifications | `back.out` stagger scale-in |
| Projects | Stagger `y` reveal |
| Security | Stagger `x` slide-in |
| Contact | Dual panel `y` reveal |
| FloatingCTA | Scroll-aware opacity/y toggle |

---

## Color Palette

```
Background  #030712   (cyber-dark)
Card BG     #0d1117
Cyber Blue  #00f5ff   (primary accent)
Electric    #a855f7   (purple accent)
Neon Green  #00ff88   (green accent)
Text        #f8fafc / #94a3b8
```

---

## Security Headers

`next.config.ts` applies these headers to all routes:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-XSS-Protection: 1; mode=block`
- `Content-Security-Policy` (restrictive default)

---

## Customization Checklist

- [ ] Replace `ryanchica@example.com` with real email in `Contact.tsx`
- [ ] Replace `+63 XXX XXX XXXX` with real phone in `Contact.tsx`
- [ ] Add real photo — replace the `<User>` icon placeholder in `About.tsx`
- [ ] Update GitHub/Demo links in `Projects.tsx`
- [ ] Wire `Contact.tsx` form `handleSubmit` to an API route or `mailto:` href
- [ ] Add real cert images/links in `Certifications.tsx`
- [ ] Upgrade GSAP to Club GreenSock to unlock ScrollSmoother in production

---

## Adding More shadcn/ui Components

```bash
npx shadcn@latest add accordion
npx shadcn@latest add tooltip
npx shadcn@latest add sheet
# etc.
```

---

## Performance Notes

- All section components are client components (`"use client"`) only where GSAP is needed
- `Particles` component uses CSS `animation-delay` randomization — no JS loop
- `ScrollTrigger` uses passive scroll listeners internally
- Images should be added via Next.js `<Image>` component for automatic optimization
