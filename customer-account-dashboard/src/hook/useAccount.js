import { useState, useEffect, useCallback } from "react";
import { apiGet } from "../services/api";

// In-memory cache for last successful account fetch
let lastAccountCache = null;

export const useAccount = () => {
  const [state, setState] = useState({
    data: lastAccountCache, // start with cached data if any
    loading: !lastAccountCache, // loading if no cache
    error: null,
  });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await apiGet("/api/account");
      lastAccountCache = data; // cache only on success
      setState({ data, loading: false, error: null });
    } catch (err) {
      setState({
        data: lastAccountCache, // fallback to last successful response
        loading: false,
        error: err.message,
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, reload: load };
};
