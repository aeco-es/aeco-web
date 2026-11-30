// Compatibilidad para las pantallas del escaparate (/proyectos/<slug>/carousel y /qr).
import { proyectos as lista } from "@/lib/datos";
export const proyectos = lista;
export async function contenido(ruta) {
  const m = decodeURIComponent(ruta).match(/filters\[slug\]\[\$eq\]=([^&]+)/);
  const data = lista.filter((p) => !m || p.slug === m[1]).map((p) => ({ ...p, media: p.fotos.map((f) => f.src) }));
  return { ok: true, status: 200, json: async () => ({ data }) };
}
