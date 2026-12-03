"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { resenas, type Resena } from "@/content/resenas";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";

/**
 * Reseñas, en carteles deslizables.
 * ------------------------------------------------------------------
 * Cada reseña es un cartel con su propio color de la paleta, igual que
 * las portadas de los artículos: así el apartado se lee como parte del
 * mismo sistema y no como un plugin de testimonios pegado encima.
 *
 * La pista se sale de la retícula por la derecha a propósito, de modo
 * que siempre asoma el siguiente cartel cortado. Ese corte es lo que
 * cuenta que hay más, sin necesidad de puntitos.
 *
 * Sin rotación automática: un carrusel que se mueve solo mientras
 * alguien lee es hostil, y aquí las cinco dicen cosas distintas, así
 * que interesa poder compararlas.
 *
 * Accesibilidad: scroll nativo (swipe y rueda ya resueltos por el
 * navegador), botones de verdad, flechas del teclado y foco visible.
 * Con prefers-reduced-motion el desplazamiento es instantáneo.
 * ------------------------------------------------------------------
 */
const tratamientos = [
  {
    fondo: "bg-night text-night-paper",
    estrella: "text-brand-light",
    comilla: "text-brand-light/35",
    firma: "text-night-muted",
    filete: "bg-brand-light/45",
    grano: true,
  },
  {
    fondo: "bg-brand-mist text-brand-deep",
    estrella: "text-accent",
    comilla: "text-brand-deep/25",
    firma: "text-brand-deep/70",
    filete: "bg-brand-deep/35",
    grano: false,
  },
  {
    fondo: "bg-wine text-wine-paper",
    estrella: "text-accent-light",
    comilla: "text-accent-light/35",
    firma: "text-wine-muted",
    filete: "bg-accent-light/45",
    grano: true,
  },
  {
    fondo: "bg-shell text-ink",
    estrella: "text-brand-deep",
    comilla: "text-brand-deep/20",
    firma: "text-muted",
    filete: "bg-brand-deep/30",
    grano: false,
  },
  {
    fondo: "bg-brand-deep text-night-paper",
    estrella: "text-brand-light",
    comilla: "text-brand-light/35",
    firma: "text-brand-light/80",
    filete: "bg-brand-light/45",
    grano: true,
  },
];

