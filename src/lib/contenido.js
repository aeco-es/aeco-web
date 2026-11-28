// Contenido propio de la web de A E C O.
// Sustituye al antiguo servidor Strapi: los proyectos y noticias viven en
// /contenido/*.json dentro de esta misma carpeta y se incorporan al compilar.
// Para publicar un proyecto: añádelo en contenido/proyectos.json con "publicado": true
// y sus imágenes en public/proyectos/<slug>/.
import proyectosJson from "../../contenido/proyectos.json";
import noticiasJson from "../../contenido/noticias.json";

export const proyectos = proyectosJson.filter((p) => p.publicado !== false);
export const noticias = noticiasJson;

export function getProyecto(slug) {
  return proyectos.find((p) => p.slug === slug) || null;
}

// Imita las respuestas de la API de Strapi para no reescribir los componentes.
// Uso: const res = await contenido("/api/proyectos?filters[slug][$eq]=esic");
export async function contenido(ruta) {
  let data;
  if (ruta.startsWith("/api/noticias")) {
    data = noticias;
  } else {
    const m = decodeURIComponent(ruta).match(/filters\[slug\]\[\$eq\]=([^&]+)/);
    data = m ? proyectos.filter((p) => p.slug === m[1]) : proyectos;
  }
  const body = { data };
  return { ok: true, status: 200, json: async () => body };
}
