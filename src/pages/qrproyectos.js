// Página interna: enlaces a las pantallas del escaparate (carrusel y QR) de cada proyecto.
import Head from "next/head";
import { proyectos } from "@/lib/datos";
export default function QrProyectos() {
  return (
    <main className="bloque">
      <Head><title>Pantallas · Λ E C O</title><meta name="robots" content="noindex" /></Head>
      <h1>Pantallas del escaparate</h1>
      <ul className="lista">{proyectos.map((p) => (
        <li key={p.slug}>{p.titulo} — <a href={`/proyectos/${p.slug}/carousel/`}>carrusel</a> · <a href={`/proyectos/${p.slug}/qr/`}>QR</a></li>
      ))}</ul>
    </main>
  );
}
