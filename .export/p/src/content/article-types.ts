/** Tipos del blog, en su propio módulo para que los dos idiomas los compartan. */
export type Block =
  | { t: "p"; x: string }
  | { t: "h2"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; x: string }
  /** Aviso destacado, p. ej. recomendar valoración médica. */
  | { t: "note"; x: string };

export type Article = {
  slug: string;
  title: string;
  /** Título corto para listados cuando el completo es muy largo. */
  listTitle?: string;
  category: string;
  /** Resumen propio para listados, metadatos y datos estructurados. */
  lead: string;
  date: string | null;
  /** Enlaces a áreas relacionadas: refuerzan el enlazado interno. */
  related: string[];
  body: Block[];
};
