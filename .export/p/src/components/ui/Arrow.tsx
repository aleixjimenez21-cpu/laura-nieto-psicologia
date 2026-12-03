import { cn } from "@/lib/cn";

type Props = { className?: string; direction?: "right" | "down" | "up-right" };

/** Flecha de trazo fino. Siempre decorativa: el texto del enlace da el significado. */
export function Arrow({ className, direction = "right" }: Props) {
  const rotate = direction === "down" ? "rotate-90" : direction === "up-right" ? "-rotate-45" : "";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={cn("inline-block size-[0.9em] shrink-0", rotate, className)}
    >
      <path d="M1.5 8h12.5M9.5 3.5 14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
