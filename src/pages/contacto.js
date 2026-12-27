import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/Layout";
import { TituloXL } from "@/components/Animado";
import { TERRITORIOS, terrPorSlug, T as T_ES } from "@/lib/datos";
import { useI18n } from "@/lib/i18n";
import { Correo, VentanaCorreo, Direccion } from "@/components/Correo";

export default function Contacto() {
  const router = useRouter();
  const { T, U, lang } = useI18n();
  const c = T_ES.contacto;
  const [f, setF] = useState({ nombre: "", organizacion: "", tipo: "", quien: "", necesita: "", plazo: "", web: "" });
  useEffect(() => {
    if (router.isReady && terrPorSlug(router.query.tipo)) setF((x) => ({ ...x, tipo: terrPorSlug(router.query.tipo) }));
  }, [router.isReady, router.query.tipo]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const [mensaje, setMensaje] = useState(null);
  // Contra robots: campo trampa invisible para personas y tiempo mínimo para rellenar el formulario
  const inicio = useRef(0);
  useEffect(() => { inicio.current = Date.now(); }, []);

  const enviar = (e) => {
    e.preventDefault();
    if (f.web || Date.now() - inicio.current < 3000) return;
    const en = lang === "en";
    const asunto = `${en ? "New enquiry" : "Nuevo caso"}${f.tipo ? " · " + f.tipo : ""}${f.organizacion ? " · " + f.organizacion : ""}`;
    const cuerpo = [`${U.nombre}: ${f.nombre}`, `${U.organizacion}: ${f.organizacion}`, `${U.tipo}: ${f.tipo ? `${f.tipo} (${T.territorios[f.tipo].ambito})` : "-"}`, "", `${U.quien}\n${f.quien}`, "", `${U.necesita}\n${f.necesita}`, "", `${U.plazo}: ${f.plazo || "-"}`].join("\n");
    setMensaje({ asunto, cuerpo });
  };
  const [v1, v2, v3] = U.visitaPrevia;

  return (
    <Layout titulo={U.menu.contacto} descripcion={`${U.contactoSub} · ${c.direccion}`}>
      <section className="bloque cab-pagina">
        <TituloXL texto={U.menu.contacto.toUpperCase()} as="h1" />
        <p className="cab-pagina__sub">{U.contactoSub}</p>
        <p className="entradilla">{U.contactoEntradilla}</p>
        <p className="cab-pagina__nota">{v1}<strong>{v2}</strong>{v3}</p>
      </section>

      <section className="bloque dos">
        <form className="formulario" onSubmit={enviar}>
          <label>{U.nombre}<input required value={f.nombre} onChange={set("nombre")} autoComplete="name" /></label>
          <label>{U.organizacion}<input value={f.organizacion} onChange={set("organizacion")} autoComplete="organization" placeholder={U.orgPh} /></label>
          <fieldset>
            <legend>{U.tipo}</legend>
            <div className="opciones">
              {TERRITORIOS.map((t) => (
                <label key={t} className={f.tipo === t ? "activo" : ""} style={{ "--c": T.territorios[t].color }}>
                  <input type="radio" name="tipo" value={t} checked={f.tipo === t} onChange={set("tipo")} />
                  {t}<small>{T.territorios[t].paraQuien}</small>
                </label>
              ))}
            </div>
          </fieldset>
          <label>{U.quien}<textarea rows={3} value={f.quien} onChange={set("quien")} placeholder={U.quienPh} /></label>
          <label>{U.necesita}<textarea rows={4} required value={f.necesita} onChange={set("necesita")} /></label>
          <label>{U.plazo}<input value={f.plazo} onChange={set("plazo")} placeholder={U.plazoPh} /></label>
          <label className="trampa" aria-hidden="true">Web<input tabIndex={-1} autoComplete="off" value={f.web} onChange={set("web")} /></label>
          <button className="boton" type="submit">{U.preparar} <Direccion email={c.email} /></button>
          <p className="nota">{U.notaForm}</p>
        </form>
        {mensaje && <VentanaCorreo email={c.email} asunto={mensaje.asunto} cuerpo={mensaje.cuerpo} onCerrar={() => setMensaje(null)} />}
        <div className="datos-contacto">
          <h2 className="etiqueta">{U.escribenos}</h2>
          <p className="grande"><Correo email={c.email} /></p>
          <h2 className="etiqueta">{U.llamanos}</h2>
          <p><a href={`tel:${c.telefono.replace(/\s/g, "")}`}>{c.telefono}</a></p>
          <h2 className="etiqueta">{U.visitanos}</h2>
          <p><a href={c.mapa} target="_blank" rel="noopener noreferrer">{c.direccion}</a></p>
          <h2 className="etiqueta">{U.trabaja}</h2>
          <p><Correo email={c.rrhh} /></p>
        </div>
      </section>
    </Layout>
  );
}
