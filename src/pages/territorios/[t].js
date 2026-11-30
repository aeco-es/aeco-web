import Link from "@/components/L";
import Layout from "@/components/Layout";
import { TituloXL } from "@/components/Animado";
import { FirmaTerritorio } from "@/components/Marca";
import { Rejilla } from "@/components/Proyectos";
import { TERRITORIOS, proyectos, terr, terrPorSlug } from "@/lib/datos";
import { useI18n } from "@/lib/i18n";

export async function getStaticPaths() {
  return { paths: TERRITORIOS.map((t) => ({ params: { t: terr(t).slug } })), fallback: false };
}
export async function getStaticProps({ params }) {
  return { props: { t: terrPorSlug(params.t) } };
}

export default function Territorio({ t }) {
  const { T, U } = useI18n();
  const x = T.territorios[t];
  const lista = proyectos.filter((p) => p.territorio === t);
  const otros = TERRITORIOS.filter((o) => o !== t);
  return (
    <Layout titulo={`${t} · ${x.paraQuien}`} descripcion={`${x.ambito}. ${x.intro}`} imagen={lista[0]?.fotos[0]?.src}>
      <section className="bloque cab-territorio" style={{ "--c": x.color }}>
        <FirmaTerritorio territorio={t} className="cab-territorio__firma" />
        <TituloXL texto={x.paraQuien} as="h1" />
        <p className="entradilla">{x.intro}</p>
      </section>

      <section className="bloque dos">
        <div>
          <h2 className="etiqueta">{U.nosPlantean}</h2>
          <ul className="lista">{x.retos.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <div>
          <h2 className="etiqueta">{U.ayudar}</h2>
          <ul className="lista">{x.ayuda.map((r) => <li key={r}>{r}</li>)}</ul>
          <Link className="boton" href={`/contacto/?tipo=${x.slug}`}>{U.cuentanos}</Link>
        </div>
      </section>

      <section className="bloque">
        <div className="bloque__cab">
          <TituloXL texto={U.titProyectos} className="titulo-xl--seccion" />
          <Link className="enlace" href={`/proyectos/?t=${x.slug}`}>{U.verIndice}</Link>
        </div>
        <Rejilla lista={lista} prioridad={3} />
      </section>

      <section className="bloque bloque--estrecho">
        <p className="pregunta pregunta--peq">{T.pregunta}</p>
        <p>{U.mismoCriterio} <Link className="enlace" href="/human-ia/">{U.queEsHumanIa}</Link></p>
        <p className="otros">{otros.map((o) => <Link key={o} href={`/territorios/${terr(o).slug}/`}>{o}</Link>)}</p>
      </section>
    </Layout>
  );
}
