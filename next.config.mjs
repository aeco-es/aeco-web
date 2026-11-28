/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // web 100 % estática: carpeta "out" publicable en cualquier alojamiento
  trailingSlash: true, // /proyectos/esic/ -> /proyectos/esic/index.html (funciona en cualquier servidor)
  images: { unoptimized: true },
};

export default nextConfig;
