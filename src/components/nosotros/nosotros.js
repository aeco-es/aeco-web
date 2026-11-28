import LogoAeco from "../LogoAeco/logo";
import AnimatedCounter from "./animatedCounter";
import styles from "./nosotros.module.css";

export default function Nosotros() {
  return (
    <div
      className={`${styles.nosotrosContainer} sectionContainer`}
      id="nosotros"
    >
      <div className="sectionTitle">Nosotros</div>
      <div className={styles.textimageContainer}>
        <div className={styles.textContainer}>
          <p>
            AECO es un estudio de arquitectura especializado en diseñar espacios
            donde las personas se encuentran, interactúan y construyen
            comunidad. Nuestra metodología combina precisión técnica,
            sensibilidad humana y procesos BIM avanzados para desarrollar
            soluciones eficientes, sostenibles y alineadas con el bienestar
            colectivo.
          </p>
          <br />
          <p>
            Desde hace más de dos décadas, trabajamos sobre una idea clara: la
            arquitectura mejora la vida cuando escucha al lugar y a las
            personas.
          </p>
          <br />
          <p>
            Cada proyecto incorpora un &quot;punto más de interacción humana&quot;, un
            gesto que transforma la necesidad en experiencia compartida.
          </p>
          <br />
          <p>
            Creamos una arquitectura de las escenas, entendida como esos
            momentos cotidianos - conversar, aprender, llegar, esperar - que, al
            armonizarse con la luz, la escala y el material, generan emoción,
            pertenencia y memoria.
          </p>
          <br />
          <p>No buscamos monumentalidad. Buscamos relevancia humana.</p>
          <br />
          <p>
            Nuestra práctica abarca equipamientos educativos y culturales,
            edificios administrativos, espacios industriales, oficinas y
            proyectos de regeneración urbana. En todos ellos aplicamos rigor
            técnico, coordinación BIM y un enfoque centrado en las personas, la
            sostenibilidad y el impacto a largo plazo.
          </p>
          <br />
          <p>
            AECO: Human Interaction Architecture. Arquitectura pública
            contemporánea para construir bienestar y legado.
          </p>
        </div>
        <div className={styles.imageContainer}>
          <img src="/images/boli.png" />
        </div>
      </div>
      {/* <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
          marginTop: "2em",
          fontWeight: "bold",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "2em" }}>
            <AnimatedCounter duration={1} end={450000} />
          </div>
          <div>m² construídos</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "2em" }}>
            <AnimatedCounter duration={2} end={20} />
          </div>
          <div>años de experiencia</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: "2em" }}>
            <AnimatedCounter duration={3} end={50} />
          </div>
          <div>concursos ganados</div>
        </div>
      </div> */}
    </div>
  );
}
