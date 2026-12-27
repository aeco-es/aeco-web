import Link from "@/components/L";
import Layout, { Cuadro } from "@/components/Layout";
import { Tarjeta } from "@/components/Proyectos";
import { proyectos, getProyecto, fechaCorta } from "@/lib/datos";
import { useI18n, enIdioma } from "@/lib/i18n";
import { TituloXL, Aparece } from "@/components/Animado";
import { srcset, sizesCompleta } from "@/lib/imagen.mjs";

export async function getStaticPaths() {
  return { paths: proyectos.map((p) => ({ params: { id: p.slug } })), fallback: false };
}
export async function getStaticProps({ params }) {
  return { props: { slug: params.id } };
}

function Foto({ f, titulo, prioridad, className = "" }) {
  const { lang } = useI18n();
  if (!f) return null;
  if (f.tipo === "video") {
    return (
      <figure className={`foto ${f.h > f.w ? "foto--vertical" : ""} ${className}`}>
        {/* Solo para ver: public/js/marca.js lo pide al acercarse y lo mueve en bucle mientras se ve; sin controles ni pantalla completa */}
        <video className="video-fijo" src={f.src} width={f.w} height={f.h} muted loop playsInline preload="none" disablePictureInPicture controlsList="nodownload nofullscreen noremoteplayback" tabIndex={-1} aria-hidden="true" onContextMenu={(e) => e.preventDefault()} />
      </figure>
    );
  }
  return (
    <figure className={`foto ${f.h > f.w ? "foto--vertical" : f.w > f.h * 4 ? "foto--panoramica" : ""} ${className}`}>
      <img src={f.src} srcSet={srcset(f)} sizes="(max-width: 900px) 100vw, 80vw" alt={f.alt || titulo} width={f.w} height={f.h} loading={prioridad ? "eager" : "lazy"} decoding="async" />
    </figure>
  );
}

// Descripción para buscadores: hasta 155 caracteres, sin cortar palabras
const resumen = (t) => (t.length <= 155 ? t : t.slice(0, 154).replace(/\s+\S*$/, "").replace(/[\s,;:.·—-]+$/, "") + "…");