export function Reviews() {
  const pista = useRef<HTMLUListElement>(null);
  const [activa, setActiva] = useState(0);
  const total = resenas.length;

  /** Desplaza un cartel exacto, para que nunca quede a medio encajar. */
  const mover = useCallback((paso: -1 | 1) => {
    const el = pista.current;
    if (!el) return;
    const card = el.querySelector("li");
    if (!card) return;
    const ancho = card.getBoundingClientRect().width + 24;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: paso * ancho, behavior: reducido ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector("li");
      if (!card) return;
      const ancho = card.getBoundingClientRect().width + 24;
      setActiva(Math.min(total - 1, Math.round(el.scrollLeft / ancho)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [total]);

  return (
    <section
      id="resenas"
      aria-labelledby="reviews-title"
      className="overflow-hidden border-t border-line bg-paper py-24 md:py-36"
    >
      <Container grid>
        <div className="col-span-full md:col-span-7">
          <SectionLabel index="07">{ui.reviewsLabel}</SectionLabel>
          <LineReveal
            id="reviews-title"
            lines={ui.reviewsTitle}
            className="font-serif text-heading font-[335]"
          />
        </div>
        <Reveal className="col-span-full mt-6 md:col-span-4 md:col-start-9 md:mt-0 md:self-end">
          <p className="max-w-[34ch] text-small text-muted">{ui.reviewsNote}</p>
        </Reveal>
      </Container>

      <div className="mt-14 md:mt-20">
        <ul
          ref={pista}
          tabIndex={0}
          aria-label={ui.reviewsLabel}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              mover(1);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              mover(-1);
            }
          }}
          /* scroll-padding además del padding: sin ella el anclaje del
             primer cartel se come el margen izquierdo y queda pegado
             al borde de la pantalla. */
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-5 px-5 pb-2 [scrollbar-width:none] md:scroll-pl-10 md:px-10 lg:scroll-pl-16 lg:px-16 [&::-webkit-scrollbar]:hidden"
        >
          {resenas.map((r, i) => (
            <Cartel key={r.id} resena={r} index={i} />
          ))}
          {/* Respiración al final, para que el último cartel no quede
              pegado al borde de la pantalla. */}
          <li aria-hidden="true" className="w-5 shrink-0 md:w-10" />
        </ul>
      </div>

      <Container>
        <div className="mt-10 flex items-center gap-4">
          <Flecha onClick={() => mover(-1)} label={ui.reviewsPrev} sentido="atras" />
          <Flecha onClick={() => mover(1)} label={ui.reviewsNext} sentido="adelante" />

          {/* Barra de avance en vez de puntitos: con cinco carteles los
              puntos no dicen nada y la barra sí dice cuánto queda. */}
          <span aria-hidden="true" className="ml-4 h-px max-w-40 flex-1 bg-line">
            <span
              className="block h-px bg-brand-deep transition-[width] duration-500 ease-[var(--ease-calm)]"
              style={{ width: `${((activa + 1) / total) * 100}%` }}
            />
          </span>
          <span className="tabular font-serif text-small text-muted">
            {String(activa + 1).padStart(2, "0")}
            <span aria-hidden="true" className="mx-1.5 text-line">
              /
            </span>
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </Container>
    </section>
  );
}

function Cartel({ resena, index }: { resena: Resena; index: number }) {
  const t = tratamientos[index % tratamientos.length];
  return (
    <li className="w-[78vw] max-w-[25rem] shrink-0 snap-start sm:w-[58vw] lg:w-[25rem]">
      <figure
        className={cn(
          "flex h-full min-h-[22rem] flex-col justify-between p-8 md:min-h-[25rem] md:p-9",
          t.fondo,
          t.grano && "grain",
        )}
      >
        <div className="relative">
          <Estrellas n={resena.estrellas} className={t.estrella} />
          <span
            aria-hidden="true"
            className={cn("mt-7 block font-serif text-[3.5rem] leading-[0.4]", t.comilla)}
          >
            &ldquo;
          </span>
        </div>

        <figcaption className="relative mt-8">
          <blockquote className="font-serif text-[clamp(1.0625rem,0.95rem+0.4vw,1.3rem)] leading-[1.45] tracking-[-0.006em] font-[340]">
            <p>{resena.texto}</p>
          </blockquote>

          {/* Las anónimas no dejan hueco vacío: el cartel simplemente
              termina en el texto, que es como se lee mejor. */}
          {resena.firma && (
            <p className={cn("mt-5 flex items-center gap-3 font-sans text-micro", t.firma)}>
              <span aria-hidden="true" className={cn("h-px w-6", t.filete)} />
              {resena.firma}
            </p>
          )}
        </figcaption>
      </figure>
    </li>
  );
}

function Estrellas({ n, className }: { n: number; className: string }) {
  return (
    <span className={cn("flex gap-1.5", className)} role="img" aria-label={ui.reviewsStars(n)}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" className="size-[1.05rem]">
          <path
            d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"
            fill={i < n ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

function Flecha({
  onClick,
  label,
  sentido,
}: {
  onClick: () => void;
  label: string;
  sentido: "atras" | "adelante";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group grid size-11 cursor-pointer place-items-center rounded-full border border-ink/20 transition-colors duration-500 hover:border-ink/60"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn(
          "size-4 transition-transform duration-500 ease-[var(--ease-calm)]",
          sentido === "atras"
            ? "rotate-180 group-hover:-translate-x-0.5"
            : "group-hover:translate-x-0.5",
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
