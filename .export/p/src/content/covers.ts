import data from "./image-data.json";
import { asset } from "@/lib/asset";

/**
 * Portadas de los artículos.
 * ------------------------------------------------------------------
 * Una entrada por artículo, con el nombre del fichero que vive en
 * /public/images/portadas. Si un artículo no está en esta tabla, su
 * portada cae en el tratamiento de color de la paleta: la web no se
 * rompe y se pueden ir añadiendo fotos de una en una.
 *
 * Para añadir una: deja el jpg en /public/images/portadas, ejecuta
 * `node scripts/generar-blur.mjs` para que entre en image-data.json y
 * añádela aquí con su slug.
 * ------------------------------------------------------------------
 */
const ficheros: Record<string, string> = {
  "como-saber-si-tengo-ansiedad": "portada-ansiedad-senales.jpg",
  "como-gestionar-los-pensamientos-negativos": "portada-pensamientos.jpg",
  "que-hacer-ante-una-crisis-de-ansiedad": "portada-crisis-ansiedad.jpg",
  "como-mejorar-la-autoestima": "portada-autoestima.jpg",
  "como-ayudar-a-un-adolescente-con-ansiedad": "portada-adolescentes.jpg",
  "cuando-acudir-a-terapia-de-pareja": "portada-pareja.jpg",
  "como-afrontar-una-ruptura": "portada-ruptura.jpg",
  "que-esperar-de-la-primera-sesion-de-psicologia": "portada-primera-sesion.jpg",
};

export type Cover = { src: string; width: number; height: number; blurDataURL: string };

const meta = data as Record<string, { w: number; h: number; blur: string } | undefined>;

export function coverFor(slug: string): Cover | null {
  const file = ficheros[slug];
  if (!file) return null;
  const m = meta["portadas/" + file];
  // Mientras el fichero no esté, la portada cae en el color de la paleta.
  if (!m) return null;
  return {
    src: asset("/images/portadas/" + file),
    width: m.w,
    height: m.h,
    blurDataURL: m.blur,
  };
}
