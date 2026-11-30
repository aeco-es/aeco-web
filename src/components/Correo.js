import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";

// Correo fácil: al pulsar una dirección (o enviar el formulario) se abre una ventana con las formas de escribir:
// el programa de correo del equipo (Outlook, Mail…), Gmail, Outlook en la web o, si nada de eso funciona,
// copiar el mensaje y pegarlo en el correo que use cada persona.
const TXT = {
  es: {
    escribir: "Escribir a", tuMensaje: "Tu mensaje para", elige: "Elige cómo quieres enviarlo. Todas las opciones llevan ya la dirección y el texto",
    programa: "Programa de correo de este equipo", programaNota: "Outlook, Mail, Thunderbird…",
    gmail: "Gmail", gmailNota: "Se abre en una pestaña nueva",
    outlook: "Outlook en la web", outlookNota: "Cuentas de trabajo o de centro educativo (Microsoft 365)",
    hotmail: "Outlook.com / Hotmail", hotmailNota: "Cuentas personales de Microsoft",
    copiarMensaje: "Copiar el mensaje", copiarDireccion: "Copiar la dirección",
    ayudaTit: "¿No se abre nada?",
    ayudaMensaje: (e) => `Pulsa «Copiar el mensaje». Después abre tu correo como siempre, crea un mensaje nuevo para ${e} y pega el texto con Ctrl + V (en Mac, ⌘ + V). Listo`,
    ayudaDireccion: (e) => `Pulsa «Copiar la dirección». Después abre tu correo como siempre, crea un mensaje nuevo y pega ${e} en el destinatario con Ctrl + V (en Mac, ⌘ + V)`,
    copiado: "Copiado. Ahora abre tu correo y pégalo con Ctrl + V (⌘ + V en Mac)",
    noCopiado: "No se ha podido copiar automáticamente. Selecciona el texto de abajo y cópialo",
    cerrar: "Cerrar", para: "Para", asunto: "Asunto",
  },
  en: {
    escribir: "Write to", tuMensaje: "Your message to", elige: "Choose how you want to send it. Every option already includes the address and the text",
    programa: "This computer's email program", programaNota: "Outlook, Mail, Thunderbird…",
    gmail: "Gmail", gmailNota: "Opens in a new tab",
    outlook: "Outlook on the web", outlookNota: "Work or school accounts (Microsoft 365)",
    hotmail: "Outlook.com / Hotmail", hotmailNota: "Personal Microsoft accounts",
    copiarMensaje: "Copy the message", copiarDireccion: "Copy the address",
    ayudaTit: "Nothing opens?",
    ayudaMensaje: (e) => `Press “Copy the message”. Then open your email as usual, start a new message to ${e} and paste the text with Ctrl + V (⌘ + V on a Mac). Done`,
    ayudaDireccion: (e) => `Press “Copy the address”. Then open your email as usual, start a new message and paste ${e} as the recipient with Ctrl + V (⌘ + V on a Mac)`,
    copiado: "Copied. Now open your email and paste it with Ctrl + V (⌘ + V on a Mac)",
    noCopiado: "It could not be copied automatically. Select the text below and copy it",
    cerrar: "Close", para: "To", asunto: "Subject",
  },
};

const enlaces = (email, asunto = "", cuerpo = "") => {
  const q = (k, v) => (v ? `&${k}=${encodeURIComponent(v)}` : "");
  return {
    programa: `mailto:${email}${asunto || cuerpo ? "?" : ""}${[asunto && `subject=${encodeURIComponent(asunto)}`, cuerpo && `body=${encodeURIComponent(cuerpo)}`].filter(Boolean).join("&")}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}${q("su", asunto)}${q("body", cuerpo)}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(email)}${q("subject", asunto)}${q("body", cuerpo)}`,
    hotmail: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}${q("subject", asunto)}${q("body", cuerpo)}`,
  };
};

async function copiar(texto) {
  try { await navigator.clipboard.writeText(texto); return true; } catch {}
  try {
    const t = document.createElement("textarea"); t.value = texto; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select(); const ok = document.execCommand("copy"); document.body.removeChild(t); return ok;
  } catch { return false; }
}

export function VentanaCorreo({ email, asunto = "", cuerpo = "", onCerrar }) {
  const { lang } = useI18n();
  const x = TXT[lang] || TXT.es;
  const [estado, setEstado] = useState("");
  const primero = useRef(null);
  const conMensaje = Boolean(cuerpo);
  const l = enlaces(email, asunto, cuerpo);
  const textoCopia = conMensaje ? `${x.para}: ${email}\n${asunto ? `${x.asunto}: ${asunto}\n` : ""}\n${cuerpo}` : email;

  const cerrar = useRef(onCerrar); cerrar.current = onCerrar;
  useEffect(() => {
    primero.current?.focus();
    const esc = (e) => e.key === "Escape" && cerrar.current();
    document.addEventListener("keydown", esc);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = prev; };
  }, []);

  const opcion = (k, href, nueva) => (
    <a className="correo__opcion" href={href} {...(nueva ? { target: "_blank", rel: "noopener noreferrer" } : {})} ref={k === "programa" ? primero : undefined}>
      <span>{x[k]}</span><small>{x[`${k}Nota`]}</small>
    </a>
  );

  return (
    <div className="correo" role="dialog" aria-modal="true" aria-labelledby="correo-tit" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <div className="correo__caja">
        <button className="correo__cerrar" type="button" onClick={onCerrar} aria-label={x.cerrar}>×</button>
        <p className="etiqueta" id="correo-tit">{conMensaje ? x.tuMensaje : x.escribir} {email}</p>
        <p className="correo__intro">{x.elige}</p>
        <div className="correo__opciones">
          {opcion("programa", l.programa)}
          {opcion("gmail", l.gmail, true)}
          {opcion("outlook", l.outlook, true)}
          {opcion("hotmail", l.hotmail, true)}
        </div>
        <div className="correo__ayuda">
          <p><strong>{x.ayudaTit}</strong> {conMensaje ? x.ayudaMensaje(email) : x.ayudaDireccion(email)}</p>
          <button className="boton correo__copiar" type="button" onClick={async () => setEstado((await copiar(textoCopia)) ? "ok" : "error")}>
            {conMensaje ? x.copiarMensaje : x.copiarDireccion}
          </button>
          {estado === "ok" && <p className="correo__aviso" role="status">✓ {x.copiado}</p>}
          {estado === "error" && <><p className="correo__aviso" role="status">{x.noCopiado}</p><textarea className="correo__texto" readOnly rows={conMensaje ? 8 : 1} value={textoCopia} onFocus={(e) => e.target.select()} /></>}
        </div>
      </div>
    </div>
  );
}

// Enlace a una dirección de correo: sin JavaScript funciona como un mailto normal
export function Correo({ email, asunto, children, className }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <a className={className} href={`mailto:${email}`} onClick={(e) => { e.preventDefault(); setAbierto(true); }}>{children || email}</a>
      {abierto && <VentanaCorreo email={email} asunto={asunto} onCerrar={() => setAbierto(false)} />}
    </>
  );
}
