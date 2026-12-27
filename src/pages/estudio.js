import { srcset } from "@/lib/imagen.mjs";
import { Correo } from "@/components/Correo";
import Link from "@/components/L";
import Layout from "@/components/Layout";
import { TituloXL, Aparece } from "@/components/Animado";
import { fotosEstudio, getProyecto, T as T_ES } from "@/lib/datos";
import { Letra } from "@/components/Marca";
import { useI18n } from "@/lib/i18n";

export default function Estudio() {
  const { T, U } = useI18n();
  const e = T.estudio;
  const sede = getProyecto("vilaragut4");
  const mano = fotosEstudio.find((f) => f.nombre === "idea-mano");
  const ws = fotosEstudio.find((f) => f.nombre === "ws-vilaragut");
  const fotos = fotosEstudio.filter((f) => !/^(idea|ws)/i.test(f.nombre || ""));
  const sub = U.estudioSub;
  return (
    <Layout titulo={U.menu.estudio} descripcion={e.perfil[0]} imagen={fotos[0]?.src}>
      <section className="bloque cab-pagina">
        <TituloXL texto={U.titEstudio} as="h1" />
        <nav className="subnav" aria-label={U.menu.estudio}>
          <a href="#perfil">{sub.perfil}</a><a href="#idea">{sub.idea}</a><a href="#significado">{sub.significado}</a><a href="#filosofia">{sub.filosofia}</a><a href="#valores">{sub.valores}</a><a href="#equipo">{sub.equipo}</a><a href="#work-store">{sub.workStore}</a>
        </nav>
      </section>

      <section id="perfil" className="bloque partido">
        {fotos[1] && <img src={fotos[1].m} alt={U.altSede} fetchPriority="high" />}
        <div>
          <h2 className="etiqueta">{U.perfil}</h2>
          {e.perfil.map((p, i) => <p key={i} className={i === 0 ? "entradilla" : ""}>{p}</p>)}
        </div>
      </section>

      <section id="idea" className="bloque idea">
        <TituloXL texto={U.titIdea} className="titulo-xl--seccion" />
        <div className="idea__rejilla">
          {mano && (
            <Aparece as="figure" className="idea__img">
              <img src={mano.src} srcSet={srcset(mano)} sizes="(max-width: 900px) 100vw, 60vw" alt={U.altMano} width={mano.w} height={mano.h} loading="lazy" />
            </Aparece>
          )}
          <Aparece className="idea__texto" style={{ "--i": 1 }}>
            <p className="idea__letra"><Letra i={0} className="letras__l" /><span>{e.significado[0].palabra}</span></p>
            <h2 className="declaracion__fuerte">{e.idea.titulo}</h2>
            {e.idea.textos.map((t, i) => <p key={i}>{t}</p>)}
          </Aparece>
        </div>
      </section>

      <section id="significado" className="bloque">
        <TituloXL texto={U.titSignificado} className="titulo-xl--seccion" />
        <dl className="letras">
          {e.significado.map((x, i) => (
            <div key={x.letra}><dt><Letra i={i} className="letras__l" />{x.palabra}</dt><dd>{x.texto}</dd></div>
          ))}
        </dl>
        <p className="letras__lema">{U.lemaSignificado}</p>
      </section>

      <section id="filosofia" className="bloque">
        <TituloXL texto={U.titFilosofia} className="titulo-xl--seccion" />
        <Aparece as="blockquote" className="cita">{e.filosofia.cita}</Aparece>
        <div className="columnas">
          {e.filosofia.textos.map((t, i) => <Aparece key={i} as="p" style={{ "--i": i }}>{t}</Aparece>)}
        </div>
      </section>

      <section className="bloque escenas">
        <TituloXL texto={U.titEscenas} className="titulo-xl--seccion" />
        <p className="declaracion__fuerte">{e.escenas.titulo}</p>
        <ul className="escenas__momentos" aria-label={U.titEscenas}>
          {e.escenas.momentos.map((m, i) => <li key={m} style={{ "--i": i }} data-anim="">{m}</li>)}
        </ul>
        <div className="columnas">
          {e.escenas.textos.map((t, i) => <Aparece key={i} as="p" style={{ "--i": i }}>{t}</Aparece>)}
        </div>
      </section>

      <section className="bloque manifiesto" aria-labelledby="manif">
        <TituloXL texto={U.titManifiesto} className="titulo-xl--seccion" />
        <ol className="manifiesto__lineas" id="manif">
          {e.manifiesto.map((l, i) => (
            <li key={l} data-anim="" style={{ "--i": i }}><span className="num">{String(i + 1).padStart(2, "0")}</span>{l}</li>
          ))}
        </ol>
        <p className="manifiesto__firma">HUMAN IA</p>
      </section>

      <section id="valores" className="bloque">
        <TituloXL texto={U.titValores} className="titulo-xl--seccion" />
        <p className="declaracion__fuerte">{e.personalidad.lema}</p>
        <p className="entradilla">{e.personalidad.texto}</p>
        <dl className="valores">
          {e.valores.map((v) => (<div key={v.titulo}><dt>{v.titulo}</dt><dd>{v.texto}</dd></div>))}
        </dl>
        <h3 className="etiqueta atributos__t">{U.atributos}</h3>
        <ul className="atributos">{e.personalidad.atributos.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>

      <section className="bloque legado">
        <TituloXL texto={U.titLegado} className="titulo-xl--seccion" />
        <p className="declaracion__fuerte">{e.legado.lema}</p>
        <dl className="valores areas">
          <div><dt>{U.oportunidad}</dt><dd>{e.legado.oportunidad}</dd></div>
          <div><dt>{U.ambicion}</dt><dd>{e.legado.ambicion}</dd></div>
        </dl>
        <ul className="experiencia">{e.experiencia.lineas.map((l, i) => <li key={l} data-anim="" style={{ "--i": i }}>{l}</li>)}</ul>
        <p className="entradilla">{e.experiencia.texto}</p>
        <p className="experiencia__cierre">{e.experiencia.cierre}</p>
      </section>

      <section id="equipo" className="bloque">
        <TituloXL texto={U.titEquipo} className="titulo-xl--seccion" />
        <p className="entradilla">{e.equipo.intro}</p>
        <dl className="valores areas">
          {e.equipo.areas.map((v) => (<div key={v.titulo}><dt>{v.titulo}</dt><dd>{v.texto}</dd></div>))}
        </dl>
        <p className="nota-rrhh">{U.rrhh} <Correo email={T_ES.contacto.rrhh} /></p>
      </section>

      <section id="work-store" className="bloque">
        <TituloXL texto={U.titWorkStore} className="titulo-xl--seccion" />
        <div className="partido ws">
          {ws && <Aparece as="figure" className="ws__img"><img src={ws.src} alt={U.altWs} width={ws.w} height={ws.h} loading="lazy" /></Aparece>}
          <div>
            <h2 className="etiqueta">Vilaragut 4 · Valencia</h2>
            <p className="entradilla">{e.workStore}</p>
            {sede && <Link className="enlace" href={`/proyectos/${sede.slug}/`}>{U.verSede}</Link>}
          </div>
        </div>
        <div className="mosaico">
          {[fotos[2], fotos[3], fotos[0]].filter(Boolean).map((f) => <img key={f.src} src={f.m} alt="Work-Store Λ E C O" loading="lazy" />)}
        </div>
        <h3 className="etiqueta">{U.marcas}</h3>
        <ul className="marcas">
          {e.marcas.map((m) => (
            <li key={m.nombre}>
              <a href={m.url} target="_blank" rel="noopener noreferrer" className={m.logo ? "" : "marcas__texto"}>
                {m.logo ? <img src={m.logo} alt={m.nombre} loading="lazy" /> : <><span className="marcas__nombre">{m.nombre}</span>{m.que && <span className="marcas__que">{m.que}</span>}</>}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
