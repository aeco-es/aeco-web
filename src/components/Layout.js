import { Correo } from "@/components/Correo";
import Head from "next/head";
import Link from "@/components/L";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { Logotipo, DescriptorLargo } from "@/components/Marca";
import { T, inicio } from "@/lib/datos";
import { useI18n } from "@/lib/i18n";

const SITIO = "https://www.aeco.es";

// Dirección de esta misma página en el otro idioma
const otraRuta = (asPath, lang) => {
  const p = asPath.split("#")[0];
  if (lang === "en") return p.replace(/^\/en(\/|$)/, "/") || "/";
  return "/en" + (p === "/" ? "/" : p);
};

// Descripción para buscadores: 155 caracteres como máximo, sin cortar palabras
const resumir = (t, n = 155) => { t = t.replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, n - 1).replace(/[\s,;:.·—-]+\S*$/, "") + "…"; };

export default function Layout({ titulo, descripcion, imagen = inicio.poster, children, sobreImagen = false, noindex = false, datos = null }) {
  const router = useRouter();
  const { lang, T: TT, U } = useI18n();
  const [abierto, setAbierto] = useState(false);
  const [scroll, setScroll] = useState(false);
  const boton = useRef(null);
  const MENU = [
    { href: "/proyectos/", label: U.menu.proyectos },
    { href: "/human-ia/", label: U.menu.humanIa },
    { href: "/estudio/", label: U.menu.estudio },
    { href: "/contacto/", label: U.menu.contacto },
  ];

  useEffect(() => {
    const f = () => setScroll(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setAbierto(false), [router.asPath]);
  // Menú abierto: Escape lo cierra, la página de detrás no se desplaza ni recibe el foco
  useEffect(() => {
    if (!abierto) return;
    const esc = (e) => { if (e.key === "Escape") { setAbierto(false); boton.current?.focus(); } };
    const detras = document.querySelectorAll("#contenido, .pie");
    detras.forEach((x) => { x.inert = true; });
    const prev = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", esc);
    return () => { detras.forEach((x) => { x.inert = false; }); document.documentElement.style.overflow = prev; document.removeEventListener("keydown", esc); };
  }, [abierto]);
  useEffect(() => { if (typeof window !== "undefined" && window.aecoAnimar) window.aecoAnimar(); }, [router.asPath]);

  const t = titulo ? `${titulo} · Λ E C O` : U.tituloPortada;
  const d = resumir(descripcion || U.descripcion);
  const claro = sobreImagen && !scroll && !abierto;
  const canon = router.asPath.split(/[?#]/)[0];
  const alt = noindex ? (lang === "en" ? "/" : "/en/") : otraRuta(canon, lang);
  const urlEs = noindex ? "/" : lang === "es" ? canon : alt, urlEn = noindex ? "/en/" : lang === "en" ? canon : alt;

  return (
    <>
      <Head>
        <title>{t}</title>
        <meta name="description" content={d} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta property="og:title" content={t} />
        <meta property="og:description" content={d} />
        <meta property="og:site_name" content="Λ E C O" />
        <meta property="og:locale" content={lang === "en" ? "en_GB" : "es_ES"} />
        <meta property="og:locale:alternate" content={lang === "en" ? "es_ES" : "en_GB"} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={SITIO + imagen} />
        <meta property="og:image:alt" content={t} />
        <meta name="twitter:card" content="summary_large_image" />
        {noindex ? <meta name="robots" content="noindex" /> : <>
          <meta property="og:url" content={SITIO + canon} />
          <link rel="canonical" href={SITIO + canon} />
          <link rel="alternate" hrefLang="es" href={SITIO + urlEs} />
          <link rel="alternate" hrefLang="en" href={SITIO + urlEn} />
          <link rel="alternate" hrefLang="x-default" href={SITIO + urlEs} />
        </>}
        {datos && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />}
      </Head>

      <a className="saltar" href="#contenido">{U.saltar}</a>
      <header className={`cabecera ${claro ? "cabecera--clara" : ""} ${claro && sobreImagen === "ficha" ? "cabecera--ficha" : ""} ${scroll || abierto ? "cabecera--fondo" : ""}`}>
        <nav className="cabecera__lado idiomas" aria-label={U.idioma}>
          <a href={urlEs} hrefLang="es" lang="es" className={lang === "es" ? "activo" : ""} aria-current={lang === "es" ? "true" : undefined}>ES</a>
          <a href={urlEn} hrefLang="en" lang="en" className={lang === "en" ? "activo" : ""} aria-current={lang === "en" ? "true" : undefined}>EN</a>
        </nav>
        <Link href="/" className="cabecera__logo" aria-label={U.inicio}>
          <Logotipo />
        </Link>
        <button ref={boton} className="cabecera__boton" aria-expanded={abierto} aria-controls="menu" aria-label={abierto ? U.cerrarMenu : U.abrirMenu} onClick={() => setAbierto(!abierto)}>
          {/* Las tres barras de la E del logotipo Λ E C O */}
          <svg className="rayas" viewBox="0 0 120.31 210.86" aria-hidden="true" fill="currentColor">
            <rect className="rayas__1" x="0" y="0" width="120.31" height="34.47" />
            <rect className="rayas__2" x="0" y="89.21" width="104.78" height="32.75" />
            <rect className="rayas__3" x="0" y="179.74" width="120.31" height="31.12" />
          </svg>
        </button>
        <nav id="menu" className={`menu ${abierto ? "menu--abierto" : ""}`} aria-label={U.principal}>
          {MENU.map((m, i) => (
            <Link key={m.href} href={m.href} style={{ "--i": i }} className={canon.replace(/^\/en/, "").startsWith(m.href) ? "activo" : ""} aria-current={canon.replace(/^\/en/, "") === m.href ? "page" : undefined}>
              {m.label}
            </Link>
          ))}
          <p className="menu__pie">
            {["EDUCATION", "WORK", "CIVIC", "CARE"].map((x) => (
              <Link key={x} href={`/territorios/${T.territorios[x].slug}/`} className="menu__terr" style={{ "--c": T.territorios[x].color }}>{x}</Link>
            ))}
            <a href={alt} hrefLang={lang === "en" ? "es" : "en"} className="menu__idioma">{U.otraLengua}</a>
          </p>
        </nav>
      </header>

      <main id="contenido" lang={lang}>{children}</main>

      <footer className="pie">
        <div className="pie__lema">
          {TT.lemaCierre.map((l) => <p key={l}>{l}</p>)}
        </div>
        <div className="pie__cols">
          <div>
            <h2 className="etiqueta">{U.direccion}</h2>
            <p><a href={T.contacto.mapa} target="_blank" rel="noopener noreferrer">{T.contacto.direccion}</a></p>
          </div>
          <div>
            <h2 className="etiqueta">{U.contacto}</h2>
            <p><Correo email={T.contacto.email} /><br />
              <a href={`tel:${T.contacto.telefono.replace(/\s/g, "")}`}>{T.contacto.telefono}</a></p>
          </div>
          <div>
            <h2 className="etiqueta">{U.trabaja}</h2>
            <p><Correo email={T.contacto.rrhh} /></p>
          </div>
          <div>
            <h2 className="etiqueta">{U.siguenos}</h2>
            <p><a href={T.contacto.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> · <a href={T.contacto.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
          </div>
        </div>
        <div className="pie__marca">
          <Logotipo className="pie__logo" />
          <DescriptorLargo className="pie__descriptor" />
        </div>
        <p className="pie__legal">© {new Date().getFullYear()} {T.contacto.razonSocial} · <Link href="/aviso-legal/">{U.aviso}</Link> · <a href={alt} hrefLang={lang === "en" ? "es" : "en"}>{U.otraLengua}</a></p>
      </footer>
    </>
  );
}

export function Cuadro({ t }) {
  return <span className="cuadro" style={{ background: T.territorios[t]?.color }} aria-hidden="true" />;
}
