import type { ReactNode } from "react";
import { chapter } from "@/content/chapters";

/**
 * Envoltorio de un acto de la Home.
 * ------------------------------------------------------------------
 * Solo pone el `id` al que salta el índice lateral. No aplica ningún
 * estilo a propósito: es transparente para el maquetado.
 *
 * Los datos del acto (numeral, nombre, claro u oscuro) se leen de
 * `src/content/chapters.ts`, que es la lista que comparte con el
 * índice: así no hay dos sitios que puedan quedar descuadrados.
 * ------------------------------------------------------------------
 */
export function Chapter({ id, children }: { id: string; children: ReactNode }) {
  const data = chapter(id);
  return (
    <div id={data.id} data-chapter={data.numeral}>
      {children}
    </div>
  );
}
