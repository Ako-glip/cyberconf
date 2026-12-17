import styles from "./Loader.module.css";

// role="status" : voir Alert, annonce le chargement aux lecteurs d'écran
export function Loader({ label = "Chargement…" }) {
  return (
    <p className={styles.loader} role="status">
      <span className={styles.spinner} />
      {label}
    </p>
  );
}
