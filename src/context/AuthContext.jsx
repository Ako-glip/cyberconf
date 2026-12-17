import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { setApiHandlers } from "../services/api";
import { getIsAdmin, login } from "../services/auth";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useLocalStorage("token", null);
  const [currentLogin, setCurrentLogin] = useLocalStorage("login", null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(Boolean(token));

  useEffect(() => {
    if (!token) return;
    getIsAdmin(token)
      .then((data) => setIsAdmin(data.isAdmin))
      .catch(() => setIsAdmin(false))
      .finally(() => setChecking(false));
  }, [token]);

  useEffect(() => {
    setApiHandlers({
      onUnauthorized: () => {
        setToken(null);
        setCurrentLogin(null);
        setIsAdmin(false);
        setChecking(false);
        navigate("/login");
      },
      onForbidden: () => {
        setIsAdmin(false);
        navigate("/");
      },
    });
  }, [navigate, setToken, setCurrentLogin]);

  const signIn = async (id, password) => {
    const newToken = await login(id, password);
    setChecking(true);
    setToken(newToken);
    setCurrentLogin(id);
  };

  const signOut = () => {
    setToken(null);
    setCurrentLogin(null);
    setIsAdmin(false);
    setChecking(false);
    navigate("/");
  };

  const value = {
    token,
    currentLogin,
    isLoggedIn: Boolean(token),
    isAdmin,
    checking,
    signIn,
    signOut,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
