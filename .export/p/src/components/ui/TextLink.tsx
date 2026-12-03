import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Arrow } from "./Arrow";

type Props = {
  href: string;
  children: ReactNode;
  arrow?: boolean;
  className?: string;
};

/** Enlace secundario: subrayado editorial + flecha que avanza 4px. */
export function TextLink({ href, children, arrow = false, className }: Props) {
  return (
    <Link href={href} className={cn("group inline-flex min-h-11 items-center gap-2 font-sans", className)}>
      <span className="link-rule">{children}</span>
      {arrow && (
        <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
      )}
    </Link>
  );
}
