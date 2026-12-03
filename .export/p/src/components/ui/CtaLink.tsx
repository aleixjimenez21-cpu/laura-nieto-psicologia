import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Arrow } from "./Arrow";

type Props = {
  href: string;
  children: ReactNode;
  tone?: "light" | "night";
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
};

/**
 * CTA principal ("Pedir cita"): texto + círculo de trazo fino.
 * Evita el botón SaaS relleno: la acción se reconoce por el círculo,
 * que se rellena suavemente al hover mientras la flecha avanza 4px.
 */
export function CtaLink({ href, children, tone = "light", size = "md", className, onClick }: Props) {
  const night = tone === "night";
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-11 items-center gap-3.5 font-sans font-medium",
        size === "md" ? "text-body" : "text-small",
        night ? "text-paper" : "text-ink",
        className,
      )}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 transition-transform duration-700 ease-[var(--ease-calm)] group-hover:origin-left group-hover:scale-x-100",
            night ? "bg-paper" : "bg-ink",
          )}
        />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid place-items-center overflow-hidden rounded-full border transition-colors duration-500 ease-[var(--ease-calm)]",
          size === "md" ? "size-11" : "size-9",
          night
            ? "border-night-line group-hover:border-paper group-hover:bg-paper group-hover:text-ink"
            : "border-ink/25 group-hover:border-ink group-hover:bg-ink group-hover:text-paper",
        )}
      >
        <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
