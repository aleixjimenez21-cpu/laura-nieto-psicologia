import type { MetadataRoute } from "next";

// Necesario con output: "export": sitemap.xml se genera en el build.
export const dynamic = "force-static";
import { allTopicPaths, areas, topicHref } from "@/content/areas";
import { articleHref, articles } from "@/content/articles";
import { hrefFor, locales, localeTag } from "@/content/locale";
import { routes } from "@/content/navigation";
import { site } from "@/content/site";

/**
 * Todas las páginas indexables, derivadas del contenido real.
 *
 * El sitemap de la raíz lista las dos versiones de cada página (una
 * entrada por idioma) y cada entrada declara sus alternativas, que es
 * la forma en que Google entiende que son la misma página traducida.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();

  const main: Array<[string, number]> = [
    [routes.home, 1],
    [routes.servicios, 0.9],
    [routes.contacto, 0.9],
    [routes.equipo, 0.8],
    [routes.comoTrabajamos, 0.8],
    [routes.preguntas, 0.7],
    [routes.blog, 0.7],
  ];

  /** Rutas sin prefijo de idioma, con su prioridad y fecha opcional. */
  const paths: Array<{ path: string; priority: number; lastModified?: Date }> = [
    ...main.map(([path, priority]) => ({ path, priority })),
    ...areas.map((a) => ({ path: a.href, priority: 0.8 })),
    ...allTopicPaths.map(({ area, topic }) => ({ path: topicHref(area, topic), priority: 0.7 })),
    ...articles.map((a) => ({
      path: articleHref(a),
      priority: 0.6,
      ...(a.date && { lastModified: new Date(a.date) }),
    })),
  ];

  return paths.flatMap(({ path, priority, lastModified }) => {
    const languages: Record<string, string> = {};
    for (const l of locales) languages[localeTag[l]] = url(hrefFor(path, l));

    return locales.map((l) => ({
      url: url(hrefFor(path, l)),
      priority,
      ...(lastModified && { lastModified }),
      alternates: { languages },
    }));
  });
}
