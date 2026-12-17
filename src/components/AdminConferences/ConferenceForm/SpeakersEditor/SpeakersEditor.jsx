import { Button } from "../../../shared";
import styles from "./SpeakersEditor.module.css";

// crypto.randomUUID() : API du navigateur qui génère un identifiant unique, utilisé comme key React.
export function SpeakersEditor({ speakers, onChange, error }) {
  const addSpeaker = () => {
    onChange([...speakers, { key: crypto.randomUUID(), firstname: "", lastname: "" }]);
  };

  const removeSpeaker = (key) => {
    onChange(speakers.filter((speaker) => speaker.key !== key));
  };

  const updateSpeaker = (key, field, value) => {
    onChange(
      speakers.map((speaker) => (speaker.key === key ? { ...speaker, [field]: value } : speaker))
    );
  };

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Intervenants</legend>

      {speakers.length === 0 && <p className={styles.empty}>Aucun intervenant ajouté pour le moment.</p>}

      {speakers.map((speaker) => (
        <div key={speaker.key} className={styles.row}>
          <input
            aria-label="Prénom"
            placeholder="Prénom"
            value={speaker.firstname}
            onChange={(e) => updateSpeaker(speaker.key, "firstname", e.target.value)}
          />
          <input
          // aria-label : nom du champ lu par les lecteurs d'écran, car il n'y a pas de <label> visible.
            aria-label="Nom"
            placeholder="Nom"
            value={speaker.lastname}
            onChange={(e) => updateSpeaker(speaker.key, "lastname", e.target.value)}
          />
          <Button variant="danger" onClick={() => removeSpeaker(speaker.key)}>
            Retirer
          </Button>
        </div>
      ))}

      {error && <p className={styles.error}>{error}</p>}

      <Button variant="secondary" onClick={addSpeaker}>
        Ajouter un intervenant
      </Button>
    </fieldset>
  );
}