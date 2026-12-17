import { useState } from "react";
import { signup } from "../../../services/auth";
import { getFieldErrors } from "../../../utils/formErrors";
import { Alert, Button, Field } from "../../shared";
import styles from "../Login.module.css";
import formStyles from "../Form.module.css";

export function SignupForm() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const fieldErrors = getFieldErrors(error);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await signup(id, password);
      setSuccess(true);
      setId("");
      setPassword("");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={formStyles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Inscription</h2>
      {error && <Alert type="error">{error.message}</Alert>}
      {success && <Alert type="success">Votre compte a bien été créé. Vous pouvez maintenant vous connecter.</Alert>}
      <Field label="Identifiant" error={fieldErrors.id}>
        <input value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" />
      </Field>
      <Field label="Mot de passe" error={fieldErrors.password}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
        />
      </Field>
      <Button type="submit" variant="secondary" disabled={loading}>
        {loading ? "Création…" : "Créer un compte"}
      </Button>
    </form>
  );
}
