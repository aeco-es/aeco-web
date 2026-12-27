import generado from "@/datos/contenido.json";
import textos from "../../contenido/textos-web.json";

// Estilo Λ E C O: los textos no terminan en punto (se mantienen los puntos interiores y las abreviaturas tipo s.l.)
export const sinPunto = (t) => (typeof t === "string" && !/(\.\.|\b\p{L}\.\p{L}\.)\s*$/u.test(t) ? t.replace(/\.(\s*)$/, "$1") : t);
export const limpiar = (v, k) => (k === "contacto" ? v : Array.isArray(v) ? v.map((x) => limpiar(x)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, limpiar(b, a)])) : sinPunto(v));
// «Λ E C O» y «A E C O» con espacios duros: la marca nunca se parte entre dos líneas
export const juntar = (v) => (typeof v === "string" ? v.replace(/([ΛA]) E C O/g, "$1\u00A0E\u00A0C\u00A0O") : Array.isArray(v) ? v.map(juntar) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, juntar(x)])) : v);
export const T = juntar(limpiar(textos));
export const proyectos = juntar(generado.proyectos);
export const equipo = generado.equipo;
export const fotosEstudio = generado.estudio;
export const inicio = generado.inicio;
export const TERRITORIOS = ["EDUCATION", "WORK", "CIVIC", "CARE"];
export const terr = (t) => T.territorios[t];
export const terrPorSlug = (s) => TERRITORIOS.find((t) => T.territorios[t].slug === s);
export const getProyecto = (slug) => proyectos.find((p) => p.slug === slug) || null;
// Grupos de estado: construido · en curso (obra, desarrollo, proyecto) · propuesta (concurso)
export const grupoEstado = (p) => (/concurso|propuesta/i.test(p.estadoEs || p.estado) ? "propuestas" : /en obra|en desarrollo|en curso|proyecto/i.test(p.estadoEs || p.estado) ? "en-curso" : "construidos");
export const enCurso = (p) => grupoEstado(p) === "en-curso";
export const fechaCorta = (p, lang = "es") => {
  const g = grupoEstado(p);
  if (g === "en-curso") return lang === "en" ? "Ongoing" : "En curso";
  if (g === "propuestas") return (lang === "en" ? "Competition " : "Concurso ") + (p.anyo || "").trim();
  return (p.anyo.split(/[–-]/).filter(Boolean).pop() || p.anyo).trim();
};
