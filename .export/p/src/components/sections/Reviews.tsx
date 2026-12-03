"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { firmaPendiente, resenas, resenasIncompletas } from "@/content/resenas";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { duration, easeCalm } from "@/lib/motion";

/**
 * Reseñas, en carrusel.
 * ------------------------------------------------------------------
 * Una sola reseña a la vez y grande, no tres tarjetas pequeñas: lo que
 * convence a quien duda es leer una frase entera de alguien que estuvo
 * donde está él, y en tres columnas nadie lee ninguna.
 *
 * Va en claro justo antes del acto oscuro de preguntas, así que el
 * corte a oscuro hace de respiración entre "lo que dicen" y "lo que
 * sueles preguntarte".
 *
 * Accesibilidad: botones de verdad (no divs), la región se anuncia con
 * aria-live, se puede navegar con las flechas del teclado y hay un
 * contador visible. No hay rotación automática: un carrusel que se
 * mueve solo mientras lees es hostil.
 * ------------------------------------------------------------------
 */
export function Reviews() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const region = useRef<HTMLDivElement>(null);
  const total = resenas.length;

  const ir = useCallback(
    (n: number) => {
      setDir(n > i || (i === total - 1 && n === 0) ? 1 : -1);
      setI((n + total) % total);
    },
    [i, total],
  );

  useEffect(() => {
    const el = region.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") ir(i + 1);
      if (e.key === "ArrowLeft") ir(i - 1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [i, ir]);

  const r = resenas[i];

  return (
    <section
      id="resenas"
      aria-labelledby="reviews-title"
      className="border-t border-line bg-shell py-24 md:py-36"
    >
      <Container grid>
        <div className="col-span-full lg:col-span-5">
          <SectionLabel index="07">{ui.reviewsLabel}</SectionLabel>
          <LineReveal
            id="reviews-title"
            lines={ui.reviewsTitle}
            className="font-serif text-heading font-[335]"
          />
          <Reveal delay={0.2} className="mt-8">
            <p className="max-w-[32ch] text-small text-muted">{ui.reviewsNote}</p>
          </Reveal>
        </div>

        <div
          ref={region}
          tabIndex={-1}
          role="group"
          aria-roledescription="carrusel"
          aria-label={ui.reviewsLabel}
          className="col-span-full mt-14 lg:col-span-6 lg:col-start-7 lg:mt-0"
        >
          {/* Altura reservada: sin ella el bloque da un salto cada vez
              que cambia de reseña y arrastra media página con él. */}
          <div className="relative min-h-[18rem] md:min-h-[20rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={r.id}
                initial={{ opacity: 0, x: dir * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -24 }}
                transition={{ duration: duration.base, ease: easeCalm }}
              >
                <span
                  aria-hidden="true"
                  className="block font-serif text-[4rem] leading-[0.5] text-brand-deep/25 md:text-[5rem]"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-6 font-serif text-[clamp(1.25rem,1rem+1.1vw,1.85rem)] leading-[1.38] tracking-[-0.01em] font-[340]">
                  <p>{r.texto}</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 font-sans text-micro text-muted">
                  <span aria-hidden="true" className="h-px w-8 bg-brand-deep/35" />
                  {r.firma ? (
                    <span>{r.firma}</span>
                  ) : (
                    /* TODO(DATOS REALES): firma en src/content/resenas.ts */
                    <span data-pending="true">{firmaPendiente}</span>
                  )}
                  {r.contexto && (
                    <>
                      <span aria-hidden="true" className="h-3 w-px bg-line" />
                      <span>{r.contexto}</span>
                    </>
                  )}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-line pt-6">
            <Flecha onClick={() => ir(i - 1)} label={ui.reviewsPrev} sentido="atras" />
            <Flecha onClick={() => ir(i + 1)} label={ui.reviewsNext} sentido="adelante" />

            <span className="tabular ml-auto font-serif text-small text-muted">
              {String(i + 1).padStart(2, "0")}
              <span aria-hidden="true" className="mx-1.5 text-line">
                /
              </span>
              {String(total).padStart(2, "0")}
            </span>
          </div>

          {resenasIncompletas && (
            /* Aviso solo para quien monta la web: desaparece solo en
               cuanto las cinco reseñas sean reales. */
            <p data-pending="true" className="mt-6 font-sans text-micro text-muted">
              {ui.reviewsPending}
            </p>
          )}
        </div>
      </Container>
    </section>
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
      className="group grid size-10 cursor-pointer place-items-center rounded-full border border-ink/20 transition-colors duration-500 hover:border-ink/60"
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
