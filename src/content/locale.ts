/**
 * Idioma del sitio.
 * ------------------------------------------------------------------
 * La web se publica dos veces desde el mismo código:
 *
 *   NEXT_PUBLIC_LOCALE=es  →  /            (castellano)
 *   NEXT_PUBLIC_LOCALE=ca  →  /ca/         (catalán, basePath en next.config)
 *
 * Así cada idioma es HTML real, indexable y con su propia URL, en vez
 * de un traductor de navegador que Google no indexa. Los módulos de
 * `src/content` declaran `es` y `ca` y exportan el que toca, de modo
 * que ningún componente necesita saber en qué idioma está.
 * ------------------------------------------------------------------
 */
export type Locale = "es" | "ca";

export const locales: readonly Locale[] = ["es", "ca"];

export const defaultLocale: Locale = "es";

/** Idioma de este build. */
export const locale: Locale = process.env.NEXT_PUBLIC_LOCALE === "ca" ? "ca" : "es";

/** Prefijo de URL de cada idioma. El castellano vive en la raíz. */
export const localePrefix: Record<Locale, string> = { es: "", ca: "/ca" };

/** Etiquetas del selector de idioma. */
export const localeLabel: Record<Locale, string> = { es: "Castellano", ca: "Català" };
export const localeShort: Record<Locale, string> = { es: "ES", ca: "CA" };

/** `hreflang` para los datos de metadatos. */
export const localeTag: Record<Locale, string> = { es: "es-ES", ca: "ca-ES" };

/** Elige entre dos valores según el idioma del build. */
export function pick<T>(es: T, ca: T): T {
  return locale === "ca" ? ca : es;
}

/**
 * Convierte una ruta interna (sin prefijo, tal como está en `routes`)
 * en la URL absoluta de ese idioma. Se usa para el selector y para los
 * `alternates` de hreflang.
 */
export function hrefFor(path: string, target: Locale): string {
  const clean = path === "/" ? "" : path;
  return (localePrefix[target] + clean) || "/";
}

/** El otro idioma. */
export const otherLocale: Locale = locale === "ca" ? "es" : "ca";
