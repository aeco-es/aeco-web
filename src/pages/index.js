import BurgerMenu from "@/components/burgerMenu/burgerMenu";
import Contact from "@/components/contacto/contacto";
import Landing from "@/components/landing/landing";
import Proyectos from "@/components/proyectos/proyectos";
import WorkStore from "@/components/workStore/workStore";
import Head from "next/head";
import { useState } from "react";
import TopBar from "@/components/topBar/topBar";
import Nosotros from "@/components/nosotros/nosotros";
import Marquesina from "@/components/marquee/marquee";

export const metadata = {
  title: "Aeco",
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <Head>
        <title>AECO</title>
      </Head>

      <div id="outer-container">
        <BurgerMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
        <TopBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

        <div id="page-wrap">
          <Landing />
          <Proyectos />
          <Nosotros />
          <WorkStore />
          <Contact />
          <Marquesina />
        </div>
      </div>
    </>
  );
}
