import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import Layout, { Cuadro } from "@/components/Layout";
import { Rejilla, Indice } from "@/components/Proyectos";
import { TituloXL } from "@/components/Animado";
import { TERRITORIOS, proyectos, terrPorSlug, grupoEstado } from "@/lib/datos";
import { useI18n } from "@/lib/i18n";

const ESTADOS = ["construidos", "en-curso", "propuestas"];

export default function Proyectos() {
  const router = useRouter();
  const { T, U, r } = useI18n();
  const [t, setT] = useState("");
  const [estado, setEstado] = useState("");
  const [vista, setVista] = useState("imagenes");

  useEffect(() => {
    if (!router.isReady) return;
    setT(terrPorSlug(router.query.t) || "");
    setEstado(ESTADOS.includes(router.query.estado) ? router.query.estado : "");
  }, [router.isReady, router.query.t, router.query.estado]);

  const cambiar = (nt, ne) => {
    const q = {};
    if (nt) q.t = T.territorios[nt].slug;
    if (ne) q.estado = ne;
    router.replace({ pathname: r("/proyectos/"), query: q }, undefined, { shallow: true, scroll: false });
  };

  const lista = useMemo(() => proyectos.filter((p) => (!t || p.territorio === t) && (!estado || grupoEstado(p) === estado)), [t, estado]);
  const etiquetas = { construidos: U.construidos, "en-curso": U.enCurso, propuestas: U.propuestas };

  return (
    <Layout titulo={U.menu.proyectos} descripcion={U.proyectosDesc}>
      <section className="bloque cab-pagina">
        <TituloXL texto={U.titProyectos} as="h1" />
        <p className="entradilla">{U.proyectosEntradilla}</p>
      </section>

      <section className="bloque">
        <h2 className="oculto">{U.filtrar}</h2>
        <div className="filtros" role="group" aria-label={U.filtrar}>
          <div className="filtros__grupo" role="group" aria-label={U.grupoTerritorio}>
            <button data-ft="" aria-pressed={!t} className={!t ? "activo" : ""} onClick={() => cambiar("", estado)}>{U.todos}</button>
            {TERRITORIOS.map((x) => (
              <button key={x} data-ft={x} aria-pressed={t === x} className={t === x ? "activo" : ""} onClick={() => cambiar(x, estado)}>
                <Cuadro t={x} /> {x}
              </button>
            ))}
          </div>
          <div className="filtros__grupo" role="group" aria-label={U.grupoEstado}>
            <button data-fe="" aria-pressed={!estado} className={!estado ? "activo" : ""} onClick={() => cambiar(t, "")}>{U.todos}</button>
            {ESTADOS.map((e) => <button key={e} data-fe={e} aria-pressed={estado === e} className={estado === e ? "activo" : ""} onClick={() => cambiar(t, e)}>{etiquetas[e]}</button>)}
            <span className="filtros__sep" />
            <button data-fv="imagenes" aria-pressed={vista === "imagenes"} className={vista === "imagenes" ? "activo" : ""} onClick={() => setVista("imagenes")}>{U.imagenes}</button>
            <button data-fv="indice" aria-pressed={vista === "indice"} className={vista === "indice" ? "activo" : ""} onClick={() => setVista("indice")}>{U.indice}</button>
          </div>
        </div>
        {t && <p className="filtros__para">{T.territorios[t].paraQuien} · {T.territorios[t].ambito}</p>}
        {lista.length === 0 && <p>{U.sinResultados}</p>}
        <div data-vista="imagenes" hidden={vista !== "imagenes"}><Rejilla lista={lista} prioridad={1} /></div>
        <div data-vista="indice" hidden={vista !== "indice"}><Indice lista={lista} /></div>
      </section>
    </Layout>
  );
}
