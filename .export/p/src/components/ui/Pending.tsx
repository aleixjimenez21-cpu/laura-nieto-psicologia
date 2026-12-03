import type { ReactNode } from "react";

type Props = { value: string | null | undefined; placeholder: string; children?: (value: string) => ReactNode };

/**
 * Muestra un dato real o, si aún no existe, su placeholder marcado con
 * data-pending (búsqueda rápida: `data-pending` en el DOM).
 */
export function Pending({ value, placeholder, children }: Props) {
  if (value) return <>{children ? children(value) : value}</>;
  return <span data-pending="true">{placeholder}</span>;
}
