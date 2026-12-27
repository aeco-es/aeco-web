import fs from "node:fs";

// robots.txt y sitemap.xml: se generan en cada «next build» (también en GitHub) con los proyectos publicados
const SITIO = "https://www.aeco.es";
const leer = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
const { proyectos } = leer("./src/datos/contenido.json");
const { territorios } = leer("./contenido/textos-web.json");
const rutas = [
  ["/"], ["/proyectos/"], ["/human-ia/"], ["/estudio/"], ["/contacto/"], ["/aviso-legal/"],
  ...Object.values(territorios).map((t) => [`/territorios/${t.slug}/`]),
  ...proyectos.map((p) => [`/proyectos/${p.slug}/`, p.fotos.map((f) => f.src)]),
];
const url = (r, base, fotos = []) => `<url><loc>${SITIO}${base}${r}</loc><xhtml:link rel="alternate" hreflang="es" href="${SITIO}${r}"/><xhtml:link rel="alternate" hreflang="en" href="${SITIO}/en${r}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITIO}${r}"/>${fotos.map((f) => `<image:image><image:loc>${SITIO}${f}</image:loc></image:image>`).join("")}</url>`;
fs.writeFileSync(new URL("./public/sitemap.xml", import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${rutas.flatMap(([r, f]) => [url(r, "", f), url(r, "/en", f)]).join("\n")}
</urlset>
`);
fs.writeFileSync(new URL("./public/robots.txt", import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // web 100 % estática: carpeta "out" publicable en cualquier alojamiento
  trailingSlash: true, // /proyectos/esic/ -> /proyectos/esic/index.html (funciona en cualquier servidor)
  images: { unoptimized: true },
};

export default nextConfig;
