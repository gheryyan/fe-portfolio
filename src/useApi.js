import { useEffect, useState } from "react";
import api from "/api.js";

// Fetches `path` and reports loading / success / error / notfound.
// State is keyed by path + attempt, so a new path or a retry reads as
// "loading" immediately without a synchronous setState inside the effect.
export function useApi(path) {
  const [attempt, setAttempt] = useState(0);
  const key = `${path}#${attempt}`;
  const [result, setResult] = useState({ key: null });

  useEffect(() => {
    let active = true;
    api
      .get(path)
      .then((res) => {
        if (active) setResult({ key, status: "success", data: res.data.data });
      })
      .catch((err) => {
        if (!active) return;
        const status = err.response?.status === 404 ? "notfound" : "error";
        setResult({ key, status, data: null });
      });
    return () => {
      active = false;
    };
  }, [path, key]);

  const current = result.key === key;
  return {
    status: current ? result.status : "loading",
    data: current ? result.data : null,
    retry: () => setAttempt((a) => a + 1),
  };
}
