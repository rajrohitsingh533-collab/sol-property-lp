# SOL Levante — Premium Real Estate Landing Page

A production-ready Next.js 14 landing page for **SOL Levante** by SOL Properties — a wellness community in Jumeirah Village Triangle, Dubai. Built with the App Router, TypeScript, Tailwind CSS, and Framer Motion–style scroll reveals.

> Reference: [online.solproperties.ae/sol-levante](https://online.solproperties.ae/sol-levante/)

---

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (installed via npm — no CDN)
- **next/font** for Inter + Cormorant Garamond
- **next/image** for optimized, lazy-loaded images
- **Framer Motion** dep installed; lightweight CSS + IntersectionObserver reveals used for performance
- Vercel-ready deployment

---

## Features

- Sticky, scroll-aware **navbar** (logo + anchor links: About, Residences, Amenities, Contact)
- **Hero** with large display heading, primary CTA, and short enquiry form
- **About / overview** section with image gallery
- **Residences** unit-type cards with "Download Floorplan" links
- **Amenities** grid (12 amenities, inline SVG icons)
- **Location** section with embedded map + travel times
- **Payment Plan** table — exact milestones & percentages from the reference
- **Contact / enquiry** section near footer (Name, Phone, Email, Message + client-side validation)
- **Footer** with brand, quick links, contact, legal
- **Popup enquiry modal** — opens on CTA click; auto-opens once after **~20s**; closeable; **does not reappear** after closing (sessionStorage)
- **Sticky mobile "Enquire Now"** button (appears after scroll, mobile only)
- All forms `POST /api/lead` (placeholder route — replace with your CRM) and redirect to `/thank-you`
- **/thank-you** confirmation page
- Smooth anchor scrolling + subtle fade-in-on-scroll animations
- SEO meta, Open Graph, Twitter cards, sitemap, robots
- Fully responsive, mobile + desktop

---

## Project structure

```
.
├── app/
│   ├── api/lead/route.ts        # POST endpoint — replace with your CRM webhook
│   ├── thank-you/page.tsx       # Confirmation page
│   ├── globals.css              # Tailwind + base styles
│   ├── layout.tsx               # Root layout, fonts, SEO
│   ├── page.tsx                 # Home (composes all sections)
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── About.tsx
│   ├── Amenities.tsx
│   ├── ContactSection.tsx       # Footer lead-capture form
│   ├── EnquiryModalProvider.tsx # Popup modal + 20s auto-open + session memory
│   ├── Footer.tsx
│   ├── Hero.tsx                 # Hero + short enquiry form
│   ├── Location.tsx
│   ├── Navbar.tsx               # Sticky navbar
│   ├── PaymentPlan.tsx
│   ├── Residences.tsx
│   ├── Reveal.tsx               # IntersectionObserver fade-in wrapper
│   └── StickyMobileCta.tsx      # Bottom-fixed mobile CTA
├── lib/
│   ├── content.ts               # All copy in one place
│   └── submitLead.ts            # Shared fetch wrapper
├── public/images/               # Local copies of all originals
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Quick start

```bash
# install
npm install

# develop
npm run dev          # http://localhost:3000

# production build
npm run build
npm run start
```

Node 18.17+ required.

---

## Wiring your real lead endpoint

The placeholder API is at **`app/api/lead/route.ts`**. It currently logs to the server console and returns `{ ok: true }`. Replace its body with a call to your CRM, email provider, or webhook. The forms POST JSON in this shape:

```json
{
  "name": "Jane Doe",
  "phone": "+971 50 123 4567",
  "email": "jane@example.com",
  "message": "Optional",
  "source": "hero-quick-form | popup-modal | footer-contact"
}
```

You can also replace the entire route with a fetch to an external URL (e.g., HubSpot, Salesforce, Make.com, n8n, your own API). All three forms call the same `submitLead()` helper in `lib/submitLead.ts`.

---

## Deploy to Vercel

1. Push the project to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
3. Framework preset will auto-detect **Next.js**. No env vars are required for the demo route. If you wire a real CRM, add its secrets in **Project → Settings → Environment Variables**.
4. Click **Deploy**.

Optional CLI flow:

```bash
npm i -g vercel
vercel        # first run links the project
vercel --prod
```

---

## Design tokens

| Token            | Value      |
|------------------|------------|
| Accent (gold)    | `#c9a875`  |
| Background       | `#f8f6f2`  |
| Text (charcoal)  | `#2a2a2a`  |
| Body font        | Inter      |
| Display font     | Cormorant Garamond |

Edit `tailwind.config.ts` or `lib/content.ts` to change tokens or copy.

---

## Notes

- The Payment Plan percentages and milestones match the reference page exactly: 10% / 10% / 7.5% × 4 / 50% on handover (Q3 2028).
- Images in `public/images/` are local copies of the originals from the reference site, optimized through `next/image`.
- The popup uses `sessionStorage` — closing it persists only for the current tab session.
- For an instant CRM swap, point `submitLead.ts` at your endpoint instead of `/api/lead`.
