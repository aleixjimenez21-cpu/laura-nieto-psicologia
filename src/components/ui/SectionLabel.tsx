"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, easeCalm, inView } from "@/lib/motion";

type Props = {
  index?: string;
  children: ReactNode;
  tone?: "light" | "night" | "wine";
  /** `air` reserva el espacio del capítulo; `flush` lo deja al componente. */
  spacing?: "air" | "flush";
  className?: string;
};

/**
 * Marca de capítulo.
 * ------------------------------------------------------------------
 * Número + trazo + nombre del capítulo. Tres decisiones deliberadas:
 *
 * 1. El número va en la serif y algo mayor que el texto. Es lo que
 *    convierte el bloque en "capítulo 01" y no en una etiqueta de
 *    formulario: le da el aire de pieza editorial impresa.
 * 2. El trazo se DIBUJA al entrar en pantalla, de izquierda a derecha.
 *    Es el gesto más pequeño posible que convierte el scroll en algo
 *    vivo sin mover el texto de sitio ni marear.
 * 3. `spacing="air"` (por defecto) reserva mucho espacio por debajo.
 *    Una marca de capítulo pegada al titular no se lee como capítulo;
 *    el silencio alrededor es justo lo que la hace funcionar.
 * ------------------------------------------------------------------
 */
export function SectionLabel({
  index,
  children,
  tone = "light",
  spacing = "air",
  className,
}: Props) {
  const night = tone !== "light";
  const wine = tone === "wine";
  return (
    <motion.p
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className={cn(
        "flex items-center gap-4 font-sans text-micro md:gap-5",
        night ? (wine ? "text-wine-muted" : "text-night-muted") : "text-muted",
        spacing === "air" && "mb-9 md:mb-12",
        className,
      )}
    >
      {index && (
        <motion.span
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: duration.slow, ease: easeCalm }}
          className={cn(
            "tabular font-serif text-[0.95rem] leading-none",
            night ? (wine ? "text-wine-paper/75" : "text-night-paper/75") : "text-brand-deep",
          )}
        >
          {index}
        </motion.span>
      )}
      <motion.span
        aria-hidden="true"
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        transition={{ duration: duration.slower, ease: easeCalm, delay: 0.1 }}
        className={cn(
          "h-px w-10 origin-left md:w-16",
          night ? (wine ? "bg-accent-light/60" : "bg-brand-light/50") : "bg-brand",
        )}
      />
      <motion.span
        variants={{ hidden: { opacity: 0, x: -6 }, visible: { opacity: 1, x: 0 } }}
        transition={{ duration: duration.slow, ease: easeCalm, delay: 0.18 }}
      >
        {children}
      </motion.span>
    </motion.p>
  );
}
