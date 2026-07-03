# Tax Loss Harvesting Dashboard

A modern, fintech-style React dashboard that shows an investor how much tax
they can save by harvesting losses on their current crypto holdings before
selling.

## Tech

- React (JavaScript only, no TypeScript)
- Plain CSS (no CSS-in-JS, no Tailwind)
- `useState` + `useEffect` only — no Redux, no Context, no React Query
- Two mock APIs (`services/api.js`) that resolve after a 500ms delay,
  simulating real network calls

## Getting started

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

To create a production build:

```bash
npm run build
```

## How it works

- **Pre Harvesting** (dark card) shows the short-term and long-term capital
  gains you've already realised this financial year.
- **After Harvesting** (blue gradient card) starts identical to the Pre card.
  As you tick holdings in the table, their unrealised short-term and
  long-term gains/losses are added on top of the baseline — profits push the
  "profits" bucket up, losses push the "losses" bucket up — and every number
  recalculates instantly.
- If harvesting the selected holdings would leave you with **lower** realised
  gains than before, a green savings banner appears showing exactly how much
  tax-relevant gain you'd shave off.
- **Amount to Sell** in the table shows the ₹ value of a holding
  (quantity × current price) only while it's selected; otherwise it's ₹0.
- **Select All** in the table header selects/deselects every row, with a
  proper indeterminate state when some (but not all) rows are checked.

## Project structure

```
src/
  components/
    Header.jsx / Header.css
    SummaryCard.jsx / SummaryCard.css
    HoldingsTable.jsx / HoldingsTable.css
    HoldingRow.jsx
    Loader.jsx / Loader.css
  services/
    api.js          — mock fetchHoldings() and fetchCapitalGains()
  data/
    holdings.js      — sample portfolio positions
    capitalGains.js   — sample baseline realised gains
  pages/
    Dashboard.jsx / Dashboard.css   — top-level state + calculations
  App.js / App.css
  index.js / index.css              — design tokens (colors, type, shadows)
```

## Design notes

- Palette: white/soft-gray surfaces, blue primary (`#2563eb`), a deep navy
  gradient for the "before" card and a blue gradient for the "after" card, so
  the two states are readable at a glance.
- Type: Plus Jakarta Sans for headings, Inter for body text, and JetBrains
  Mono (tabular numerals) for every price and gain figure — the monospace
  numbers are what make it feel like a real trading terminal rather than a
  generic web page.
- All money values fade in on change so recalculations feel alive without
  being distracting.
