import { pick } from "./locale";

/**
 * Reseñas de pacientes.
 * ------------------------------------------------------------------
 * El texto de cada reseña va LITERAL y en el idioma en que lo escribió
 * la persona, también en la versión catalana. Traducir una cita es
 * falsificarla: deja de ser lo que esa persona dijo. Lo único que se
 * traduce es lo de alrededor (el rótulo, los botones).
 *
 * Tampoco se retoca el estilo. Como mucho, una falta de ortografía.
 *
 * Tres condiciones para que esto pueda publicarse:
 *
 * 1. Que sean de personas reales que han pasado por el centro. Incluir
 *    o encargar reseñas falsas es práctica desleal desde el 28 de mayo
 *    de 2022 (Real Decreto-ley 24/2021, que añadió los apartados 7 y 8
 *    al art. 27 de la Ley de Competencia Desleal), y el art. 20.4 del
 *    texto refundido de la Ley General para la Defensa de los
 *    Consumidores, reformado por la Ley 10/2025, obliga a explicar
 *    cómo se comprueba que vienen de clientes reales.
 * 2. Consentimiento expreso de cada una. Una reseña aquí revela que
 *    esa persona ha ido a terapia: dato de salud, categoría especial
 *    del art. 9 RGPD. En GUIA-RESENAS.md está el texto.
 * 3. Firma con nombre de pila e inicial. Nunca el nombre completo.
 *
 * Mientras falte la firma de alguna, el apartado sigue marcado como
 * pendiente y avisa en la propia página.
 * ------------------------------------------------------------------
 */
export type Resena = {
  id: string;
  /** Literal, en el idioma original. Sin retocar. */
  texto: string;
  /** Nombre de pila e inicial. null mientras no se tenga. */
  firma: string | null;
  /** Contexto breve y no identificable, o null. */
  contexto: string | null;
};

export const resenas: Resena[] = [
  {
    id: "resena-1",
    texto:
      "Llevo unas semanas llevando a mi hijo y desde el primer día el trato ha sido muy cercano y profesional. Nos han explicado todo con mucha claridad y estamos muy contentos con la atención recibida.",
    firma: null,
    contexto: null,
  },
  {
    id: "resena-2",
    texto:
      "Me he sentido escuchada y cómoda desde la primera sesión. El ambiente transmite mucha tranquilidad y el equipo es muy amable y atento.",
    firma: null,
    contexto: null,
  },
  {
    id: "resena-3",
    texto:
      "Buscábamos ayuda para nuestro hijo y la experiencia está siendo muy positiva. Destacaría especialmente la paciencia, la cercanía y la forma de comunicarse con nosotros.",
    firma: null,
    contexto: null,
  },
  {
    id: "resena-4",
    texto:
      "Un centro muy profesional. Desde recepción hasta las sesiones, el trato ha sido excelente. Se nota que realmente se preocupan por cada persona.",
    firma: null,
    contexto: null,
  },
  {
    id: "resena-5",
    texto:
      "Estoy muy agradecido por el acompañamiento recibido. Me han ayudado a entender mejor mi situación y a afrontar las cosas de una manera diferente. Muy recomendable.",
    firma: null,
    contexto: null,
  },
];

/** Marca de firma pendiente, con el mismo sistema que el resto de la web. */
export const firmaPendiente = pick("[NOMBRE E INICIAL]", "[NOM I INICIAL]");

/** Mientras falte una firma, el apartado avisa de que está incompleto. */
export const resenasIncompletas = resenas.some((r) => !r.firma);
