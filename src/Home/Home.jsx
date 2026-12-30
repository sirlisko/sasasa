import styles from "./Home.module.scss";
import { ReactComponent as Logo } from "../logo.svg";
import Card from "../Card/Card";
import useLang from "../hooks/useLang";
import kubiPhoto from "../Card/photos/kubi.webp";
import menoduePhoto from "../Card/photos/menodue.webp";

const Home = () => {
  const lang = useLang();
  return (
    <div className={styles.splash}>
      <h1>
        <span className="logo">
          <Logo />
        </span>
        Sa Sa Sa s.r.l.
      </h1>
      <div className={styles.blurp}>
        {lang === "it" ? (
          <p>
            Sa Sa Sa S.r.l. è una società di Milano che dispone di due studi con
            sale prova insonorizzate ad affitto orario. Effettua inoltre altri
            servizi in ambito musicale come registrazioni e noleggio
            strumentazione. Puoi trovare informazioni aggiornate sui siti web
            dei nostri studi.
          </p>
        ) : (
          <p>
            Sa Sa Sa S.r.l. is a Milan-based company with two studios offering
            soundproof rehearsal rooms for hourly rental. We also offer
            recording sessions and equipment rental. For the latest
            information, visit our studios' websites.
          </p>
        )}
      </div>
      <div className={styles.cards}>
        <Card
          className="kubi"
          address="Kubi SoundLab,Milan+IT"
          street="via Carlo Botta 13, Milano"
          metro="Porta Romana"
          photo={kubiPhoto}
          title="Kubì"
          subtitle="Soundlab"
          link="https://www.kubisoundlab.com/"
          socials={{
            fb: "https://linktr.ee/kubi_soundlab",
            in: "https://www.instagram.com/kubi_soundlab/",
          }}
        />
        <Card
          className="menodue"
          address="Menodue Studio,Milan+IT"
          street="via Sannio 4, Milano"
          metro="Lodi"
          photo={menoduePhoto}
          title="Menodue"
          subtitle="Studio"
          link="https://www.menoduestudio.com/"
          socials={{
            fb: "https://linktr.ee/menodue",
            in: "https://www.instagram.com/menoduestudio/",
          }}
        />
      </div>
    </div>
  );
};

export default Home;
