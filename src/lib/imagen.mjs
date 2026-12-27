// Ancho REAL de cada archivo (foto.jpg cabe en 2000 × 2000 y foto-m.jpg en 1400 × 1400, sin ampliar nunca),
// para que el navegador elija siempre la foto con nitidez suficiente
const ancho = (f, max) => Math.round(f.w * Math.min(1, max / Math.max(f.w, f.h)));
export const srcset = (f) => {
  const m = ancho(f, 1400), g = ancho(f, 2000);
  return m < g ? `${f.m} ${m}w, ${f.src} ${g}w` : `${f.src} ${g}w`;
};
// Foto a pantalla completa (recortada por los lados en pantallas altas): se pinta más ancha que la pantalla
export const sizesCompleta = (f) => `(min-aspect-ratio: ${f.w}/${f.h}) 100vw, ${Math.round((100 * f.w) / f.h)}vh`;
