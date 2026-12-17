import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../context/AuthContext";
import { getFieldErrors } from "../../../utils/formErrors";
import { Alert, Button, Field } from "../../shared";
import styles from "../Login.module.css";
import formStyles from "../Form.module.css";

export function LoginForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fieldErrors = getFieldErrors(error);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signIn(id, password);
      navigate("/");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  // Les attributs autoComplete aident le navigateur à proposer les identifiants enregistrés.
  return (
    <form className={formStyles.form} onSubmit={handleSubmit}>
      <h1 className={styles.title}>Connexion</h1>
      {error && <Alert type="error">{error.message}</Alert>}
      <Field label="Identifiant" error={fieldErrors.id}>
        <input value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" />
      </Field>
      <Field label="Mot de passe" error={fieldErrors.password}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
      </Field>
      <Button type="submit" disabled={loading}>
        {loading ? "Connexion…" : "Se connecter"}
      </Button>
    </form>
  );
}
