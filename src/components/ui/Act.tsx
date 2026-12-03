import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  as?: ElementType;
  /**
   * "light" papel cálido · "shell" piedra, para separar dos bloques en
   * luz · "night" el oscuro azul de la casa · "wine" el oscuro vinoso,
   * reservado a un solo acto.
   */
  tone?: "light" | "night" | "shell" | "wine";
  /** Añade grano de película y viñeta (solo tiene sentido en oscuro). */
  cinematic?: boolean;
  className?: string;
  children: ReactNode;
  id?: string;
  ariaLabel?: string;
  ariaLabelledby?: string;
};

/**
 * Acto: unidad de ritmo de la web. La alternancia luz / oscuro es lo
 * que da el pulso cinematográfico, así que los cambios de fondo pasan
 * siempre por aquí y nunca se aplican sueltos en una sección.
 */
export function Act({
  as: Tag = "section",
  tone = "light",
  cinematic,
  className,
  children,
  id,
  ariaLabel,
  ariaLabelledby,
}: Props) {
  const night = tone === "night";
  const wine = tone === "wine";
  // Los dos oscuros comparten comportamiento (grano, viñeta, enlaces en
  // claro); solo cambian de paleta.
  const dark = night || wine;
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={cn(
        "relative isolate",
        night && "on-night bg-night text-night-paper",
        wine && "on-night bg-wine text-wine-paper",
        tone === "light" && "bg-paper text-ink",
        tone === "shell" && "bg-shell text-ink",
        cinematic && dark && "grain",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
