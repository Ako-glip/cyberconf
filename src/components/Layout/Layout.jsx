import { Outlet } from "react-router";
import { AuthProvider } from "../../context/AuthContext";
import { Header } from "../Header/Header";
import styles from "./Layout.module.css";

export function Layout() {
  return (
    <AuthProvider>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>CyberConf · Les conférences</footer>
    </AuthProvider>
  );
}
