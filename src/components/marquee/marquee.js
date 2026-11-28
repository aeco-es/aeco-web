import Marquee from "react-fast-marquee";
import React, { useEffect, useState } from "react";

const gap = {
  margin: "0 10px",
};

import { contenido } from "@/lib/contenido";

export default function Marquesina() {
  const [noticias, setNoticias] = useState(null);

  useEffect(() => {
    const fetchNoticias = async () => {
      try {
        const res = await contenido("/api/noticias");
        if (!res.ok) {
          setNoticias([]);
          return;
        }
        const data = await res.json();
        setNoticias(data);
      } catch (err) {
        setNoticias([]);
      }
    };
    fetchNoticias();
  }, []);

  if (!noticias || !noticias.data || noticias.data.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "0px",
        backgroundColor: "rgba(0,0,0,.25)",
        width: "100%",
        color: "white",
        padding: "10px 0",
        fontSize: "1.5em",
        zIndex: 1000,
      }}
    >
      <Marquee>
        {noticias.data?.map((noticia, idx) => (
          <React.Fragment key={noticia.id}>
            <a
              href={noticia.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...gap,
                color: "white",
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              {noticia.texto}
            </a>
            <span style={{ color: "white", margin: "0 10px" }}>·</span>
          </React.Fragment>
        ))}
      </Marquee>
    </div>
  );
}
