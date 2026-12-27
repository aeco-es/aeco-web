import { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import LoadingScreen from "@/components/loadingScreen/loadingScreen";
import styles from "./carousel.module.css";

import { contenido, proyectos as todosLosProyectos } from "@/lib/contenido";
const STRAPI_URL = "";

export async function getStaticPaths() {
  return { paths: todosLosProyectos.map((p) => ({ params: { id: p.slug } })), fallback: false };
}
export async function getStaticProps() {
  return { props: {} };
}

function extractUrlFromMediaItem(item) {
  if (!item) return null;
  if (item.formats) {
    return item.formats.large?.url || item.formats.medium?.url || item.formats.small?.url || item.url || null;
  }
  if (item.data && item.data.attributes) {
    const a = item.data.attributes;
    return a.formats?.large?.url || a.formats?.medium?.url || a.formats?.small?.url || a.url || null;
  }
  if (item.attributes) {
    const a = item.attributes;
    return a.formats?.large?.url || a.formats?.medium?.url || a.formats?.small?.url || a.url || null;
  }
  if (typeof item === "string") return item;
  return null;
}

export default function ProyectoQR() {
  const router = useRouter();
  const { id: slug } = router.query;

  const [images, setImages] = useState([]);
  const [qrSrc, setQrSrc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(0);
  const rafRef = useRef(null);

  // Timing constants in ms (must match carousel)
  const FADE_IN = 1000;
  const SHOW = 7000;
  const FADE_OUT = 1000;
  const PER_IMAGE = FADE_IN + SHOW + FADE_OUT; // 9000
  const WHITE_BEFORE_FINAL = 1000;
  const FINAL_FADE_IN = 1000; // in QR we keep white, no fade to final
  const FINAL_SHOW = 7000; // white duration

  useEffect(() => {
    if (!slug) return;
    const fetchMedia = async () => {
      setLoading(true);
      try {
        const res = await contenido(`/api/proyectos?filters[slug][$eq]=${slug}`);
        const data = await res.json();
        const proyecto = data.data?.[0] || null;
        let mediaArray = [];
        if (proyecto?.media) mediaArray = proyecto.media;
        else if (proyecto?.attributes?.media) mediaArray = proyecto.attributes.media;
        else if (proyecto?.attributes?.media?.data) mediaArray = proyecto.attributes.media.data;

        const urls = mediaArray
          .map((m) => extractUrlFromMediaItem(m) || (m?.data ? extractUrlFromMediaItem(m.data) : null))
          .filter(Boolean)
          .map((u) => (u.startsWith("http") ? u : `${STRAPI_URL}${u}`));
        setImages(urls);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, [slug]);

  // Resolve QR image from /qrs/{slug}.png | .jpg (with black bg if PNG transparent handled by asset)
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    const pick = async () => {
      const candidates = [`/qrs/${slug}.png`, `/qrs/${slug}.jpg`];
      for (const url of candidates) {
        try {
          const res = await fetch(url, { method: "HEAD" });
          if (!cancelled && res.ok) {
            setQrSrc(url);
            return;
          }
        } catch {}
      }
      setQrSrc(null);
    };
    pick();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Animation clock shared via local time
  useEffect(() => {
    const tick = () => {
      setNow(Date.now());
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => rafRef.current && cancelAnimationFrame(rafRef.current);
  }, []);

  // Use up to 7 images for timing to stay in sync with carousel
  const nSelected = useMemo(() => Math.min(7, images.length || 0), [images.length]);
  const timeline = useMemo(() => {
    const imagesBlock = nSelected * PER_IMAGE;
    const finalBlock = WHITE_BEFORE_FINAL + FINAL_FADE_IN + FINAL_SHOW; // still 9000, but we keep white instead of final
    const total = imagesBlock + finalBlock; // 9000*(nSelected+1)
    return { n: nSelected, imagesBlock, finalBlock, total };
  }, [nSelected]);

  const phase = useMemo(() => {
    if (!images.length) return null;
    const t = now % timeline.total;
    if (t < timeline.imagesBlock) {
      // During project images, QR should be visible
      return { kind: "qr" };
    }
    // After images: keep white for 1s + 1s + 7s (no final)
    return { kind: "white" };
  }, [now, timeline]);

  // Smooth pre-white fade during the last image's fade-out
  const whiteOpacity = useMemo(() => {
    const t = now % timeline.total;
    let w = 0;
    if (t < timeline.imagesBlock) {
      const idx = Math.floor(t / PER_IMAGE);
      const within = t - idx * PER_IMAGE; // 0..8999
      // Only at cycle start (first image): fade white -> content during first second
      if (idx === 0 && within < FADE_IN) {
        const pDown = 1 - within / FADE_IN; // 1 -> 0
        w = Math.max(w, Math.max(0, Math.min(1, pDown)));
      }
      // Only for the last image: fade content -> white during last second
      if (idx === nSelected - 1) {
        const cutoff = FADE_IN + SHOW;
        if (within >= cutoff) {
          const pUp = (within - cutoff) / FADE_OUT; // 0 -> 1
          w = Math.max(w, Math.max(0, Math.min(1, pUp)));
        }
      }
    } else {
      // Whole final block is white
      w = 1;
    }
    return w;
  }, [now, timeline, nSelected]);

  const isWhiteBG = useMemo(() => whiteOpacity > 0.01 || phase?.kind === 'white', [whiteOpacity, phase]);

  // Mirror white phase to <html> and <body> backgrounds to eliminate any safe-area seams
  useEffect(() => {
    const bg = whiteOpacity > 0.01 ? '#fff' : '#000';
    const prevHtmlBg = document.documentElement.style.backgroundColor;
    const prevBodyBg = document.body.style.backgroundColor;
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
    return () => {
      document.documentElement.style.backgroundColor = prevHtmlBg;
      document.body.style.backgroundColor = prevBodyBg;
    };
  }, [whiteOpacity]);

  const cabeza = <Head><title>{`Pantalla · ${slug || ""}`}</title><meta name="robots" content="noindex" /></Head>;
  if (loading) return <>{cabeza}<LoadingScreen /></>;
  if (!images || images.length === 0) return <div>No hay imágenes disponibles</div>;
  if (!nSelected) return <div>No hay imágenes disponibles</div>;
  if (!qrSrc) return <div>QR no encontrado en /public/qrs</div>;

  return (
    <main
      className={styles.container}
      style={{ backgroundColor: isWhiteBG ? '#fff' : '#000' }}
    >
      <div className={styles.carousel}>
        {/* QR layer (visible during images block) */}
        {phase?.kind !== "white" && (
          <img src={qrSrc} alt="qr" className={styles.slide} style={{ opacity: 1 }} />
        )}
        {/* White overlay with smooth ramp */}
        <div className={styles.white} style={{ opacity: whiteOpacity }} />
      </div>
    </main>
  );
}
