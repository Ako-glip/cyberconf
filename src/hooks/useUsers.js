import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUsers } from "../services/users";


// reloadKey : même principe que dans useConferences
export function useUsers() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    getUsers(token)
      .then((data) => {
        setUsers(data);
        setError(null);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, [token, reloadKey]);

  const reload = () => setReloadKey((key) => key + 1);

  return { users, setUsers, loading, error, reload };
}
