import { useConferences } from "../../hooks/useConferences";
import { Alert, Loader } from "../shared";
import { ConferenceCard } from "./ConferenceCard/ConferenceCard";
import styles from "./Home.module.css";

export function Home() {
  const { conferences, loading, error } = useConferences();

  return (
    <>
      <title>Accueil · CyberConf</title>
      <meta name="description" content="Découvrez les conférences CyberConf, leurs dates, leurs intervenants et leur programme." />

      <h1 className={styles.title}>Découvrez nos conférences</h1>

      {loading && <Loader />}
      {error && <Alert type="error">{error.message}</Alert>}
      {!loading && !error && conferences.length === 0 && (
        <p className={styles.empty}>Aucune conférence n'est disponible pour le moment. Revenez bientôt pour découvrir les prochains événements.</p>
      )}

      <div className={styles.grid}>
        {conferences.map((conference) => (
          <ConferenceCard key={conference.id} conference={conference} />
        ))}
      </div>
    </>
  );
}
