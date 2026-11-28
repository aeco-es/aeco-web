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

// Simple string hash -> 32-bit int
function hash32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Deterministic PRNG: mulberry32
function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function extractUrlFromMediaItem(item) {
  if (!item) return null;

  // If Strapi returned an object with formats
  if (item.formats) {
    return (
      item.formats.large?.url ||
      item.formats.medium?.url ||
      item.formats.small?.url ||
      item.url ||
      null
    );
  }

  // If Strapi returned an object with attributes (nested)
  if (item.data && item.data.attributes) {
    const a = item.data.attributes;
    return (
      a.formats?.large?.url || a.formats?.medium?.url || a.formats?.small?.url || a.url || null
    );
  }

  // Direct attribute shape (attributes.media.data maybe)
  if (item.attributes) {
    const a = item.attributes;
    return (
      a.formats?.large?.url || a.formats?.medium?.url || a.formats?.small?.url || a.url || null
    );
  }

  // Fallback: if item is a string URL
  if (typeof item === "string") return item;

  return null;
}

export default function ProyectoCarousel() {
  const router = useRouter();
  const { id: slug } = router.query;

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [finalSrc, setFinalSrc] = useState(null);
  const [now, setNow] = useState(0);
  const rafRef = useRef(null);

  // Timing constants in ms
  const FADE_IN = 1000;
  const SHOW = 7000;
  const FADE_OUT = 1000; // fade to black
  const PER_IMAGE = FADE_IN + SHOW + FADE_OUT; // 9000
  const WHITE_BEFORE_FINAL = 1000;
  const FINAL_FADE_IN = 1000; // from white to final
  const FINAL_SHOW = 7000;

  useEffect(() => {
    if (!slug) return;

    const fetchMedia = async () => {
      setLoading(true);
      try {
        const res = await contenido(`/api/proyectos?filters[slug][$eq]=${slug}`);
        const data = await res.json();
        const proyecto = data.data?.[0] || null;

        // possible places for media:
        // - proyecto.media (array)
        // - proyecto.attributes.media (array)
        // - proyecto.attributes.media.data (array of { attributes })
        let mediaArray = [];
        if (proyecto?.media) mediaArray = proyecto.media;
        else if (proyecto?.attributes?.media) mediaArray = proyecto.attributes.media;
        else if (proyecto?.attributes?.media?.data) mediaArray = proyecto.attributes.media.data;

        const urls = mediaArray
          .map((m) => extractUrlFromMediaItem(m) || (m?.data ? extractUrlFromMediaItem(m.data) : null))
          .filter(Boolean)
          .map((u) => (u.startsWith("http") ? u : `${STRAPI_URL}${u}`));

        setImages(urls);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMedia();
  }, [slug]);

  // Resolve final image from /gifs/{slug}.png | .jpg
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    const pick = async () => {
      const candidates = [`/gifs/${slug}.png`, `/gifs/${slug}.jpg`];
      for (const url of candidates) {
        try {
          const res = await fetch(url, { method: "HEAD" });
          if (!cancelled && res.ok) {
            setFinalSrc(url);
            return;
          }
        } catch {}
      }
      setFinalSrc(null);
    };
    pick();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Start animation clock using rAF (sync via local time)
  useEffect(() => {
    const tick = () => {
      setNow(Date.now());
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Select a deterministic random subset/order of up to 7 images per cycle
  const nSelected = useMemo(() => Math.min(7, images.length || 0), [images.length]);

  // Compute cycle length with selected count and current cycle index from local time
  const cycle = useMemo(() => {
    const imagesBlock = nSelected * PER_IMAGE; // ms
    const finalBlock = WHITE_BEFORE_FINAL + FINAL_FADE_IN + FINAL_SHOW; // 9000
    const total = imagesBlock + finalBlock; // 9000*(nSelected+1)
    // Avoid division by zero
    const idx = total > 0 ? Math.floor(now / total) : 0;
    return { imagesBlock, finalBlock, total, idx };
  }, [nSelected, now]);

  const selectedIndices = useMemo(() => {
    const n = images.length || 0;
    if (n === 0) return [];
    // Build base indices [0..n-1]
    const indices = Array.from({ length: n }, (_, i) => i);
    // Seed with slug hash XOR cycle idx so it changes each pass but stays in sync
    const baseSeed = hash32(String(slug || ""));
    const seed = (baseSeed ^ (cycle.idx >>> 0)) >>> 0;
    const rng = mulberry32(seed);
    // Fisher-Yates shuffle using deterministic rng
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    // Take first nSelected
    return indices.slice(0, nSelected);
  }, [images.length, slug, cycle.idx, nSelected]);

  const timeline = useMemo(() => {
    const imagesBlock = nSelected * PER_IMAGE; // ms
    const finalBlock = WHITE_BEFORE_FINAL + FINAL_FADE_IN + FINAL_SHOW; // 9000
    const total = imagesBlock + finalBlock; // 9000*(nSelected+1)
    return { n: nSelected, imagesBlock, finalBlock, total };
  }, [nSelected]);

  // Preload all project images early to avoid pops during fades
  useEffect(() => {
    if (!images || images.length === 0) return;
    const imgElems = [];
    images.forEach((src) => {
      const img = new Image();
      try {
        img.decoding = "async";
        // @ts-ignore – not all browsers support setting loading via JS
        img.loading = "eager";
      } catch {}
      img.src = src;
      // best-effort decode to prime the renderer
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
      imgElems.push(img);
    });
    return () => {
      imgElems.forEach((el) => {
        el.onload = null;
        el.onerror = null;
      });
    };
  }, [images]);

  // Preload final image when available
  useEffect(() => {
    if (!finalSrc) return;
    const img = new Image();
    try {
      img.decoding = "async";
      // @ts-ignore
      img.loading = "eager";
    } catch {}
    img.src = finalSrc;
    if (typeof img.decode === "function") {
      img.decode().catch(() => {});
    }
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [finalSrc]);

  const phase = useMemo(() => {
    if (!nSelected) return null;
    const t = now % timeline.total;
    if (t < timeline.imagesBlock) {
      // Within images
      const idx = Math.floor(t / PER_IMAGE);
      const within = t - idx * PER_IMAGE; // 0..8999
      let opacity = 0;
      if (within < FADE_IN) opacity = within / FADE_IN; // 0..1
      else if (within < FADE_IN + SHOW) opacity = 1;
      else opacity = 1 - (within - (FADE_IN + SHOW)) / FADE_OUT; // down to 0
      return { kind: "images", idx, opacity, within };
    }

    // After images: white + final
    const after = t - timeline.imagesBlock; // 0..8999
    if (after < WHITE_BEFORE_FINAL) {
      return { kind: "white" };
    }
    const afterWhite = after - WHITE_BEFORE_FINAL;
    if (afterWhite < FINAL_FADE_IN) {
      // Cross fade: white -> final
      const finalOpacity = afterWhite / FINAL_FADE_IN; // 0..1
      return { kind: "final-fade", finalOpacity };
    }
    // Final show
    return { kind: "final" };
  }, [now, nSelected, timeline]);

  // Compute white overlay opacity, including smooth pre-white fade during the last image
  const whiteOpacity = useMemo(() => {
    let w = 0;
    if (phase?.kind === "images") {
      // Only the FIRST image fades out from white at the start of the cycle
      if (phase.idx === 0 && phase.within < FADE_IN) {
        const pDown = 1 - phase.within / FADE_IN; // 1 -> 0
        w = Math.max(w, Math.max(0, Math.min(1, pDown)));
      }
      // Only the LAST image fades into white at the end of the images block
      if (phase.idx === images.length - 1) {
        const cutoff = FADE_IN + SHOW;
        if (phase.within >= cutoff) {
          const pUp = (phase.within - cutoff) / FADE_OUT; // 0 -> 1
          w = Math.max(w, Math.max(0, Math.min(1, pUp)));
        }
      }
    }
    if (phase?.kind === "white") w = 1; // full white screen
    if (phase?.kind === "final-fade") w = 1 - phase.finalOpacity; // crossfade white -> final
    return w;
  }, [phase, nSelected]);

  // Background should be white during: last-image fade ramp, white block, final-fade, and final show
  const isWhiteBG = useMemo(() => {
    if (!phase) return false;
    if (phase.kind === "white" || phase.kind === "final-fade" || phase.kind === "final") return true;
    // also if whiteOpacity > 0 due to last image ramp
    return whiteOpacity > 0.01;
  }, [phase, whiteOpacity]);

  // Mirror white phase to <html> and <body> backgrounds to eliminate any safe-area seams
  useEffect(() => {
    const bg = isWhiteBG ? '#fff' : '#000';
    const prevHtmlBg = document.documentElement.style.backgroundColor;
    const prevBodyBg = document.body.style.backgroundColor;
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
    return () => {
      // restore on unmount only if we were the ones to set it
      document.documentElement.style.backgroundColor = prevHtmlBg;
      document.body.style.backgroundColor = prevBodyBg;
    };
  }, [isWhiteBG]);

  if (loading) return <LoadingScreen />;
  if (!images || images.length === 0) return <div>No hay imágenes disponibles</div>;
  if (!nSelected) return <div>No hay imágenes disponibles</div>;

  return (
    <>
      {/* Hint the browser to connect early to the image origin */}
      {images?.[0] && (
        <Head>
          <link rel="preconnect" href={new URL(images[0]).origin} crossOrigin="anonymous" />
          <link rel="dns-prefetch" href={new URL(images[0]).origin} />
        </Head>
      )}
      <main
      className={styles.container}
      style={{ backgroundColor: isWhiteBG ? '#fff' : '#000' }}
    >
      <div className={styles.carousel}>
        {/* Project image layer */}
        {phase?.kind === "images" && selectedIndices[phase.idx] != null && (
          <img
            key={phase.idx}
            src={images[selectedIndices[phase.idx]]}
            alt={`media-${phase.idx}`}
            className={styles.slide}
            style={{ opacity: phase.opacity }}
            decoding="async"
            loading="eager"
          />
        )}

        {/* Final image layer */}
        {finalSrc && (phase?.kind === "final" || phase?.kind === "final-fade") && (
          <img
            src={finalSrc}
            alt="final"
            className={styles.slide}
            style={{ opacity: phase.kind === "final-fade" ? phase.finalOpacity : 1 }}
            decoding="async"
            loading="eager"
          />
        )}

        {/* White overlay layer */}
        <div className={styles.white} style={{ opacity: whiteOpacity }} />
      </div>
    </main>
    </>
  );
}
