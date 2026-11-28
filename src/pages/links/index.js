import LogoAeco from "@/components/LogoAeco/logo";
import styles from "./links.module.css";

export default function Links() {
  const web = "https://aeco.es";
  const proyectos = "https://aeco.es#proyectos";
  const instagram = "https://www.instagram.com/aeco.es/";
  const linkedin = "https://www.linkedin.com/company/aecoestudio-partners-s-l/";

  const items = [
    { label: "Web", href: web },
    { label: "Proyectos", href: proyectos },
    { label: "Instagram", href: instagram },
    { label: "LinkedIn", href: linkedin },
  ];

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <LogoAeco className={styles.logo} colorMain="#000" colorSecondary="#666" />
      </header>
    
      <ul className={styles.list}>
        {items.map((it) => (
          <li key={it.label} className={styles.item}>
            <a
              href={it.href}
              target={it.href.startsWith("/") ? "_self" : "_blank"}
              rel={it.href.startsWith("/") ? undefined : "noopener noreferrer"}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
