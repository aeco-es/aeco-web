"use client";
import Link from "next/link";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./carouselproyectos.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";

// Botón izquierdo
function PrevArrow({ onClick }) {
  return (
    <div className={`${styles.arrow} ${styles.prev}`} onClick={onClick}>
      <FaChevronLeft />
    </div>
  );
}

// Botón derecho
function NextArrow({ onClick }) {
  return (
    <div className={`${styles.arrow} ${styles.next}`} onClick={onClick}>
      <FaChevronRight />
    </div>
  );
}

export default function CarouselProyectos({ proyectos }) {
  // Clonar proyectos si hay menos de 7
  let displayProyectos = [...proyectos];
  while (displayProyectos.length < 7) {
    displayProyectos = displayProyectos.concat(proyectos);
  }

  const [slidesToShow, setSlidesToShow] = useState(
    typeof window !== "undefined" && window.innerWidth < 900 ? 2.5 : 5.5
  );

  useEffect(() => {
    function handleResize() {
      setSlidesToShow(window.innerWidth < 900 ? 2.5 : 5.5);
    }
    window.addEventListener("resize", handleResize);
    // Set initial value in case SSR
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const settings = {
    infinite: true,
    slidesToShow,
    slidesToScroll: 1,
    nextArrow: <NextArrow />, 
    prevArrow: <PrevArrow />
  };

  return (
    <div className={styles.sliderWrapper}>
      <Slider {...settings}>
        {displayProyectos.map((p, idx) => (
          <div key={`${p.id}-${idx}`} className={styles.cardWrapper}>
            <Link href={`/proyectos/${p.slug}`} className={styles.card}>
              <div
                className={styles.inner}
                style={{ backgroundImage: `url(${p.image})` }}
              >
                <div className={styles.overlay}>
                  <span className={styles.title}>{p.title}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
}
