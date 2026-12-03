"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";
import { useRef } from "react";
import type { Photo } from "@/content/photos";
import { cn } from "@/lib/cn";
import { easeCurtain, inView } from "@/lib/motion";

type Ratio = "cinema" | "strip" | "wide" | "classic" | "portrait" | "square";

/* Clases literales: Tailwind no detecta nombres construidos por concatenación. */
const ratioClass: Record<Ratio, string> = {
  cinema: "aspect-[2.39/1]",
  strip: "aspect-[3/1]",
  wide: "aspect-[16/9]",
  classic: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
};
const ratioClassMd: Record<Ratio, string> = {
  cinema: "md:aspect-[2.39/1]",
  strip: "md:aspect-[3/1]",
  wide: "md:aspect-[16/9]",
  classic: "md:aspect-[4/3]",
  portrait: "md:aspect-[3/4]",
  square: "md:aspect-square",
};

type Props = {
  photo: Photo;
  ratio?: Ratio;
  /** Encuadre distinto en móvil, donde el panorámico deja la foto diminuta. */
  mobileRatio?: Ratio;
  sizes: string;
  priority?: boolean;
  /** Tratamiento de luz sobre el plano. */
  treatment?: "none" | "vignette" | "daylight";
  /** Oscurece el plano entero para poder poner texto encima. */
  dim?: "none" | "soft" | "strong";
  /**
   * Degradado desde el borde inferior. Preferible a `dim` cuando hay
   * texto abajo: garantiza el contraste sin apagar toda la fotografía.
   */
  scrim?: boolean;
  /** Desplazamiento vertical, en píxeles, mientras se hace scroll. */
  parallax?: number;
  /** Cuándo se abre el encuadre. */
  reveal?: "mount" | "view" | "none";
  revealDelay?: number;
  /** "curtain" abre desde una rendija horizontal; "iris", desde el centro. */
  revealStyle?: "curtain" | "iris";
  grain?: boolean;
  className?: string;
  /** Capa superpuesta: titulares o créditos sobre la imagen. */
  children?: ReactNode;
};

/**
 * Plano cinematográfico.
 * ------------------------------------------------------------------
 * Es la pieza que define la dirección artística: la fotografía no
 * aparece con un fundido, se ABRE. El encuadre arranca como una
 * rendija horizontal y se despliega, igual que un telón o el
 * diafragma de una lente.
 *
 * Con "reducir movimiento" activado el plano se abre igualmente pero
 * muy rápido: la apertura es un recorte y no desplaza nada en
 * pantalla, así que no provoca malestar. El parallax sí se desactiva.
 * ------------------------------------------------------------------
 */
export function Cinema({
  photo,
  ratio = "cinema",
  mobileRatio,
  sizes,
  priority,
  treatment = "none",
  dim = "none",
  scrim,
  parallax = 0,
  reveal = "view",
  revealDelay = 0,
  revealStyle = "curtain",
  grain,
  className,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shift = parallax && !reduce ? parallax : 0;
  const y = useTransform(scrollYProgress, [0, 1], [-shift, shift]);

  const closed = revealStyle === "iris" ? "inset(0% 50% 0% 50%)" : "inset(46% 0% 46% 0%)";
  const open = "inset(0% 0% 0% 0%)";

  const revealProps =
    reveal === "none"
      ? {}
      : reveal === "mount"
        ? { initial: { clipPath: closed, opacity: 0 }, animate: { clipPath: open, opacity: 1 } }
        : {
            initial: { clipPath: closed, opacity: 0 },
            whileInView: { clipPath: open, opacity: 1 },
            viewport: inView,
          };

  return (
    <motion.div
      ref={ref}
      {...revealProps}
      transition={{
        clipPath: { duration: reduce ? 0.4 : 1.7, ease: easeCurtain, delay: revealDelay },
        opacity: { duration: reduce ? 0.4 : 0.9, ease: easeCurtain, delay: revealDelay },
      }}
      className={cn(
        // w-full es imprescindible: con una altura fija y sin ancho, el
        // navegador deduce el ancho de la proporción y desborda.
        "relative w-full overflow-hidden bg-sand",
        mobileRatio ? cn(ratioClass[mobileRatio], ratioClassMd[ratio]) : ratioClass[ratio],
        treatment === "vignette" && "vignette",
        treatment === "daylight" && "daylight",
        grain && "grain",
        className,
      )}
    >
      {/* El plano es más alto que su marco para que el parallax nunca
          descubra un borde vacío por arriba o por abajo. */}
      <motion.div
        style={{ y, top: -shift, bottom: -shift }}
        className="absolute inset-x-0"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          className="object-cover"
        />
      </motion.div>

      {scrim && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-[2] h-3/4 bg-gradient-to-t from-night/90 via-night/55 to-transparent"
        />
      )}

      {dim !== "none" && (
        <div
          aria-hidden="true"
          className={cn("absolute inset-0 z-[2]", dim === "soft" ? "bg-night/35" : "bg-night/65")}
        />
      )}

      {children && <div className="absolute inset-0 z-[3]">{children}</div>}
    </motion.div>
  );
}
