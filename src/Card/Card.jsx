import styles from "./Card.module.scss";
import { RiInstagramLine } from "react-icons/ri";
import { ReactComponent as Linktree } from "./linktree.svg";
import { ReactComponent as Logo } from "../logo.svg";
import useLang from "../hooks/useLang";

const Card = ({
  className,
  address,
  street,
  metro,
  photo,
  title,
  subtitle,
  link,
  socials,
}) => {
  const lang = useLang();
  return (
    <div className={`${styles[className]} ${styles.card}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <a className={styles.link} href={link}>
            <span className="logo">
              <Logo />
            </span>
            <div>
              {title}
              <span className={styles.subtitle}>{subtitle}</span>
            </div>
          </a>
        </h2>
        <div className={styles.social}>
          <a href={socials.fb} aria-label={`${title} Linktree`}>
            <Linktree />
          </a>
          <a href={socials.in} aria-label={`${title} Instagram`}>
            <RiInstagramLine />
          </a>
        </div>
      </div>
      <img
        className={styles.photo}
        src={photo}
        alt={lang === "it" ? `Sala prova di ${title}` : `${title} rehearsal room`}
      />
      <p className={styles.where}>
        <strong>{street}</strong>
        <br />
        {lang === "it"
          ? `A 3 minuti dalla fermata ${metro} della M3`
          : `3 minutes from ${metro} station on the M3 line`}
      </p>
      <iframe
        className={styles.map}
        title={`${title} map`}
        width="100%"
        height="350"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
      />
      <a className={styles.cta} href={link}>
        {lang === "it" ? "Vai al sito" : "Visit website"} →
      </a>
    </div>
  );
};

export default Card;
