import { useState, useEffect } from "react";
import LogoAeco from "../LogoAeco/logo";
import { motion } from "framer-motion";
import styles from "./landing.module.css";

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={styles.videoWrapper} id="landing">
        <video
          src="/videos/aeco_landing.mp4"
          autoPlay
          muted
          loop
          playsInline
          className={styles.video}
        />
      </div>

      <div className={styles.landingContent}>
        <div className={styles.textContainer}>
          <LogoAeco className={styles.landingLogo} colorMain="#ffffff" colorSecondary="#dddddd"/>
          <div className={styles.primaryText}>Arquitectura · Interiorismo</div>
          {/* <div className={styles.secondaryText}>DISRUPTION THAT FITS PERFECTLY</div> */}

        </div>
        
        <div
          className={`${styles.scrollIndicator} ${scrolled ? styles.hidden : ""}`}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="19 12 12 15 5 12"></polyline>
          </svg>
        </div>
      </div>
    </>
  );
}
