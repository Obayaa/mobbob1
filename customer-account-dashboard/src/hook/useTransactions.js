import { useState, useEffect, useCallback } from "react";
import { MOCK_TRANSACTIONS } from "../services/api";
// import { apiGet } from "../services/api"; // comment out for mock

export const useTransactions = () => {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  const load = useCallback(async () => {
    // Show loading, keep previous data if any
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Simulate API call with mock
      await new Promise((res) => setTimeout(res, 500)); // simulate delay
      const data = MOCK_TRANSACTIONS; // <-- replace with apiGet("/api/transactions") in real case
      setState({ data, loading: false, error: null });
    } catch (err) {
      setState((prev) => ({ ...prev, loading: false, error: err.message }));
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, reload: load };
};
