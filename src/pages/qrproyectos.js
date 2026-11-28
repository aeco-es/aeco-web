import { useEffect, useState } from "react";
import styles from "./qrproyectos.module.css";

// List of images in public/images-qr
const images = [
  "/images-qr/avt.png",
  "/images-qr/betera.png",
  "/images-qr/esic.png",
  "/images-qr/gilet.png",
  "/images-qr/gualdalaviar.png",
  "/images-qr/ombetera.png",
  "/images-qr/spayto.png",
];

export default function QRProyectos() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 7000); // 7000ms = 7s per image
    return () => clearInterval(interval);
  }, []);

  return (
    <main className={styles.container}>
      <div className={styles.carousel}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`proyecto-${i}`}
            className={`${styles.slide} ${i === index ? styles.active : ""}`}
            style={{ zIndex: i === index ? 2 : 1 }}
          />
        ))}
      </div>
    </main>
  );
}
