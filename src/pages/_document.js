import { Html, Head, Main, NextScript } from "next/document";
import { corbel, georgia } from "@/styles/fonts";

export default function Document() {
  return (
  <Html lang="es" className={`${corbel.variable} ${georgia.variable}`}>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1"
        />
        <link rel="icon" href="/aeco.ico" />
        <title>AECO</title>
        <meta name="description" content="AECO. Arquitectura e interiorismo" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
