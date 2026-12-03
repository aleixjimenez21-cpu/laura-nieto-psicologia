import { pick } from "./locale";

/**
 * Textos del centro y de Laura, facilitados por el centro.
 * No reescribir sin autorización. La versión catalana es una traducción
 * fiel: TODO(REVISAR) antes de publicar en el dominio definitivo.
 */
const centreEs = {
  label: "Quiénes somos",
  headline: ["Un lugar donde sentirte", "acompañado/a, sin juicios."],
  body: [
    "En nuestro centro entendemos la psicología como un proceso de acompañamiento en el que cada persona necesita sentirse escuchada, comprendida y respetada, teniendo en cuenta su historia, sus circunstancias y su manera única de afrontar las diferentes situaciones de la vida.",
    "Por eso, nuestro trabajo se basa en ofrecer un espacio cercano, seguro y de confianza, donde puedas expresarte con libertad y sentirte acompañado/a durante todo el proceso.",
    "Creemos en una atención psicológica personalizada, adaptada a las necesidades y objetivos de cada persona y respetando siempre su propio ritmo.",
    "Nuestro compromiso se fundamenta en la escucha y la cercanía, la confidencialidad, la profesionalidad y el respeto, buscando que cada persona encuentre un espacio en el que pueda trabajar en su bienestar y avanzar hacia los cambios que necesita.",
    "En definitiva, queremos que encuentres en nuestro centro un lugar donde sentirte acompañado/a, sin juicios y con la confianza necesaria para iniciar tu proceso.",
  ],
};

const centreCa = {
  label: "Qui som",
  headline: ["Un lloc on sentir-te", "acompanyat/da, sense judicis."],
  body: [
    "Al nostre centre entenem la psicologia com un procés d'acompanyament en què cada persona necessita sentir-se escoltada, compresa i respectada, tenint en compte la seva història, les seves circumstàncies i la seva manera única d'afrontar les diferents situacions de la vida.",
    "Per això, la nostra feina es basa a oferir un espai proper, segur i de confiança, on puguis expressar-te amb llibertat i sentir-te acompanyat/da durant tot el procés.",
    "Creiem en una atenció psicològica personalitzada, adaptada a les necessitats i objectius de cada persona i respectant sempre el seu propi ritme.",
    "El nostre compromís es fonamenta en l'escolta i la proximitat, la confidencialitat, la professionalitat i el respecte, buscant que cada persona trobi un espai on pugui treballar en el seu benestar i avançar cap als canvis que necessita.",
    "En definitiva, volem que trobis al nostre centre un lloc on sentir-te acompanyat/da, sense judicis i amb la confiança necessària per iniciar el teu procés.",
  ],
};

export const centre = pick(centreEs, centreCa);

const lauraEs = {
  label: "Quién te acompañará",
  quote: ["No creo en soluciones", "prefabricadas; creo", "en las personas."],
  /** Presentación íntegra. */
  body: [
    "Mi vocación por la psicología nació de una fascinación clara desde muy joven: comprender cómo sentimos, cómo nos relacionamos y la increíble capacidad que tenemos las personas de transformarnos cuando contamos con el apoyo adecuado. Esta pasión es el motor de mi trabajo diario.",
    "Sé perfectamente que dar el paso de iniciar terapia exige valentía y puede generar dudas. Por eso, pongo a tu disposición toda mi experiencia y rigor profesional para acompañarte en esos momentos en que las dificultades de la vida se vuelven complejas, la ansiedad aparece o sientes que has perdido el rumbo.",
    "No creo en soluciones prefabricadas; creo en las personas. Juntos exploraremos qué está ocurriendo e identificaremos tus fortalezas para diseñar herramientas prácticas adaptadas a ti, que te ayuden a gestionar tus emociones, sanar lo que duele y recuperar tu bienestar a tu propio ritmo.",
  ],
  /** Resumen de dos párrafos para la Home. */
  short: [
    "Mi vocación por la psicología nació de una fascinación por comprender cómo sentimos, cómo nos relacionamos y la capacidad que tenemos de transformarnos cuando contamos con el apoyo adecuado.",
    "Juntos exploraremos qué está ocurriendo e identificaremos tus fortalezas para diseñar herramientas prácticas adaptadas a ti, respetando tu propio ritmo.",
  ],
  approaches: [
    "Terapia cognitivo-conductual",
    "Terapia sistémica",
    "Enfoque humanista",
    "Perspectiva psicodinámica",
  ],
};

