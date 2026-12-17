import { useParams } from "react-router";
import { useConference } from "../../hooks/useConference";
import { formatDate } from "../../utils/formatDate";
import { NotFound } from "../NotFound/NotFound";
import { Alert, Loader } from "../shared";
import styles from "./Conference.module.css";

export function Conference() {
  const { id } = useParams();
  const { conference, loading, error } = useConference(id);

  if (loading) return <Loader />;
  if (error?.status === 404) return <NotFound />;
  if (error) return <Alert type="error">{error.message}</Alert>;
// On envoie les couleurs au CSS sous forme de variables CSS (--main-color…), lues dans Conference.module.css avec var()
  const { title, date, duration, description, content, img, osMap, speakers, stakeholders, design } = conference;
  const colors = {
    "--main-color": design.mainColor,
    "--second-color": design.secondColor,
  };
  const hasAddress = Boolean(osMap?.addressl1 || osMap?.city);

  return (
    <article className={styles.page} style={colors}>
      <title>{`${title} · CyberConf`}</title>
      <meta name="description" content={description} />

      <header className={styles.hero}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.meta}>
          {formatDate(date)}
          {duration && ` · ${duration} h`}
        </p>
      </header>

      <img className={styles.image} src={img} alt={title} />

      <p className={styles.description}>{description}</p>

      <section className={styles.section}>
        <h2>Programme</h2>
        <p className={styles.content}>{content}</p>
      </section>

      {hasAddress && (
        <section className={styles.section}>
          <h2>Adresse</h2>
          <address className={styles.address}>
            {osMap.addressl1}
            {osMap.addressl2 && <br />}
            {osMap.addressl2}
            <br />
            {osMap.postalCode} {osMap.city}
          </address>
        </section>
      )}

      {speakers?.length > 0 && (
        <section className={styles.section}>
          <h2>Intervenants</h2>
          <ul className={styles.list}>
            {speakers.map((speaker) => (
              <li key={speaker._id} className={styles.person}>
                {speaker.firstname} {speaker.lastname}
              </li>
            ))}
          </ul>
        </section>
      )}

      {stakeholders?.length > 0 && (
        <section className={styles.section}>
          <h2>Parties prenantes</h2>
          <ul className={styles.list}>
            {stakeholders.map((stakeholder) => (
              <li key={stakeholder._id} className={styles.person}>
                {stakeholder.img && (
                  <img
                    className={styles.avatar}
                    src={stakeholder.img}
                    alt={`${stakeholder.firstname} ${stakeholder.lastname}`}
                  />
                )}
                <span>
                  {stakeholder.firstname} {stakeholder.lastname}
                  {stakeholder.job && <small className={styles.job}>{stakeholder.job}</small>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
