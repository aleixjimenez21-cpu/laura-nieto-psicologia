import type { Metadata } from "next";
import { hrefFor, locale, locales, localeTag, pick } from "@/content/locale";
import { instagramHref, site, telHref } from "@/content/site";

/**
 * Utilidades de SEO.
 * ------------------------------------------------------------------
 * Fuente única para títulos, descripciones, canonical, Open Graph y
 * datos estructurados. Ninguna página escribe su metadata a mano.
 *
 * Regla: los datos estructurados solo emiten campos con datos reales.
 * Teléfono, email y dirección aparecen automáticamente en cuanto se
 * rellenan en src/content/site.ts, y no antes.
 * ------------------------------------------------------------------
 */

export const DEFAULT_TITLE = pick(
  "JN Alcover | Psicología en Alcover y online",
  "JN Alcover | Psicologia a Alcover i en línia",
);
export const DEFAULT_DESCRIPTION = pick(
  "Centro de psicología en Alcover (Tarragona) para niños, adolescentes, adultos y parejas. Acompañamiento presencial y online adaptado a cada persona.",
  "Centre de psicologia a Alcover (Tarragona) per a infants, adolescents, adults i parelles. Acompanyament presencial i en línia adaptat a cada persona.",
);

/** Sufijo de SEO local para los títulos de las páginas de servicio. */
export const LOCAL_SUFFIX = pick(
  " en " + site.contact.city + " y online",
  " a " + site.contact.city + " i en línia",
);

/** Convierte una ruta del sitio en URL absoluta. */
export const absUrl = (path: string) => new URL(path, site.url).toString();
const abs = absUrl;

/** URL absoluta de una ruta EN EL IDIOMA ACTUAL (con su prefijo). */
export const absLocal = (path: string) => abs(hrefFor(path, locale));

/**
 * `canonical` + `hreflang` de una página.
 * ------------------------------------------------------------------
 * `path` es la ruta SIN prefijo de idioma (la que está en `routes`).
 * De ahí se derivan la canónica del idioma actual y el enlace a la
 * versión equivalente en el otro, que es lo que le dice a Google que
 * son la misma página y no contenido duplicado.
 * ------------------------------------------------------------------
 */
export function alternatesFor(path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeTag[l]] = abs(hrefFor(path, l));
  // Para quien no busca en ninguno de los dos idiomas concretos.
  languages["x-default"] = abs(hrefFor(path, "es"));
  return { canonical: abs(hrefFor(path, locale)), languages };
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Marca la página como no indexable (páginas legales, provisionales). */
  noindex?: boolean;
  /** Tipo de Open Graph; "article" en las entradas del blog. */
  type?: "website" | "article";
  publishedTime?: string | null;
};

/** Construye la metadata de una página a partir de su contenido. */
export function pageMeta({
  title,
  description,
  path,
  noindex,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(path),
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      type,
      locale: localeTag[locale].replace("-", "_"),
      siteName: site.brand + " " + site.brandDescriptor,
      title,
      description,
      url: absLocal(path),
      ...(publishedTime && { publishedTime }),
      // TODO(ASSETS): imagen social 1200×630 en /public/og.jpg y añadir `images`.
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* ------------------------------------------------------------------ */
/* Datos estructurados                                                 */
/* ------------------------------------------------------------------ */

const ORG_ID = abs("/") + "#centro";

/** Ficha del centro. Base de todos los demás nodos. */
export function organizationNode() {
  const { phone, email, address, postalCode, locationShort, openingHours } = site.contact;
  return {
    "@type": ["Psychologist", "LocalBusiness"],
    "@id": ORG_ID,
    name: site.brand,
    alternateName: site.brand + " " + site.brandDescriptor,
    description: DEFAULT_DESCRIPTION,
    url: site.url,
    logo: abs(site.logo.src),
    image: abs(site.logo.src),
    founder: {
      "@type": "Person",
      name: site.professional.name,
      jobTitle: site.professional.role,
    },
    knowsAbout: pick(
      [
        "Psicología para adultos",
        "Psicología infantil y adolescente",
        "Terapia de pareja",
        "Terapia online",
      ],
      [
        "Psicologia per a adults",
        "Psicologia infantil i adolescent",
        "Teràpia de parella",
        "Teràpia en línia",
      ],
    ),
    // El centro atiende en los dos idiomas.
    availableLanguage: ["es", "ca"],
    // Solo datos confirmados: nada se inventa mientras siga pendiente.
    // En formato internacional: es lo que esperan Google y los
    // agregadores, aunque en pantalla se muestre agrupado.
    ...(site.contact.mapsUrl && { hasMap: site.contact.mapsUrl }),
    ...(phone && { telephone: telHref ? telHref.replace("tel:", "") : phone }),
    ...(email && { email }),
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address,
        addressLocality: site.contact.city,
        addressRegion: site.contact.region,
        addressCountry: "ES",
        ...(postalCode && { postalCode }),
      },
    }),
    ...(locationShort && { areaServed: locationShort }),
    ...(openingHours && { openingHours }),
    // sameAs le dice a Google que esos perfiles son de este centro y
    // no de otro con nombre parecido. Ayuda a que la ficha del
    // buscador y la cuenta se reconozcan como lo mismo.
    ...(instagramHref && { sameAs: [instagramHref] }),
  };
}

export function breadcrumbNode(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absLocal(item.path),
    })),
  };
}

/** Servicio concreto (área o subtema), vinculado al centro. */
export function serviceNode({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: absLocal(path),
    provider: { "@id": ORG_ID },
    areaServed: "ES",
    availableChannel: [
      { "@type": "ServiceChannel", serviceLocation: { "@id": ORG_ID } },
      { "@type": "ServiceChannel", serviceUrl: absLocal("/terapia-online") },
    ],
  };
}

export function articleNode({
  headline,
  description,
  path,
  datePublished,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string | null;
}) {
  return {
    "@type": "Article",
    headline,
    description,
    url: absLocal(path),
    mainEntityOfPage: absLocal(path),
    inLanguage: locale,
    author: { "@type": "Person", name: site.professional.name, jobTitle: site.professional.role },
    publisher: { "@id": ORG_ID },
    // Sin fecha real no se emite datePublished.
    ...(datePublished && { datePublished }),
  };
}

export function faqNode(items: { question: string; answer: string[] }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
    })),
  };
}

/** Envuelve los nodos en un único @graph, como recomienda schema.org. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
