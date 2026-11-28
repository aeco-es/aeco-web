import styles from "./contact.module.css";
import LogoAeco from "../LogoAeco/logo";

export default function Contact() {
  const mail = "hola@aeco.es";
  const direccion = "Vilaragut 4 · 46002 · Valencia";
  const tel = "689111464";
  const linkDireccion = "https://maps.app.goo.gl/2TkCUqo9fAqP4Avw5";
  const linkedin = "https://www.linkedin.com/company/aecoestudio-partners-s-l/";
  const instagram = "https://www.instagram.com/aeco.es/";

  return (
    <section className={styles.contactSection} id="contacto">
      <div className={styles.logoContainer}>
        <LogoAeco
          className={styles.logo}
        />
      </div>
      <div className={styles.spacer}></div>{" "}
      <div className={styles.contactInfo}>
        <div className={styles.infoItem}>
          <a href={`mailto:${mail}`}>{mail}</a>
        </div>
        <div className={styles.infoItem}>
          <a className={styles.infoItem} href={`tel:+34${tel}`}>
            {tel}
          </a>
        </div>
        <div className={styles.infoItem}>
          <a
            className={styles.infoItem}
            href={linkDireccion}
            target="_blank"
            rel="noopener noreferrer"
          >
            {direccion}
          </a>
        </div>
        <div className={styles.socials}>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <img src="/images/linkedin.svg" className={styles.icon} />
          </a>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <img src="/images/instagram.svg" className={styles.icon} />
          </a>
        </div>
      </div>
    </section>
  );
}
