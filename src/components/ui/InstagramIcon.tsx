import { cn } from "@/lib/cn";

/**
 * Glifo de Instagram.
 * ------------------------------------------------------------------
 * Dibujado a trazo fino, del grosor de los demás filetes de la web, y
 * heredando el color del texto: así convive con la tipografía en vez
 * de parecer una pegatina. Nada de degradado rosa-naranja ni de icono
 * relleno, que en esta paleta cantaría muchísimo.
 *
 * Es la marca de Instagram, usada para enlazar a la cuenta del propio
 * centro, que es exactamente para lo que sirve.
 * ------------------------------------------------------------------
 */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      className={cn("size-[1.125rem]", className)}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}
