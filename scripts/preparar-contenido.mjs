// Prepara el contenido de la web a partir de la carpeta /contenido.
// Lo ejecuta "npm run build" automáticamente (también GitHub al publicar).
//
//  contenido/proyectos/<TERRITORIO>/<NN-slug>/ficha.md + 01.jpg, 02.jpg...
//    · TERRITORIO = EDUCATION | WORK | CIVIC | CARE (mover la carpeta cambia el territorio)
//    · NN = orden en la web · slug = dirección (aeco.es/proyectos/slug)
//    · carpeta que empieza por "_" = proyecto oculto
//    · fotos y vídeos en orden por número (01, 02...); la primera FOTO es la portada
//    · archivo que empieza por "_" = no se publica
//  contenido/equipo/equipo.txt + fotos     contenido/estudio/*.jpg     contenido/inicio/01.mp4, 02.jpg... (pase de portada)
//
// Salida: public/media/** (imágenes optimizadas) y src/datos/contenido.json

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";
import { execFileSync } from "node:child_process";

const RAIZ = process.cwd();
const ORIGEN = path.join(RAIZ, "contenido");
const MEDIA = path.join(RAIZ, "public", "media");
const SALIDA = path.join(RAIZ, "src", "datos", "contenido.json");
const TERRITORIOS = ["EDUCATION", "WORK", "CIVIC", "CARE"];
const IMG = /\.(jpe?g|jfif|png|webp|tiff?)$/i;
const VID = /\.(mp4|webm|mov|m4v|avi|mkv)$/i;
const CASO = { "para quién": "paraQuien", "para quien": "paraQuien", "el reto": "reto", "qué cambió": "queCambio", "que cambio": "queCambio", "who it is for": "paraQuien", "the challenge": "reto", "what changed": "queCambio" };

const visibles = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => !f.startsWith("_") && !f.startsWith(".")).sort((a, b) => a.localeCompare(b, "es", { numeric: true }))
    : [];

async function imagen(src, destSinExt) {
  fs.mkdirSync(path.dirname(destSinExt), { recursive: true });
  const base = sharp(src, { limitInputPixels: false }).rotate().flatten({ background: "#ffffff" }); // las transparencias (croquis en PNG) sobre blanco, no sobre negro
  const meta = await base.metadata();
  const grande = `${destSinExt}.jpg`, media = `${destSinExt}-m.jpg`;
  const necesita = (f) => !fs.existsSync(f) || fs.statSync(f).mtimeMs < fs.statSync(src).mtimeMs;
  if (necesita(grande)) await base.clone().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, progressive: true, mozjpeg: true }).toFile(grande);
  if (necesita(media)) await base.clone().resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80, progressive: true, mozjpeg: true }).toFile(media);
  const o = (meta.orientation || 1) >= 5;
  return { w: o ? meta.height : meta.width, h: o ? meta.width : meta.height };
}

// ¿Cabecera en blanco? Se mira la foto donde caen el idioma, el logotipo y el menú (ventana de 1440 × 810):
// si es oscura en dos de los tres sitios, van en blanco. En la ficha se puede forzar con  cabecera: blanca  o  negra
async function arribaOscura(file) {
  try {
    const { data, info } = await sharp(file).resize(1440, 810, { fit: "cover" }).greyscale().raw().toBuffer({ resolveWithObject: true });
    const oscura = ([x0, x1]) => {
      const v = [];
      for (let y = 18; y < 56; y++) for (let x = x0; x < x1; x++) v.push(data[(y * info.width + x) * info.channels]);
      return v.sort((a, b) => a - b)[Math.floor(v.length * 0.2)] < 115;
    };
    return [[65, 130], [650, 790], [1345, 1375]].filter(oscura).length >= 2;
  } catch { return false; }
}

// Vídeos: se convierten a MP4 (H.264, 1920 px, sin sonido) para que se vean en cualquier navegador.
// Si el ordenador que compila no tiene ffmpeg, se copian tal cual (sirven .mp4 y .webm).
function video(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-an", "-vf", "scale='min(1600,iw)':-2,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-maxrate", "3M", "-bufsize", "6M", "-movflags", "+faststart", dest], { stdio: "inherit" });
  } catch {
    fs.copyFileSync(src, dest);
  }
  // Medidas del vídeo: reservan su hueco en la página y distinguen los verticales
  try {
    const [w, h] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", dest]).toString().trim().split(",").map(Number);
    return w && h ? { w, h } : {};
  } catch { return {}; }
}

