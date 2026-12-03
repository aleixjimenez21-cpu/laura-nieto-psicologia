"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useRef, useState } from "react";
import { steps } from "@/content/steps";
import { cn } from "@/lib/cn";
import { duration, easeBreath, easeCalm } from "@/lib/motion";
import { scrollToY } from "@/lib/scroll";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const TITLE = ui.stepsTitle;

/**
 * Narrativa anclada, controlada por el scroll.
 * ------------------------------------------------------------------
 * El bloque se queda fijo mientras la página sigue avanzando por
 * debajo: el numeral gira 01 → 04 y cada fase se abre a su paso. Es el
 * momento de la web en el que el scroll deja de mover cosas y pasa a
 * contar algo.
 *
 * Funciona TAMBIÉN en móvil, en una sola columna. Antes era exclusivo
 * de escritorio y en el teléfono quedaba una lista plana; como la
 * mayoría entra desde el móvil, el trabajo se veía justo donde no
 * estaba.
 *
 * Con `prefers-reduced-motion` no se ancla nada: se sirve la versión
 * en lista, con todo el contenido a la vista.
 * ------------------------------------------------------------------
 */
function StickySteps() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length * 0.999)));
    setActive((prev) => (prev === next ? prev : next));
  });

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    // Con el scroll suave nativo este salto se queda a medias (ver
    // lib/scroll.ts), así que se anima a mano.
    scrollToY(Math.round(top + span * ((i + 0.5) / steps.length)), { reduced: reduce });
  };

  const step = steps[active];

  return (
    <div ref={track} className="relative h-[330vh] md:h-[360vh]">
      <div className="sticky top-0 flex h-svh items-center">
        <Container grid className="h-[min(82svh,720px)] lg:h-[min(76svh,720px)]">
          <div className="col-span-full flex flex-col justify-between lg:col-span-6">
            <div>
              <SectionLabel index="05">{ui.stepsLabel}</SectionLabel>
              <LineReveal
                id="steps-title"
                lines={TITLE}
                className="max-w-[14ch] font-serif text-title font-[340] md:max-w-none lg:text-[clamp(2.25rem,1rem+2.4vw,3.5rem)]"
              />
            </div>

            {/* En móvil el numeral se queda abajo del todo, de ancla
                visual fija mientras el texto cambia a su lado. */}
            <div aria-hidden="true" className="mt-8 flex items-end gap-4 lg:mt-0">
              {/* La caja tiene que ser 1em justos: es la ventana por la
                  que el numeral entra rodando, y recortarla más (0.86em,
                  como estaba) comía el pie de los dígitos en pantallas
                  estrechas, donde la cifra es enorme. Con 1em y el mismo
                  interlineado el glifo cabe entero y el rodillo sigue
                  siendo limpio. */}
              <div className="relative h-[1em] overflow-hidden font-serif text-[clamp(5rem,24vw,15rem)] leading-[1] tracking-[-0.04em] font-[300] tabular">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={step.number}
                    className="block"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.9, ease: easeCalm }}
                  >
                    {step.number}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="mb-3 font-sans text-small text-muted tabular">/ 0{steps.length}</span>
            </div>
          </div>

          <ol className="relative col-span-full self-center lg:col-span-5 lg:col-start-8">
            {/* Trazo de progreso */}
            <span aria-hidden="true" className="absolute bottom-3 left-[5px] top-3 w-px bg-line" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: scrollYProgress }}
              className="absolute bottom-3 left-[5px] top-3 w-px origin-top bg-brand-deep"
            />
            {steps.map((s, i) => {
              const isActive = i === active;
              const done = i < active;
              return (
                <li key={s.number} className="relative pl-8 md:pl-12">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-[1.2rem] size-[11px] rounded-full border transition-colors duration-700",
                      isActive || done ? "border-brand-deep bg-brand-deep" : "border-line bg-paper",
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "block w-full cursor-pointer py-2.5 text-left font-serif text-[1.3rem] leading-tight tracking-[-0.01em] transition-colors duration-700 md:py-3 md:text-[1.75rem]",
                      isActive ? "text-ink" : "text-muted hover:text-ink-soft",
                    )}
                  >
                    {s.title}
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: duration.base, ease: easeBreath }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[40ch] pb-5 pt-1 text-small text-ink-soft md:pb-7 md:text-body">
                          {s.short}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </Container>
      </div>
    </div>
  );
}

/** Alternativa sin anclaje, para `prefers-reduced-motion`. */
function TimelineSteps() {
  return (
    <div className="py-24 md:py-32">
      <Container>
        <SectionLabel index="05">{ui.stepsLabel}</SectionLabel>
        <LineReveal id="steps-title-m" lines={TITLE} className="max-w-[16ch] font-serif text-title font-[340] md:max-w-none" />
        <ol className="relative mt-14 md:ml-[12.5%] md:max-w-xl">
          <span aria-hidden="true" className="absolute bottom-2 left-[1.05rem] top-2 w-px bg-line" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 0.05} className="relative grid grid-cols-[2.25rem_1fr] gap-x-5 pb-12 last:pb-0">
              <span className="relative z-10 bg-paper py-1 text-center font-serif text-[1.375rem] leading-none text-brand-deep tabular">
                {s.number}
              </span>
              <div>
                <h3 className="font-serif text-[1.5rem] leading-tight">{s.title}</h3>
                <p className="mt-3 text-body text-ink-soft">{s.short}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </div>
  );
}

export function Steps() {
  const reduce = useReducedMotion();
  return (
    <section id="como-empezar" aria-label={ui.stepsLabel} className="border-t border-line">
      {reduce ? <TimelineSteps /> : <StickySteps />}
    </section>
  );
}
