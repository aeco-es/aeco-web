"use client";
import { useEffect, useState } from "react";
import LogoAeco from "./logo";

export default function LogoOnScroll() {
  const [logoColor, setLogoColor] = useState("#ffffff")
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;

      if (y < window.innerHeight) {
        setLogoColor("#ffffff");
      } else {
        setLogoColor("#000000")
      }

      if (y > window.innerHeight * 0.5) {
        setShowLogo(true);
      } else {
        setShowLogo(false);
      }

    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: "25px",
        left: "25px",
        zIndex: "999",
        width: "200px",
        opacity: showLogo ? 1 : 0,
      }}
    >
      <LogoAeco colorMain={logoColor} />
    </div>
  );
}
