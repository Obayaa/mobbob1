# Dashboard App

A React-based dashboard app that displays a user’s bank account and recent transactions. The app supports **loading states, error handling, empty states**, and can work with **mock data** for frontend development without a backend.

---

## Features

- Display **account details** (name, number, currency, balance).
- Show **recent transactions** (last 5) with sorting by date.
- **Loading shimmers** while fetching data.
- **Error handling** with fallback UI and retry options.
- Fully works with **mock data** for offline development.
- Handles **empty transactions** gracefully.

---

## Tech Stack

- **Frontend:** React, Tailwind CSS
- **State Management:** React Hooks (`useState`, `useEffect`, `useCallback`)
- **API Layer:** `apiGet` (can be mocked with in-memory data)
- **Optional Mocking:** `MOCK_TRANSACTIONS` and `MOCK_ACCOUNT` arrays for development

---

## Folder Structure

```
src/
├─ components/
│  ├─ AccountCard.jsx
│  ├─ TransactionItem.jsx
│  ├─ Shimmers.jsx
│  ├─ states/
│  │  └─ ErrorState.jsx
├─ hook/
│  ├─ useAccount.js
│  └─ useTransactions.js
├─ services/
│  └─ api.js
├─ App.jsx
└─ index.js
```

---

## Setup

1. **Clone the repo**

```bash
git clone <repo-url>
cd <repo-folder>
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Start the development server**

```bash
npm run dev
# or
yarn dev
```

---

## Mock Data

You can use mock data to test the app without a backend:

```js
// MOCK_ACCOUNT.js
export const MOCK_ACCOUNT = {
  accountName: "Kwame Mensah",
  accountNumber: "GH-4821-0093-7764",
  currency: "GHS",
  balance: 48250.75,
};

// MOCK_TRANSACTIONS.js
export const MOCK_TRANSACTIONS = [
  {
    id: 1,
    type: "credit",
    amount: 12000,
    description: "Salary – Accra Tech Ltd",
    date: "2026-02-15",
  },
  {
    id: 2,
    type: "debit",
    amount: 350,
    description: "Vodafone Bill Pay",
    date: "2026-02-14",
  },
  // ... add more transactions
];
```

In your hooks (`useAccount` and `useTransactions`), replace API calls with the mock:

```js
const data = MOCK_ACCOUNT; // or MOCK_TRANSACTIONS
```

---

## Error Handling & Fallbacks

- **AccountCard**: Shows a placeholder with error message if account fails to load.
- **Transactions**: Shows "No transactions found" if the array is empty, or an error message if fetching fails.
- Both hooks cache the **last successful fetch** for improved UX on API errors.

---

## Customization

- You can connect `apiGet` to your real backend endpoints.
- Modify `MOCK_ACCOUNT` and `MOCK_TRANSACTIONS` to test different scenarios.
- Tailwind classes can be adjusted for different styling or color themes.

---

## License

MIT License
