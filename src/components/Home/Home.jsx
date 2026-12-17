import { useConferences } from "../../hooks/useConferences";
import { Alert, Loader } from "../shared";
import { ConferenceCard } from "./ConferenceCard/ConferenceCard";
import styles from "./Home.module.css";

export function Home() {
  const { conferences, loading, error } = useConferences();

  return (
    <>
      <title>Accueil · CyberConf</title>
      <meta name="description" content="Parcourez les conférences CyberConf, consultez leur programme et découvrez les intervenants qui prennent la parole." />

      <h1 className={styles.title}>Explorez les conférences à venir</h1>

      {loading && <Loader />}
      {error && <Alert type="error">{error.message}</Alert>}
      {!loading && !error && conferences.length === 0 && (
        <p className={styles.empty}>Le programme ne contient aucune conférence pour le moment. Revenez prochainement pour découvrir les prochains rendez-vous.</p>
      )}

      <div className={styles.grid}>
        {conferences.map((conference) => (
          <ConferenceCard key={conference.id} conference={conference} />
        ))}
      </div>
    </>
  );
}
