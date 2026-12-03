import { articlesCa } from "./articles.ca";
import { articlesEs } from "./articles.es";
import { pick } from "./locale";
import type { Article } from "./article-types";

export type { Article, Block } from "./article-types";

/**
 * Blog / Recursos.
 * ------------------------------------------------------------------
 * El contenido vive en un módulo por idioma (`articles.es.ts` y
 * `articles.ca.ts`) para que la traducción se pueda revisar de un
 * tirón, sin ir campo por campo. Los `slug` coinciden en los dos
 * idiomas porque son los que definen las rutas.
 * ------------------------------------------------------------------
 */
export const articles: Article[] = pick(articlesEs, articlesCa);

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

/** Los tres que se muestran en la Home. */
export const featuredArticles = articles.slice(0, 3);

export const articleHref = (a: Pick<Article, "slug">) => `/blog/${a.slug}`;

/** Minutos de lectura estimados (200 palabras/minuto). */
export function readingMinutes(article: Article): number {
  const words = article.body.reduce((n, b) => {
    const text = b.t === "ul" ? b.items.join(" ") : b.x;
    return n + text.split(/\s+/).length;
  }, 0);
  return Math.max(2, Math.round(words / 200));
}

/** Comprobación en desarrollo: los dos idiomas deben cubrir las mismas rutas. */
if (process.env.NODE_ENV !== "production") {
  const es = articlesEs.map((a) => a.slug).sort();
  const ca = articlesCa.map((a) => a.slug).sort();
  if (es.join("|") !== ca.join("|")) {
    console.warn("[i18n] Los artículos en castellano y catalán no cubren los mismos slugs.");
  }
}