// Estilo Λ E C O: cada texto (y cada párrafo) termina sin punto
const sinPunto = (t) => (!t || /(\.\.|\b\p{L}\.\p{L}\.)\s*$/u.test(t) ? t : t.replace(/\.(\s*)$/, "$1"));
const sinPuntos = (t) => (t ? t.split(/\n\s*\n/).map((x) => sinPunto(x.trim())).join("\n\n") : t);
const pendiente = (t) => !t || /\[DATO PENDIENTE/i.test(t);

function leerFicha(file) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const partes = content.replace(/\r/g, "").split(/^##\s+/m);
  const entradilla = partes.shift().trim();
  const caso = {}, bloques = [], pasos = [];
  for (const p of partes) {
    const [titulo, ...resto] = p.split("\n");
    const texto = resto.join("\n").trim();
    const clave = CASO[titulo.trim().toLowerCase()];
    if (clave) { if (!pendiente(texto)) caso[clave] = sinPuntos(texto); }
    // Apartado con subapartados «### NOMBRE · Título» + «foto: 03» → pasos ilustrados (p. ej. los cuatro tiempos de Ford)
    else if (/^###\s+/m.test(texto)) {
      const [intro, ...subs] = texto.split(/^###\s+/m);
      pasos.push({ titulo: titulo.trim(), intro: sinPuntos(intro.trim()), items: subs.map((q) => {
        const [cab, ...cuerpo] = q.split("\n");
        const [nombre, ...tit] = cab.split("·");
        const t = cuerpo.join("\n");
        return { nombre: nombre.trim(), titulo: tit.join("·").trim(), foto: Number((t.match(/^foto:\s*(\d+)/im) || [])[1]) || 0, texto: sinPuntos(t.replace(/^foto:.*$/im, "").trim()) };
      }) });
    }
    else if (texto) bloques.push({ titulo: titulo.trim(), texto: sinPuntos(texto) });
  }
  const si = (v) => /^(si|sí|true|1)$/i.test(String(v ?? "").trim());
  const s = (v) => (v == null ? "" : String(v).trim());
  return {
    titulo: s(data.titulo), lugar: s(data.lugar), anyo: s(data.anyo), estado: s(data.estado) || "Construido",
    tipo: s(data.tipo), superficie: s(data.superficie), cliente: s(data.cliente), lema: pendiente(s(data.lema)) ? "" : sinPunto(s(data.lema)),
    cabecera: s(data.cabecera).toLowerCase(), despuesNum: (s(data.despues).match(/\d+/g) || []).map(Number), destacado: si(data.destacado), entradilla: pendiente(entradilla) ? "" : sinPuntos(entradilla), caso, bloques, ...(pasos.length ? { pasos } : {}),
  };
}

async function main() {
  fs.rmSync(MEDIA, { recursive: true, force: true });
  const proyectos = [];
  for (const territorio of TERRITORIOS) {
    for (const carpeta of visibles(path.join(ORIGEN, "proyectos", territorio))) {
      const dir = path.join(ORIGEN, "proyectos", territorio, carpeta);
      if (!fs.statSync(dir).isDirectory() || !fs.existsSync(path.join(dir, "ficha.md"))) continue;
      // «publicar: no» en la ficha deja el proyecto en cuarentena: no sale en la web
      if (/^publicar:\s*no\b/im.test(fs.readFileSync(path.join(dir, "ficha.md"), "utf8"))) { console.log(`  En cuarentena (no se publica): ${carpeta}`); continue; }
      const m = carpeta.match(/^(\d+)[-_ ]+(.+)$/);
      const orden = m ? Number(m[1]) : 999;
      const slug = (m ? m[2] : carpeta).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
      const fotos = [], galeria = [], croquis = [], antes = [], porNumero = {};
      let nv = 0, nx = 0;
      for (const f of visibles(dir).filter((f) => IMG.test(f) || VID.test(f))) {
        const alt = f.replace(IMG, "").replace(VID, "").replace(/^\d+(?:[a-z](?=[-_ ]|$))?[-_ ]*/i, "").replace(/[-_]+/g, " ").trim();
        // "NN-croquis.jpg" → apartado de croquis · "NN-antes.jpg" → apartado de estado previo
        const especial = /croquis|boceto/i.test(f) ? croquis : /antes|estado[-_ ]?previo/i.test(f) ? antes : null;
        if (especial && IMG.test(f)) {
          nx += 1;
          const n = `${especial === croquis ? "croquis" : "antes"}-${String(nx).padStart(2, "0")}`;
          const dim = await imagen(path.join(dir, f), path.join(MEDIA, "proyectos", slug, n));
          especial.push({ tipo: "foto", src: `/media/proyectos/${slug}/${n}.jpg`, m: `/media/proyectos/${slug}/${n}-m.jpg`, ...dim, alt });
        } else if (IMG.test(f)) {
          const n = String(fotos.length + 1).padStart(2, "0");
          const dim = await imagen(path.join(dir, f), path.join(MEDIA, "proyectos", slug, n));
          const foto = { tipo: "foto", src: `/media/proyectos/${slug}/${n}.jpg`, m: `/media/proyectos/${slug}/${n}-m.jpg`, ...dim, alt };
          fotos.push(foto); galeria.push(foto);
          if (!/^\d+[a-z](?=[-_ .])/i.test(f)) porNumero[parseInt(f, 10)] = foto; // las intercaladas con letra (07b) no quitan el número a la 07
        } else {
          nv += 1;
          const src = `/media/proyectos/${slug}/video-${nv}.mp4`;
          const dim = video(path.join(dir, f), path.join(MEDIA, "proyectos", slug, `video-${nv}.mp4`));
          galeria.push({ tipo: "video", src, ...dim, alt });
        }
      }
      const en = fs.existsSync(path.join(dir, "ficha.en.md")) ? leerFicha(path.join(dir, "ficha.en.md")) : null;
      const ficha = leerFicha(path.join(dir, "ficha.md"));
      for (const x of [ficha, en]) for (const g of x?.pasos || []) for (const it of g.items) it.foto = porNumero[it.foto] || null;
      const { despuesNum, cabecera, ...datos } = ficha;
      if (en) { delete en.despuesNum; delete en.cabecera; }
      const despues = despuesNum.map((n) => porNumero[n]).filter(Boolean);
      const primera = galeria[0];
      let clara = false;
      if (primera?.tipo === "foto") clara = await arribaOscura(path.join(RAIZ, "public", primera.src));
      else if (primera) {
        // Ficha que abre con vídeo: su primer fotograma se ve mientras el vídeo llega
        const cuadro = primera.src.replace(/\.\w+$/, "-poster.jpg"), archivo = path.join(RAIZ, "public", cuadro);
        try { execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(RAIZ, "public", primera.src), "-frames:v", "1", "-q:v", "2", archivo]); primera.poster = cuadro; clara = await arribaOscura(archivo); } catch {}
      }
      if (cabecera) clara = cabecera === "blanca";
      proyectos.push({ slug, orden, territorio, ...datos, fotos, galeria, croquis, antes, ...(despues.length ? { despues } : {}), ...(clara ? { cabeceraClara: true } : {}), en });
    }
  }
  proyectos.sort((a, b) => a.orden - b.orden);

  const equipo = [];
  const eqDir = path.join(ORIGEN, "equipo");
  if (fs.existsSync(path.join(eqDir, "equipo.txt"))) {
    for (const linea of fs.readFileSync(path.join(eqDir, "equipo.txt"), "utf8").split(/\r?\n/)) {
      if (!linea.trim() || linea.trim().startsWith("#")) continue;
      const [foto, nombre, puesto, grupo] = linea.split("|").map((x) => x.trim());
      let src = null;
      if (foto && fs.existsSync(path.join(eqDir, foto))) { const s = foto.replace(IMG, ""); await imagen(path.join(eqDir, foto), path.join(MEDIA, "equipo", s)); src = `/media/equipo/${s}-m.jpg`; }
      equipo.push({ nombre, puesto, grupo, foto: src });
    }
  }

  const estudio = [];
  for (const f of visibles(path.join(ORIGEN, "estudio")).filter((f) => IMG.test(f))) {
    const n = String(estudio.length + 1).padStart(2, "0");
    const dim = await imagen(path.join(ORIGEN, "estudio", f), path.join(MEDIA, "estudio", n));
    estudio.push({ src: `/media/estudio/${n}.jpg`, m: `/media/estudio/${n}-m.jpg`, ...dim, nombre: f.replace(IMG, "") });
  }

  // Portada: pase de fotos y vídeos numerados (01.jpg, 02.mp4...) en contenido/portada
  // (solo lo que el estudio deja en esa carpeta; si no existe, se usa la antigua contenido/inicio)
  const inicio = { pase: [] };
  const iDir = fs.existsSync(path.join(ORIGEN, "portada")) ? path.join(ORIGEN, "portada") : path.join(ORIGEN, "inicio");
  fs.rmSync(path.join(MEDIA, "inicio"), { recursive: true, force: true });
  fs.mkdirSync(path.join(MEDIA, "inicio"), { recursive: true });
  for (const f of visibles(iDir)) {
    const n = String(inicio.pase.length + 1).padStart(2, "0");
    if (VID.test(f)) {
      video(path.join(iDir, f), path.join(MEDIA, "inicio", `${n}.mp4`));
      const poster = path.join(MEDIA, "inicio", `${n}-poster.jpg`);
      try { execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(MEDIA, "inicio", `${n}.mp4`), "-frames:v", "1", "-q:v", "2", poster]); } catch {}
      inicio.pase.push({ tipo: "video", src: `/media/inicio/${n}.mp4`, poster: fs.existsSync(poster) ? `/media/inicio/${n}-poster.jpg` : "" });
    } else if (IMG.test(f)) {
      const dim = await imagen(path.join(iDir, f), path.join(MEDIA, "inicio", n));
      inicio.pase.push({ tipo: "foto", src: `/media/inicio/${n}.jpg`, m: `/media/inicio/${n}-m.jpg`, ...dim });
    }
  }
  const primero = inicio.pase[0];
  inicio.poster = primero ? (primero.tipo === "foto" ? primero.src : primero.poster) : "";

  fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
  fs.writeFileSync(SALIDA, JSON.stringify({ proyectos, equipo, estudio, inicio }, null, 1));
  console.log(`Contenido listo: ${proyectos.length} proyectos, ${proyectos.reduce((n, p) => n + p.fotos.length, 0)} fotos, ${equipo.length} personas.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
