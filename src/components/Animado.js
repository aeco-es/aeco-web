import { Fragment } from "react";

// Títulos grandes cuyas letras aparecen una a una al entrar en pantalla
export function TituloXL({ texto, as: Etiqueta = "h2", className = "" }) {
  return (
    <Etiqueta className={`titulo-xl ${className}`} data-anim="">
      {texto.split(" ").map((p, k) => <Fragment key={k}>{k > 0 && " "}<span className="titulo-xl__palabra">{p}</span></Fragment>)}
    </Etiqueta>
  );
}

// Bloque que entra con un fundido suave al verlo
export const Aparece = ({ as: E = "div", className = "", children, ...p }) => <E className={`aparece-bloque ${className}`} data-anim="" {...p}>{children}</E>;
