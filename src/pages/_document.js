import { Html, Head, Main, NextScript } from "next/document";
export default function Document(props) {
  const pagina = props.__NEXT_DATA__?.page || "";
  return (
    <Html lang={pagina === "/en" || pagina.startsWith("/en/") ? "en" : "es"}>
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preload" href="/fonts/fira-sans-latin-300-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/fira-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <meta name="theme-color" content="#F7F7F5" />
      </Head>
      <body>
        <Main />
        <NextScript />
        <script src="/js/marca.js" defer />
      </body>
    </Html>
  );
}
