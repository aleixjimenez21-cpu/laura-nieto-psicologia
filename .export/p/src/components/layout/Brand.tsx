import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Marca del centro: logotipo + nombre.
 * ------------------------------------------------------------------
 * El logotipo lleva sus propios colores (azul marino, granate y grafito),
 * que son los de la identidad. Para que no compitan con la paleta cálida
 * de la web se usa siempre a tamaño pequeño y acompañado del nombre en
 * la tipografía del sitio: la identidad se reconoce, pero quien manda
 * en la página sigue siendo la fotografía y el texto.
 *
 * TODO(ASSETS): sustituir el PNG por el logotipo vectorial (SVG) cuando
 * esté disponible, para que sea nítido a cualquier tamaño.
 * ------------------------------------------------------------------
 */
export function Brand({
  className,
  onClick,
  size = "sm",
}: {
  className?: string;
  onClick?: () => void;
  /** "md" en el pie, donde la marca puede ocupar algo más. */
  size?: "sm" | "md";
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={site.brand + ", " + site.brandDescriptor + ". Ir al inicio"}
      className={cn("group inline-flex min-h-11 items-center gap-3", className)}
    >
      <Image
        src={site.logo.src}
        alt=""
        aria-hidden="true"
        width={site.logo.width}
        height={site.logo.height}
        priority
        className={cn(
          "w-auto shrink-0 transition-opacity duration-500 group-hover:opacity-80",
          size === "md" ? "h-10" : "h-8",
        )}
      />
      <span className="flex items-baseline gap-2.5">
        <span
          className={cn(
            "font-serif leading-none tracking-[-0.01em]",
            size === "md" ? "text-[1.5rem]" : "text-[1.3rem]",
          )}
        >
          {site.brand}
        </span>
        <span className="hidden font-sans text-micro leading-none text-muted sm:inline">
          {site.brandDescriptor}
        </span>
      </span>
    </Link>
  );
}
