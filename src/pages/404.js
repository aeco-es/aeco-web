import Link from "@/components/L";
import Layout from "@/components/Layout";
import { useI18n } from "@/lib/i18n";
export default function NoEncontrada() {
  const { U } = useI18n();
  return (
    <Layout titulo={U.noEncontrada}>
      <section className="bloque bloque--estrecho cab-pagina">
        <h1>{U.noExiste}</h1>
        <p className="entradilla">{U.noExisteSub}</p>
        <Link className="enlace" href="/proyectos/">{U.todosProyectos}</Link>
      </section>
    </Layout>
  );
}
