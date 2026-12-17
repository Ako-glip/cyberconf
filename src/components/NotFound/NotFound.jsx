import { NavLink } from "react-router";
import styles from "./NotFound.module.css";

export function NotFound() {
  return (
    <section className={styles.notFound}>
      <title>Page introuvable · CyberConf</title>
      <meta name="description" content="La page demandée n'existe pas." />
      <h1>Page introuvable</h1>
      <p>La page ou la conférence que vous cherchez n'existe pas.</p>
      <NavLink to="/">Retour à l'accueil</NavLink>
    </section>
  );
}
