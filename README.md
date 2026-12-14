# Frontend Assessment

A responsive product storefront built with Next.js, TypeScript, Tailwind CSS, and Lucide icons.

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint

## Project structure

- `src/app/page.tsx` — storefront, product filters, cart badge, and footer
- `src/app/product/[id]/page.tsx` — dynamic product details and metadata
- `src/app/cart/page.tsx` — shopping cart and order estimate
- `src/lib/products.ts` — shared product catalog
- `src/components/cart-provider.tsx` — shared cart state across routes
- `src/components/store-footer.tsx` — shared storefront footer
- `src/app/globals.css` — global styles and responsive storefront layout
- `src/app/layout.tsx` — root layout and page metadata
- `public/products/` — local product photography
