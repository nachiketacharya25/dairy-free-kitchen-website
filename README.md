# The Dairy-Free Kitchen — website

The website for The Dairy-Free Kitchen, a vegan restaurant in Fatehgunj, Vadodara. It has a full menu with prices, ingredients, allergens and dietary tags, a photo gallery, and ordering through a pre-filled WhatsApp message.

It's built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4, with GSAP, Motion and Three.js for animation. All content lives in plain TypeScript files, and tests check the menu against the restaurant's printed menu card.

## Run it

```bash
pnpm install
cp .env.example .env.local   # fill in what you have; everything is optional locally
pnpm dev                     # http://localhost:3000
```

You need Node.js 20.9 or newer and pnpm. Run the commands above from the `dfk-website` folder, then open http://localhost:3000 in your browser. The dev server reloads automatically when you save a file. Stop it with `Ctrl+C`. The `.env.local` file is optional for local work; leave any values you don't have blank and the site still runs.

| Command | What it does |
|---|---|
| `pnpm build && pnpm start` | Production build and server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript type check |
| `pnpm test` | Checks the menu data against the printed menu card, the WhatsApp message builder and contact validation |
| `pnpm images` | Rebuilds `public/images` from `assets-src/` (see below) |

Deploy to Vercel or any Node host. Set `NEXT_PUBLIC_SITE_URL` to the real domain before building.

## Where content lives

All business content is plain TypeScript in `src/content/`. Nothing is hard-coded in components.

| File | What's in it |
|---|---|
| `site.ts` | Name, address, phone, WhatsApp, links, FSSAI number, ordering channels, and placeholders for unconfirmed details (`hours`, `email`, `geo`, legal entity, grievance officer). |
| `menu.ts` | Every dish: price, description, image, ingredients, allergens, dietary tags, availability, featured, pre-order and seasonal flags. |
| `images.ts` | Photo paths, sizes and alt text. |
| `gallery.ts` | Gallery photos and their categories. |
| `about.ts` | Story and founders. Empty until the restaurant provides them; those sections stay hidden until then. |

### Rules

- **Never fill a field with a guess.** Unknown values are `null`, and the UI shows "Not yet confirmed — please ask us" or a `[To be confirmed]` marker on policy pages.
- **To change a price**, edit `menu.ts` and the `PRINTED` table in `src/site.test.ts`. The test fails if the two disagree.
- **To mark a dish unavailable**, set `available: false`. The card greys out and its add button is disabled.
- **To add opening hours**, set `site.hours`. They appear on the contact, order and home pages automatically. They are deliberately left out of the structured data until confirmed.

## Images

The photos are the restaurant's own Instagram and WhatsApp posts, stored in `assets-src/` and converted from HEIC. `scripts/process-images.mjs` does two things:

- crops away the Instagram interface;
- removes the mute icon and carousel-counter overlays by blending in the surrounding background.

The source screenshots are only about 740px wide. Ask the restaurant for the original high-resolution photos and drop them into `public/images/` with the same file names.

The logo (`public/images/logo.png`) is cropped from the printed menu card, so a vector original should replace it.

Dishes without a photo show a typographic tile. Stock photography is never used.

## Ordering

The confirmed ordering channels are **Zomato**, **WhatsApp** and **phone**. They are configured in `site.ordering`.

The on-site "order list" (cart) is stored only in the visitor's browser. It produces a pre-filled WhatsApp message. No payment and no fake checkout.

Direct ordering later follows this flow:

> menu → cart → customer details → delivery or pickup → address → summary → payment (Razorpay) → confirmation → tracking

`prisma/schema.prisma` already models it: orders with status `NEW → … → COMPLETED/CANCELLED`, idempotency keys against duplicate submissions, money in paise, and payment-provider references only (no card data ever).

To build it:

1. Install `prisma@6` and `@prisma/client@6`, and set `DATABASE_URL`.
2. Run `prisma migrate dev` and seed from `src/content/menu.ts`.
3. Swap the content imports for database queries.
4. Build the admin behind authentication: hashed passwords, rate-limited login, no default account.

## Analytics and cookies

With no `NEXT_PUBLIC_GA_ID`, the site uses only necessary storage and shows no cookie banner.

With it set:

- the consent banner appears (Accept all / Reject non-essential / Manage);
- GA loads only after the visitor opts in;
- withdrawing consent removes the `_ga` cookies.

Events tracked: `menu_view`, `item_view`, `add_to_cart`, `order_click`, `whatsapp_click`, `phone_click` and `directions_click`. Personal data is never included.

## Contact form

The form needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and a verified `CONTACT_FROM_EMAIL`. Without them, the form is replaced by a WhatsApp button.

It has three spam protections: a honeypot field, a minimum fill time, and a per-IP rate limit. The rate limit is held in memory per server instance, so move it to Redis if spam gets through.

## Motion and 3D

Each library has one job:

| Library | Job |
|---|---|
| GSAP (ScrollTrigger, SplitText) | Headline reveals, scroll reveals, the pinned signature-dish row, parallax |
| Motion | 3D tilt cards (Aceternity-style), animated menu tabs, cart and lightbox transitions |
| anime.js | The botanical sprig line drawing, quick-action icon entrance |
| Three.js | The hero photo shader (pointer lens, tilt, sheen, grain) and the curved 3D photo ring |

Safeguards:

- The WebGL scenes load only on large screens with a fine pointer, and only while visible.
- The plain `<Image>` is always rendered underneath, so it remains the LCP element and the fallback.
- `prefers-reduced-motion` switches every effect off.

## Still to be supplied by the restaurant

- Opening hours
- Email address
- Registered legal entity name
- Grievance officer
- Policy values marked `[To be confirmed]`:
  - payment methods
  - cancellation windows
  - refund timelines
  - delivery areas and charges
  - whether prices include GST
  - data retention periods
- Allergen cross-contact handling
- Founder story
- High-resolution photos and the vector logo
- Genuine reviews, if they want them shown (the schema has a `Review` model; none are displayed now)
