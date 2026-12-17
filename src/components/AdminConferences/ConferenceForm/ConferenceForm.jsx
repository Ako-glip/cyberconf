import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { createConference, updateConference } from "../../../services/conferences";
import { getFieldErrors, getSpeakersError } from "../../../utils/formErrors";
import { Alert, Button, Field } from "../../shared";
import { SpeakersEditor } from "./SpeakersEditor/SpeakersEditor";
import styles from "./ConferenceForm.module.css";

const EMPTY_VALUES = {
  title: "",
  date: "",
  description: "",
  content: "",
  img: "",
  duration: "",
  mainColor: "#005470",
  secondColor: "#0092a3",
};

const getInitialValues = (conference) => {
  if (!conference) return EMPTY_VALUES;
  return {
    title: conference.title,
    date: conference.date.slice(0, 16),
    description: conference.description,
    content: conference.content,
    img: conference.img,
    duration: conference.duration ?? "",
    mainColor: conference.design.mainColor,
    secondColor: conference.design.secondColor,
  };
};

const getInitialSpeakers = (conference) =>
  (conference?.speakers ?? []).map((speaker) => ({
    key: speaker._id,
    firstname: speaker.firstname,
    lastname: speaker.lastname,
  }));

export function ConferenceForm({ conference, onSaved, onCancel }) {
  const { token } = useAuth();
  const [values, setValues] = useState(() => getInitialValues(conference));
  const [speakers, setSpeakers] = useState(() => getInitialSpeakers(conference));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isEditing = Boolean(conference);
  const fieldErrors = getFieldErrors(error);
  // Un seul gestionnaire met à jour le champ indiqué par l'attribut name du formulaire.
  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const buildPayload = () => {
    const payload = {
      title: values.title,
      // toISOString : convertit la date saisie au format ISO 8601 attendu par l'API.
      date: values.date ? new Date(values.date).toISOString() : "",
      description: values.description,
      content: values.content,
      img: values.img,
      speakers: speakers.map(({ firstname, lastname }) => ({ firstname, lastname })),
      design: { mainColor: values.mainColor, secondColor: values.secondColor },
    };
    if (values.duration) payload.duration = String(values.duration);
    return payload;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (isEditing) {
        await updateConference(token, conference.id, buildPayload());
        onSaved("La conférence a bien été modifiée.");
      } else {
        await createConference(token, buildPayload());
        onSaved("La conférence a bien été créée.");
      }
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>
        {isEditing ? "Modifier la conférence" : "Créer une conférence"}
      </h2>

      {error && <Alert type="error">{error.message}</Alert>}

      <Field label="Titre de la conférence" error={fieldErrors.title}>
        <input name="title" value={values.title} onChange={handleChange} />
      </Field>

      <div className={styles.row}>
        <Field label="Date et heure" error={fieldErrors.date}>
          <input type="datetime-local" name="date" value={values.date} onChange={handleChange} />
        </Field>
        <Field label="Durée (en heures, facultative)" error={fieldErrors.duration}>
          <input type="number" min="0" step="0.5" name="duration" value={values.duration} onChange={handleChange} />
        </Field>
      </div>

      <Field label="Description courte" error={fieldErrors.description}>
        <textarea name="description" rows={2} value={values.description} onChange={handleChange} />
      </Field>

      <Field label="Programme et contenu" error={fieldErrors.content}>
        <textarea name="content" rows={6} value={values.content} onChange={handleChange} />
      </Field>

      <Field label="Adresse de l’image (URL)" error={fieldErrors.img}>
        <input type="url" name="img" value={values.img} onChange={handleChange} />
      </Field>
{/* type="color" : sélecteur de couleur natif du navigateur ; la valeur est un texte au format "#rrggbb". */}
      <div className={styles.row}>
        <Field label="Couleur principale" error={fieldErrors["design.mainColor"]}>
          <input type="color" name="mainColor" value={values.mainColor} onChange={handleChange} />
        </Field>
        <Field label="Couleur secondaire" error={fieldErrors["design.secondColor"]}>
          <input type="color" name="secondColor" value={values.secondColor} onChange={handleChange} />
        </Field>
      </div>

      <SpeakersEditor speakers={speakers} onChange={setSpeakers} error={getSpeakersError(error)} />

      <div className={styles.actions}>
        <Button type="submit" disabled={loading}>
          {loading ? "Enregistrement en cours…" : "Enregistrer"}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Annuler
        </Button>
      </div>
    </form>
  );
}