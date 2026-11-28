"use client";
import { useRef, useState } from "react";
import Slider from "react-slick";
import styles from "./mediaCarousel.module.css";

export default function MediaCarousel({ media }) {
  const sliderRef = useRef(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!media || media.length === 0) return null;

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    beforeChange: (oldIndex, newIndex) => setCurrentIndex(newIndex),
  };

  const openFullScreen = (index) => {
    setCurrentIndex(index);
    setIsFullScreen(true);
  };

  const closeFullScreen = () => {
    setIsFullScreen(false);
  };

  const nextSlide = () => sliderRef.current.slickNext();
  const prevSlide = () => sliderRef.current.slickPrev();

  return (
    <>
      <div className={styles.carouselContainer}>
        <button className={styles.prevButton} onClick={prevSlide}>
          ‹
        </button>
        <button className={styles.nextButton} onClick={nextSlide}>
          ›
        </button>

        <Slider ref={sliderRef} {...settings}>
          {media.map((item, index) => (
            <div key={index} className={styles.mediaWrapper}>
              {item.tipo === "imagen" ? (
                <img
                  src={item.url}
                  alt={item.alt || ""}
                  className={styles.media}
                  onClick={() => openFullScreen(index)}
                />
              ) : (
                <video
                  src={item.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className={styles.media}
                  onClick={() => openFullScreen(index)}
                />
              )}
            </div>
          ))}
        </Slider>
      </div>

      {isFullScreen && (
        <div
          className={styles.fullscreenOverlay}
          onClick={(e) => {
            // Si el clic es directamente sobre el overlay, cerramos
            if (e.target === e.currentTarget) {
              closeFullScreen();
            }
          }}
        >
          <button className={styles.closeFullScreen} onClick={closeFullScreen}>
            ✕
          </button>

          <button
            className={styles.prevButton}
            onClick={(e) => {
              e.stopPropagation(); // evitamos que el clic se propague al overlay
              setCurrentIndex((prev) =>
                prev === 0 ? media.length - 1 : prev - 1
              );
            }}
          >
            ‹
          </button>

          <div className={styles.fullscreenMediaWrapper}>
            {media[currentIndex].tipo === "imagen" ? (
              <img
                src={media[currentIndex].url}
                alt={media[currentIndex].alt || ""}
                className={styles.fullScreenMedia}
              />
            ) : (
              <video
                src={media[currentIndex].url}
                autoPlay
                muted
                loop
                playsInline
                className={styles.fullScreenMedia}
              />
            )}
          </div>

          <button
            className={styles.nextButton}
            onClick={(e) => {
              e.stopPropagation(); // evitamos que el clic se propague al overlay
              setCurrentIndex((prev) =>
                prev === media.length - 1 ? 0 : prev + 1
              );
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
