import type { NextConfig } from "next";

/**
 * El sitio se construye dos veces desde el mismo código:
 *
 *   NEXT_PUBLIC_LOCALE=es                      →  castellano en la raíz
 *   NEXT_PUBLIC_LOCALE=ca NEXT_BASE_PATH=/ca   →  catalán en /ca/
 *
 * `basePath` hace que Next prefije por sí solo los <Link> y los assets,
 * así que ningún componente necesita saber bajo qué ruta vive.
 */
const isCatalan = process.env.NEXT_PUBLIC_LOCALE === "ca";
const basePath = process.env.NEXT_BASE_PATH ?? (isCatalan ? "/ca" : "");
const isExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(basePath && { basePath }),
  // Mismo valor, pero accesible desde el código (cliente incluido): lo
  // necesitan las imágenes, que Next no prefija por su cuenta. Ver
  // src/lib/asset.ts.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isExport && {
    output: "export" as const,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  ...(!isExport && {
    images: {
      formats: ["image/avif", "image/webp"] as ("image/avif" | "image/webp")[],
    },
  }),
};

export default nextConfig;
