import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = {
  /** Ruta de la fotografía real (p. ej. "/images/laura-hero.jpg"). Vacío = placeholder. */
  src?: string;
  alt: string;
  /** Descripción de la foto que falta; se muestra en el placeholder. */
  pendingLabel: string;
  tone?: "stone" | "brand" | "shell" | "dusk";
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Hueco fotográfico preparado para next/image.
 * ------------------------------------------------------------------
 * TODO(ASSETS): para sustituir un placeholder, añade la imagen en
 * /public/images y pasa `src` en el componente que usa este slot.
 * El contenedor ya define tamaño y recorte: no hay layout shift.
 * Si el slot se desplaza con parallax, --slot-inset compensa el sangrado.
 * ------------------------------------------------------------------
 */
export function ImageSlot({ src, alt, pendingLabel, tone = "stone", sizes = "100vw", priority, className }: Props) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-sand", className)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      data-asset-pending={pendingLabel}
      data-tone={tone === "stone" ? undefined : tone}
      className={cn("photo-placeholder relative overflow-hidden", className)}
    >
      <span
        aria-hidden="true"
        className="absolute left-3 right-3 top-[calc(var(--slot-inset,0px)+0.75rem)] flex items-center gap-2 font-sans text-[0.6875rem] leading-tight text-ink/60 sm:left-4 sm:top-[calc(var(--slot-inset,0px)+1rem)]"
      >
        <span className="size-1.5 shrink-0 rounded-full border border-ink/40" />
        Fotografía pendiente: {pendingLabel}
      </span>
    </div>
  );
}
