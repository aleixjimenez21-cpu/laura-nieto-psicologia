import Link from "next/link";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";

export type Crumb = { name: string; path: string };

/**
 * Migas de pan. Cumplen dos funciones: orientar al visitante dentro de
 * una jerarquía de 3 niveles y alimentar el BreadcrumbList de los datos
 * estructurados (se construye con los mismos datos en lib/seo.ts).
 */
export function Breadcrumbs({ trail, className }: { trail: Crumb[]; className?: string }) {
  return (
    <nav aria-label={ui.breadcrumbLabel} className={cn("font-sans text-micro", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-line">
                  /
                </span>
              )}
              {last ? (
                <span aria-current="page" className="text-ink-soft">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="link-quiet transition-colors hover:text-ink">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
