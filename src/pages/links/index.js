import Head from "next/head";
import { Logotipo, DescriptorCorto } from "@/components/Marca";
import { T } from "@/lib/datos";

export default function Links() {
  const c = T.contacto;
  const items = [["Web", "/"], ["Proyectos", "/proyectos/"], ["Cuéntanos tu caso", "/contacto/"], ["Instagram", c.instagram], ["LinkedIn", c.linkedin]];
  return (
    <main className="enlaces">
      <Head><title>Λ E C O · enlaces</title><meta name="robots" content="noindex" /><meta name="viewport" content="width=device-width, initial-scale=1" /></Head>
      <h1 className="oculto">Λ E C O · enlaces</h1>
      <Logotipo className="enlaces__logo" />
      <DescriptorCorto className="enlaces__desc" />
      <ul>{items.map(([l, h]) => <li key={l}><a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l}</a></li>)}</ul>
    </main>
  );
}
