"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { principles } from "@/content/team";
import { ui } from "@/content/ui";
import { Act } from "@/components/ui/Act";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Cada principio se enciende al cruzar el centro de la pantalla: el
 * texto no está "animado", está siendo leído. Sin iconos ni tarjetas;
 * la jerarquía la da la escala tipográfica.
 */
function Principle({ word, text }: { word: string; text: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "center 0.55"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.16, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 26, 0]);
  const rule = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <li ref={ref} className="relative py-9 md:py-12">
      <motion.span
        aria-hidden="true"
        style={{ scaleX: rule }}
        className="absolute inset-x-0 top-0 h-px origin-left bg-night-line"
      />
      <motion.div style={{ opacity }} className="grid gap-4 md:gap-5">
        <motion.h3
          style={{ x }}
          // whitespace-nowrap + sangrado: las palabras largas llegan a
          // tocar el borde derecho de la pantalla. Es intencionado, y se
          // lee como tal porque el filete de cada principio sangra con
          // ellas: lo que se sale de la columna es el bloque entero.
          className="whitespace-nowrap font-serif text-[clamp(2.5rem,1rem+5.4vw,6.5rem)] leading-[0.95] tracking-[-0.035em] font-[320]"
        >
          {word}
        </motion.h3>
        <p className="max-w-[44ch] text-body text-night-muted">{text}</p>
      </motion.div>
    </li>
  );
}

/** ACTO IV — El manifiesto. Segundo corte a oscuro. */
export function Manifesto() {
  return (
    // overflow-hidden: cada principio entra desplazado 26px a la derecha
    // (ver `x` en Principle). En móvil, con palabras largas —"Confidencialitat"—
    // ese desplazamiento asomaba por el borde y creaba scroll horizontal.
    <Act
      tone="night"
      cinematic
      ariaLabelledby="manifesto-title"
      className="overflow-hidden py-28 md:py-40"
    >
      <Container grid>
        <div className="col-span-full lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <SectionLabel index="04" tone="night">
              {ui.manifestoLabel}
            </SectionLabel>
            <LineReveal
              id="manifesto-title"
              lines={ui.manifestoTitle}
              className="font-serif text-heading font-[330]"
            />
            <Reveal as="p" delay={0.25} className="mt-7 max-w-[38ch] text-body text-night-muted">
              {ui.manifestoLead}
            </Reveal>
          </div>
        </div>

        <ul className="col-span-full mt-16 lg:col-span-6 lg:col-start-7 lg:-mr-[4vw] lg:mt-0 lg:pt-20 xl:-mr-[7vw]">
          {principles.map((p) => (
            <Principle key={p.word} {...p} />
          ))}
          <li aria-hidden="true" className="h-px bg-night-line" />
        </ul>
      </Container>
    </Act>
  );
}
