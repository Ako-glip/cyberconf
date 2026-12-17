import styles from "./Alert.module.css";
// role : attribut d'accessibilité, « alert » fait lire le message tout de suite par un lecteur d'écran, « status » plus discrètement
export function Alert({ type = "error", children }) {
  return (
    <p className={`${styles.alert} ${styles[type]}`} role={type === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}
