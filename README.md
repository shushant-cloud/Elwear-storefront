# ELWEAR

Luxury streetwear storefront built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

1. Copy `.env.example` to `.env.local` and add Shopify Storefront API credentials when ready.
2. Run `npm install` then `npm run dev`.
3. Visit `http://localhost:3000`.

On Windows you can also double-click `start-elwear.bat`, then leave the window open while you browse the site. It clears the temporary website cache first, so the latest styling loads correctly.

The demo catalog is in `lib/catalog.ts`; replace the image URLs with the supplied ELWEAR campaign/product images. Shopify calls are isolated in `lib/shopify.ts`; the UI gracefully uses the demo catalog until credentials and product mapping are completed.

## Deploy

Push this folder to GitHub and import it into Vercel. Add the two environment variables from `.env.example` in the Vercel project settings.
