import { NavLink } from "react-router";
import styles from "./NotFound.module.css";

export function NotFound() {
  return (
    <section className={styles.notFound}>
      <title>404 Not Found · CyberConf</title>
      <meta name="description" content="La page demandée n'existe pas." />
      <h1>404 Not Found</h1>
      <p>La page ou la conférence que vous cherchez n'existe pas.</p>
      <NavLink to="/">Retour à l'accueil</NavLink>
    </section>
  );
}