import { Html, Head, Main, NextScript } from "next/document";
export default function Document(props) {
  const pagina = props.__NEXT_DATA__?.page || "";
  return (
    <Html lang={pagina === "/en" || pagina.startsWith("/en/") ? "en" : "es"}>
      <Head>
        {/* Pestaña: la Λ con HUMAN IA debajo (AECO-letra A HUMAN IA, carpeta LOGO Λ E C O). Al cambiar el icono, cambiar también el número de ?v= para que el navegador no guarde el antiguo */}
        <link rel="icon" href="/favicon.ico?v=3" sizes="32x32" />
        <link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" />
        <link rel="preload" href="/fonts/fira-sans-latin-300-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/fira-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/AECOSans-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/AECOHIA-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
        <meta name="theme-color" content="#F7F7F5" />
        {/* La clase «anim» se pone antes de pintar (sin destello); si marca.js no llega en 4 s, se quita y todo queda visible */}
        <script dangerouslySetInnerHTML={{ __html: `(function(d){if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("anim");setTimeout(function(){if(!window.aecoAnimar){window.aecoTarde=1;d.classList.remove("anim")}},4000)})(document.documentElement)` }} />
        <script src="/js/marca.js?v=20261227" defer />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
