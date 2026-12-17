import { LoginForm } from "./LoginForm/LoginForm";
import { SignupForm } from "./SignupForm/SignupForm";
import styles from "./Login.module.css";

export function Login() {
  return (
    <>
      <title>Connexion · CyberConf</title>
      <meta name="description" content="Connectez-vous ou créez un compte CyberConf." />

      <div className={styles.columns}>
        <LoginForm />
        <SignupForm />
      </div>
    </>
  );
}
