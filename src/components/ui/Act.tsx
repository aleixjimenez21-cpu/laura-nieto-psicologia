import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  as?: ElementType;
  /** "light" usa papel cálido; "night" entra en el acto oscuro. */
  tone?: "light" | "night" | "shell";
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
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={cn(
        "relative isolate",
        night && "on-night bg-night text-night-paper",
        tone === "light" && "bg-paper text-ink",
        tone === "shell" && "bg-shell text-ink",
        cinematic && night && "grain",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