export default function Proyecto({ slug }) {
  const { lang, T, U } = useI18n();
  const p = enIdioma(getProyecto(slug), lang);
  const x = T.territorios[p.territorio];
  const i = proyectos.findIndex((q) => q.slug === slug);
  const siguiente = enIdioma(proyectos[(i + 1) % proyectos.length], lang);
  const mismos = proyectos.filter((q) => q.territorio === p.territorio && q.slug !== slug).slice(0, 3);
  // Orden de la carpeta: el 01 (foto o vídeo) abre la ficha, luego el texto y después el resto
  const primero = p.galeria[0];
  const portada = p.fotos[0];
  const antes = p.antes || [];
  const croquis = p.croquis || [];
  const conAntes = antes.length > 0;
  // Con imágenes del estado previo, el reto y lo que cambió se cuentan en «Antes y después»
  const caso = [[U.paraQuien, p.caso.paraQuien], ...(conAntes ? [] : [[U.reto, p.caso.reto], [U.queCambio, p.caso.queCambio]])].filter(([, v]) => v);
  const despues = p.despues?.length ? p.despues : [p.fotos.find((f, n) => n > 0 && f.w >= f.h) || portada].filter(Boolean);
  // Las fotos de los pasos ilustrados («### » en la ficha) y las de «Lo que mejora» no se repiten en la galería
  const pasos = p.pasos || [];
  const usadas = new Set([...pasos.flatMap((g) => g.items.map((it) => it.foto?.src)), ...(conAntes ? despues.map((f) => f.src) : [])]);
  const resto = p.galeria.slice(1).filter((f) => !usadas.has(f.src));

  const grandes = [[U.anyo, p.anyo || fechaCorta(p, lang)], [U.superficie, p.superficie]].filter(([, v]) => v);
  const otros = [[U.lugar, p.lugar], [U.estado, p.estado], [U.intervencion, p.tipo], [U.cliente, p.cliente]].filter(([, v]) => v);

  const SITIO = "https://www.aeco.es" + (lang === "en" ? "/en" : "");
  const datos = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [[U.menu.proyectos, "/proyectos/"], [`${p.territorio} · ${x.paraQuien}`, `/territorios/${x.slug}/`], [p.titulo, `/proyectos/${slug}/`]]
      .map(([name, r], n) => ({ "@type": "ListItem", position: n + 1, name, item: SITIO + r })),
  };

  return (
    <Layout titulo={p.titulo} descripcion={resumen(p.entradilla)} imagen={portada?.src} sobreImagen={p.cabeceraClara ? "ficha" : false} datos={datos}>
      <article className="ficha" style={{ "--c": x.color }}>
        {primero && (
          <div className={`ficha__portada ${p.cabeceraClara ? "ficha__portada--velo" : ""}`}>
            {primero.tipo === "video" ? (
              <video className="video-fijo" src={primero.src} poster={primero.poster} autoPlay muted loop playsInline preload="auto" disablePictureInPicture controlsList="nodownload nofullscreen noremoteplayback" tabIndex={-1} aria-hidden="true" />
            ) : (
              <img src={primero.src} srcSet={srcset(primero)} sizes={sizesCompleta(primero)} alt={(lang === "es" && primero.alt) || p.titulo} fetchPriority="high" />
            )}
          </div>
        )}

        <header className="ficha__cab">
          <p className="ficha__terr"><Link href={`/territorios/${x.slug}/`}><Cuadro t={p.territorio} /> {p.territorio} · {x.paraQuien}</Link></p>
          <TituloXL texto={p.titulo} as="h1" />
          <p className="ficha__linea">{p.lugar} · {fechaCorta(p, lang)}</p>
        </header>

        <section id="info" className="ficha__info">
          <Aparece className="bloque bloque--estrecho">
            {p.lema && <h2 className="ficha__lema">{p.lema}</h2>}
            {p.entradilla && <p className="declaracion__fuerte">{p.entradilla}</p>}
          </Aparece>

          {caso.length > 0 && (
            <div className="bloque">
              <dl className="ficha__caso">
                {caso.map(([k, v], n) => (<Aparece key={k} style={{ "--i": n }}><dt>{k}</dt><dd>{v}</dd></Aparece>))}
              </dl>
            </div>
          )}

          <Aparece className="bloque bloque--estrecho ficha__cifras">
            {grandes.map(([k, v]) => (<div key={k} className="cifra"><p className="cifra__k">{k}</p><p className="cifra__v">{v}</p></div>))}
          </Aparece>
          <dl className="bloque bloque--estrecho ficha__datos">
            {otros.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </section>

        {croquis.length > 0 && (
          <section className="bloque croquis" aria-labelledby="croquis-t">
            <div className="croquis__cab">
              <h2 id="croquis-t" className="etiqueta">{U.croquis}</h2>
              <p className="croquis__texto">{U.croquisTexto}</p>
            </div>
            <div className={`croquis__hojas croquis__hojas--${Math.min(croquis.length, 3)}`}>
              {croquis.map((f) => (
                <Aparece key={f.src} as="figure" className={`croquis__hoja ${croquis.length > 1 && f.w > f.h * 1.25 ? "croquis__hoja--ancha" : ""}`}>
                  <img src={f.src} srcSet={srcset(f)} sizes="(max-width: 900px) 100vw, 60vw" alt={`${U.croquis.toLowerCase()} · ${p.titulo}`} width={f.w} height={f.h} loading="lazy" decoding="async" />
                </Aparece>
              ))}
            </div>
          </section>
        )}

        {conAntes && (
          <section className="bloque antes-despues" aria-labelledby="ad-t">
            <TituloXL texto={U.antesDespues} className="titulo-xl--seccion" />
            <div className="ad">
              <Aparece className="ad__col ad__col--antes">
                <h3 id="ad-t" className="etiqueta">{U.antes}</h3>
                {p.caso.reto && <p className="ad__texto">{p.caso.reto}</p>}
                <div className={`ad__fotos ad__fotos--${Math.min(antes.length, 4)}`}>
                  {antes.map((f) => <img key={f.src} src={f.m} alt={`${U.antes} · ${p.titulo}`} width={f.w} height={f.h} loading="lazy" decoding="async" />)}
                </div>
              </Aparece>
              <Aparece className="ad__col ad__col--despues" style={{ "--i": 1 }}>
                <h3 className="etiqueta">{U.despues}</h3>
                {p.caso.queCambio && <p className="ad__texto">{p.caso.queCambio}</p>}
                {despues.length > 0 && <div className={`ad__fotos ad__fotos--1 ${despues.length > 1 ? "ad__fotos--pila" : ""}`}>{despues.map((f) => <img key={f.src} src={f.m} srcSet={srcset(f)} sizes="(max-width: 900px) 100vw, 50vw" alt={f.alt || p.titulo} width={f.w} height={f.h} loading="lazy" decoding="async" />)}</div>}
              </Aparece>
            </div>
          </section>
        )}

        {pasos.map((g) => (
          <section key={g.titulo} className="bloque pasos">
            <TituloXL texto={g.titulo} className="titulo-xl--seccion" />
            {g.intro && <p className="pasos__intro">{g.intro}</p>}
            <ol className="pasos__lista">
              {g.items.map((it, n) => (
                <Aparece key={it.nombre} as="li" className="paso" style={{ "--i": n % 2 }}>
                  {it.foto && <img src={it.foto.m} srcSet={srcset(it.foto)} sizes="(max-width: 760px) 100vw, 50vw" alt={it.foto.alt || it.titulo || it.nombre} width={it.foto.w} height={it.foto.h} loading="lazy" decoding="async" />}
                  <div className="paso__texto">
                    <p className="paso__num" aria-hidden="true">{n + 1}</p>
                    <div>
                      <h3><span className="paso__nombre">{it.nombre}</span>{it.titulo && <span className="paso__titulo">{it.titulo}</span>}</h3>
                      <p>{it.texto}</p>
                    </div>
                  </div>
                </Aparece>
              ))}
            </ol>
          </section>
        ))}

        {p.bloques.length > 0 && (
          <div className="ficha__bloques bloque bloque--estrecho">
            {p.bloques.map((b) => (
              <section key={b.titulo}>
                <h2>{b.titulo}</h2>
                {b.texto.split(/\n\s*\n/).map((t, k) => <p key={k}>{t}</p>)}
              </section>
            ))}
          </div>
        )}

        {resto.length > 0 && (
          <div id="imagenes" className="ficha__galeria">
            {resto.map((f) => <Aparece key={f.src}><Foto f={f} titulo={p.titulo} /></Aparece>)}
          </div>
        )}

        <nav className="ficha__nav bloque" aria-label={U.masProyectos}>
          {mismos.length > 0 && (
            <>
              <h2 className="etiqueta">{U.masEn} {p.territorio}</h2>
              <div className="rejilla">{mismos.map((q) => <Tarjeta key={q.slug} p={q} />)}</div>
            </>
          )}
          <p className="ficha__sig">
            <Link className="enlace" href="/proyectos/">{U.todosProyectos}</Link>
            <Link className="enlace" href={`/proyectos/${siguiente.slug}/`}>{U.siguiente}: {siguiente.titulo}</Link>
          </p>
        </nav>
      </article>
    </Layout>
  );
}
