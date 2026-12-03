import data from "./image-data.json";
import { asset } from "@/lib/asset";

/**
 * Fotografías reales del centro.
 * ------------------------------------------------------------------
 * Para añadir una foto nueva: déjala en /public/images y añádela aquí
 * con su texto alternativo. El `blur` es un placeholder diminuto
 * generado desde la propia imagen (evita el salto al cargar).
 * ------------------------------------------------------------------
 */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL: string;
};

const build = (file: string, alt: string): Photo => {
  const meta = (data as Record<string, { w: number; h: number; blur: string }>)[file];
  return { src: asset("/images/" + file), alt, width: meta.w, height: meta.h, blurDataURL: meta.blur };
};

export const photos = {
  laura: build(
    "laura-retrato.jpg",
    "Laura Nieto Presa, psicóloga general sanitaria, sentada en la mesa de la consulta",
  ),
  salaEspera: build(
    "sala-espera.jpg",
    "Sala de espera del centro, con sillas claras, flores y láminas en la pared",
  ),
  panoramica: build(
    "centro-panoramica.jpg",
    "Vista panorámica de la sala de espera del centro, luminosa y tranquila",
  ),
  sesionOnline: build(
    "sesion-online.jpg",
    "Rincón tranquilo de una casa preparado para una sesión online: mesa de madera junto a la ventana con un portátil, una taza y plantas",
  ),
} as const;
