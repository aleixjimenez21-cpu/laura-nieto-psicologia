import { pick } from "./locale";
import { placeholders, site } from "./site";

export type FaqItem = { id: string; question: string; answer: string[] };

const location = site.contact.locationShort ?? placeholders.location;
const minutes = site.session.durationMinutes;

/**
 * Preguntas frecuentes facilitadas por el centro.
 * `faq` alimenta la página /preguntas-frecuentes y los datos
 * estructurados FAQPage. La Home muestra solo `faqHome`.
 * La versión catalana es traducción: TODO(REVISAR) con el centro.
 */
const es: FaqItem[] = [
  {
    id: "duracion",
    question: "¿Cuánto dura una sesión?",
    answer: [
      "Las sesiones tienen una duración aproximada de " + minutes + " minutos, un tiempo destinado a trabajar de forma tranquila y adecuada los objetivos establecidos durante el proceso terapéutico.",
    ],
  },
  {
    id: "modalidad",
    question: "¿Las sesiones son presenciales u online?",
    answer: [
      "Puedes elegir entre sesiones presenciales en " + location + " o sesiones online, según tus necesidades y preferencias.",
    ],
  },
  {
    id: "frecuencia",
    question: "¿Con qué frecuencia tengo que acudir?",
    answer: [
      "La frecuencia de las sesiones dependerá de las necesidades y circunstancias de cada persona. Se acordará conjuntamente al inicio del proceso y podrá revisarse y adaptarse según la evolución de la terapia.",
    ],
  },
  {
    id: "confidencialidad",
    question: "¿La información de las sesiones es confidencial?",
    answer: [
      "Sí. La información compartida durante las sesiones se trata de manera confidencial y con respeto a la privacidad de cada persona, dentro del marco profesional y legal correspondiente.",
    ],
  },
  {
    id: "menores",
    question: "¿Atendéis a niños y adolescentes?",
    answer: [
      "Sí. Se ofrece acompañamiento psicológico a niños y adolescentes, adaptando la intervención a su edad, necesidades y circunstancias particulares.",
    ],
  },
  {
    id: "otra-persona",
    question: "¿Puedo pedir cita para otra persona?",
    answer: [
      "Sí. Puedes solicitar una cita en nombre de otra persona. En el caso de menores de edad, se proporcionará a las familias la información necesaria sobre el proceso y las condiciones de la intervención.",
    ],
  },
  {
    id: "cita",
    question: "¿Cómo puedo pedir cita?",
    answer: [
      "Puedes solicitar una cita de forma sencilla a través del formulario de la web, por teléfono o mediante WhatsApp. En el primer contacto podremos resolver tus dudas y buscar el horario que mejor se adapte a tus necesidades.",
    ],
  },
  {
    id: "cancelacion",
    question: "¿Qué ocurre si tengo que cancelar una cita?",
    answer: [
      "Si necesitas cancelar o cambiar tu cita, te pedimos que nos avises con la mayor antelación posible, preferiblemente con 24 horas de antelación. De esta manera podremos ofrecer ese horario a otra persona.",
      "Las cancelaciones realizadas con suficiente antelación podrán ser reprogramadas sin coste. En caso de cancelaciones con menos de 24 horas de antelación o de no acudir a la sesión sin previo aviso, podrá aplicarse el coste de la sesión.",
    ],
  },
];

const ca: FaqItem[] = [
  {
    id: "duracion",
    question: "Quant dura una sessió?",
    answer: [
      "Les sessions tenen una durada aproximada de " + minutes + " minuts, un temps destinat a treballar de manera tranquil·la i adequada els objectius establerts durant el procés terapèutic.",
    ],
  },
  {
    id: "modalidad",
    question: "Les sessions són presencials o en línia?",
    answer: [
      "Pots triar entre sessions presencials a " + location + " o sessions en línia, segons les teves necessitats i preferències.",
    ],
  },
  {
    id: "frecuencia",
    question: "Amb quina freqüència he de venir?",
    answer: [
      "La freqüència de les sessions dependrà de les necessitats i circumstàncies de cada persona. S'acordarà conjuntament a l'inici del procés i es podrà revisar i adaptar segons l'evolució de la teràpia.",
    ],
  },
  {
    id: "confidencialidad",
    question: "La informació de les sessions és confidencial?",
    answer: [
      "Sí. La informació compartida durant les sessions es tracta de manera confidencial i amb respecte a la privacitat de cada persona, dins del marc professional i legal corresponent.",
    ],
  },
  {
    id: "menores",
    question: "Ateneu infants i adolescents?",
    answer: [
      "Sí. S'ofereix acompanyament psicològic a infants i adolescents, adaptant la intervenció a la seva edat, necessitats i circumstàncies particulars.",
    ],
  },
  {
    id: "otra-persona",
    question: "Puc demanar cita per a una altra persona?",
    answer: [
      "Sí. Pots sol·licitar una cita en nom d'una altra persona. En el cas de menors d'edat, es proporcionarà a les famílies la informació necessària sobre el procés i les condicions de la intervenció.",
    ],
  },
  {
    id: "cita",
    question: "Com puc demanar cita?",
    answer: [
      "Pots sol·licitar una cita de manera senzilla a través del formulari del web, per telèfon o mitjançant WhatsApp. En el primer contacte podrem resoldre els teus dubtes i buscar l'horari que millor s'adapti a les teves necessitats.",
    ],
  },
  {
    id: "cancelacion",
    question: "Què passa si he de cancel·lar una cita?",
    answer: [
      "Si necessites cancel·lar o canviar la teva cita, et demanem que ens avisis amb la màxima antelació possible, preferiblement amb 24 hores d'antelació. D'aquesta manera podrem oferir aquell horari a una altra persona.",
      "Les cancel·lacions fetes amb prou antelació es podran reprogramar sense cost. En cas de cancel·lacions amb menys de 24 hores d'antelació o de no assistir a la sessió sense avís previ, es podrà aplicar el cost de la sessió.",
    ],
  },
];

export const faq: FaqItem[] = pick(es, ca);

export const faqHome = faq.filter((f) =>
  ["duracion", "modalidad", "frecuencia", "confidencialidad", "menores", "cita"].includes(f.id),
);
