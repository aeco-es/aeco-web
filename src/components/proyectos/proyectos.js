"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./proyectos.module.css";
import CarouselProyectos from "../carouselProyectos/carouselProyectos";

import { contenido } from "@/lib/contenido";

export default function Proyectos() {
  const [carouselProyectos, setCarouselProyectos] = useState([]);
  const [listaProyectos, setListaProyectos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function fetchProyectos() {
      try {
        const res = await contenido("/api/proyectos");
        if (!res.ok) throw new Error("No response");
        const data = await res.json();

        const formatted = data.data.map((p) => ({
          id: p.id,
          title: p.titulo,
          text: p.lema,
          image:
            (p.portada?.formats?.medium?.url ||
              p.portada?.url),
          slug: p.slug,
          prioridad: p.prioridad ?? -1,
        }));

        // Dividimos por prioridad
        const destacados = formatted.filter((p) => p.prioridad < 0);
        const resto = formatted
          .filter((p) => p.prioridad >= 0)
          .sort((a, b) => a.prioridad - b.prioridad);

          if (isMounted) {
          setCarouselProyectos(destacados);
          setListaProyectos(resto);
          setLoading(false);
        }
      } catch (error) {
        console.error(error)
        // Si falla, simplemente deja los arrays vacíos
        if (isMounted) {
          setCarouselProyectos([]);
          setListaProyectos([]);
          setLoading(false);
        }
      }
    }

    fetchProyectos();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="sectionContainer" id="proyectos">
        <div className="sectionTitle">Proyectos</div>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '300px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #333',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="sectionContainer" id="proyectos">
      <div className="sectionTitle">Proyectos</div>

      {/* Lista de proyectos */}
      <div className={styles.proyectosContainer}>
        {listaProyectos.map((p, i) => (
          <Link key={p.id} href={`/proyectos/${p.slug}`} passHref>
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className={`${styles.proyecto} ${
                i % 2 === 0 ? styles.leftImage : styles.rightImage
              }`}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  style={{
                    width: "100%",
                    aspectRatio: "1.618 / 1",
                    objectFit: "cover",
                  }}
                  priority={false}
                />
              </div>
              <div className={styles.textWrapper}>
                <div className={styles.title}>{p.title}</div>
                <div className={styles.text}>{p.text}</div>
                <div className={styles.button}>info</div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Carousel (solo proyectos con prioridad < 0) */}
      {carouselProyectos.length > 0 && (
        <>
          <div className="sectionTitle">Otros Proyectos</div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={styles.carouselContainer}
          >
            <CarouselProyectos proyectos={carouselProyectos} />
          </motion.div>
        </>
      )}
    </div>
  );
}
