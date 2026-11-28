"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Hamburger from "hamburger-react";
import { useRouter } from "next/router";
import styles from "./topbar.module.css";
import LogoAeco from "../LogoAeco/logo";

export default function TopBar({ isMenuOpen, setIsMenuOpen }) {
  const [showBar, setShowBar] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const router = useRouter();
  const isIndex = router.pathname === "/";

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768); // breakpoint para desktop
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setShowBar(y > window.innerHeight * 0.4);

      if (isIndex) {
        setShowLogo(y > window.innerHeight * 0.4);
      } else {
        setShowLogo(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isIndex]);

  const handleLogoClick = () => {
    if (isIndex) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  const goTo = (section) => {
    if (isIndex) {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${section}`);
    }
  };

  return (
    <>
      {/* Si es móvil/tablet → burger */}
      {!isDesktop && (
        <div
          className={styles.burgerFixed}
          style={{
            transform: isMenuOpen
              ? "translate3d(-300px, 0px, 0px)"
              : "translate3d(0px, 0px, 0px)",
            transition: "all 0.4s cubic-bezier(0, 0, 0, 1) 0s",
          }}
        >
          <Hamburger
            color={showBar ? "black" : "white"}
            toggled={isMenuOpen}
            toggle={setIsMenuOpen}
          />
        </div>
      )}

      {/* Logo fijo */}
      <motion.div
        className={styles.logoFixed}
        style={{
          opacity: showLogo ? 1 : 0,
          transform: isMenuOpen
            ? "translate3d(-300px, 0px, 0px)"
            : "translate3d(0px, 0px, 0px)",
          transition: "opacity 0.3s ease",
        }}
        onClick={handleLogoClick}
      >
        <LogoAeco colorMain={showBar ? "#000000" : "#ffffff"} />
      </motion.div>

      {/* Barra animada */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: showBar ? 0 : -100 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={styles.topbar}
      >
        {/* Si es desktop → enlaces directamente */}
        {isDesktop && (
          <div className={styles.navLinks}>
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
        )}
        <div className={styles.rightSection}></div>
      </motion.div>
    </>
  );
}
