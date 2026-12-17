import { useState } from "react";
import { USER_TYPES } from "../../constants/users";
import { useAuth } from "../../context/AuthContext";
import { useUsers } from "../../hooks/useUsers";
import { changeUserType } from "../../services/users";
import { Alert, Button, Loader } from "../shared";
import styles from "./AdminUsers.module.css";

export function AdminUsers() {
  const { token, currentLogin } = useAuth();
  const { users, setUsers, loading, error, reload } = useUsers();
  const [message, setMessage] = useState(null);
  const [changingId, setChangingId] = useState(null);

  const handleChangeType = async (user) => {
    const newType = user.type === USER_TYPES.ADMIN ? USER_TYPES.USER : USER_TYPES.ADMIN;
    setChangingId(user.id);
    setMessage(null);
    try {
      await changeUserType(token, user.id, newType);
      setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, type: newType } : u)));
      setMessage({ type: "success", text: `${user.id} est maintenant ${newType}.` });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
      if (err.status === 404) reload();
    } finally {
      setChangingId(null);
    }
  };

  return (
    <>
      <title>Admin utilisateurs · CyberConf</title>
      <meta name="description" content="Gestion des utilisateurs de CyberConf." />

      <h1 className={styles.title}>Utilisateurs</h1>

      {message && <Alert type={message.type}>{message.text}</Alert>}
      {loading && <Loader />}
      {error && <Alert type="error">{error.message}</Alert>}

      {!loading && !error && (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Login</th>
                <th>Type</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isSelf = user.id === currentLogin;
                const isAdminUser = user.type === USER_TYPES.ADMIN;
                return (
                  <tr key={user.id}>
                    <td>
                      {user.id}
                      {isSelf && <span className={styles.self}> (vous)</span>}
                    </td>
                    <td>
                      <span className={isAdminUser ? styles.badgeAdmin : styles.badge}>{user.type}</span>
                    </td>
                    <td>
                      <Button
                        variant="secondary"
                        onClick={() => handleChangeType(user)}
                        disabled={isSelf || changingId === user.id}
                      >
                        {isAdminUser ? "Passer en user" : "Passer en admin"}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
