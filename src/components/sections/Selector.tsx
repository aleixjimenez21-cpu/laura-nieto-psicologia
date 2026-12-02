"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useId, useState } from "react";
import { appointmentFor } from "@/content/navigation";
import { DISCLAIMER, selectorOptions, type SelectorOption } from "@/content/selector";
import { ui } from "@/content/ui";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { duration, easeBreath, easeCalm } from "@/lib/motion";
import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

function Response({ option, compact }: { option: SelectorOption; compact?: boolean }) {
  return (
    <div className={cn(compact ? "pb-8 pt-1" : "")}>
      <p className={cn("font-serif text-ink", compact ? "text-lead" : "text-[clamp(1.375rem,0.95rem+0.95vw,1.875rem)] leading-[1.28] tracking-[-0.008em]")}>{option.response}</p>

      <p className={cn("font-sans text-micro text-muted", compact ? "mt-6" : "mt-10")}>
        {ui.relatedAreas}
      </p>
      <ul className="mt-3 border-t border-line">
        {option.related.map((r, i) => (
          <motion.li
            key={r.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: duration.base, ease: easeCalm, delay: 0.15 + i * 0.06 }}
            className="border-b border-line"
          >
            <Link
              href={r.href}
              className="group flex min-h-12 items-center justify-between gap-4 py-3 font-sans text-body text-ink-soft transition-colors hover:text-ink"
            >
              <span className="flex items-center gap-3">
                <Arrow className="text-sage-deep transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
                {r.label}
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      <div className={cn("flex flex-wrap items-center gap-x-7 gap-y-3", compact ? "mt-6" : "mt-9")}>
        <CtaLink href={option.cta.href} size={compact ? "sm" : "md"}>
          {option.cta.label}
        </CtaLink>
        {/* Atajo de conversión: abre el formulario con el motivo ya elegido. */}
        <TextLink href={appointmentFor(option.motivo)} className="text-small text-muted">
          {ui.bookAppointment}
        </TextLink>
      </div>
      <p className="mt-6 max-w-[46ch] font-sans text-micro text-muted">{DISCLAIMER}</p>
    </div>
  );
}

/**
 * ¿Qué te trae hasta aquí?
 * Desktop: lista editorial a la izquierda + panel de respuesta a la derecha.
 * Móvil/tablet: acordeón (tap) con la respuesta bajo cada opción.
 * Orienta hacia contenidos; no diagnostica.
 */
export function Selector() {
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const uid = useId();
  const panelId = `${uid}-panel`;
  const current = selectorOptions.find((o) => o.id === active) ?? null;
  const focus = hovered ?? active;

  return (
    // El aire de arriba es intencionado y bastante: este bloque entra
    // justo después del corte a oscuro de la pausa, y sin ese silencio
    // la marca de capítulo queda pegada al borde y pierde su función.
    <section
      id="que-te-trae"
      aria-labelledby={`${uid}-title`}
      className="pb-28 pt-24 md:pb-40 md:pt-36 lg:pt-44"
    >
      <Container grid>
        <div className="col-span-full lg:col-span-6">
          <SectionLabel index="01">{ui.selectorLabel}</SectionLabel>
          <LineReveal
            id={`${uid}-title`}
            lines={ui.selectorTitle}
            className="font-serif text-title font-[340]"
          />
          <Reveal as="p" delay={0.2} className="mt-6 max-w-[38ch] text-lead text-ink-soft">
            {ui.selectorLead}
          </Reveal>
        </div>

        {/* Lista de opciones */}
        <ul
          className="col-span-full mt-14 border-t border-line lg:col-span-7 lg:mt-20"
          onMouseLeave={() => setHovered(null)}
        >
          {selectorOptions.map((option, i) => {
            const isActive = active === option.id;
            const dimmed = focus !== null && focus !== option.id;
            const regionId = `${uid}-${option.id}`;
            return (
              <li key={option.id} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={isDesktop ? panelId : regionId}
                  onClick={() => setActive(isActive ? null : option.id)}
                  onMouseEnter={() => setHovered(option.id)}
                  onFocus={() => setHovered(option.id)}
                  onBlur={() => setHovered(null)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-opacity duration-500 ease-[var(--ease-calm)] md:py-6 lg:py-7",
                    dimmed ? "opacity-40" : "opacity-100",
                  )}
                >
                  <span className="flex items-baseline gap-5 md:gap-7">
                    {/* Numeración editorial: convierte la lista en un
                        sumario y la ata visualmente a la marca de
                        capítulo. El subrayado del número se dibuja al
                        enfocar, como el trazo del capítulo. */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative hidden shrink-0 pb-1 font-sans text-micro tabular transition-colors duration-700 ease-[var(--ease-calm)] sm:block",
                        isActive || hovered === option.id ? "text-sage-deep" : "text-muted",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-px origin-left bg-sage-deep transition-transform duration-700 ease-[var(--ease-calm)]",
                          isActive || hovered === option.id ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[clamp(1.375rem,1rem+1.5vw,2.375rem)] leading-[1.15] tracking-[-0.012em] transition-transform duration-700 ease-[var(--ease-calm)] lg:group-hover:translate-x-2",
                        isActive && "lg:translate-x-2",
                      )}
                    >
                      {option.label}
                    </span>
                  </span>

                  {/* Indicación: "Explorar →" en desktop, +/– en táctil */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden shrink-0 items-center gap-2 font-sans text-micro text-sage-deep transition-[opacity,transform] duration-500 ease-[var(--ease-calm)] lg:flex",
                      isActive || hovered === option.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                    )}
                  >
                    {isActive ? ui.selected : ui.explore}
                    <Arrow />
                  </span>
                  <span aria-hidden="true" className="relative size-4 shrink-0 lg:hidden">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-ink" />
                    <span
                      className={cn(
                        "absolute left-0 top-1/2 h-px w-4 bg-ink transition-transform duration-500 ease-[var(--ease-calm)]",
                        isActive ? "rotate-0" : "rotate-90",
                      )}
                    />
                  </span>
                </button>

                {/* Acordeón móvil/tablet */}
                {!isDesktop && (
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={regionId}
                        role="region"
                        aria-label={option.label}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: duration.base, ease: easeBreath }}
                        className="overflow-hidden"
                      >
                        <Response option={option} compact />
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            );
          })}
        </ul>

        {/* Panel de respuesta desktop */}
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:mt-20 lg:block">
          <div id={panelId} aria-live="polite" className="sticky top-32 min-h-[26rem]">
            <AnimatePresence mode="wait" initial={false}>
              {current ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: duration.base, ease: easeCalm }}
                >
                  <Response option={current} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.base, ease: easeCalm }}
                  className="border-l border-line pl-8 pt-2"
                >
                  <p className="max-w-[28ch] font-serif text-lead italic text-muted">
                    {ui.selectorEmpty}
                  </p>
                  <p className="mt-6 max-w-[40ch] font-sans text-micro text-muted">{DISCLAIMER}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
