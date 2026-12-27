# Walaa Beauty Corner: Salon Website

[![CI](https://github.com/lianajomaa/walaa-beauty-corner/actions/workflows/ci.yml/badge.svg)](https://github.com/lianajomaa/walaa-beauty-corner/actions/workflows/ci.yml)

Marketing website for **Walaa Beauty Corner**, a nails, lashes and makeup studio in Bitar Center, Tyre, Lebanon. It was delivered as a client project.

**Live site:** https://walaa-beauty-corner.vercel.app

## Overview

The salon takes almost all of its bookings through WhatsApp and Instagram, so the site is built around one goal: getting a visitor from "what do they offer?" to a booking message in as few taps as possible, on a phone.

## Features

- **Five pages** (Home, Services, Gallery, About, Visit) plus a custom 404, with React Router
- **WhatsApp booking:** every "Book" button and a floating WhatsApp button open a chat with a pre-filled appointment message
- **Content as data:** services, prices, FAQ and contact details live in `src/data/`, so updating the menu means editing one file, not the components
- **FAQ with structured data:** the FAQ outputs schema.org `FAQPage` JSON-LD so search engines can show the answers directly
- **Fast on mobile:** a build-time image pipeline (`scripts/optimize-images.mjs`, Sharp) resizes and compresses every photo for its display width
- **Tested:** component tests with Vitest and React Testing Library (header navigation, hero, FAQ and its structured data, app routes)
- Scroll-reveal animations, a marquee and a custom cursor that respect reduced-motion settings

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | React 19, React Router 7 |
| Build | Vite |
| Styling | Tailwind CSS |
| Testing | Vitest, React Testing Library |
| Images | Sharp (build-time optimisation) |
| Hosting | Vercel |

## Project structure

```
src/pages/        Home, Services, Gallery, About, Visit, NotFound
src/components/   Header, Hero, Gallery, Faq, BookButton, WhatsAppFloat, ...
src/data/         site.js (contact, nav), services.js, faq.js
scripts/          optimize-images.mjs
images-source/    original photos (input of the image pipeline)
```

## Running locally

```bash
git clone https://github.com/lianajomaa/walaa-beauty-corner.git
cd walaa-beauty-corner
npm install
npm run dev        # http://localhost:5173
```

```bash
npm test           # run the test suite
npm run images     # re-optimise photos from images-source/
npm run build      # production build
```

## Contact

Built by **Liana Zouher Jomaa**. [GitHub](https://github.com/lianajomaa) · lianajomaa95@gmail.com
