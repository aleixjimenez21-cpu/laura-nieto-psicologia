import { pick } from "./locale";

/**
 * Áreas de acompañamiento y sus subpáginas.
 * ------------------------------------------------------------------
 * Los textos de `body` son los facilitados por el centro y se publican
 * íntegros: cada subtema es una página indexable (/adultos/autoestima…).
 * No reescribir ni resumir sin autorización del centro.
 *
 * Bilingüe: cada texto se declara como `pick(castellano, catalán)`. El
 * castellano es el original del centro; el catalán es una traducción
 * fiel. TODO(REVISAR): validarla con el centro antes de publicar en el
 * dominio definitivo. Los slugs se escriben una sola vez porque son
 * comunes a los dos idiomas.
 * ------------------------------------------------------------------
 */

export type Topic = {
  slug: string;
  label: string;
  /** Resumen propio para listados, metadatos y enlazado interno. */
  lead: string;
  /** Texto íntegro del centro, un elemento por párrafo. */
  body: string[];
};

export type Area = {
  id: "adultos" | "infantil" | "pareja" | "online";
  /** Segmento de ruta: /adultos, /infantil-adolescente… */
  href: string;
  /** Título de la página y del listado. */
  title: string;
  /** Etiqueta corta para pestañas en móvil. */
  shortTitle: string;
  /** Titular editorial de la página de área. */
  headline: string[];
  intro: string;
  metaDescription: string;
  topics: Topic[];
  /** Para áreas sin subtemas (online): rasgos de la modalidad. */
  notes?: string[];
  /** Texto largo propio del área (terapia online). */
  body?: string[];
};

