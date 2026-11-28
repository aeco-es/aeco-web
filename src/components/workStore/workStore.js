"use client";
import styles from "./workstore.module.css";
import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";

const workStoreItems = [
  { src: "/images/orac.svg", href: "https://www.oracdecor.com" },
  { src: "/images/tarimatec.svg", href: "https://tarimatec.com" },
  {
    src: "/images/kuai.svg",
    href: "https://www.instagram.com/kuai.wpc.wallpanel",
  },
  { src: "/images/blascovila.svg", href: "https://blascovila.com/" },
  // {src: "/images/hobbyflower.svg", href: "https://www.hobbyflower.com/es"}
];

export default function WorkStore() {
  return (
    <motion.div
      className="sectionContainer"
      id="workStore"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="sectionTitle"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Work-Store
      </motion.div>

      <div className={styles.workItemsContainer}>
        <Marquee speed={50} className={styles.workItemsMarquee} pauseOnHover={true}>
          <div className={styles.workItems}>
            {workStoreItems.map((item, index) => (
              <React.Fragment key={index}>
                <a
                  href={item.href}
                  className={styles.item}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={item.src} alt={`workstore-${index}`} />
                </a>

                <motion.span>·</motion.span>
              </React.Fragment>
            ))}
          </div>
        </Marquee>
      </div>
    </motion.div>
  );
}
