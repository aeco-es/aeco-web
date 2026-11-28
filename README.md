# Web de A E C O · www.aeco.es

Código propio de la web de A E C O estudio partners, s.l. (Next.js, exportación estática).

- `contenido/proyectos.json` · proyectos de la web (`"publicado": true` para mostrarlos)
- `contenido/noticias.json` · cinta de noticias (vacía = no se muestra)
- `public/proyectos/<slug>/` · imágenes de cada proyecto (JPG, ~2000 px)
- `npm ci && npm run build` · genera la web publicable en la carpeta `out/`
- `.github/workflows/deploy.yml` · publica sola en GitHub Pages al subir cambios a `main`

No depende de ningún servidor externo: todo el contenido está en esta carpeta.
Instrucciones completas: `../20261128-LEEME CONTROL TOTAL WEB-aeco.es.md`.
