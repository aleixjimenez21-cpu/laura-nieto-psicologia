/**
 * Reseñas de pacientes.
 * ------------------------------------------------------------------
 * Las que llevan firma van con NOMBRE E INICIAL, nunca con el apellido
 * entero. Una reseña aquí dice públicamente que esa persona ha ido a
 * terapia, que es un dato de salud (categoría especial del art. 9
 * RGPD): con el apellido completo queda localizable por su nombre en
 * un buscador, y con la inicial no. Transmite lo mismo —que detrás hay
 * gente real— sin ese coste.
 *
 * Cada firma necesita el permiso expreso de esa persona, suyo y no del
 * centro, y conviene tenerlo por escrito aunque sea en el WhatsApp. Si
 * alguna lo retira, se pone su `firma` a null y vuelve a ser anónima
 * sin tocar nada más. El texto de GUIA-RESENAS.md sirve para pedirlo.
 *
 * Las que van sin firma se quedan en null: también valen, y para quien
 * no quiere aparecer son la única opción.
 *
 * El texto va LITERAL y en el idioma en que lo escribió la persona,
 * también en la versión catalana: traducir una cita es falsificarla.
 * Tampoco se retoca el estilo; como mucho, una falta de ortografía.
 *
 * Condición para que esto pueda estar publicado: que sean de personas
 * reales que han pasado por el centro. Incluir o encargar reseñas
 * falsas es práctica desleal desde el 28 de mayo de 2022 (Real
 * Decreto-ley 24/2021, que añadió los apartados 7 y 8 al art. 27 de la
 * Ley de Competencia Desleal), y el art. 20.4 del texto refundido de
 * la Ley General para la Defensa de los Consumidores, reformado por la
 * Ley 10/2025, obliga a explicar cómo se comprueba que vienen de
 * clientes reales. En GUIA-RESENAS.md está el resto.
 * ------------------------------------------------------------------
 */
export type Resena = {
  id: string;
  /** Literal, en el idioma original. Sin retocar. */
  texto: string;
  /** De 1 a 5. */
  estrellas: 1 | 2 | 3 | 4 | 5;
  /** Nombre de pila e inicial del apellido, o null si va anónima. */
  firma: string | null;
};

export const resenas: Resena[] = [
  {
    id: "resena-1",
    texto:
      "Llevo unas semanas llevando a mi hijo y desde el primer día el trato ha sido muy cercano y profesional. Nos han explicado todo con mucha claridad y estamos muy contentos con la atención recibida.",
    estrellas: 5,
    firma: "Mirella S.",
  },
  {
    id: "resena-2",
    texto:
      "Me he sentido escuchada y cómoda desde la primera sesión. El ambiente transmite mucha tranquilidad y el equipo es muy amable y atento.",
    estrellas: 5,
    firma: "Laia S.",
  },
  {
    id: "resena-3",
    texto:
      "Buscábamos ayuda para nuestro hijo y la experiencia está siendo muy positiva. Destacaría especialmente la paciencia, la cercanía y la forma de comunicarse con nosotros.",
    estrellas: 5,
    firma: null,
  },
  {
    id: "resena-4",
    texto:
      "Un centro muy profesional. Desde recepción hasta las sesiones, el trato ha sido excelente. Se nota que realmente se preocupan por cada persona.",
    estrellas: 5,
    firma: "Belén R.",
  },
  {
    id: "resena-5",
    texto:
      "Estoy muy agradecido por el acompañamiento recibido. Me han ayudado a entender mejor mi situación y a afrontar las cosas de una manera diferente. Muy recomendable.",
    estrellas: 5,
    firma: null,
  },
];
