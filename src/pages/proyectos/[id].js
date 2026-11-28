import React, { useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Contact from "@/components/contacto/contacto";
import BurgerMenu from "@/components/burgerMenu/burgerMenu";
import TopBar from "@/components/topBar/topBar";
import CarouselProyectos from "@/components/carouselProyectos/carouselProyectos";
import LoadingScreen from "@/components/loadingScreen/loadingScreen";
import Proyecto from "./proyecto";

import { contenido, proyectos as todosLosProyectos } from "@/lib/contenido";

// Una página estática por proyecto (www.aeco.es/proyectos/<slug>)
export async function getStaticPaths() {
  return { paths: todosLosProyectos.map((p) => ({ params: { id: p.slug } })), fallback: false };
}
export async function getStaticProps() {
  return { props: {} };
}

export default function ProyectoDetallePage() {
  const router = useRouter();
  const { id: slug } = router.query;

  const [proyecto, setProyecto] = useState(null);
  const [otrosProyectos, setOtrosProyectos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const fetchData = async () => {
      try {
        // Traemos el proyecto por slug
        const resProyecto = await contenido(`/api/proyectos?filters[slug][$eq]=${slug}`);
        const proyecto = await resProyecto.json();
        const proyectoData = proyecto.data[0];
        setProyecto(proyectoData);

        // Traemos todos los demás proyectos
        const resTodos = await contenido("/api/proyectos");
        const todosData = await resTodos.json();

        const otrosProyectosFormatted = todosData.data
          .map((p) => ({
            id: p.id,
            title: p.titulo,
            text: p.lema,
            image:
              (p.portada?.formats?.medium?.url || p.portada?.url),
            slug: p.slug,
            prioridad: p.prioridad ?? -1,
          }))
          .sort((a, b) => a.prioridad - b.prioridad);

        setOtrosProyectos(otrosProyectosFormatted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading) return <LoadingScreen />;
  if (!proyecto) return <div>Proyecto no encontrado</div>;

  const { titulo } = proyecto;
  return (
    <>
      <Head>
        <title>AECO - {titulo}</title>
      </Head>
      <div id="outer-container">
        <BurgerMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
        <TopBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      </div>

      <div id="page-wrap">
        <Proyecto proyecto={proyecto} />
        <div className="sectionTitle">Otros proyectos</div>
        <CarouselProyectos proyectos={otrosProyectos} />
        <Contact />
      </div>
    </>
  );
}
