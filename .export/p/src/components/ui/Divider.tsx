"use client";

import { motion } from "framer-motion";
import { easeCalm, inView } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** Divisor de 1px que se traza de izquierda a derecha al entrar en viewport. */
export function Divider({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("h-px origin-left bg-line", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={inView}
      transition={{ duration: 1.4, ease: easeCalm, delay }}
    />
  );
}
