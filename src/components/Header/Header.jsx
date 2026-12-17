import { NavLink } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../shared";
import styles from "./Header.module.css";

export function Header() {
  const { isLoggedIn, isAdmin, currentLogin, signOut } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand}>
          CyberConf
        </NavLink>

        <nav className={styles.nav}>
          {/* end : le lien « / » n'est actif que sur l'accueil exact */}
          <NavLink to="/" end>
            Accueil
          </NavLink>
          {isAdmin && (
            <>
              <NavLink to="/admin/conferences">Gestion des conférences</NavLink>
              <NavLink to="/admin/users">Gestion des utilisateurs</NavLink>
            </>
          )}
          {!isLoggedIn && <NavLink to="/login">Se connecter</NavLink>}
        </nav>

        {isLoggedIn && (
          <div className={styles.session}>
            <span className={styles.user}>{currentLogin}</span>
            <Button variant="secondary" onClick={signOut}>
              Se déconnecter
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
