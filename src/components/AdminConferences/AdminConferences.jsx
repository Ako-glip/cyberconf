import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useConferences } from "../../hooks/useConferences";
import { deleteConference } from "../../services/conferences";
import { formatDate } from "../../utils/formatDate";
import { Alert, Button, Loader } from "../shared";
import { ConferenceForm } from "./ConferenceForm/ConferenceForm";
import styles from "./AdminConferences.module.css";

export function AdminConferences() {
  const { token } = useAuth();
  const { conferences, setConferences, loading, error, reload } = useConferences();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const openCreate = () => {
    setSelected(null);
    setIsFormOpen(true);
    setMessage(null);
  };

  const openEdit = (conference) => {
    setSelected(conference);
    setIsFormOpen(true);
    setMessage(null);
  };

  const closeForm = () => {
    setSelected(null);
    setIsFormOpen(false);
  };

  const handleSaved = (text) => {
    closeForm();
    setMessage({ type: "success", text });
    reload();
  };

  const handleDelete = async (conference) => {
    // window.confirm : boîte de dialogue native qui renvoie true si l'utilisateur valide
    if (!window.confirm(`Voulez-vous vraiment supprimer la conférence « ${conference.title} » ?`)) return;
    setDeletingId(conference.id);
    setMessage(null);
    try {
      await deleteConference(token, conference.id);
      setConferences((prev) => prev.filter((c) => c.id !== conference.id));
      setMessage({ type: "success", text: "La conférence a bien été supprimée." });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
      if (err.status === 404) reload();
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <title>Gestion des conférences · CyberConf</title>
      <meta name="description" content="Gérez les conférences proposées sur CyberConf." />

      <div className={styles.header}>
        <h1 className={styles.title}>Gestion des conférences</h1>
        {!isFormOpen && <Button onClick={openCreate}>Créer une conférence</Button>}
      </div>

      {message && <Alert type={message.type}>{message.text}</Alert>}

      {isFormOpen && (
        <ConferenceForm
          key={selected?.id ?? "new"}
          conference={selected}
          onSaved={handleSaved}
          onCancel={closeForm}
        />
      )}

      {loading && <Loader />}
      {error && <Alert type="error">{error.message}</Alert>}

      {!loading && !error && conferences.length === 0 && (
        <p className={styles.empty}>Aucune conférence pour le moment. Vous pouvez en créer une.</p>
      )}

      <ul className={styles.list}>
        {conferences.map((conference) => (
          <li key={conference.id} className={styles.item}>
            <span
              className={styles.swatch}
              style={{ backgroundColor: conference.design.mainColor }}
            />
            <div className={styles.info}>
              <strong>{conference.title}</strong>
              <span className={styles.date}>{formatDate(conference.date)}</span>
            </div>
            <div className={styles.actions}>
              <Button variant="secondary" onClick={() => openEdit(conference)}>
                Modifier
              </Button>
              <Button
                variant="danger"
                onClick={() => handleDelete(conference)}
                disabled={deletingId === conference.id}
              >
                {deletingId === conference.id ? "Suppression en cours…" : "Supprimer"}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}