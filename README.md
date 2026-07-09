# The Filing Cabinet — TurboTax vs QuickBooks blog

Component-wise React (Vite) project. Independent review/comparison blog —
no fake activation flows, no unofficial support numbers. All support and
download links point to the real Intuit domains.

## Structure

```
src/
  components/   # shared UI pieces (Nav, Footer, Stamp, PricingCard, etc.)
  pages/        # one file per page (Home, TurboTaxPage, QuickBooksPage,
                # ComparePage, AlternativesPage)
  App.jsx       # switches between pages
  main.jsx      # React entry point
  index.css     # design tokens + global styles
```

## Run locally

```
npm install
npm run dev       # starts local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Notes for whoever edits this next

- Pricing numbers in TurboTaxPage.jsx / QuickBooksPage.jsx / ComparePage.jsx
  are approximate and change seasonally — re-check turbotax.intuit.com and
  quickbooks.intuit.com/pricing before publishing an update.
- Keep support/contact links pointed at official Intuit URLs. Do not add a
  phone number that isn't sourced directly from Intuit's own site.