export const areas: Area[] = [
  {
    id: "adultos",
    href: "/adultos",
    title: pick("Psicología para adultos", "Psicologia per a adults"),
    shortTitle: pick("Adultos", "Adults"),
    headline: pick(
      ["Para momentos en los que", "algo pesa más de la cuenta."],
      ["Per a moments en què", "alguna cosa pesa més del compte."],
    ),
    intro: pick(
      "Emociones difíciles, relaciones, cambios o etapas que no siempre sabemos cómo gestionar. Un espacio para parar, comprender lo que ocurre y encontrar nuevas herramientas.",
      "Emocions difícils, relacions, canvis o etapes que no sempre sabem com gestionar. Un espai per aturar-se, comprendre què passa i trobar noves eines.",
    ),
    metaDescription: pick(
      "Terapia psicológica para adultos: ansiedad y estrés, autoestima, estado de ánimo, duelo, cambios vitales y acompañamiento en trauma. Presencial y online.",
      "Teràpia psicològica per a adults: ansietat i estrès, autoestima, estat d'ànim, dol, canvis vitals i acompanyament en trauma. Presencial i en línia.",
    ),
    topics: [
      {
        slug: "ansiedad-y-estres",
        label: pick("Ansiedad y estrés", "Ansietat i estrès"),
        lead: pick(
          "Cuando la activación se mantiene en el tiempo e interfiere en el día a día.",
          "Quan l'activació es manté en el temps i interfereix en el dia a dia.",
        ),
        body: pick(
          [
            "La ansiedad y el estrés forman parte de nuestra vida y, en determinadas situaciones, pueden ayudarnos a afrontar retos y adaptarnos a los cambios. Sin embargo, cuando se mantienen en el tiempo, aparecen con demasiada intensidad o interfieren en nuestro día a día, pueden generar malestar y dificultar nuestro bienestar.",
            "En terapia podemos trabajar para comprender qué está provocando y manteniendo la ansiedad o el estrés, aprender a identificar y gestionar las emociones y pensamientos asociados, y desarrollar herramientas para afrontar las situaciones difíciles de una manera más saludable.",
            "El objetivo es que puedas recuperar progresivamente la sensación de control y encontrar un mayor equilibrio en tu día a día.",
          ],
          [
            "L'ansietat i l'estrès formen part de la nostra vida i, en determinades situacions, poden ajudar-nos a afrontar reptes i adaptar-nos als canvis. Tanmateix, quan es mantenen en el temps, apareixen amb massa intensitat o interfereixen en el nostre dia a dia, poden generar malestar i dificultar el nostre benestar.",
            "En teràpia podem treballar per comprendre què està provocant i mantenint l'ansietat o l'estrès, aprendre a identificar i gestionar les emocions i pensaments associats, i desenvolupar eines per afrontar les situacions difícils d'una manera més saludable.",
            "L'objectiu és que puguis recuperar progressivament la sensació de control i trobar un major equilibri en el teu dia a dia.",
          ],
        ),
      },
      {
        slug: "autoestima",
        label: pick("Problemas de autoestima", "Problemes d'autoestima"),
        lead: pick(
          "La forma en que nos vemos, nos valoramos y nos hablamos.",
          "La manera com ens veiem, ens valorem i ens parlem.",
        ),
        body: pick(
          [
            "La autoestima está relacionada con la forma en que nos vemos, nos valoramos y nos relacionamos con nosotros mismos. Cuando nuestra autoestima se encuentra afectada, podemos sentirnos inseguros, dudar constantemente de nuestras capacidades, compararnos con los demás o ser especialmente críticos con nosotros mismos.",
            "En terapia podemos trabajar en comprender el origen de estas dificultades, identificar pensamientos y creencias negativas sobre uno mismo y desarrollar una visión más realista y amable de nuestras propias capacidades. También se pueden adquirir herramientas para afrontar la inseguridad, establecer límites y mejorar la relación con uno mismo.",
            "El objetivo es favorecer una mayor confianza y bienestar personal, aprendiendo a valorarnos desde una perspectiva más equilibrada y saludable.",
          ],
          [
            "L'autoestima està relacionada amb la manera com ens veiem, ens valorem i ens relacionem amb nosaltres mateixos. Quan la nostra autoestima es troba afectada, podem sentir-nos insegurs, dubtar constantment de les nostres capacitats, comparar-nos amb els altres o ser especialment crítics amb nosaltres mateixos.",
            "En teràpia podem treballar a comprendre l'origen d'aquestes dificultats, identificar pensaments i creences negatives sobre un mateix i desenvolupar una visió més realista i amable de les nostres pròpies capacitats. També es poden adquirir eines per afrontar la inseguretat, establir límits i millorar la relació amb un mateix.",
            "L'objectiu és afavorir una major confiança i benestar personal, aprenent a valorar-nos des d'una perspectiva més equilibrada i saludable.",
          ],
        ),
      },
      {
        slug: "depresion-y-bajo-estado-de-animo",
        label: pick("Depresión y bajo estado de ánimo", "Depressió i baix estat d'ànim"),
        lead: pick(
          "Tristeza, desmotivación o pérdida de interés que se mantienen en el tiempo.",
          "Tristesa, desmotivació o pèrdua d'interès que es mantenen en el temps.",
        ),
        body: pick(
          [
            "En determinados momentos de nuestra vida podemos experimentar tristeza, desmotivación, cansancio o una pérdida de interés por actividades que antes disfrutábamos. Cuando estas sensaciones se mantienen en el tiempo y comienzan a afectar a nuestro día a día, nuestras relaciones o nuestra capacidad para disfrutar, puede ser importante buscar apoyo psicológico.",
            "En terapia podemos trabajar para comprender qué está ocurriendo, identificar los factores que pueden estar influyendo en el estado de ánimo y recuperar progresivamente recursos y actividades que favorezcan el bienestar. También se pueden abordar pensamientos negativos, dificultades en las relaciones y otros aspectos que estén contribuyendo al malestar.",
            "El objetivo es acompañarte durante el proceso, respetando tu ritmo y trabajando para recuperar poco a poco la motivación, el equilibrio emocional y la calidad de vida.",
          ],
          [
            "En determinats moments de la nostra vida podem experimentar tristesa, desmotivació, cansament o una pèrdua d'interès per activitats que abans gaudíem. Quan aquestes sensacions es mantenen en el temps i comencen a afectar el nostre dia a dia, les nostres relacions o la nostra capacitat de gaudir, pot ser important buscar suport psicològic.",
            "En teràpia podem treballar per comprendre què està passant, identificar els factors que poden estar influint en l'estat d'ànim i recuperar progressivament recursos i activitats que afavoreixin el benestar. També es poden abordar pensaments negatius, dificultats en les relacions i altres aspectes que estiguin contribuint al malestar.",
            "L'objectiu és acompanyar-te durant el procés, respectant el teu ritme i treballant per recuperar poc a poc la motivació, l'equilibri emocional i la qualitat de vida.",
          ],
        ),
      },
      {
        slug: "gestion-emocional",
        label: pick("Gestión emocional", "Gestió emocional"),
        lead: pick(
          "Identificar, comprender y expresar lo que sentimos.",
          "Identificar, comprendre i expressar allò que sentim.",
        ),
        body: pick(
          [
            "Las emociones forman parte de nuestro día a día y nos proporcionan información importante sobre cómo nos sentimos y qué necesitamos. Sin embargo, en ocasiones pueden resultar difíciles de comprender, expresar o gestionar, especialmente cuando aparecen con mucha intensidad o nos cuesta encontrar una manera adecuada de afrontarlas.",
            "En terapia podemos aprender a identificar y comprender nuestras emociones, reconocer qué situaciones las desencadenan y desarrollar estrategias para regularlas y expresarlas de forma saludable. También podemos trabajar la tolerancia a emociones como la tristeza, la frustración, el miedo o la ira.",
            "El objetivo no es evitar o eliminar las emociones, sino aprender a relacionarnos con ellas de una manera más consciente y equilibrada, favoreciendo un mayor bienestar y una mejor adaptación a las diferentes situaciones de la vida.",
          ],
          [
            "Les emocions formen part del nostre dia a dia i ens proporcionen informació important sobre com ens sentim i què necessitem. Tanmateix, de vegades poden resultar difícils de comprendre, expressar o gestionar, especialment quan apareixen amb molta intensitat o ens costa trobar una manera adequada d'afrontar-les.",
            "En teràpia podem aprendre a identificar i comprendre les nostres emocions, reconèixer quines situacions les desencadenen i desenvolupar estratègies per regular-les i expressar-les de manera saludable. També podem treballar la tolerància a emocions com la tristesa, la frustració, la por o la ràbia.",
            "L'objectiu no és evitar o eliminar les emocions, sinó aprendre a relacionar-nos-hi d'una manera més conscient i equilibrada, afavorint un major benestar i una millor adaptació a les diferents situacions de la vida.",
          ],
        ),
      },
      {
        slug: "duelo-y-perdidas",
        label: pick("Duelo y pérdidas", "Dol i pèrdues"),
        lead: pick(
          "Un proceso natural que cada persona atraviesa a su ritmo.",
          "Un procés natural que cada persona travessa al seu ritme.",
        ),
        body: pick(
          [
            "El duelo es un proceso natural que aparece ante la pérdida de alguien o algo importante para nosotros. Aunque suele asociarse a la pérdida de un ser querido, también puede surgir tras una ruptura, un cambio vital, la pérdida de un proyecto o cualquier situación que suponga un cambio significativo. Cada persona vive el duelo de una manera diferente, y no existe una única forma ni un tiempo determinado para atravesarlo.",
            "En terapia podemos ofrecer un espacio de escucha y acompañamiento para expresar y comprender las emociones que aparecen durante este proceso, respetando el ritmo y las necesidades de cada persona.",
            "El objetivo no es olvidar ni dejar atrás aquello que hemos perdido, sino aprender a integrar la pérdida, adaptarnos a la nueva situación y recuperar progresivamente nuestro bienestar, dando espacio a las emociones que forman parte del proceso.",
          ],
          [
            "El dol és un procés natural que apareix davant la pèrdua d'algú o d'alguna cosa important per a nosaltres. Tot i que sol associar-se a la pèrdua d'un ésser estimat, també pot sorgir després d'una ruptura, un canvi vital, la pèrdua d'un projecte o qualsevol situació que suposi un canvi significatiu. Cada persona viu el dol d'una manera diferent, i no existeix una única forma ni un temps determinat per travessar-lo.",
            "En teràpia podem oferir un espai d'escolta i acompanyament per expressar i comprendre les emocions que apareixen durant aquest procés, respectant el ritme i les necessitats de cada persona.",
            "L'objectiu no és oblidar ni deixar enrere allò que hem perdut, sinó aprendre a integrar la pèrdua, adaptar-nos a la nova situació i recuperar progressivament el nostre benestar, donant espai a les emocions que formen part del procés.",
          ],
        ),
      },
      {
        slug: "problemas-laborales",
        label: pick("Problemas laborales", "Problemes laborals"),
        lead: pick(
          "Sobrecarga, conflictos, límites difíciles o falta de motivación.",
          "Sobrecàrrega, conflictes, límits difícils o manca de motivació.",
        ),
        body: pick(
          [
            "El trabajo ocupa una parte importante de nuestra vida y, en ocasiones, puede convertirse en una fuente de estrés, preocupación o malestar emocional. Situaciones como la sobrecarga, los conflictos con compañeros, la dificultad para poner límites, los cambios laborales o la sensación de falta de motivación pueden afectar a nuestro bienestar y también a otras áreas de nuestra vida.",
            "En terapia podemos trabajar para comprender qué está generando el malestar, gestionar el estrés y las emociones asociadas y desarrollar estrategias para afrontar las dificultades laborales de una forma más saludable. También podemos trabajar aspectos como la comunicación, el establecimiento de límites, la toma de decisiones y el equilibrio entre la vida personal y profesional.",
            "El objetivo es ayudarte a recuperar una mayor sensación de bienestar y desarrollar recursos que te permitan afrontar las situaciones laborales con mayor seguridad y equilibrio.",
          ],
          [
            "La feina ocupa una part important de la nostra vida i, de vegades, pot convertir-se en una font d'estrès, preocupació o malestar emocional. Situacions com la sobrecàrrega, els conflictes amb companys, la dificultat per posar límits, els canvis laborals o la sensació de manca de motivació poden afectar el nostre benestar i també altres àrees de la nostra vida.",
            "En teràpia podem treballar per comprendre què està generant el malestar, gestionar l'estrès i les emocions associades i desenvolupar estratègies per afrontar les dificultats laborals d'una manera més saludable. També podem treballar aspectes com la comunicació, l'establiment de límits, la presa de decisions i l'equilibri entre la vida personal i professional.",
            "L'objectiu és ajudar-te a recuperar una major sensació de benestar i desenvolupar recursos que et permetin afrontar les situacions laborals amb més seguretat i equilibri.",
          ],
        ),
      },
      {
        slug: "cambios-vitales",
        label: pick("Cambios vitales", "Canvis vitals"),
        lead: pick(
          "Etapas nuevas que cuesta atravesar, incluso cuando se desean.",
          "Etapes noves que costa travessar, fins i tot quan es desitgen.",
        ),
        body: pick(
          [
            "A lo largo de nuestra vida atravesamos diferentes etapas y situaciones que pueden suponer un cambio importante: comenzar o terminar una relación, ser madre o padre, cambiar de trabajo, independizarnos, mudarnos, iniciar una nueva etapa o afrontar cualquier decisión que implique salir de nuestra zona de confort.",
            "Aunque los cambios forman parte de la vida, no siempre resulta fácil adaptarnos a ellos. Pueden aparecer incertidumbre, miedo, estrés, dudas o sensación de pérdida de control, incluso cuando el cambio es deseado.",
            "En terapia podemos trabajar para comprender y gestionar las emociones que acompañan a estos procesos, afrontar la incertidumbre y encontrar recursos para adaptarnos a la nueva situación.",
            "El objetivo es acompañarte en este proceso y ayudarte a avanzar hacia esta nueva etapa con mayor claridad, confianza y bienestar.",
          ],
          [
            "Al llarg de la nostra vida travessem diferents etapes i situacions que poden suposar un canvi important: començar o acabar una relació, ser mare o pare, canviar de feina, independitzar-nos, mudar-nos, iniciar una nova etapa o afrontar qualsevol decisió que impliqui sortir de la nostra zona de confort.",
            "Tot i que els canvis formen part de la vida, no sempre resulta fàcil adaptar-nos-hi. Poden aparèixer incertesa, por, estrès, dubtes o sensació de pèrdua de control, fins i tot quan el canvi és desitjat.",
            "En teràpia podem treballar per comprendre i gestionar les emocions que acompanyen aquests processos, afrontar la incertesa i trobar recursos per adaptar-nos a la nova situació.",
            "L'objectiu és acompanyar-te en aquest procés i ajudar-te a avançar cap a aquesta nova etapa amb més claredat, confiança i benestar.",
          ],
        ),
      },
      {
        slug: "dependencia-emocional",
        label: pick("Dependencia emocional", "Dependència emocional"),
        lead: pick(
          "Cuando el bienestar propio depende demasiado de otra persona.",
          "Quan el benestar propi depèn massa d'una altra persona.",
        ),
        body: pick(
          [
            "La dependencia emocional puede aparecer cuando sentimos que nuestro bienestar depende en gran medida de la presencia, atención o aprobación de otra persona. Puede manifestarse a través de un miedo intenso a estar solo/a, dificultad para poner límites, necesidad constante de aprobación o tendencia a anteponer las necesidades de los demás a las propias.",
            "En terapia podemos trabajar para comprender el origen de estos patrones, fortalecer la autoestima y desarrollar una mayor autonomía emocional. También se pueden adquirir herramientas para establecer límites saludables, reconocer las propias necesidades y construir relaciones más equilibradas.",
            "El objetivo es favorecer una relación más segura tanto con uno mismo como con los demás, aprendiendo a disfrutar de los vínculos sin que estos supongan una pérdida de autonomía o bienestar personal.",
          ],
          [
            "La dependència emocional pot aparèixer quan sentim que el nostre benestar depèn en gran mesura de la presència, l'atenció o l'aprovació d'una altra persona. Pot manifestar-se a través d'una por intensa a estar sol/a, dificultat per posar límits, necessitat constant d'aprovació o tendència a anteposar les necessitats dels altres a les pròpies.",
            "En teràpia podem treballar per comprendre l'origen d'aquests patrons, enfortir l'autoestima i desenvolupar una major autonomia emocional. També es poden adquirir eines per establir límits saludables, reconèixer les pròpies necessitats i construir relacions més equilibrades.",
            "L'objectiu és afavorir una relació més segura tant amb un mateix com amb els altres, aprenent a gaudir dels vincles sense que aquests suposin una pèrdua d'autonomia o de benestar personal.",
          ],
        ),
      },
      {
        slug: "acompanamiento-en-trauma",
        label: pick("Acompañamiento en trauma", "Acompanyament en trauma"),
        lead: pick(
          "Experiencias que siguen doliendo mucho después de haber ocurrido.",
          "Experiències que continuen fent mal molt després d'haver passat.",
        ),
        body: pick(
          [
            "Algunas experiencias pueden dejarnos una huella emocional que continúa afectando a nuestra forma de sentir, pensar o relacionarnos incluso después de que haya pasado la situación. Experiencias como accidentes, pérdidas, situaciones de violencia, abusos, conflictos familiares u otros acontecimientos especialmente difíciles pueden generar malestar y dificultades para avanzar.",
            "En terapia podemos trabajar estas experiencias desde un espacio seguro y respetuoso, ayudando a comprender cómo están influyendo en el presente y desarrollando recursos para afrontar las emociones, pensamientos y reacciones asociadas.",
            "El proceso se adapta al ritmo y las necesidades de cada persona, buscando favorecer una mayor sensación de seguridad, bienestar y capacidad para afrontar el presente.",
          ],
          [
            "Algunes experiències poden deixar-nos una empremta emocional que continua afectant la nostra manera de sentir, pensar o relacionar-nos fins i tot després que la situació hagi passat. Experiències com accidents, pèrdues, situacions de violència, abusos, conflictes familiars o altres esdeveniments especialment difícils poden generar malestar i dificultats per avançar.",
            "En teràpia podem treballar aquestes experiències des d'un espai segur i respectuós, ajudant a comprendre com estan influint en el present i desenvolupant recursos per afrontar les emocions, pensaments i reaccions associades.",
            "El procés s'adapta al ritme i a les necessitats de cada persona, buscant afavorir una major sensació de seguretat, benestar i capacitat per afrontar el present.",
          ],
        ),
      },
    ],
  },

  {
    id: "infantil",
    href: "/infantil-adolescente",
    title: pick("Psicología infantil y adolescente", "Psicologia infantil i adolescent"),
    shortTitle: pick("Infancia", "Infància"),
    headline: pick(
      ["Un espacio propio,", "adaptado a cada edad."],
      ["Un espai propi,", "adaptat a cada edat."],
    ),
    intro: pick(
      "Un lugar seguro donde poder expresarse con confianza, adaptado a su momento del desarrollo. Acompañando también a las familias durante el proceso.",
      "Un lloc segur on poder expressar-se amb confiança, adaptat al seu moment del desenvolupament. Acompanyant també les famílies durant el procés.",
    ),
    metaDescription: pick(
      "Psicología infantil y adolescente: dificultades emocionales, conducta, miedos, autoestima, dificultades escolares, adolescencia, TEA y TDAH. Con acompañamiento a las familias.",
      "Psicologia infantil i adolescent: dificultats emocionals, conducta, pors, autoestima, dificultats escolars, adolescència, TEA i TDAH. Amb acompanyament a les famílies.",
    ),
    topics: [
      {
        slug: "dificultades-emocionales",
        label: pick("Dificultades emocionales", "Dificultats emocionals"),
        lead: pick(
          "Emociones difíciles de comprender o de poner en palabras.",
          "Emocions difícils de comprendre o de posar en paraules.",
        ),
        body: pick(
          [
            "Durante la infancia y la adolescencia pueden aparecer emociones difíciles de comprender o gestionar, especialmente en momentos de cambios, adaptación o nuevas experiencias. En ocasiones, estas dificultades pueden manifestarse como tristeza, miedo, irritabilidad, inseguridad, cambios de comportamiento o dificultad para expresar lo que sienten.",
            "En terapia se ofrece un espacio seguro y adaptado a la edad de cada niño o adolescente, donde pueda expresarse con confianza y aprender a identificar y comprender sus emociones. Se trabajan estrategias para mejorar la gestión emocional, la autoestima y los recursos necesarios para afrontar las situaciones que le generan malestar.",
            "El objetivo es acompañarle en su desarrollo y ayudarle a adquirir herramientas que favorezcan su bienestar emocional y una relación más saludable consigo mismo y con su entorno.",
          ],
          [
            "Durant la infància i l'adolescència poden aparèixer emocions difícils de comprendre o gestionar, especialment en moments de canvis, adaptació o noves experiències. De vegades, aquestes dificultats es poden manifestar com a tristesa, por, irritabilitat, inseguretat, canvis de comportament o dificultat per expressar allò que senten.",
            "En teràpia s'ofereix un espai segur i adaptat a l'edat de cada infant o adolescent, on pugui expressar-se amb confiança i aprendre a identificar i comprendre les seves emocions. Es treballen estratègies per millorar la gestió emocional, l'autoestima i els recursos necessaris per afrontar les situacions que li generen malestar.",
            "L'objectiu és acompanyar-lo en el seu desenvolupament i ajudar-lo a adquirir eines que afavoreixin el seu benestar emocional i una relació més saludable amb si mateix i amb el seu entorn.",
          ],
        ),
      },
      {
        slug: "problemas-de-conducta",
        label: pick("Problemas de conducta", "Problemes de conducta"),
        lead: pick(
          "Conductas que suelen expresar algo que todavía no se sabe decir.",
          "Conductes que sovint expressen alguna cosa que encara no se sap dir.",
        ),
        body: pick(
          [
            "Durante la infancia y la adolescencia pueden aparecer comportamientos que generan dificultades en casa, en el colegio o en las relaciones con otras personas. La desobediencia, las rabietas, la irritabilidad, la agresividad, los conflictos frecuentes o la dificultad para respetar límites pueden ser una forma de expresar emociones, necesidades o dificultades que el niño o adolescente todavía no sabe comunicar de otra manera.",
            "En terapia se trabaja para comprender qué hay detrás de estas conductas, identificar las situaciones que las desencadenan y desarrollar estrategias más adecuadas para afrontarlas. También se puede acompañar a las familias, ofreciéndoles pautas y herramientas para establecer límites claros, mejorar la comunicación y favorecer un entorno seguro y coherente.",
            "El objetivo es ayudar al niño o adolescente a comprender y regular mejor su comportamiento, favoreciendo relaciones más positivas y un mayor bienestar tanto para él como para su entorno.",
          ],
          [
            "Durant la infància i l'adolescència poden aparèixer comportaments que generen dificultats a casa, a l'escola o en les relacions amb altres persones. La desobediència, les rebequeries, la irritabilitat, l'agressivitat, els conflictes freqüents o la dificultat per respectar límits poden ser una manera d'expressar emocions, necessitats o dificultats que l'infant o adolescent encara no sap comunicar d'una altra manera.",
            "En teràpia es treballa per comprendre què hi ha darrere d'aquestes conductes, identificar les situacions que les desencadenen i desenvolupar estratègies més adequades per afrontar-les. També es pot acompanyar les famílies, oferint-los pautes i eines per establir límits clars, millorar la comunicació i afavorir un entorn segur i coherent.",
            "L'objectiu és ajudar l'infant o adolescent a comprendre i regular millor el seu comportament, afavorint relacions més positives i un major benestar tant per a ell com per al seu entorn.",
          ],
        ),
      },
      {
        slug: "miedos-y-ansiedad",
        label: pick("Miedos y ansiedad", "Pors i ansietat"),
        lead: pick(
          "Cuando el miedo deja de ser pasajero y empieza a limitar.",
          "Quan la por deixa de ser passatgera i comença a limitar.",
        ),
        body: pick(
          [
            "Los miedos y la ansiedad forman parte del desarrollo infantil y adolescente y, en muchas ocasiones, son respuestas normales ante situaciones nuevas o que generan inseguridad. Sin embargo, cuando son muy intensos, persisten en el tiempo o interfieren en la vida cotidiana, pueden generar malestar y limitar actividades, relaciones o experiencias propias de esta etapa.",
            "En terapia se trabaja para comprender qué está provocando el miedo o la ansiedad, identificar cómo se manifiestan y aprender estrategias para afrontarlos de manera progresiva y adecuada a la edad. Se crea un espacio de confianza en el que el niño o adolescente pueda expresar aquello que le preocupa y sentirse acompañado durante el proceso.",
            "También se puede orientar a las familias para que puedan comprender mejor lo que está ocurriendo y acompañar a sus hijos de una forma adecuada, favoreciendo poco a poco una mayor seguridad y autonomía.",
          ],
          [
            "Les pors i l'ansietat formen part del desenvolupament infantil i adolescent i, en moltes ocasions, són respostes normals davant situacions noves o que generen inseguretat. Tanmateix, quan són molt intenses, persisteixen en el temps o interfereixen en la vida quotidiana, poden generar malestar i limitar activitats, relacions o experiències pròpies d'aquesta etapa.",
            "En teràpia es treballa per comprendre què està provocant la por o l'ansietat, identificar com es manifesten i aprendre estratègies per afrontar-les de manera progressiva i adequada a l'edat. Es crea un espai de confiança en què l'infant o adolescent pugui expressar allò que li preocupa i sentir-se acompanyat durant el procés.",
            "També es pot orientar les famílies perquè puguin comprendre millor què està passant i acompanyar els seus fills d'una manera adequada, afavorint poc a poc una major seguretat i autonomia.",
          ],
        ),
      },
      {
        slug: "autoestima",
        label: pick("Autoestima", "Autoestima"),
        lead: pick(
          "Una imagen de uno mismo que todavía se está construyendo.",
          "Una imatge d'un mateix que encara s'està construint.",
        ),
        body: pick(
          [
            "Durante la infancia y la adolescencia, la autoestima se encuentra en constante desarrollo y puede verse influida por las experiencias personales, familiares, escolares y sociales. Las comparaciones, las críticas, las dificultades para encajar o la sensación de no ser suficiente pueden afectar a la forma en que un niño o adolescente se percibe y se valora.",
            "En terapia se trabaja para fortalecer una imagen más positiva y realista de uno mismo, identificando pensamientos negativos, reconociendo las propias capacidades y aprendiendo a afrontar los errores y las dificultades con mayor seguridad. También se pueden trabajar las habilidades sociales, la gestión de la crítica y la presión del entorno.",
            "El objetivo es ayudar al niño o adolescente a conocerse, valorarse y confiar más en sí mismo, desarrollando recursos que favorezcan su bienestar emocional y sus relaciones con los demás.",
          ],
          [
            "Durant la infància i l'adolescència, l'autoestima es troba en desenvolupament constant i pot veure's influïda per les experiències personals, familiars, escolars i socials. Les comparacions, les crítiques, les dificultats per encaixar o la sensació de no ser prou poden afectar la manera com un infant o adolescent es percep i es valora.",
            "En teràpia es treballa per enfortir una imatge més positiva i realista d'un mateix, identificant pensaments negatius, reconeixent les pròpies capacitats i aprenent a afrontar els errors i les dificultats amb més seguretat. També es poden treballar les habilitats socials, la gestió de la crítica i la pressió de l'entorn.",
            "L'objectiu és ajudar l'infant o adolescent a conèixer-se, valorar-se i confiar més en si mateix, desenvolupant recursos que afavoreixin el seu benestar emocional i les seves relacions amb els altres.",
          ],
        ),
      },
      {
        slug: "dificultades-escolares",
        label: pick("Dificultades escolares", "Dificultats escolars"),
        lead: pick(
          "Motivación, concentración, organización o rechazo al colegio.",
          "Motivació, concentració, organització o rebuig a l'escola.",
        ),
        body: pick(
          [
            "Las dificultades en el ámbito escolar pueden aparecer de diferentes formas: falta de motivación, problemas de concentración, dificultades para organizarse, bajo rendimiento, rechazo a ir al colegio o instituto, frustración ante las tareas o inseguridad relacionada con el aprendizaje. Estas situaciones pueden afectar tanto al rendimiento académico como al bienestar emocional del niño o adolescente.",
            "En terapia podemos trabajar para comprender qué factores pueden estar influyendo en estas dificultades, teniendo en cuenta tanto aspectos emocionales como personales, familiares y del entorno escolar. Se pueden desarrollar estrategias para mejorar la organización, la gestión de la frustración, la motivación y la confianza en las propias capacidades.",
            "También se puede ofrecer orientación y acompañamiento a las familias, favoreciendo una mejor comprensión de las necesidades del niño o adolescente y una coordinación adecuada con su entorno cuando sea necesario.",
            "El objetivo es ayudarle a afrontar las dificultades escolares con mayor seguridad, autonomía y bienestar, potenciando sus recursos y capacidades.",
          ],
          [
            "Les dificultats en l'àmbit escolar poden aparèixer de diferents formes: manca de motivació, problemes de concentració, dificultats per organitzar-se, baix rendiment, rebuig a anar a l'escola o a l'institut, frustració davant les tasques o inseguretat relacionada amb l'aprenentatge. Aquestes situacions poden afectar tant el rendiment acadèmic com el benestar emocional de l'infant o adolescent.",
            "En teràpia podem treballar per comprendre quins factors poden estar influint en aquestes dificultats, tenint en compte tant aspectes emocionals com personals, familiars i de l'entorn escolar. Es poden desenvolupar estratègies per millorar l'organització, la gestió de la frustració, la motivació i la confiança en les pròpies capacitats.",
            "També es pot oferir orientació i acompanyament a les famílies, afavorint una millor comprensió de les necessitats de l'infant o adolescent i una coordinació adequada amb el seu entorn quan sigui necessari.",
            "L'objectiu és ajudar-lo a afrontar les dificultats escolars amb més seguretat, autonomia i benestar, potenciant els seus recursos i capacitats.",
          ],
        ),
      },
      {
        slug: "cambios-familiares",
        label: pick("Cambios familiares", "Canvis familiars"),
        lead: pick(
          "Separaciones, mudanzas, nuevos miembros o pérdidas.",
          "Separacions, mudances, nous membres o pèrdues.",
        ),
        body: pick(
          [
            "Los cambios dentro de la familia pueden tener un impacto importante en el bienestar emocional de niños y adolescentes. Situaciones como una separación o divorcio, la llegada de un nuevo miembro a la familia, un cambio de domicilio, conflictos familiares o la pérdida de un ser querido pueden generar emociones difíciles de comprender y expresar.",
            "En terapia se ofrece un espacio seguro y adaptado a la edad del niño o adolescente, donde pueda expresar sus sentimientos, resolver dudas y comprender mejor los cambios que está viviendo. Se trabajan recursos para afrontar emociones como la tristeza, el miedo, la rabia o la incertidumbre.",
            "También se puede acompañar a las familias, ofreciendo orientación sobre cómo comunicar los cambios y acompañar emocionalmente a sus hijos durante el proceso, favoreciendo un entorno de seguridad y confianza.",
            "El objetivo es ayudar al niño o adolescente a adaptarse a la nueva situación de una manera saludable, respetando su ritmo y sus necesidades emocionales.",
          ],
          [
            "Els canvis dins la família poden tenir un impacte important en el benestar emocional d'infants i adolescents. Situacions com una separació o divorci, l'arribada d'un nou membre a la família, un canvi de domicili, conflictes familiars o la pèrdua d'un ésser estimat poden generar emocions difícils de comprendre i expressar.",
            "En teràpia s'ofereix un espai segur i adaptat a l'edat de l'infant o adolescent, on pugui expressar els seus sentiments, resoldre dubtes i comprendre millor els canvis que està vivint. Es treballen recursos per afrontar emocions com la tristesa, la por, la ràbia o la incertesa.",
            "També es pot acompanyar les famílies, oferint orientació sobre com comunicar els canvis i acompanyar emocionalment els seus fills durant el procés, afavorint un entorn de seguretat i confiança.",
            "L'objectiu és ajudar l'infant o adolescent a adaptar-se a la nova situació d'una manera saludable, respectant el seu ritme i les seves necessitats emocionals.",
          ],
        ),
      },
      {
        slug: "adolescencia",
        label: pick("Adolescencia", "Adolescència"),
        lead: pick(
          "Una etapa de cambios y de construcción de la propia identidad.",
          "Una etapa de canvis i de construcció de la pròpia identitat.",
        ),
        body: pick(
          [
            "La adolescencia es una etapa de importantes cambios físicos, emocionales y sociales. Es un momento de construcción de la propia identidad, en el que pueden aparecer nuevas preocupaciones, inseguridades, conflictos familiares, presión social o dificultades para gestionar las emociones.",
            "En terapia se ofrece un espacio propio, seguro y sin juicios, donde el adolescente pueda expresarse con libertad y sentirse escuchado. Se pueden trabajar aspectos como la autoestima, la gestión emocional, las relaciones con los demás, la presión académica o social, la toma de decisiones y los cambios propios de esta etapa.",
            "El objetivo es acompañar al adolescente en su proceso de crecimiento, ayudándole a conocerse mejor, desarrollar recursos personales y afrontar los retos de esta etapa con mayor seguridad y autonomía.",
          ],
          [
            "L'adolescència és una etapa de canvis físics, emocionals i socials importants. És un moment de construcció de la pròpia identitat, en què poden aparèixer noves preocupacions, inseguretats, conflictes familiars, pressió social o dificultats per gestionar les emocions.",
            "En teràpia s'ofereix un espai propi, segur i sense judicis, on l'adolescent pugui expressar-se amb llibertat i sentir-se escoltat. Es poden treballar aspectes com l'autoestima, la gestió emocional, les relacions amb els altres, la pressió acadèmica o social, la presa de decisions i els canvis propis d'aquesta etapa.",
            "L'objectiu és acompanyar l'adolescent en el seu procés de creixement, ajudant-lo a conèixer-se millor, desenvolupar recursos personals i afrontar els reptes d'aquesta etapa amb més seguretat i autonomia.",
          ],
        ),
      },
      {
        slug: "tea-y-tdah",
        label: pick("Neurodivergencias: TEA y TDAH", "Neurodivergències: TEA i TDAH"),
        lead: pick(
          "Acompañamiento individualizado, adaptando estrategias y entorno.",
          "Acompanyament individualitzat, adaptant estratègies i entorn.",
        ),
        body: pick(
          [
            "Cada niño y adolescente tiene una forma diferente de percibir, comprender y relacionarse con su entorno. En algunos casos, las características asociadas al Trastorno del Espectro Autista (TEA) o al Trastorno por Déficit de Atención e Hiperactividad (TDAH) pueden generar dificultades en el ámbito emocional, social, familiar o escolar.",
            "Desde la terapia psicológica se puede ofrecer un acompañamiento individualizado, adaptando las estrategias y el entorno a las necesidades de cada menor. Se pueden trabajar aspectos como la gestión emocional, las habilidades sociales, la autoestima, la autonomía, la adaptación a los cambios, la organización y las dificultades que puedan surgir en el entorno familiar o escolar.",
            "También se ofrece orientación y acompañamiento a las familias, proporcionando herramientas para comprender mejor las necesidades del menor y favorecer su bienestar y desarrollo.",
            "El objetivo es potenciar sus capacidades y recursos, respetando sus características individuales y favoreciendo una mayor autonomía, seguridad y bienestar en su día a día.",
          ],
          [
            "Cada infant i adolescent té una manera diferent de percebre, comprendre i relacionar-se amb el seu entorn. En alguns casos, les característiques associades al Trastorn de l'Espectre Autista (TEA) o al Trastorn per Dèficit d'Atenció i Hiperactivitat (TDAH) poden generar dificultats en l'àmbit emocional, social, familiar o escolar.",
            "Des de la teràpia psicològica es pot oferir un acompanyament individualitzat, adaptant les estratègies i l'entorn a les necessitats de cada menor. Es poden treballar aspectes com la gestió emocional, les habilitats socials, l'autoestima, l'autonomia, l'adaptació als canvis, l'organització i les dificultats que puguin sorgir en l'entorn familiar o escolar.",
            "També s'ofereix orientació i acompanyament a les famílies, proporcionant eines per comprendre millor les necessitats del menor i afavorir el seu benestar i desenvolupament.",
            "L'objectiu és potenciar les seves capacitats i recursos, respectant les seves característiques individuals i afavorint una major autonomia, seguretat i benestar en el seu dia a dia.",
          ],
        ),
      },
    ],
  },

  {
    id: "pareja",
    href: "/pareja",
    title: pick("Terapia de pareja", "Teràpia de parella"),
    shortTitle: pick("Pareja", "Parella"),
    headline: pick(["Un espacio neutral", "para los dos."], ["Un espai neutral", "per a tots dos."]),
    intro: pick(
      "Un lugar donde ambos podáis expresar vuestras necesidades, comprender qué está ocurriendo y encontrar nuevas formas de relacionaros.",
      "Un lloc on tots dos pugueu expressar les vostres necessitats, comprendre què està passant i trobar noves maneres de relacionar-vos.",
    ),
    metaDescription: pick(
      "Terapia de pareja: comunicación, conflictos recurrentes, distanciamiento emocional, crisis, celos y rupturas. Un espacio neutral para ambos miembros.",
      "Teràpia de parella: comunicació, conflictes recurrents, distanciament emocional, crisi, gelosia i ruptures. Un espai neutral per a tots dos membres.",
    ),
    topics: [
      {
        slug: "problemas-de-comunicacion",
        label: pick("Problemas de comunicación", "Problemes de comunicació"),
        lead: pick(
          "Conversaciones que acaban en discusión, reproche o distancia.",
          "Converses que acaben en discussió, retret o distància.",
        ),
        body: pick(
          [
            "La comunicación es una parte fundamental de cualquier relación de pareja. Sin embargo, con el tiempo pueden aparecer dificultades para expresar lo que sentimos, escuchar las necesidades del otro o hablar de determinados temas sin que las conversaciones terminen en discusiones, reproches o distanciamiento.",
            "En terapia de pareja se ofrece un espacio neutral y seguro para que ambos miembros puedan expresar sus necesidades y puntos de vista, aprendiendo a comunicarse de una forma más clara, respetuosa y constructiva. Se trabajan aspectos como la escucha activa, la expresión de emociones y necesidades, la gestión de los desacuerdos y la búsqueda de soluciones compartidas.",
            "El objetivo es mejorar la comunicación y favorecer una relación más comprensiva y equilibrada, creando nuevas formas de relacionarse y afrontar juntos las dificultades.",
          ],
          [
            "La comunicació és una part fonamental de qualsevol relació de parella. Tanmateix, amb el temps poden aparèixer dificultats per expressar allò que sentim, escoltar les necessitats de l'altre o parlar de determinats temes sense que les converses acabin en discussions, retrets o distanciament.",
            "En teràpia de parella s'ofereix un espai neutral i segur perquè tots dos membres puguin expressar les seves necessitats i punts de vista, aprenent a comunicar-se d'una manera més clara, respectuosa i constructiva. Es treballen aspectes com l'escolta activa, l'expressió d'emocions i necessitats, la gestió dels desacords i la recerca de solucions compartides.",
            "L'objectiu és millorar la comunicació i afavorir una relació més comprensiva i equilibrada, creant noves maneres de relacionar-se i d'afrontar junts les dificultats.",
          ],
        ),
      },
      {
        slug: "conflictos-recurrentes",
        label: pick("Conflictos recurrentes", "Conflictes recurrents"),
        lead: pick(
          "Las mismas discusiones, una y otra vez, sin solución.",
          "Les mateixes discussions, una vegada i una altra, sense solució.",
        ),
        body: pick(
          [
            "Todas las parejas pueden atravesar momentos de desacuerdo, pero cuando las mismas discusiones se repiten una y otra vez sin encontrar una solución, pueden generar frustración, desgaste emocional y distanciamiento.",
            "En terapia de pareja podemos trabajar para comprender qué hay detrás de estos conflictos, identificar los patrones de interacción que se han establecido y aprender nuevas formas de afrontar las diferencias. Se busca que ambos miembros puedan expresar sus necesidades y emociones, escuchar al otro y encontrar alternativas que permitan romper con los ciclos de discusión.",
            "El objetivo es transformar los conflictos en oportunidades para comprenderse mejor y construir una relación más saludable, basada en el respeto, la comunicación y la colaboración.",
          ],
          [
            "Totes les parelles poden travessar moments de desacord, però quan les mateixes discussions es repeteixen una vegada i una altra sense trobar una solució, poden generar frustració, desgast emocional i distanciament.",
            "En teràpia de parella podem treballar per comprendre què hi ha darrere d'aquests conflictes, identificar els patrons d'interacció que s'han establert i aprendre noves maneres d'afrontar les diferències. Es busca que tots dos membres puguin expressar les seves necessitats i emocions, escoltar l'altre i trobar alternatives que permetin trencar els cicles de discussió.",
            "L'objectiu és transformar els conflictes en oportunitats per comprendre's millor i construir una relació més saludable, basada en el respecte, la comunicació i la col·laboració.",
          ],
        ),
      },
      {
        slug: "distanciamiento-emocional",
        label: pick("Distanciamiento emocional", "Distanciament emocional"),
        lead: pick(
          "Estar juntos y, aun así, sentirse cada vez más lejos.",
          "Ser junts i, tot i així, sentir-se cada vegada més lluny.",
        ),
        body: pick(
          [
            "Con el paso del tiempo, algunas parejas pueden experimentar una sensación de desconexión, falta de cercanía o pérdida de interés en compartir momentos y experiencias. Aunque no existan grandes conflictos, puede aparecer la sensación de estar juntos pero sentirse cada vez más alejados emocionalmente.",
            "En terapia de pareja se puede trabajar para comprender qué ha provocado este distanciamiento, identificar las necesidades de cada miembro y recuperar espacios de comunicación, conexión y cercanía. También se pueden explorar los cambios que ha experimentado la relación y aquellos aspectos que cada persona desea recuperar o transformar.",
            "El objetivo es favorecer una mayor conexión emocional y comprensión mutua, ayudando a la pareja a construir nuevas formas de relacionarse y cuidar su vínculo.",
          ],
          [
            "Amb el pas del temps, algunes parelles poden experimentar una sensació de desconnexió, manca de proximitat o pèrdua d'interès a compartir moments i experiències. Tot i que no hi hagi grans conflictes, pot aparèixer la sensació de ser junts però sentir-se cada vegada més allunyats emocionalment.",
            "En teràpia de parella es pot treballar per comprendre què ha provocat aquest distanciament, identificar les necessitats de cada membre i recuperar espais de comunicació, connexió i proximitat. També es poden explorar els canvis que ha experimentat la relació i aquells aspectes que cada persona vol recuperar o transformar.",
            "L'objectiu és afavorir una major connexió emocional i comprensió mútua, ajudant la parella a construir noves maneres de relacionar-se i de cuidar el seu vincle.",
          ],
        ),
      },
      {
        slug: "crisis-de-pareja",
        label: pick("Crisis de pareja", "Crisi de parella"),
        lead: pick(
          "Momentos en los que la relación ya no funciona como antes.",
          "Moments en què la relació ja no funciona com abans.",
        ),
        body: pick(
          [
            "Las relaciones de pareja pueden atravesar diferentes etapas y momentos de dificultad. Una crisis puede aparecer después de cambios importantes, problemas de convivencia, conflictos mantenidos en el tiempo, infidelidades, dificultades familiares o simplemente cuando ambos sienten que la relación ya no funciona como antes.",
            "La terapia de pareja ofrece un espacio neutral y seguro para comprender qué está ocurriendo en la relación, expresar las necesidades y preocupaciones de cada miembro y valorar qué cambios pueden ayudar a mejorar la situación. Se trabajan aspectos como la comunicación, la gestión de los conflictos, la confianza y la conexión emocional.",
            "El objetivo es ayudar a la pareja a comprender mejor su situación y tomar decisiones de forma consciente, ya sea para reconstruir y fortalecer la relación o para afrontar de una manera saludable los cambios que puedan ser necesarios.",
          ],
          [
            "Les relacions de parella poden travessar diferents etapes i moments de dificultat. Una crisi pot aparèixer després de canvis importants, problemes de convivència, conflictes mantinguts en el temps, infidelitats, dificultats familiars o simplement quan tots dos senten que la relació ja no funciona com abans.",
            "La teràpia de parella ofereix un espai neutral i segur per comprendre què està passant en la relació, expressar les necessitats i preocupacions de cada membre i valorar quins canvis poden ajudar a millorar la situació. Es treballen aspectes com la comunicació, la gestió dels conflictes, la confiança i la connexió emocional.",
            "L'objectiu és ajudar la parella a comprendre millor la seva situació i a prendre decisions de manera conscient, ja sigui per reconstruir i enfortir la relació o per afrontar d'una manera saludable els canvis que puguin ser necessaris.",
          ],
        ),
      },
      {
        slug: "celos",
        label: pick("Celos", "Gelosia"),
        lead: pick(
          "Inseguridad, miedo a perder al otro y necesidad de control.",
          "Inseguretat, por de perdre l'altre i necessitat de control.",
        ),
        body: pick(
          [
            "Los celos pueden aparecer cuando existe miedo a perder a la pareja, inseguridad o temor a no ser suficiente para la otra persona. Cuando se vuelven frecuentes o intensos, pueden generar desconfianza, discusiones, necesidad de control y un desgaste importante en la relación.",
            "En terapia podemos trabajar para comprender qué hay detrás de los celos, identificar los pensamientos y emociones que los alimentan y desarrollar formas más saludables de gestionar la inseguridad y el miedo. También se pueden abordar aspectos como la confianza, la comunicación y los límites dentro de la relación.",
            "El objetivo es favorecer una relación basada en la confianza, el respeto y la seguridad emocional, reduciendo las dinámicas de control y aprendiendo a gestionar las dificultades de una manera más saludable.",
          ],
          [
            "La gelosia pot aparèixer quan hi ha por de perdre la parella, inseguretat o temor de no ser prou per a l'altra persona. Quan es torna freqüent o intensa, pot generar desconfiança, discussions, necessitat de control i un desgast important en la relació.",
            "En teràpia podem treballar per comprendre què hi ha darrere de la gelosia, identificar els pensaments i emocions que l'alimenten i desenvolupar maneres més saludables de gestionar la inseguretat i la por. També es poden abordar aspectes com la confiança, la comunicació i els límits dins la relació.",
            "L'objectiu és afavorir una relació basada en la confiança, el respecte i la seguretat emocional, reduint les dinàmiques de control i aprenent a gestionar les dificultats d'una manera més saludable.",
          ],
        ),
      },
      {
        slug: "rupturas-o-separacion",
        label: pick("Rupturas o separación", "Ruptures o separació"),
        lead: pick(
          "Acompañamiento para adaptarse a una nueva etapa.",
          "Acompanyament per adaptar-se a una nova etapa.",
        ),
        body: pick(
          [
            "Una ruptura o separación puede ser un proceso emocionalmente difícil, especialmente cuando existen sentimientos todavía presentes, proyectos compartidos o cambios importantes en la vida cotidiana. Es habitual que aparezcan tristeza, rabia, culpa, miedo, incertidumbre o dificultad para aceptar la nueva situación.",
            "La terapia puede ofrecer un espacio de acompañamiento y reflexión para comprender y gestionar las emociones que surgen durante este proceso, ayudando a afrontar los cambios y a adaptarse progresivamente a una nueva etapa.",
            "Cuando hay hijos en común, también se puede trabajar en la comunicación y la gestión de la nueva dinámica familiar, buscando que el proceso de separación se desarrolle de la forma más respetuosa y saludable posible para todos.",
            "El objetivo es acompañar este proceso con mayor claridad y bienestar, favoreciendo una adaptación saludable a la nueva situación y ayudando a recuperar poco a poco el equilibrio personal.",
          ],
          [
            "Una ruptura o separació pot ser un procés emocionalment difícil, especialment quan hi ha sentiments encara presents, projectes compartits o canvis importants en la vida quotidiana. És habitual que apareguin tristesa, ràbia, culpa, por, incertesa o dificultat per acceptar la nova situació.",
            "La teràpia pot oferir un espai d'acompanyament i reflexió per comprendre i gestionar les emocions que sorgeixen durant aquest procés, ajudant a afrontar els canvis i a adaptar-se progressivament a una nova etapa.",
            "Quan hi ha fills en comú, també es pot treballar en la comunicació i la gestió de la nova dinàmica familiar, buscant que el procés de separació es desenvolupi de la manera més respectuosa i saludable possible per a tothom.",
            "L'objectiu és acompanyar aquest procés amb més claredat i benestar, afavorint una adaptació saludable a la nova situació i ajudant a recuperar poc a poc l'equilibri personal.",
          ],
        ),
      },
    ],
  },

  {
    id: "online",
    href: "/terapia-online",
    title: pick("Terapia online", "Teràpia en línia"),
    shortTitle: pick("Online", "En línia"),
    headline: pick(
      ["El mismo espacio,", "desde donde tú estés."],
      ["El mateix espai,", "des d'on tu siguis."],
    ),
    intro: pick(
      "Acompañamiento psicológico mediante videollamada, de forma privada y confidencial, con el mismo enfoque personalizado que en consulta.",
      "Acompanyament psicològic mitjançant videotrucada, de manera privada i confidencial, amb el mateix enfocament personalitzat que a consulta.",
    ),
    metaDescription: pick(
      "Terapia psicológica online por videollamada, privada y confidencial, con el mismo enfoque personalizado que en consulta. Para adolescentes y adultos.",
      "Teràpia psicològica en línia per videotrucada, privada i confidencial, amb el mateix enfocament personalitzat que a consulta. Per a adolescents i adults.",
    ),
    topics: [],
    notes: pick(
      [
        "Desde cualquier lugar, sin necesidad de desplazarte",
        "Para adolescentes y adultos",
        "Sesiones individuales y, cuando sea adecuado, otros formatos",
        "Útil con horarios complicados o si vives lejos",
      ],
      [
        "Des de qualsevol lloc, sense necessitat de desplaçar-te",
        "Per a adolescents i adults",
        "Sessions individuals i, quan sigui adequat, altres formats",
        "Útil amb horaris complicats o si vius lluny",
      ],
    ),
    body: pick(
      [
        "La terapia online permite recibir acompañamiento psicológico desde cualquier lugar, sin necesidad de desplazarte a la consulta. Es una opción cómoda y flexible que puede adaptarse especialmente bien a personas con horarios complicados, que viven lejos o que simplemente prefieren realizar las sesiones desde un entorno conocido.",
        "Las sesiones se realizan mediante videollamada, de forma privada y confidencial, manteniendo el mismo enfoque personalizado que en las sesiones presenciales. Durante el proceso, se trabaja de manera conjunta para comprender las dificultades, establecer objetivos y desarrollar herramientas adaptadas a las necesidades de cada persona.",
        "La terapia online está disponible para adolescentes y adultos, tanto en sesiones individuales como, cuando sea adecuado, en otros formatos de intervención.",
        "Si quieres comenzar un proceso de terapia o tienes alguna duda sobre cómo funciona la modalidad online, puedes contactar a través de la web, por teléfono o mediante WhatsApp.",
      ],
      [
        "La teràpia en línia permet rebre acompanyament psicològic des de qualsevol lloc, sense necessitat de desplaçar-te a la consulta. És una opció còmoda i flexible que pot adaptar-se especialment bé a persones amb horaris complicats, que viuen lluny o que simplement prefereixen fer les sessions des d'un entorn conegut.",
        "Les sessions es fan mitjançant videotrucada, de manera privada i confidencial, mantenint el mateix enfocament personalitzat que en les sessions presencials. Durant el procés, es treballa de manera conjunta per comprendre les dificultats, establir objectius i desenvolupar eines adaptades a les necessitats de cada persona.",
        "La teràpia en línia està disponible per a adolescents i adults, tant en sessions individuals com, quan sigui adequat, en altres formats d'intervenció.",
        "Si vols començar un procés de teràpia o tens algun dubte sobre com funciona la modalitat en línia, pots contactar a través del web, per telèfon o mitjançant WhatsApp.",
      ],
    ),
  },
];

export const areaById = (id: Area["id"]) => areas.find((a) => a.id === id)!;
export const areaByHref = (href: string) => areas.find((a) => a.href === href);
export const topicHref = (area: Area, topic: Topic) => `${area.href}/${topic.slug}`;

/** Todas las combinaciones área + subtema, para rutas estáticas y sitemap. */
export const allTopicPaths = areas.flatMap((area) =>
  area.topics.map((topic) => ({ area, topic })),
);
