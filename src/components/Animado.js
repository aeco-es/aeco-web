// Títulos grandes cuyas letras aparecen una a una al entrar en pantalla
export function TituloXL({ texto, as: Etiqueta = "h2", className = "" }) {
  let n = 0;
  return (
    <Etiqueta className={`titulo-xl ${className}`} aria-label={texto} data-anim="">
      {texto.split(" ").map((p, k) => (
        <span key={k} className="titulo-xl__palabra" aria-hidden="true">
          {[...p].map((l, j) => <span key={j} className="titulo-xl__letra" style={{ "--i": n++ }}>{l}</span>)}
        </span>
      ))}
    </Etiqueta>
  );
}

// Bloque que entra con un fundido suave al verlo
export const Aparece = ({ as: E = "div", className = "", children, ...p }) => <E className={`aparece-bloque ${className}`} data-anim="" {...p}>{children}</E>;
