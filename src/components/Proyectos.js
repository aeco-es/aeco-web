import Link from "@/components/L";
import { Cuadro } from "@/components/Layout";
import { PalabraTerritorio } from "@/components/Marca";
import { fechaCorta, grupoEstado, T } from "@/lib/datos";
import { useI18n, enIdioma } from "@/lib/i18n";
import { Fragment, useEffect, useState } from "react";
import { srcset } from "@/lib/imagen.mjs";

export function Tarjeta({ p: p0, prioridad = false }) {
  const { lang } = useI18n();
  const p = enIdioma(p0, lang);
  const f = p.fotos[0];
  return (
    <Link href={`/proyectos/${p.slug}/`} className="tarjeta" data-t={p.territorio} data-e={grupoEstado(p)}>
      <div className="tarjeta__img">
        {f && <img src={f.m} srcSet={srcset(f)} sizes="(max-width: 760px) 100vw, 50vw" alt={f.alt || ""} width={f.w} height={f.h} loading={prioridad ? "eager" : "lazy"} fetchPriority={prioridad ? "high" : undefined} decoding="async" />}
        <div className="tarjeta__capa" style={{ "--c": T.territorios[p.territorio]?.color }}>
          <PalabraTerritorio territorio={p.territorio} anim="dibuja" className="tarjeta__terr" />
          <h3 className="tarjeta__titulo">{p.titulo}</h3>
          <p className="tarjeta__datos">{p.lugar} · {fechaCorta(p, lang)}</p>
        </div>
      </div>
    </Link>
  );
}

// Casillas de frase en el mosaico: fondo blanco, una frase de la marca que se escribe letra a letra
// con un trazo a mano debajo, y que va cambiando (como los GIF de la marca)
const CICLO = 7000;
export function Frase({ inicio = 0 }) {
  const { T } = useI18n();
  const frases = T.mosaico?.frases || [];
  const [n, setN] = useState(inicio % Math.max(frases.length, 1));
  useEffect(() => {
    if (frases.length < 2 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setN((k) => (k + 1) % frases.length), CICLO);
    return () => clearInterval(id);
  }, [frases.length]);
  const f = (frases[n] || "").toUpperCase();
  return (
    <div className="frase" aria-live="off">
      <p className="frase__texto" key={n}>
        <span className="oculto">{f}</span>
        {f.split(" ").map((w, j, ws) => {
          const base = ws.slice(0, j).join(" ").length + (j ? 1 : 0);
          return <Fragment key={j}><span className="frase__palabra" aria-hidden="true">{[...w].map((c, k) => <span key={k} style={{ "--i": base + k }}>{c}</span>)}</span>{j < ws.length - 1 ? " " : ""}</Fragment>;
        })}
        <svg className="frase__trazo" viewBox="0 0 140 22" aria-hidden="true" style={{ "--n": f.length }}>
          <path d="M2 19 C 22 15, 48 9, 82 5.5 S 128 2.5, 138 3" pathLength="1" />
        </svg>
      </p>
    </div>
  );
}
// Posiciones de las frases en el mosaico: 2.ª y 5.ª casilla y, después, cada 7
export const conFrases = (lista) => {
  const out = []; let f = 0;
  lista.forEach((p, i) => {
    const pos = out.length;
    if (pos === 1 || pos === 4 || (pos > 4 && (pos - 4) % 7 === 0)) out.push({ frase: f++ });
    out.push(p);
  });
  return out;
};

export function Rejilla({ lista, prioridad = 0 }) {
  return (
    <div className="rejilla">
      {conFrases(lista).map((p, i) => p.frase !== undefined ? <Frase key={`frase-${p.frase}`} inicio={p.frase * 2} /> : <Tarjeta key={p.slug} p={p} prioridad={i < prioridad} />)}
    </div>
  );
}

export function Indice({ lista }) {
  const { lang } = useI18n();
  return (
    <ol className="indice">
      {lista.map((p0) => {
        const p = enIdioma(p0, lang);
        return (
          <li key={p.slug} data-t={p.territorio} data-e={grupoEstado(p)}>
            <Link href={`/proyectos/${p.slug}/`}>
              <span className="indice__nombre">{p.titulo}</span>
              <span className="indice__lugar">{p.lugar}</span>
              <span className="indice__terr"><Cuadro t={p.territorio} /> {p.territorio}</span>
              <span className="indice__anyo">{fechaCorta(p, lang)}</span>
              {p.fotos[0] && <img className="indice__previa" src={p.fotos[0].m} alt="" loading="lazy" />}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
