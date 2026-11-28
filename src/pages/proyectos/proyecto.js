import { motion } from "framer-motion";
import React from "react";
import MediaCarousel from "@/components/carouselImagenes/mediaCarousel";
import styles from "../../styles/proyecto.module.css";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export default function Proyecto({ proyecto }) {
  if (!proyecto) return <p>Proyecto no encontrado</p>;

  return (
    <div className={styles.proyectoDetalleContainer}>
      {/* Portada con título encima */}
      {proyecto.portada.url && (
        <div className={styles.proyectoDetallePortada}>
          <img
            src={proyecto.portada.url}
            alt={proyecto.portada.alternativeText || proyecto.titulo}
            className={styles.imageDetalle}
          />
          <div className={styles.tituloDetalle}>{proyecto.titulo}</div>
        </div>
      )}

      {/* Lema debajo de la portada */}
      {proyecto.lema && (
        <div className={styles.bloqueTitulo}>
          <Markdown remarkPlugins={[remarkBreaks]}>{proyecto.lema}</Markdown>
        </div>
      )}

      {/* Secciones */}
      <div className={styles.descripcionDetalle}>
        {(proyecto.secciones ?? []).map((sec, index) => {
          switch (sec.__component) {
            case "seccion.titulo":
              // Texto centrado, simple
              return (
                <motion.div
                  key={index}
                  className={styles.bloqueTexto}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <BlocksRenderer content={sec.titulo}>
                    {sec.titulo}
                  </BlocksRenderer>
                </motion.div>
              );

            case "seccion.media-texto":
              const isRight = sec.lado_imagen === "derecha";
              return (
                <motion.div
                  key={index}
                  className={`${styles.bloqueTextoImagen} ${
                    isRight ? styles.left : styles.right
                  }`}
                  initial={{ opacity: 0, x: isRight ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={styles.mediaParte}>
                    {sec.media?.url && (
                      <img
                        src={sec.media.url}
                        alt={sec.media?.alternativeText || ""}
                      />
                    )}
                  </div>
                  <div className={styles.textoParte}>
                    <BlocksRenderer content={sec.texto}>
                      {sec.texto}
                    </BlocksRenderer>
                  </div>
                </motion.div>
              );

            case "seccion.media":
              if (sec.media.mime.startsWith("video")) {
                return (
                  <motion.div
                    key={index}
                    className={styles.bloqueVideo}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <video
                      src={sec.media.url}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  </motion.div>
                );
              } else {
                return (
                  <motion.div key={index} className={styles.bloqueImagen}>
                    <img src={sec.media.url} />
                  </motion.div>
                );
              }

            default:
              return null;
          }
        })}

        {/* Media Carousel opcional */}
        {proyecto.media && (
          <MediaCarousel
            media={proyecto.media.map((m) => ({
              url: m.url,
              tipo: m.mime.startsWith("video") ? "video" : "imagen",
              alt: m.alternativeText || "",
            }))}
          />
        )}
      </div>
    </div>
  );
}
