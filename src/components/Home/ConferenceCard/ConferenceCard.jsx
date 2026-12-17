import { NavLink } from "react-router";
import { formatDate } from "../../../utils/formatDate";
import styles from "./ConferenceCard.module.css";

export function ConferenceCard({ conference }) {
  const { id, title, date, description, img, design } = conference;

  return (
    <NavLink
      to={`/conferences/${id}`}
      className={styles.card}
      style={{ borderTopColor: design.mainColor }}
    >
      <img className={styles.image} src={img} alt={title} />
      <div className={styles.body}>
        <h2 className={styles.title} style={{ color: design.mainColor }}>
          {title}
        </h2>
        <p className={styles.date}>{formatDate(date)}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </NavLink>
  );
}
