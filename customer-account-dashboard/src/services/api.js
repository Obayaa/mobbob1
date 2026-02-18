// Mock API service for account and transaction data
const MOCK_ACCOUNT = {
//   accountName: "Kwame Mensah",
//   accountNumber: "GH-4821-0093-7764",
//   currency: "GHS",
//   balance: 48250.75,
};

export const MOCK_TRANSACTIONS = [
  {
    id: 1,
    type: "credit",
    amount: 12000.0,
    description: "Salary – Accra Tech Ltd",
    date: "2026-02-15",
  },
  {
    id: 2,
    type: "debit",
    amount: 350.0,
    description: "Vodafone Bill Pay",
    date: "2026-02-14",
  },
  {
    id: 3,
    type: "debit",
    amount: 1200.0,
    description: "Shoprite – Ring Road",
    date: "2026-02-13",
  },
  {
    id: 4,
    type: "credit",
    amount: 500.0,
    description: "Transfer from Ama Boateng",
    date: "2026-02-12",
  },
  {
    id: 5,
    type: "debit",
    amount: 85.5,
    description: "Bolt Ride – Airport",
    date: "2026-02-12",
  },
  {
    id: 6,
    type: "debit",
    amount: 2400.0,
    description: "Rent – Cantonments",
    date: "2026-02-11",
  },
  {
    id: 7,
    type: "credit",
    amount: 3000.0,
    description: "Freelance – UI Design",
    date: "2026-02-10",
  },
  {
    id: 8,
    type: "debit",
    amount: 620.0,
    description: "ECG Power Bill",
    date: "2026-02-09",
  },
];

// Simulate API calls with latency and potential timeouts
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

// Simulated API GET request with timeout handling
export const apiGet = async (endpoint, { timeout = 5000 } = {}) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    await sleep(900 + Math.random() * 400); // simulate latency
    clearTimeout(timer);
    if (endpoint === "/api/account") return { ...MOCK_ACCOUNT };
    if (endpoint === "/api/transactions") return [...MOCK_TRANSACTIONS];
    throw new Error("Unknown endpoint");
  } catch (err) {
    clearTimeout(timer);
    if (err.name === "AbortError")
      throw new Error("Request timed out. Please try again.");
    throw err;
  }
};
