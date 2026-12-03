"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, easeBreath } from "@/lib/motion";

export type AccordionItem = { id: string; title: string; content: ReactNode };

/**
 * El acordeón vive en dos fondos: el claro de las páginas interiores
 * y el oscuro del acto de preguntas de la Home. `numbered` añade el
 * numeral en serif a la izquierda, que es lo que hace que la lista se
 * lea como un sumario impreso y no como un desplegable de FAQ.
 */
type Tone = "light" | "night";

/** Acordeón accesible (botón + región). Varios ítems pueden estar abiertos. */
export function Accordion({
  items,
  headingLevel = 3,
  tone = "light",
  numbered = false,
}: {
  items: AccordionItem[];
  headingLevel?: 2 | 3 | 4;
  tone?: Tone;
  numbered?: boolean;
}) {
  const night = tone === "night";
  const [open, setOpen] = useState<string[]>([]);
  const uid = useId();
  const Heading = `h${headingLevel}` as const;

  const toggle = (id: string) =>
    setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  return (
    <div className={cn("border-t", night ? "border-night-line" : "border-line")}>
      {items.map((item, i) => {
        const isOpen = open.includes(item.id);
        const btnId = `${uid}-${item.id}-btn`;
        const panelId = `${uid}-${item.id}-panel`;
        return (
          <div key={item.id} className={cn("border-b", night ? "border-night-line" : "border-line")}>
            <Heading>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="group flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className="flex min-w-0 items-baseline gap-5 md:gap-7">
                  {numbered && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "tabular shrink-0 font-serif text-small leading-none",
                        night ? "text-brand-light/70" : "text-brand-deep/60",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  <span
                    className={cn(
                      "font-serif text-[clamp(1.25rem,1.05rem+0.7vw,1.75rem)] leading-snug tracking-[-0.008em] transition-transform duration-700 ease-[var(--ease-calm)] group-hover:translate-x-1",
                      night && "text-night-paper font-[340]",
                    )}
                  >
                    {item.title}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative mt-1 grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-500",
                    night
                      ? isOpen
                        ? "border-brand-light bg-brand-light text-night"
                        : "border-night-paper/25 text-night-paper group-hover:border-brand-light/80"
                      : isOpen
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/20 group-hover:border-ink/60",
                  )}
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span
                    className={cn(
                      "absolute h-px w-3 bg-current transition-transform duration-500 ease-[var(--ease-calm)]",
                      isOpen ? "rotate-0" : "rotate-90",
                    )}
                  />
                </span>
              </button>
            </Heading>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: duration.base, ease: easeBreath }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "max-w-[58ch] pb-8 pr-12 text-body",
                      night ? "text-night-paper/80" : "text-ink-soft",
                      numbered && "md:pl-12",
                    )}
                  >
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
