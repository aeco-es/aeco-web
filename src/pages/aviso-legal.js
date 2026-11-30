import Layout from "@/components/Layout";
import { T } from "@/lib/datos";
import { useI18n } from "@/lib/i18n";

export default function AvisoLegal() {
  const { lang, U } = useI18n();
  const c = T.contacto;
  const en = lang === "en";
  return (
    <Layout titulo={U.aviso}>
      <section className="bloque bloque--estrecho texto-legal">
        <h1>{U.aviso}</h1>
        <h2>{U.titular}</h2>
        <p>{c.razonSocial} · {c.direccion} · <a href={`mailto:${c.email}`}>{c.email}</a> · {en ? "Tax ID" : "CIF"}: [DATO PENDIENTE]</p>
        <h2>{U.datos}</h2>
        <p>{en
          ? <>This website does not use forms that store data or tracking cookies. If you email us, we will only use your details to reply to you. You can ask us to delete them by writing to <a href={`mailto:${c.email}`}>{c.email}</a></>
          : <>Esta web no utiliza formularios que almacenen datos ni cookies de seguimiento. Si nos escribes por correo electrónico, usaremos tus datos solo para responderte. Puedes pedirnos que los borremos escribiendo a <a href={`mailto:${c.email}`}>{c.email}</a></>}</p>
        <h2>{U.propiedad}</h2>
        <p>{en
          ? `The texts, photographs and drawings of the projects belong to ${c.razonSocial} or to their authors. They may not be reproduced without permission`
          : `Los textos, fotografías y documentación gráfica de los proyectos pertenecen a ${c.razonSocial} o a sus autores. No se pueden reproducir sin autorización`}</p>
      </section>
    </Layout>
  );
}
