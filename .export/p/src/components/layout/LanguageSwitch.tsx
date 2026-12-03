"use client";

import { usePathname } from "next/navigation";
import { locale, localeLabel, localeShort, otherLocale } from "@/content/locale";
import { cn } from "@/lib/cn";

/**
 * Selector de idioma.
 * ------------------------------------------------------------------
 * El sitio se publica dos veces: castellano en la raíz y catalán bajo
 * /ca/. El botón lleva a la MISMA página en el otro idioma, no a la
 * portada, porque perder el sitio al cambiar de idioma es la forma más
 * rápida de que alguien abandone.
 *
 * El enlace se calcula como ruta RELATIVA (../ca/blog/) en vez de
 * absoluta (/ca/blog/) a propósito: así funciona igual en el dominio
 * definitivo, en una vista previa servida desde una subcarpeta y en el
 * export estático abierto desde disco. Es un <a> normal y no un
 * <Link>, para que Next no le añada el basePath del build catalán.
 * ------------------------------------------------------------------
 */
function counterpartHref(pathname: string): string {
  // `usePathname` nunca incluye el basePath, así que en el build catalán
  // una página en /ca/blog/ devuelve igualmente "/blog".
  const segments = pathname.split("/").filter(Boolean);
  const tail = segments.length > 0 ? segments.join("/") + "/" : "";

  // Niveles a subir hasta la raíz del sitio. En catalán hay uno más,
  // el propio /ca.
  const up = locale === "ca" ? segments.length + 1 : segments.length;
  const prefix = "../".repeat(up);

  const target = locale === "ca" ? tail : "ca/" + tail;
  return prefix + target || "./";
}

export function LanguageSwitch({
  tone = "light",
  className,
  onNavigate,
}: {
  tone?: "light" | "night";
  className?: string;
  /** Para cerrar el menú móvil al cambiar de idioma. */
  onNavigate?: () => void;
}) {
  const pathname = usePathname() ?? "/";
  const href = counterpartHref(pathname);

  return (
    <a
      href={href}
      hrefLang={otherLocale}
      lang={otherLocale}
      onClick={onNavigate}
      // El nombre accesible va en el idioma de destino: quien busca
      // catalán reconoce "Català" aunque no lea el resto de la página.
      aria-label={localeLabel[otherLocale]}
      className={cn(
        "group inline-flex min-h-11 items-center gap-1.5 font-sans text-micro tracking-[0.06em] transition-colors duration-500",
        tone === "night"
          ? "text-night-muted hover:text-night-paper"
          : "text-muted hover:text-ink",
        className,
      )}
    >
      <span aria-hidden="true" className="tabular">
        {localeShort[locale]}
      </span>
      <span aria-hidden="true" className="h-3 w-px bg-current opacity-30" />
      <span
        aria-hidden="true"
        className={cn(
          "tabular transition-colors duration-500",
          tone === "night" ? "text-night-paper/60" : "text-ink/55",
          "group-hover:text-current",
        )}
      >
        {localeShort[otherLocale]}
      </span>
    </a>
  );
}
