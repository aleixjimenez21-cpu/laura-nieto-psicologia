"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { distance, easeCalm, duration, inView } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "p" | "li" | "span";
};

/** Revelado sutil al entrar en viewport: opacidad + 16px. Solo una vez. */
export function Reveal({ children, className, delay = 0, y = distance.md, as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: duration.slow, ease: easeCalm, delay }}
    >
      {children}
    </Tag>
  );
}