const lauraCa = {
  label: "Qui t'acompanyarà",
  quote: ["No crec en solucions", "prefabricades; crec", "en les persones."],
  body: [
    "La meva vocació per la psicologia va néixer d'una fascinació clara des de ben jove: comprendre com sentim, com ens relacionem i la increïble capacitat que tenim les persones de transformar-nos quan comptem amb el suport adequat. Aquesta passió és el motor de la meva feina diària.",
    "Sé perfectament que fer el pas d'iniciar teràpia exigeix valentia i pot generar dubtes. Per això, poso a la teva disposició tota la meva experiència i rigor professional per acompanyar-te en aquells moments en què les dificultats de la vida es tornen complexes, l'ansietat apareix o sents que has perdut el rumb.",
    "No crec en solucions prefabricades; crec en les persones. Junts explorarem què està passant i identificarem les teves fortaleses per dissenyar eines pràctiques adaptades a tu, que t'ajudin a gestionar les teves emocions, guarir allò que fa mal i recuperar el teu benestar al teu propi ritme.",
  ],
  short: [
    "La meva vocació per la psicologia va néixer d'una fascinació per comprendre com sentim, com ens relacionem i la capacitat que tenim de transformar-nos quan comptem amb el suport adequat.",
    "Junts explorarem què està passant i identificarem les teves fortaleses per dissenyar eines pràctiques adaptades a tu, respectant el teu propi ritme.",
  ],
  approaches: [
    "Teràpia cognitivoconductual",
    "Teràpia sistèmica",
    "Enfocament humanista",
    "Perspectiva psicodinàmica",
  ],
};

export const laura = pick(lauraEs, lauraCa);

/** Los cuatro principios del manifiesto. */
const principlesEs = [
  {
    word: "Escucha",
    text: "Antes de proponer nada, entender tu historia, tus circunstancias y tu manera de afrontar las cosas.",
  },
  {
    word: "Cercanía",
    text: "Un trato humano y sin juicios, en el que puedas expresarte con libertad.",
  },
  {
    word: "Confidencialidad",
    text: "Lo que se comparte en sesión se trata con respeto a tu privacidad, dentro del marco profesional y legal.",
  },
  {
    word: "Respeto",
    text: "Por tu ritmo, tus decisiones y el momento en el que te encuentras.",
  },
];

const principlesCa = [
  {
    word: "Escolta",
    text: "Abans de proposar res, entendre la teva història, les teves circumstàncies i la teva manera d'afrontar les coses.",
  },
  {
    word: "Proximitat",
    text: "Un tracte humà i sense judicis, en què puguis expressar-te amb llibertat.",
  },
  {
    word: "Confidencialitat",
    text: "Allò que es comparteix en sessió es tracta amb respecte a la teva privacitat, dins del marc professional i legal.",
  },
  {
    word: "Respecte",
    text: "Pel teu ritme, les teves decisions i el moment en què et trobes.",
  },
];

export const principles = pick(principlesEs, principlesCa);

/** Presentación del centro en la Home, tomada del texto de bienvenida. */
export const welcome = pick(
  {
    body: [
      "A lo largo de la vida podemos encontrarnos con momentos difíciles, cambios, preocupaciones o situaciones que no siempre sabemos cómo gestionar.",
      "La terapia puede ser un espacio para parar, comprender lo que nos ocurre y encontrar nuevas herramientas para afrontar aquello que nos preocupa.",
    ],
  },
  {
    body: [
      "Al llarg de la vida podem trobar-nos amb moments difícils, canvis, preocupacions o situacions que no sempre sabem com gestionar.",
      "La teràpia pot ser un espai per aturar-nos, comprendre què ens passa i trobar noves eines per afrontar allò que ens preocupa.",
    ],
  },
);
