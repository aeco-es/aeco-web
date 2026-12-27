import Link from "@/components/L";
import Layout from "@/components/Layout";
import { Logotipo, DescriptorLargo, FirmaTerritorio } from "@/components/Marca";
import { Tarjeta, Frase, conFrases } from "@/components/Proyectos";
import { TituloXL, Aparece } from "@/components/Animado";
import { srcset, sizesCompleta } from "@/lib/imagen.mjs";
import { TERRITORIOS, proyectos, inicio, fotosEstudio, T as T_ES } from "@/lib/datos";
import { useI18n, enIdioma } from "@/lib/i18n";

// Mosaico a dos columnas: si queda una casilla suelta, la completa otra frase
const pares = (l) => (l.length % 2 ? [...l, { frase: l.filter((x) => x.frase !== undefined).length }] : l);

export default function Inicio() {
  const { lang, T, U } = useI18n();
  const destacados = proyectos.filter((p) => p.destacado).map((p) => enIdioma(p, lang));
  const casos = destacados.filter((p) => p.caso?.queCambio).slice(0, 4);
  const e = T.estudio;
  const foto = (n) => fotosEstudio.find((f) => f.nombre === n);
  const numeradas = fotosEstudio.filter((f) => !/^(idea|ws)/i.test(f.nombre || ""));
  const cajasEstudio = [
    { titulo: U.cajaPerfil, texto: e.perfil[0], foto: numeradas[0], href: "/estudio/#perfil" },
    { titulo: U.cajaIdea, texto: e.idea.textos[0], foto: foto("idea-mano") || numeradas[1], href: "/estudio/#idea" },
    { titulo: U.cajaEquipo, texto: e.equipo.intro, foto: numeradas[4] || numeradas[2], href: "/estudio/#equipo" },
    { titulo: U.cajaWorkStore, texto: e.workStore, foto: foto("ws-vilaragut") || numeradas[3], href: "/estudio/#work-store" },
  ];
  const SECCIONES = [
    { href: "/proyectos/", label: U.menu.proyectos },
    { href: "/human-ia/", label: U.menu.humanIa },
    { href: "/estudio/", label: U.menu.estudio },
    { href: "/contacto/", label: U.menu.contacto },
  ];
  const pase = inicio.pase || [];
  const [d1, d2, d3] = T.inicio.declaracion;

  const c = T_ES.contacto;
  const datos = {
    "@context": "https://schema.org", "@type": "ProfessionalService", "@id": "https://www.aeco.es/#estudio",
    name: "Λ E C O", alternateName: ["AECO", "A E C O", "AECO estudio"], legalName: c.razonSocial, vatID: `ES${c.cif}`,
    url: "https://www.aeco.es/", image: "https://www.aeco.es" + inicio.poster, logo: "https://www.aeco.es/apple-touch-icon.png",
    description: U.descripcion, telephone: c.telefono, hasMap: c.mapa, sameAs: [c.instagram, c.linkedin],
    address: { "@type": "PostalAddress", streetAddress: "C/ Vilaragut, 4", postalCode: "46002", addressLocality: "Valencia", addressCountry: "ES" },
  };

  return (
    <Layout sobreImagen imagen={inicio.poster} datos={datos}>
      <section className="portada">
        <div className="pase portada__media" aria-hidden="true">
          {pase.map((x, i) => (
            <div key={x.src} className="pase__item">
              {/* Solo se descarga la primera pieza; las demás esperan en data-* y public/js/marca.js las pide de una en una */}
              {x.tipo === "video"
                ? (i === 0
                  ? <video src={x.src} poster={x.poster || undefined} muted playsInline autoPlay preload="auto" />
                  : <video data-src={x.src} data-poster={x.poster || undefined} muted playsInline preload="none" />)
                : (i === 0
                  ? <img sizes={sizesCompleta(x)} srcSet={srcset(x)} src={x.src} alt="" fetchPriority="high" />
                  : <img sizes={sizesCompleta(x)} data-srcset={srcset(x)} data-src={x.src} alt="" />)}
            </div>
          ))}
        </div>
        <div className="portada__texto">
          <h1 className="portada__firma">
            <span className="oculto">{U.h1Portada}</span>
            <Logotipo anim="dibuja" className="portada__logo" />
            <DescriptorLargo anim="aparece" className="portada__descriptor" />
            {T.inicio.titular && <span className="portada__titular">{T.inicio.titular}</span>}
          </h1>
        </div>
      </section>

      <nav className="menu-fila" aria-label={U.secciones}>
        {SECCIONES.map((m) => <Link key={m.href} href={m.href}>{m.label}</Link>)}
      </nav>

      <Aparece as="section" className="bloque bloque--estrecho declaracion">
        <p className="declaracion__fuerte">{d1}</p>
        <p className="declaracion__fuerte declaracion__centro">{d2}</p>
        <p className="declaracion__fuerte">{d3}</p>
        <p>{T.inicio.intro}</p>
        <h2 className="oculto">{U.comoTrabajamos}</h2>
        <div className="declaracion__porque">
          {T.inicio.porque.map((x, i) => (
            <div key={x.titulo}>
              <p className="num">{String(i + 1).padStart(2, "0")}</p>
              <h3>{x.titulo}</h3>
              <p>{x.texto}</p>
            </div>
          ))}
        </div>
      </Aparece>

      <section className="seccion">
        <TituloXL texto={U.titProyectos} />
        <p className="seccion__ir"><Link className="enlace" href="/proyectos/">{U.irProyectos}</Link></p>
        <div className="rejilla rejilla--dos">
          {pares(conFrases(destacados.slice(0, 12))).map((p, i) => p.frase !== undefined
            ? <Aparece key={`frase-${p.frase}`} style={{ "--i": i % 2 }}><Frase inicio={p.frase * 2} /></Aparece>
            : <Aparece key={p.slug} style={{ "--i": i % 2 }}><Tarjeta p={proyectos.find((q) => q.slug === p.slug)} /></Aparece>)}
        </div>
      </section>

      <section className="seccion">
        <TituloXL texto={U.titParaQuien} />
        <p className="seccion__ir"><Link className="enlace" href="/proyectos/">{U.cuatro}</Link></p>
        <div className="territorios">
          {TERRITORIOS.map((t, i) => {
            const x = T.territorios[t];
            return (
              <Aparece key={t} style={{ "--i": i }}>
                <Link href={`/territorios/${x.slug}/`} className="territorio" style={{ "--c": x.color }}>
                  <FirmaTerritorio territorio={t} className="territorio__firma" />
                  <p className="territorio__para">{x.paraQuien}</p>
                  <p className="territorio__ambito">{x.ambito}</p>
                </Link>
              </Aparece>
            );
          })}
        </div>
      </section>

      {casos.length > 0 && (
        <section className="seccion">
          <TituloXL texto="HUMAN IA" />
          <p className="seccion__ir"><Link className="enlace" href="/human-ia/">{U.loQueCambio}</Link></p>
          <div className="cajas">
            {casos.map((p, i) => (
              <Aparece key={p.slug} style={{ "--i": i % 2 }}>
                <Link href={`/proyectos/${p.slug}/`} className="caja">
                  <span className="caja__img"><img src={(p.fotos[1] || p.fotos[0])?.m} alt="" loading="lazy" /></span>
                  <h3 className="caja__titulo">{p.titulo}</h3>
                  <p className="caja__texto">{p.caso.queCambio.split(/[.:]\s/)[0].replace(/\.$/, "")}</p>
                </Link>
              </Aparece>
            ))}
          </div>
        </section>
      )}

      <section className="seccion">
        <TituloXL texto={U.titEstudio} />
        <p className="seccion__ir"><Link className="enlace" href="/estudio/">{U.irEstudio}</Link></p>
        <div className="cajas">
          {cajasEstudio.map((c, i) => (
            <Aparece key={c.titulo} style={{ "--i": i % 2 }}>
              <Link href={c.href} className="caja">
                <span className="caja__img">{c.foto && <img src={c.foto.m} alt="" loading="lazy" />}</span>
                <h3 className="caja__titulo">{c.titulo}</h3>
                <p className="caja__texto">{c.texto}</p>
              </Link>
            </Aparece>
          ))}
        </div>
      </section>

      <Aparece as="section" className="bloque llamada">
        <TituloXL texto={U.titHablamos} />
        <p>{U.llamada}</p>
        <Link className="boton" href="/contacto/">{U.cuentanos}</Link>
      </Aparece>
    </Layout>
  );
}
