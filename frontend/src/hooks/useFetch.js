import { useCallback, useEffect, useState } from "react";

function useFetch(apiFunction, autoFetch = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState("");

  const fetchData = useCallback(
    async (...args) => {
      try {
        setLoading(true);
        setError("");

        const res = await apiFunction(...args);
        setData(res.data);

        return res.data;
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          err.message ||
          "Something went wrong";

        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFunction]
  );

  useEffect(() => {
    if (autoFetch) {
      fetchData().catch(() => {});
    }
  }, [autoFetch, fetchData]);

  return {
    data,
    setData,
    loading,
    error,
    refetch: fetchData,
  };
}

export default useFetch;