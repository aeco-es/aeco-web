import { useEffect, useState } from "react";
import NextLink from "next/link";
import Layout from "@/components/Layout";
import { UI, ruta } from "@/lib/i18n";
export default function NoEncontrada() {
  // GitHub Pages sirve este mismo archivo para cualquier dirección: el idioma se decide por la ruta pedida
  const [lang, setLang] = useState("es");
  useEffect(() => { if (window.location.pathname.startsWith("/en/")) setLang("en"); }, []);
  const U = UI[lang];
  return (
    <Layout titulo={U.noEncontrada} noindex>
      <section className="bloque bloque--estrecho cab-pagina" lang={lang}>
        <h1>{U.noExiste}</h1>
        <p className="entradilla">{U.noExisteSub}</p>
        <NextLink className="enlace" href={ruta(lang, "/proyectos/")}>{U.todosProyectos}</NextLink>
      </section>
    </Layout>
  );
}
