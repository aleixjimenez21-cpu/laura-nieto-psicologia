import { ui } from "./ui";

/**
 * Los actos de la Home.
 * ------------------------------------------------------------------
 * Fuente única: de aquí salen tanto los envoltorios <Chapter> de la
 * página como el índice lateral (ChapterRail). Si se añade, se quita o
 * se reordena un acto, se toca solo esta lista.
 *
 * El recorrido alterna luz y oscuro, y cada corte a oscuro funciona
 * como respiración antes de volver a pedir atención.
 * ------------------------------------------------------------------
 */
export type Chapter = {
  id: string;
  /** Numeral romano, para el texto accesible del índice. */
  numeral: string;
  name: string;
  tone: "light" | "night";
};

export const homeChapters: Chapter[] = [
  { id: "acto-apertura", numeral: "I", name: ui.chapters.apertura, tone: "light" },
  { id: "acto-pausa", numeral: "II", name: ui.chapters.pausa, tone: "night" },
  { id: "acto-reconocerse", numeral: "III", name: ui.chapters.reconocerse, tone: "light" },
  { id: "acto-manifiesto", numeral: "IV", name: ui.chapters.manifiesto, tone: "night" },
  { id: "acto-centro", numeral: "V", name: ui.chapters.elCentro, tone: "light" },
  { id: "acto-cierre", numeral: "VI", name: ui.chapters.primerPaso, tone: "night" },
];

export const chapter = (id: Chapter["id"]) => homeChapters.find((c) => c.id === id)!;
