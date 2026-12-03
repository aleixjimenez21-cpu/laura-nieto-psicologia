import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { as?: ElementType; className?: string; children: ReactNode; grid?: boolean };

/**
 * Contenedor editorial. Con `grid` aplica la retícula del sistema:
 * 4 columnas en móvil, 8 en tablet, 12 en desktop.
 */
export function Container({ as: Tag = "div", className, children, grid }: Props) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16",
        grid && "grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
