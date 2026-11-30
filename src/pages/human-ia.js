import Link from "@/components/L";
import Layout from "@/components/Layout";
import { TituloXL } from "@/components/Animado";
import { DescriptorLargo, PalabraTerritorio, Letra } from "@/components/Marca";
import { TERRITORIOS } from "@/lib/datos";
import { useI18n } from "@/lib/i18n";

export default function HumanIa() {
  const { T, U } = useI18n();
  const h = T.humanIa;
  return (
    <Layout titulo={U.humanIaTitulo} descripcion={h.intro}>
      <section className="bloque cab-pagina">
        <DescriptorLargo anim="aparece" className="cab-pagina__descriptor" />
        <TituloXL texto="HUMAN IA" as="h1" />
        <p className="cab-pagina__sub">{U.unCriterio}</p>
        <p className="entradilla">{h.intro}</p>
        {h.definicion && <p className="declaracion__fuerte definicion">{h.definicion}</p>}
      </section>

      <section className="bloque filtro">
        <h2 className="etiqueta">{U.filtro}</h2>
        <p className="pregunta">{T.pregunta}</p>
        <p>{U.filtroNota}</p>
      </section>

      <section className="bloque">
        <TituloXL texto={U.principios} className="titulo-xl--seccion" />
        <ol className="principios">
          {h.principios.map((p, i) => (
            <li key={p.titulo}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bloque bloque--estrecho">
        <h2 className="etiqueta">{U.noEsSiEs}</h2>
        <table className="noes">
          <thead><tr><th>{U.noEs}</th><th>{U.siEs}</th></tr></thead>
          <tbody>{h.noEsSiEs.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="bloque">
        <TituloXL texto={U.metodo} className="titulo-xl--seccion" />
        <p className="cab-pagina__sub metodo__intro">{T.metodo.intro}</p>
        <dl className="letras metodo">
          {T.metodo.pasos.map((x, i) => (
            <div key={x.palabra}><dt><Letra i={i} className="letras__l" />{x.palabra}</dt><dd>{x.texto}</dd></div>
          ))}
        </dl>
      </section>

      <section className="bloque">
        <h2 className="etiqueta">{U.esencia}</h2>
        <p className="entradilla">{h.territorios}</p>
        <div className="territorios">
          {TERRITORIOS.map((t) => {
            const x = T.territorios[t];
            return (
              <Link key={t} href={`/territorios/${x.slug}/`} className="territorio" style={{ "--c": x.color }}>
                <PalabraTerritorio territorio={t} className="territorio__palabra" />
                <p className="territorio__para">{x.paraQuien}</p>
                <p className="territorio__ambito">{x.ambito}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
