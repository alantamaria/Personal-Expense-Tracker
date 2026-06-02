# Personal Expense Tracker

A clean, responsive personal expense tracker. Add, edit, filter, and delete expenses, with a monthly dashboard and category breakdown.

## Tech stack

- **Framework:** React 19 + TanStack Start (Vite 7)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Storage:** Browser `localStorage` (no backend required)
- **Language:** TypeScript

## Features

- Add expenses with title, amount, category, date, and optional note
- Edit / delete any expense
- Monthly total + category breakdown (amounts and %)
- Filters: category, date range, partial title search — all instant
- Validation: required title, amount > 0, valid date range, friendly toast errors
- Persistent storage across page refreshes
- Mobile-friendly responsive layout

## Run locally

```bash
bun install   # or: npm install
bun dev       # or: npm run dev
```

Open http://localhost:8080.

## Assumptions & tradeoffs

- **Storage:** Used `localStorage` instead of SQLite/Express to keep the app fully client-side and zero-config. Data is per-browser and not synced across devices. Swapping to a SQLite + Express backend would only require replacing `src/lib/expenses.ts` with API calls.
- **Currency:** Single local currency, formatted as USD via `Intl.NumberFormat`. Change the `currency` code in `formatCurrency` to localize.
- **Auth:** None — single-user app on a single device.
- **Dates:** Stored as `YYYY-MM-DD` strings; string comparison is sufficient for filtering and sorting.