"use client";
import { push as Menu } from "react-burger-menu";
import { useRouter, usePathname } from "next/navigation"; // 👈 App Router (ajusta si usas Pages Router)
import LogoAeco from "../LogoAeco/logo";
import styles from "./burgerMenu.module.css";

export default function BurgerMenu({ isOpen, setIsOpen }) {
  const router = useRouter();
  const pathname = usePathname();

  function goTo(section) {
    setIsOpen(false);

    if (pathname === "/") {
      // ya estamos en home → scroll directo
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      // navegamos a / con hash → luego el index se encarga del scroll
      router.push(`/#${section}`);
    }
  }

  return (
    <Menu
      pageWrapId="page-wrap"
      outerContainerId="outer-container"
      isOpen={isOpen}
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
      right
    >
      {/* enlaces en el centro */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          fontSize: "2em",
          flexGrow: 1,
          justifyContent: "center",
          padding: "25px",
        }}
      >
        <div onClick={() => goTo("landing")} className={styles.link}>
          Inicio
        </div>
        <div onClick={() => goTo("proyectos")} className={styles.link}>
          Proyectos
        </div>
        <div onClick={() => goTo("nosotros")} className={styles.link}>
          Nosotros
        </div>
        <div onClick={() => goTo("workStore")} className={styles.link}>
          Work-Store
        </div>
        <div onClick={() => goTo("contacto")} className={styles.link}>
          Contacto
        </div>
      </div>

      {/* info abajo */}
      <div
        style={{
          padding: "25px",
          fontSize: "1em",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <LogoAeco colorMain="#ffffff" />
        <a>Vilaragut 4 · 46002 · Valencia</a>
        <a>689111464</a>
        <a>hola@aeco.es</a>
      </div>
    </Menu>
  );
}
