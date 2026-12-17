import { useEffect, useState } from "react";
import { getConferences } from "../services/conferences";

// reloadKey : la changer relance le useEffect plus bas, ce qui recharge la liste à la demande
export function useConferences() {
  const [conferences, setConferences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    getConferences()
      .then((data) => {
        setConferences(data);
        setError(null);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, [reloadKey]);

  const reload = () => setReloadKey((key) => key + 1);

  return { conferences, setConferences, loading, error, reload };
}
