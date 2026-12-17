import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { Loader } from "../shared";

export function AdminRoute({ children }) {
  const { token, isAdmin, checking } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (checking) return;
    if (!token) navigate("/login");
    else if (!isAdmin) navigate("/");
  }, [checking, token, isAdmin, navigate]);

  if (checking) return <Loader />;
  if (!isAdmin) return null;
  return children;
}
