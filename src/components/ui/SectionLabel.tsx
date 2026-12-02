import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { index?: string; children: ReactNode; tone?: "light" | "night"; className?: string };

/**
 * Label editorial de sección: número de capítulo + trazo + texto en
 * minúscula de frase. Sin versalitas espaciadas.
 */
export function SectionLabel({ index, children, tone = "light", className }: Props) {
  const night = tone === "night";
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-sans text-micro",
        night ? "text-night-muted" : "text-muted",
        className,
      )}
    >
      {index && <span className="tabular">{index}</span>}
      <span aria-hidden="true" className={cn("h-px w-8", night ? "bg-night-line" : "bg-sage")} />
      <span>{children}</span>
    </p>
  );
}
