// Idiomas de la web: español (raíz) e inglés (/en/...)
import { useRouter } from "next/router";
import textosEs from "../../contenido/textos-web.json";
import textosEn from "../../contenido/textos-web.en.json";
import { T as T_ES, limpiar, juntar } from "@/lib/datos";

const mezclar = (a, b) => {
  if (Array.isArray(b) || typeof b !== "object" || b === null) return b === undefined ? a : b;
  const r = { ...a };
  for (const k of Object.keys(b)) r[k] = mezclar(a?.[k], b[k]);
  return r;
};
export const T_EN = juntar(limpiar(mezclar(textosEs, textosEn)));

export const UI = juntar({
  es: {
    menu: { proyectos: "Proyectos", humanIa: "HUMAN IA", estudio: "Estudio", contacto: "Contacto" },
    tituloPortada: "Λ E C O · Estudio de arquitectura en Valencia · Human Interaction Architecture", h1Portada: "Λ E C O, estudio de arquitectura en Valencia", principal: "Principal", secciones: "Secciones", comoTrabajamos: "Cómo trabajamos", saltar: "Saltar al contenido", abrirMenu: "Abrir menú", cerrarMenu: "Cerrar menú", inicio: "Λ E C O, inicio",
    direccion: "Dirección", contacto: "Contacto", trabaja: "Trabaja con nosotros", siguenos: "Síguenos", aviso: "Aviso legal y privacidad",
    descripcion: "Estudio de arquitectura en Valencia. Proyectos a medida de las personas que los usan: centros educativos, espacios de trabajo, equipamientos públicos y espacios de cuidado.",
    idioma: "Idioma", secciones: "Secciones", principal: "Principal", otraLengua: "English", otraCorta: "EN", estaCorta: "ES",
    // portada
    titProyectos: "PROYECTOS", titParaQuien: "PARA QUIEN", titEstudio: "ESTUDIO", titHablamos: "¿HABLAMOS?",
    irProyectos: "Ir a proyectos", cuatro: "Cuatro territorios, un mismo criterio", loQueCambio: "Lo que cambió para quien usa cada espacio", irEstudio: "Ir al estudio",
    cajaPerfil: "Perfil", cajaIdea: "La idea", cajaEquipo: "Equipo", cajaWorkStore: "Work-Store",
    llamada: "Cuéntanos quién usa tu espacio y qué necesita. Te respondemos con una primera valoración", cuentanos: "Cuéntanos tu caso",
    // proyectos
    proyectosEntradilla: "No buscamos una imagen reconocible, sino la mejor respuesta para quien usa cada espacio",
    proyectosDesc: "Proyectos de Λ E C O: centros educativos, espacios de trabajo, equipamientos públicos y espacios de cuidado",
    filtrar: "Filtrar proyectos", grupoTerritorio: "Por territorio", grupoEstado: "Por estado y vista", todos: "Todos", construidos: "Construidos", enCurso: "En curso", propuestas: "Concursos y propuestas", imagenes: "Imágenes", indice: "Índice", sinResultados: "No hay proyectos con este filtro",
    // ficha
    paraQuien: "Para quién", reto: "El reto", queCambio: "Qué cambió", anyo: "Año", superficie: "Superficie", lugar: "Lugar", estado: "Estado", intervencion: "Intervención", cliente: "Cliente",
    croquis: "CROQUIS", croquisTexto: "Todo empieza a mano: la idea dibujada antes de ser proyecto",
    antesDespues: "ANTES Y DESPUES", antes: "Estado previo", despues: "Lo que mejora", masEn: "Más en", todosProyectos: "Todos los proyectos", siguiente: "Siguiente", masProyectos: "Más proyectos",
    // territorio
    nosPlantean: "Lo que nos suelen plantear", ayudar: "Cómo podemos ayudar", verIndice: "Ver en el índice", mismoCriterio: "El mismo criterio en todos los proyectos.", queEsHumanIa: "Qué es HUMAN IA",
    // human ia
    humanIaTitulo: "HUMAN IA · nuestro criterio", unCriterio: "Un criterio, no un estilo", filtro: "El filtro de decisión", filtroNota: "Si la respuesta no es clara, la decisión se revisa",
    principios: "PRINCIPIOS", noEsSiEs: "Lo que no es y lo que sí es", noEs: "No es", siEs: "Sí es", metodo: "METODO Λ E C O", esencia: "Una misma esencia · diversos contextos",
    // estudio
    estudioSub: { perfil: "Perfil", idea: "Idea", significado: "Significado", filosofia: "Filosofía", valores: "Valores", equipo: "Equipo", workStore: "Work-Store" },
    perfil: "Perfil", titIdea: "IDEA", titSignificado: "SIGNIFICADO", titFilosofia: "FILOSOFIA", titEscenas: "ESCENAS", titManifiesto: "MANIFIESTO", titValores: "VALORES", titLegado: "LEGADO", titEquipo: "EQUIPO", titWorkStore: "WORK-STORE",
    lemaSignificado: "Diseñamos comprendiendo, para conectar, optimizando", oportunidad: "Oportunidad", ambicion: "Ambición", atributos: "Atributos",
    rrhh: "¿Quieres trabajar con nosotros? Escríbenos a", verSede: "Ver el proyecto de la sede", marcas: "Marcas con las que trabajamos", altSede: "Interior de la sede de Λ E C O", altMano: "Una mano dibuja una línea a lápiz sobre el papel", altWs: "Zona de muestras del Work-Store de Λ E C O en la calle Vilaragut",
    // contacto
    contactoSub: "Cuéntanos tu caso", nombre: "Nombre", organizacion: "Organización", orgPh: "Colegio, ayuntamiento, empresa…", tipo: "Tipo de espacio", quien: "¿Quién usa el espacio?", quienPh: "Alumnado, personal, vecinos, personas mayores…", necesita: "¿Qué necesita o qué no funciona?", plazo: "Plazo aproximado", plazoPh: "Por ejemplo: obras en verano de 2027", preparar: "Preparar correo a", notaForm: "Al pulsar, eliges cómo enviarlo: tu programa de correo, Gmail, Outlook o copiar y pegar. No guardamos ningún dato en esta web", escribenos: "Escríbenos", llamanos: "Llámanos", visitanos: "Visítanos",
    contactoEntradilla: "Empezamos siempre por las personas que van a usar el espacio. Cuéntanos quiénes son y qué necesitan, y te responderemos con una primera valoración",
    visitaPrevia: ["Si lo necesitas, empezamos con una ", "visita técnica previa", ": vamos al lugar, vemos el estado del edificio, hablamos con quienes lo usan y te decimos qué se puede hacer, con qué alcance y con qué plazos"],
    // legal y 404
    titular: "Titular", datos: "Datos personales", propiedad: "Propiedad intelectual", noExiste: "Esta página no existe", noExisteSub: "Puede que el proyecto haya cambiado de dirección", noEncontrada: "Página no encontrada",
  },
  en: {
    menu: { proyectos: "Projects", humanIa: "HUMAN IA", estudio: "Studio", contacto: "Contact" },
    tituloPortada: "Λ E C O · Architecture studio in Valencia, Spain · Human Interaction Architecture", h1Portada: "Λ E C O, architecture studio in Valencia, Spain", principal: "Main", secciones: "Sections", comoTrabajamos: "How we work", saltar: "Skip to content", abrirMenu: "Open menu", cerrarMenu: "Close menu", inicio: "Λ E C O, home",
    direccion: "Address", contacto: "Contact", trabaja: "Work with us", siguenos: "Follow us", aviso: "Legal notice and privacy",
    descripcion: "Architecture studio in Valencia, Spain. Projects tailored to the people who use them: schools, workplaces, public buildings and care facilities.",
    idioma: "Language", secciones: "Sections", principal: "Main", otraLengua: "Español", otraCorta: "ES", estaCorta: "EN",
    titProyectos: "PROJECTS", titParaQuien: "FOR WHOM", titEstudio: "STUDIO", titHablamos: "SHALL WE TALK?",
    irProyectos: "See projects", cuatro: "Four territories, one single criterion", loQueCambio: "What changed for the people who use each space", irEstudio: "Visit the studio",
    cajaPerfil: "Profile", cajaIdea: "The idea", cajaEquipo: "Team", cajaWorkStore: "Work-Store",
    llamada: "Tell us who uses your space and what they need. We will reply with an initial assessment", cuentanos: "Tell us about your project",
    proyectosEntradilla: "We are not after a recognisable signature, but the best answer for the people who use each space",
    proyectosDesc: "Projects by Λ E C O: schools, workplaces, public buildings and care facilities",
    filtrar: "Filter projects", grupoTerritorio: "By territory", grupoEstado: "By status and view", todos: "All", construidos: "Built", enCurso: "Ongoing", propuestas: "Competitions and proposals", imagenes: "Images", indice: "Index", sinResultados: "No projects match this filter",
    paraQuien: "Who it is for", reto: "The challenge", queCambio: "What changed", anyo: "Year", superficie: "Area", lugar: "Location", estado: "Status", intervencion: "Scope", cliente: "Client",
    croquis: "SKETCH", croquisTexto: "Everything starts by hand: the idea is drawn before it becomes a project",
    antesDespues: "BEFORE AND AFTER", antes: "Before", despues: "What improves", masEn: "More in", todosProyectos: "All projects", siguiente: "Next", masProyectos: "More projects",
    nosPlantean: "What clients usually bring to us", ayudar: "How we can help", verIndice: "See in the index", mismoCriterio: "The same criterion in every project.", queEsHumanIa: "What HUMAN IA is",
    humanIaTitulo: "HUMAN IA · our criterion", unCriterio: "A criterion, not a style", filtro: "The decision filter", filtroNota: "If the answer is unclear, the decision is reviewed",
    principios: "PRINCIPLES", noEsSiEs: "What it is not and what it is", noEs: "It is not", siEs: "It is", metodo: "THE Λ E C O METHOD", esencia: "One essence · many contexts",
    estudioSub: { perfil: "Profile", idea: "Idea", significado: "Meaning", filosofia: "Philosophy", valores: "Values", equipo: "Team", workStore: "Work-Store" },
    perfil: "Profile", titIdea: "IDEA", titSignificado: "MEANING", titFilosofia: "PHILOSOPHY", titEscenas: "SCENES", titManifiesto: "MANIFESTO", titValores: "VALUES", titLegado: "LEGACY", titEquipo: "TEAM", titWorkStore: "WORK-STORE",
    lemaSignificado: "We design by understanding, to connect, by optimising", oportunidad: "Opportunity", ambicion: "Ambition", atributos: "Attributes",
    rrhh: "Would you like to work with us? Write to", verSede: "See the project for our office", marcas: "Brands we work with", altSede: "Inside the Λ E C O office", altMano: "A hand drawing a pencil line on paper", altWs: "Materials display area at the Λ E C O Work-Store on Vilaragut street",
    contactoSub: "Tell us about your project", nombre: "Name", organizacion: "Organisation", orgPh: "School, city council, company…", tipo: "Type of space", quien: "Who uses the space?", quienPh: "Pupils, staff, residents, older people…", necesita: "What does it need, or what is not working?", plazo: "Approximate timeframe", plazoPh: "For example: works in summer 2027", preparar: "Prepare an email to", notaForm: "When you press it, you choose how to send it: your email program, Gmail, Outlook or copy and paste. This website does not store any data", escribenos: "Write to us", llamanos: "Call us", visitanos: "Visit us",
    contactoEntradilla: "We always start with the people who will use the space. Tell us who they are and what they need, and we will reply with an initial assessment",
    visitaPrevia: ["If you need it, we start with a ", "preliminary technical visit", ": we go to the site, assess the condition of the building, talk to the people who use it and tell you what can be done, with what scope and within what timeframe"],
    titular: "Owner", datos: "Personal data", propiedad: "Intellectual property", noExiste: "This page does not exist", noExisteSub: "The project may have moved to a new address", noEncontrada: "Page not found",
  },
});

