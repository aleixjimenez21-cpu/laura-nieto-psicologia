import Link from "next/link";
import type { Article } from "@/content/articles";
import { articleHref, readingMinutes } from "@/content/articles";
import { locale, localeTag } from "@/content/locale";
import { placeholders } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Portada de artículo.
 * ------------------------------------------------------------------
 * Portadas TIPOGRÁFICAS, no fotográficas. Es una decisión, no una
 * limitación: las únicas fotos disponibles son las del local, y
 * repetirlas en ocho artículos o rellenar con banco de imágenes —dos
 * manos entrelazadas, una chica mirando por la ventana— es justo lo
 * que hace que una web de psicología parezca igual que las demás. La
 * prensa buena resuelve esto con tipografía y color, y aquí hay una
 * paleta de marca con la que hacerlo.
 *
 * El tratamiento se reparte por posición, no por categoría: así la
 * rejilla nunca deja dos portadas iguales pegadas, ni en horizontal ni
 * en vertical, a dos o a tres columnas. Y como el orden de los
 * artículos es el mismo en castellano y en catalán, y los destacados
 * de la Home son los tres primeros, un mismo artículo lleva siempre la
 * misma portada en los dos idiomas y en las dos páginas.
 * ------------------------------------------------------------------
 */
const tratamientos = [
  { fondo: "bg-night text-night-paper", etiqueta: "text-brand-light", filete: "bg-brand-light/45" },
  { fondo: "bg-wine text-wine-paper", etiqueta: "text-accent-light", filete: "bg-accent-light/45" },
  { fondo: "bg-brand-mist text-brand-deep", etiqueta: "text-accent", filete: "bg-brand-deep/25" },
  { fondo: "bg-shell text-ink", etiqueta: "text-brand-deep", filete: "bg-brand-deep/25" },
];

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat(localeTag[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));

export function ArticleCover({
  article,
  index,
  lead = false,
}: {
  article: Article;
  index: number;
  /** El índice del blog tiene sitio para la entradilla; la home no. */
  lead?: boolean;
}) {
  const t = tratamientos[index % tratamientos.length];
  const oscuro = t.fondo.startsWith("bg-night") || t.fondo.startsWith("bg-wine");

  return (
    <Link href={articleHref(article)} className="group block">
      <article>
        <div
          className={cn(
            "relative flex aspect-[4/3] flex-col justify-between overflow-hidden p-6 sm:aspect-[4/5] md:p-7",
            t.fondo,
            oscuro && "grain",
          )}
        >
          <div className="relative flex items-baseline justify-between gap-4">
            <span className={cn("font-sans text-micro", t.etiqueta)}>{article.category}</span>
            <span className={cn("font-serif text-small tabular", t.etiqueta)}>
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="relative">
            {/* El filete crece al pasar por encima: el mismo gesto que
                la marca de capítulo, para que se lea como del mismo
                sistema y no como un efecto suelto. */}
            <span
              aria-hidden="true"
              className={cn(
                "mb-5 block h-px w-10 origin-left transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-x-[2.6]",
                t.filete,
              )}
            />
            <h3 className="font-serif text-[clamp(1.375rem,1rem+1.15vw,1.9rem)] leading-[1.12] tracking-[-0.015em] font-[350]">
              {article.listTitle ?? article.title}
            </h3>
          </div>
        </div>

        {lead ? <p className="mt-4 max-w-[46ch] text-small text-muted">{article.lead}</p> : null}

        <p
          className={cn(
            "flex items-center gap-2.5 font-sans text-micro text-muted",
            lead ? "mt-3" : "mt-4",
          )}
        >
          {article.date ? (
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          ) : (
            /* TODO(DATOS REALES): fecha en src/content/articles.ts */
            <span data-pending="true">{placeholders.date}</span>
          )}
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <span>{readingMinutes(article)} min</span>
        </p>
      </article>
    </Link>
  );
}
