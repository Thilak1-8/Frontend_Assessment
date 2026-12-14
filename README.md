# Frontend Assessment

A responsive product storefront built with Next.js, TypeScript, Tailwind CSS, and Lucide icons.

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Deployment

The live application is available at
[frontend-assessment-khaki.vercel.app](https://frontend-assessment-khaki.vercel.app/).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint

## Project structure

- `src/app/page.tsx` — storefront page shell
- `src/app/product-listing.tsx` — product listing and URL-synced filters
- `src/components/store-header.tsx` — storefront header and search
- `src/app/product/[id]/page.tsx` — dynamic product details and metadata
- `src/app/cart/page.tsx` — shopping cart and order estimate
- `src/lib/products.ts` — shared product catalog
- `src/lib/catalog-filters.ts` — parsing and serializing listing filters
- `src/components/cart-provider.tsx` — shared cart state, persisted in localStorage
- `src/components/store-footer.tsx` — shared storefront footer
- `src/app/globals.css` — global styles and responsive storefront layout
- `src/app/layout.tsx` — root layout and page metadata
- `public/products/` — local product photography

## Product filters

The storefront reads category, price, search, and brand filters from the URL.
For example, `/?category=electronics&price=0-1000&search=phone` lists matching
electronics priced between $0 and $1,000. Brand filters can be combined with
repeated parameters, such as `&brand=Nova&brand=Soundcore`.
