import { pick } from "./locale";

/** Las cuatro fases del proceso, con el texto íntegro del centro. */
export type Step = {
  number: string;
  title: string;
  /** Versión breve para la Home. */
  short: string;
  /** Texto completo para /como-trabajamos. */
  body: string[];
};

/** Texto original facilitado por el centro. No reescribir sin autorización. */
const es: Step[] = [
  {
    number: "01",
    title: "Primer contacto",
    short:
      "Nos cuentas brevemente qué necesitas y resolvemos tus primeras dudas para que puedas dar el paso con tranquilidad.",
    body: [
      "El primer paso es ponerte en contacto con nosotros de la manera que te resulte más cómoda. Puedes hacerlo a través de la web, por teléfono o mediante WhatsApp.",
      "Nos cuentas brevemente qué necesitas y resolvemos tus primeras dudas para que puedas dar el paso con tranquilidad.",
    ],
  },
  {
    number: "02",
    title: "Primera sesión",
    short:
      "Un espacio para conocernos, hablar sobre tu situación y comenzar a definir qué te gustaría trabajar.",
    body: [
      "En la primera sesión tendremos un espacio para conocernos y hablar sobre tu situación, aquello que te preocupa y qué te gustaría trabajar.",
      "Este primer encuentro nos permite comprender tus necesidades y comenzar a establecer los objetivos del proceso terapéutico.",
    ],
  },
  {
    number: "03",
    title: "Plan de intervención",
    short:
      "Planteamos juntos el enfoque y los objetivos, adaptados a tus necesidades, circunstancias y ritmo personal.",
    body: [
      "A partir de lo hablado, se plantea contigo el enfoque y la forma de trabajo más adecuados para tu situación.",
      "Los objetivos se establecen de manera conjunta, teniendo en cuenta tus necesidades, circunstancias y ritmo personal.",
    ],
  },
  {
    number: "04",
    title: "Seguimiento",
    short:
      "El proceso se revisa de forma progresiva y se adapta según tu evolución y las nuevas necesidades que surjan.",
    body: [
      "A lo largo de las sesiones iremos trabajando progresivamente sobre los objetivos establecidos, incorporando estrategias y herramientas que puedas aplicar también fuera de consulta.",
      "El proceso se revisa y adapta según tu evolución y las nuevas necesidades que puedan surgir.",
    ],
  },
];

/** TODO(REVISAR): traducción al catalán pendiente de validación por el centro. */
const ca: Step[] = [
  {
    number: "01",
    title: "Primer contacte",
    short:
      "Ens expliques breument què necessites i resolem els teus primers dubtes perquè puguis fer el pas amb tranquil·litat.",
    body: [
      "El primer pas és posar-te en contacte amb nosaltres de la manera que et resulti més còmoda. Pots fer-ho a través del web, per telèfon o mitjançant WhatsApp.",
      "Ens expliques breument què necessites i resolem els teus primers dubtes perquè puguis fer el pas amb tranquil·litat.",
    ],
  },
  {
    number: "02",
    title: "Primera sessió",
    short:
      "Un espai per conèixer-nos, parlar de la teva situació i començar a definir què t'agradaria treballar.",
    body: [
      "En la primera sessió tindrem un espai per conèixer-nos i parlar de la teva situació, d'allò que et preocupa i de què t'agradaria treballar.",
      "Aquesta primera trobada ens permet comprendre les teves necessitats i començar a establir els objectius del procés terapèutic.",
    ],
  },
  {
    number: "03",
    title: "Pla d'intervenció",
    short:
      "Plantegem junts l'enfocament i els objectius, adaptats a les teves necessitats, circumstàncies i ritme personal.",
    body: [
      "A partir d'allò que hem parlat, es planteja amb tu l'enfocament i la forma de treball més adequats per a la teva situació.",
      "Els objectius s'estableixen de manera conjunta, tenint en compte les teves necessitats, circumstàncies i ritme personal.",
    ],
  },
  {
    number: "04",
    title: "Seguiment",
    short:
      "El procés es revisa de manera progressiva i s'adapta segons la teva evolució i les noves necessitats que sorgeixin.",
    body: [
      "Al llarg de les sessions anirem treballant progressivament sobre els objectius establerts, incorporant estratègies i eines que puguis aplicar també fora de consulta.",
      "El procés es revisa i s'adapta segons la teva evolució i les noves necessitats que puguin sorgir.",
    ],
  },
];

export const steps: Step[] = pick(es, ca);
