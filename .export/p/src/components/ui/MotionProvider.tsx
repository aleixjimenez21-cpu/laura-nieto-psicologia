"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Con reducedMotion="user", Framer Motion desactiva transformaciones
 * (desplazamientos, escalas) y conserva solo opacidad cuando el sistema
 * tiene prefers-reduced-motion activado.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
