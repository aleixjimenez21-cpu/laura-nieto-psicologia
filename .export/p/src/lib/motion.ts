import type { Transition, Variants } from "framer-motion";

/**
 * Motion system
 * -------------
 * Movimientos lentos, distancias cortas, sin rebotes.
 * Todas las animaciones del sitio deben construirse con estos valores.
 * El usuario con prefers-reduced-motion recibe solo cambios de opacidad
 * (MotionConfig reducedMotion="user" en MotionProvider).
 */

/** Easing natural de salida: arranca decidido y se posa despacio. */
export const easeCalm = [0.22, 1, 0.36, 1] as const;
/** Easing simétrico para cambios de estado (paneles, acordeones). */
export const easeBreath = [0.65, 0, 0.35, 1] as const;
/** Easing del telón: apertura larga que se posa muy despacio al final. */
export const easeCurtain = [0.16, 1, 0.3, 1] as const;

export const duration = {
  fast: 0.35,
  curtain: 1.7,
  base: 0.7,
  slow: 1.1,
  slower: 1.6,
} as const;

export const distance = {
  sm: 8,
  md: 16,
  lg: 28,
} as const;

export const transition = {
  base: { duration: duration.base, ease: easeCalm } satisfies Transition,
  slow: { duration: duration.slow, ease: easeCalm } satisfies Transition,
  state: { duration: duration.base, ease: easeBreath } satisfies Transition,
} as const;

/**
 * Coreografía de carga del hero, en segundos desde el primer render.
 * El plano se abre primero y el titular entra sobre la imagen ya viva:
 * así la fotografía es lo primero que se ve, no un hueco gris.
 */
export const heroTimeline = {
  header: 0.15,
  image: 0.25,
  headline: 0.95,
  headlineStagger: 0.13,
  text: 1.5,
  ctas: 1.7,
  meta: 2,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: distance.md },
  visible: { opacity: 1, y: 0, transition: transition.slow },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.slow },
};

/** Viewport por defecto para revelados al hacer scroll. */
export const inView = { once: true, margin: "0px 0px -12% 0px" } as const;
