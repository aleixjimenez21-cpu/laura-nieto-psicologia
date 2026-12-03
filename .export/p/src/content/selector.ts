import { pick } from "./locale";

/**
 * Selector "¿Qué te trae hasta aquí?"
 * IMPORTANTE: orienta hacia contenidos, NO diagnostica. Las respuestas
 * no afirman qué le ocurre a la persona ni prometen resultados.
 *
 * Bilingüe: cada texto se declara con `pick(castellano, catalán)` y las
 * rutas se escriben una sola vez, porque los slugs son comunes a los dos
 * idiomas. TODO(REVISAR): validar la traducción con el centro.
 */
export type SelectorOption = {
  id: string;
  label: string;
  response: string;
  related: { label: string; href: string }[];
  cta: { label: string; href: string };
  /** Motivo que se preselecciona en el formulario de contacto. */
  motivo: string;
};

const ctaLabel = pick("Conocer estas áreas", "Conèixer aquestes àrees");

export const selectorOptions: SelectorOption[] = [
  {
    id: "desbordado",
    label: pick("Me siento desbordado/a", "Em sento desbordat/da"),
    response: pick(
      "Cuando todo pesa a la vez, cuesta saber por dónde empezar. Parar un momento para entender qué está ocurriendo ya es una forma de cuidarte.",
      "Quan tot pesa alhora, costa saber per on començar. Aturar-se un moment per entendre què està passant ja és una manera de cuidar-te.",
    ),
    related: [
      { label: pick("Ansiedad y estrés", "Ansietat i estrès"), href: "/adultos/ansiedad-y-estres" },
      { label: pick("Gestión emocional", "Gestió emocional"), href: "/adultos/gestion-emocional" },
      { label: pick("Problemas laborales", "Problemes laborals"), href: "/adultos/problemas-laborales" },
      { label: pick("Cambios vitales", "Canvis vitals"), href: "/adultos/cambios-vitales" },
    ],
    cta: { label: ctaLabel, href: "/adultos" },
    motivo: pick("Me siento desbordado/a", "Em sento desbordat/da"),
  },
  {
    id: "conmigo",
    label: pick("No me siento bien conmigo", "No em sento bé amb mi"),
    response: pick(
      "La forma en que nos vemos y nos hablamos también puede mirarse con calma. En terapia hay espacio para hacerlo sin prisa y sin juicios.",
      "La manera com ens veiem i ens parlem també es pot mirar amb calma. En teràpia hi ha espai per fer-ho sense pressa i sense judicis.",
    ),
    related: [
      { label: pick("Problemas de autoestima", "Problemes d'autoestima"), href: "/adultos/autoestima" },
      {
        label: pick("Depresión y bajo estado de ánimo", "Depressió i baix estat d'ànim"),
        href: "/adultos/depresion-y-bajo-estado-de-animo",
      },
      { label: pick("Gestión emocional", "Gestió emocional"), href: "/adultos/gestion-emocional" },
      { label: pick("Dependencia emocional", "Dependència emocional"), href: "/adultos/dependencia-emocional" },
    ],
    cta: { label: ctaLabel, href: "/adultos" },
    motivo: pick("No me siento bien conmigo", "No em sento bé amb mi"),
  },
  {
    id: "cambio",
    label: pick("Estoy atravesando un cambio", "Estic travessant un canvi"),
    response: pick(
      "Los cambios, incluso los deseados, pueden traer incertidumbre, dudas o sensación de pérdida de control. No hace falta atravesarlos a solas.",
      "Els canvis, fins i tot els desitjats, poden portar incertesa, dubtes o sensació de pèrdua de control. No cal travessar-los en solitari.",
    ),
    related: [
      { label: pick("Cambios vitales", "Canvis vitals"), href: "/adultos/cambios-vitales" },
      { label: pick("Duelo y pérdidas", "Dol i pèrdues"), href: "/adultos/duelo-y-perdidas" },
      { label: pick("Rupturas o separación", "Ruptures o separació"), href: "/pareja/rupturas-o-separacion" },
      { label: pick("Ansiedad y estrés", "Ansietat i estrès"), href: "/adultos/ansiedad-y-estres" },
    ],
    cta: { label: ctaLabel, href: "/adultos" },
    motivo: pick("Estoy atravesando un cambio", "Estic travessant un canvi"),
  },
  {
    id: "hijo",
    label: pick("Me preocupa mi hijo/a", "Em preocupa el meu fill/a"),
    response: pick(
      "Preocuparte por lo que le pasa ya es una forma de acompañarle. Se puede comprender juntos qué hay detrás y cómo apoyarle, también desde la familia.",
      "Preocupar-te per allò que li passa ja és una manera d'acompanyar-lo. Es pot comprendre junts què hi ha darrere i com donar-li suport, també des de la família.",
    ),
    related: [
      {
        label: pick("Dificultades emocionales", "Dificultats emocionals"),
        href: "/infantil-adolescente/dificultades-emocionales",
      },
      {
        label: pick("Problemas de conducta", "Problemes de conducta"),
        href: "/infantil-adolescente/problemas-de-conducta",
      },
      { label: pick("Miedos y ansiedad", "Pors i ansietat"), href: "/infantil-adolescente/miedos-y-ansiedad" },
      {
        label: pick("Dificultades escolares", "Dificultats escolars"),
        href: "/infantil-adolescente/dificultades-escolares",
      },
      { label: pick("Adolescencia", "Adolescència"), href: "/infantil-adolescente/adolescencia" },
    ],
    cta: { label: ctaLabel, href: "/infantil-adolescente" },
    motivo: pick("Me preocupa mi hijo/a", "Em preocupa el meu fill/a"),
  },
  {
    id: "relacion",
    label: pick(
      "Mi relación está pasando por un momento difícil",
      "La meva relació passa per un moment difícil",
    ),
    response: pick(
      "Pedir ayuda no significa que una relación esté destinada a terminar. Puede ser un espacio neutral para entender qué está ocurriendo entre los dos.",
      "Demanar ajuda no vol dir que una relació estigui destinada a acabar. Pot ser un espai neutral per entendre què està passant entre tots dos.",
    ),
    related: [
      {
        label: pick("Problemas de comunicación", "Problemes de comunicació"),
        href: "/pareja/problemas-de-comunicacion",
      },
      { label: pick("Conflictos recurrentes", "Conflictes recurrents"), href: "/pareja/conflictos-recurrentes" },
      {
        label: pick("Distanciamiento emocional", "Distanciament emocional"),
        href: "/pareja/distanciamiento-emocional",
      },
      { label: pick("Crisis de pareja", "Crisi de parella"), href: "/pareja/crisis-de-pareja" },
    ],
    cta: { label: ctaLabel, href: "/pareja" },
    motivo: pick(
      "Mi relación está pasando por un momento difícil",
      "La meva relació passa per un moment difícil",
    ),
  },
  {
    id: "no-se",
    label: pick("No sé exactamente qué me ocurre", "No sé exactament què em passa"),
    response: pick(
      "No necesitas llegar con un nombre para lo que sientes. La primera sesión sirve precisamente para empezar a ordenarlo, a tu ritmo.",
      "No necessites arribar amb un nom per a allò que sents. La primera sessió serveix precisament per començar a ordenar-ho, al teu ritme.",
    ),
    related: [
      {
        label: pick("Qué esperar de la primera sesión", "Què esperar de la primera sessió"),
        href: "/blog/que-esperar-de-la-primera-sesion-de-psicologia",
      },
      { label: pick("Cómo trabajamos", "Com treballem"), href: "/como-trabajamos" },
      { label: pick("Gestión emocional", "Gestió emocional"), href: "/adultos/gestion-emocional" },
      { label: pick("Todas las áreas", "Totes les àrees"), href: "/servicios" },
    ],
    cta: { label: ctaLabel, href: "/servicios" },
    motivo: pick("No sé exactamente qué me ocurre", "No sé exactament què em passa"),
  },
];

export const DISCLAIMER = pick(
  "Esto no es un diagnóstico, solo una forma de ayudarte a encontrar información que pueda resultarte útil.",
  "Això no és un diagnòstic, només una manera d'ajudar-te a trobar informació que et pugui ser útil.",
);
