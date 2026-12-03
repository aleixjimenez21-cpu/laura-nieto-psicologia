import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import { articleHref, readingMinutes } from "@/content/articles";
import { coverFor } from "@/content/covers";
import { cn } from "@/lib/cn";

/**
 * Portada de artículo.
 * ------------------------------------------------------------------
 * La fotografía ocupa la pieza entera y el titular va encima, sobre un
 * degradado oscuro. Es lo contrario de la versión anterior, que dejaba
 * el centro vacío: aquí no hay hueco muerto, la imagen hace el trabajo
 * de atraer y la tipografía el de contar.
 *
 * Dirección de arte: luz natural, objetos cotidianos, interiores
 * tranquilos. Ninguna persona. No es un capricho estético: una foto de
 * una supuesta paciente en una consulta sería una foto falsa en una web
 * sanitaria, y eso no se hace. Con objetos y luz se dice lo mismo sin
 * afirmar nada que no sea cierto.
 *
 * Si un artículo todavía no tiene foto, `coverFor` devuelve null y la
 * portada cae en un tratamiento de color de la paleta, repartido por
 * posición para que no queden dos iguales pegadas. Así se puede ir
 * añadiendo fotos de una en una sin que nada se rompa por el camino.
 * ------------------------------------------------------------------
 */
const tratamientos = [
  { fondo: "bg-night text-night-paper", etiqueta: "text-brand-light", filete: "bg-brand-light/45" },
  { fondo: "bg-wine text-wine-paper", etiqueta: "text-accent-light", filete: "bg-accent-light/45" },
  { fondo: "bg-brand-mist text-brand-deep", etiqueta: "text-accent", filete: "bg-brand-deep/25" },
  { fondo: "bg-shell text-ink", etiqueta: "text-brand-deep", filete: "bg-brand-deep/25" },
];

export function ArticleCover({
  article,
  index,
  lead = false,
}: {
  article: Article;
  index: number;
  /** El índice del blog tiene sitio para la entradilla; la Home no. */
  lead?: boolean;
}) {
  const foto = coverFor(article.slug);
  const t = tratamientos[index % tratamientos.length];
  const oscuro = !!foto || t.fondo.startsWith("bg-night") || t.fondo.startsWith("bg-wine");

  return (
    <Link href={articleHref(article)} className="group block">
      <article>
        <div
          className={cn(
            "relative flex aspect-[4/3] flex-col justify-between overflow-hidden p-6 sm:aspect-[4/5] md:p-7",
            foto ? "bg-night text-night-paper" : t.fondo,
            oscuro && "grain",
          )}
        >
          {foto && (
            <>
              <Image
                src={foto.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                placeholder="blur"
                blurDataURL={foto.blurDataURL}
                className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-calm)] group-hover:scale-[1.04]"
              />
              {/* Velo: sin él el titular blanco baila según la foto.
                  Oscurece de abajo arriba, que es donde va el texto. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/35 to-night/10"
              />
            </>
          )}

          <div className="relative flex items-baseline justify-between gap-4">
            <span className={cn("font-sans text-micro", foto ? "text-night-paper/85" : t.etiqueta)}>
              {article.category}
            </span>
            <span
              className={cn(
                "tabular font-serif text-small",
                foto ? "text-night-paper/70" : t.etiqueta,
              )}
            >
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
                foto ? "bg-night-paper/60" : t.filete,
              )}
            />
            <h3
              className={cn(
                "font-serif text-[clamp(1.375rem,1rem+1.15vw,1.9rem)] leading-[1.12] tracking-[-0.015em] font-[350]",
                foto && "text-night-paper",
              )}
            >
              {article.listTitle ?? article.title}
            </h3>
          </div>
        </div>

        {lead ? <p className="mt-4 max-w-[46ch] text-small text-muted">{article.lead}</p> : null}

        {/* Sin fecha: los artículos son material de referencia, no
            actualidad. Una fecha solo invita a mirar si está viejo. */}
        <p className={cn("font-sans text-micro text-muted", lead ? "mt-3" : "mt-4")}>
          {readingMinutes(article)} min
        </p>
      </article>
    </Link>
  );
}
