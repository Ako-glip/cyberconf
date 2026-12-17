import { useEffect, useState } from "react";
import { getConference } from "../services/conferences";

export function useConference(id) {
  const [conference, setConference] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getConference(id)
      .then(setConference)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [id]);

  return { conference, loading, error };
}
