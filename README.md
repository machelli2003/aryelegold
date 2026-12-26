# Aryele Gold Guesthouse

Website concept by Machellix. React, TypeScript, Vite, Tailwind CSS 4, shadcn-style components (Radix), React Router, Framer Motion, React Hook Form and Zod.

## Run it

```bash
npm install
cp .env.example .env
npm run dev            # development, http://localhost:5173
npm run build          # production build in dist/
npm run preview        # serve the production build
npm run build:preview  # the whole site in one HTML file, in dist-preview/
```

Deploy `dist/` to Vercel, Netlify or any static host. `vercel.json` already sends unknown URLs to the app.

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Public address, no trailing slash. Used for canonical URLs, Open Graph and the sitemap. |
| `VITE_SITE_LIVE` | `false` tells search engines not to index the demo. Set to `true` only after the hotel approves. |

There are no secrets. Anything starting with `VITE_` is visible in the browser, so never put a key there.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, location pin, social links, rooms, prices, facilities, menu, event types | `src/config/site.ts` |
| Pictures and alt text | `src/config/images.ts` and `src/assets/images/` |
| Page titles and descriptions | `src/config/seo.ts` |
| Colours and type | `src/index.css` |

**Facilities** start as `status: "ask"`: guests can ask about them, and the site never claims the hotel has them. Set `"confirmed"` to list one as a real facility.

**Rooms** start as `sample: true` and are labelled as samples. Set `false` once confirmed. Fill in `price` to replace "Ask for rate". A new room also needs a title in `src/config/seo.ts`.

**Menu** is a sample and says so on the page. Edit `menu` in `site.ts`, then remove the sample line in `Dining.tsx`.

**Photographs** replace the 3D illustrations file for file. Each has a full size (`name.webp`) and an 800px copy (`name-sm.webp`). Set `kind: "photo"`. Dining, food and event pictures are stock photos loaded from Unsplash: add your own file and remove the `stock` id. When all are replaced, remove the picture notes in `Footer.tsx` and `Gallery.tsx`.

## Structure

```
src/
  config/      site.ts, images.ts, seo.ts
  components/  Header, Footer, Hero, PageHero, Banner, StayBar, RoomShowcase, FacilityQuestions, WhatsAppForm, ui/
  lib/         enquiry state, WhatsApp messages, dates, SEO
  pages/       Home, Rooms, RoomDetail, Experience, Dining, Events, Gallery, About, Contact, Enquire, NotFound
```

## Why there is no server yet

Enquiries go straight to the hotel's WhatsApp, so nothing needs storing for the demo. Add Express and MongoDB when the hotel wants an enquiry log or a dashboard: post the validated form values from `submit` in `src/pages/Enquire.tsx`.

## To confirm with the hotel

- The number +233 55 086 1115 is correct and is on WhatsApp
- Exact map pin, Plus Code or GhanaPost address, and the directions on the Contact page
- Real rooms, how many of each, contents and nightly rates
- Which facilities exist, whether meals are served, and whether events are hosted
- Check-in and check-out times
- The story of the guesthouse, in the owner's words
- Photographs, logo and social media links

"Show owner notes" in the footer marks each of these on the pages themselves.