const NO = ["/media", "/images", "/fonts", "/js", "/gifs", "/favicon", "/apple-touch"];
export const ruta = (lang, href) => (lang === "en" && typeof href === "string" && href.startsWith("/") && !href.startsWith("/en/") && !NO.some((n) => href.startsWith(n)) ? "/en" + href : href);
export const langDe = (pathname = "") => (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es");
export function useI18n() {
  const r = useRouter();
  const lang = langDe(r.pathname);
  return { lang, T: lang === "en" ? T_EN : T_ES, U: UI[lang], r: (h) => ruta(lang, h) };
}

// Proyecto en el idioma de la página (si falta la traducción, se usa el español)
// Textos alternativos en inglés: apartado «alt» de textos-web.en.json; si falta la traducción se usa el título, nunca el español
const altEn = (f) => (f ? { ...f, alt: (textosEn.alt || {})[f.alt] || "" } : f);
const CAMPOS = ["titulo", "lugar", "estado", "tipo", "superficie", "cliente", "lema", "entradilla"];
export const enIdioma = (p, lang) => {
  if (lang !== "en" || !p.en) return { ...p, estadoEs: p.estado };
  const r = { ...p, estadoEs: p.estado };
  for (const k of CAMPOS) if (p.en[k]) r[k] = p.en[k];
  r.caso = { ...p.caso, ...Object.fromEntries(Object.entries(p.en.caso || {}).filter(([, v]) => v)) };
  if (p.en.bloques?.length) r.bloques = p.en.bloques;
  if (p.en.pasos?.length) r.pasos = p.en.pasos.map((g) => ({ ...g, items: g.items.map((it) => ({ ...it, foto: altEn(it.foto) })) }));
  r.fotos = p.fotos.map(altEn); r.galeria = p.galeria.map(altEn);
  if (p.despues) r.despues = p.despues.map(altEn);
  return r;
};
