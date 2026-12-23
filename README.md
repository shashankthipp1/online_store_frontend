# Form & Field storefront

A responsive React storefront with an illustrated product catalog, live text search, category filters, price sorting and a cart saved in browser local storage.

## Run

Install Node.js 18 or later, then run

```sh
npm install
npm run dev
```

Open the URL printed by Vite. To create a production build, run `npm run build`, then `npm run preview` to preview it.

## Explore

Edit `src/catalog.js` to change products. Product illustrations are generated in `src/ProductArt.jsx`. The cart supports adding, removing and clearing items. Checkout is intentionally outside this front-end demo.

## Verification

The production build passed. Chrome checks covered listing, category filtering, search, adding and removing items, subtotal and cart persistence after reload.
