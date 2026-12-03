import { pick } from "./locale";

/**
 * Textos de interfaz.
 * ------------------------------------------------------------------
 * Todo lo que no es contenido del centro: etiquetas, botones, títulos
 * de sección, textos de accesibilidad y titulares editoriales de la
 * web. Vive aquí para que exista una sola lista que traducir.
 *
 * Los textos del centro (áreas, artículos, FAQ, presentación) están en
 * sus propios módulos, porque son material facilitado por el cliente y
 * no se tocan sin autorización.
 * ------------------------------------------------------------------
 */
export const ui = {
  /* --- Accesibilidad y navegación global ------------------------- */
  skipToContent: pick("Saltar al contenido", "Vés al contingut"),
  chapterIndex: pick("Índice de la página", "Índex de la pàgina"),
  chapters: {
    apertura: pick("Apertura", "Obertura"),
    pausa: pick("Una pausa", "Una pausa"),
    reconocerse: pick("Reconocerse", "Reconèixer-se"),
    manifiesto: pick("Nuestra mirada", "La nostra mirada"),
    elCentro: pick("El centro", "El centre"),
    primerPaso: pick("El primer paso", "El primer pas"),
  },
  breadcrumbLabel: pick("Ruta de navegación", "Ruta de navegació"),
  home: pick("Inicio", "Inici"),
  menu: pick("Menú", "Menú"),
  openMenu: pick("Abrir menú", "Obrir menú"),
  closeMenu: pick("Cerrar menú", "Tancar menú"),
  mobileMenuLabel: pick("Menú móvil", "Menú mòbil"),
  backToHome: pick("Volver al inicio", "Tornar a l'inici"),
  language: pick("Idioma", "Idioma"),
  switchToOther: pick("Veure-ho en català", "Verlo en castellano"),

  /* --- Acciones recurrentes -------------------------------------- */
  howWeWork: pick("Cómo trabajamos", "Com treballem"),
  bookAppointment: pick("Pedir cita", "Demanar cita"),
  solveDoubt: pick("Resolver una duda", "Resoldre un dubte"),
  knowCentre: pick("Conoce el centro", "Coneix el centre"),
  meetLaura: pick("Conoce a Laura", "Coneix la Laura"),
  explore: pick("Explorar", "Explorar"),
  selected: pick("Seleccionado", "Seleccionat"),
  call: pick("Llamar al", "Trucar al"),
  callShort: pick("Llamar", "Trucar"),
  whatsappAria: pick(
    "Escribir por WhatsApp al centro",
    "Escriure per WhatsApp al centre",
  ),

  /* --- Hero ------------------------------------------------------ */
  heroHeadline: pick(
    ["Un espacio para cuidar", "de ti y sentirte mejor."],
    ["Un espai per cuidar", "de tu i sentir-te millor."],
  ),
  heroLead: pick(
    "Un espacio seguro, cercano y de confianza.",
    "Un espai segur, proper i de confiança.",
  ),
  heroBody: pick(
    "Un lugar en el que puedas sentirte escuchado/a y acompañado/a, y en el que parar, comprender lo que ocurre y encontrar nuevas herramientas.",
    "Un lloc on puguis sentir-te escoltat/da i acompanyat/da, i on aturar-te, comprendre què passa i trobar noves eines.",
  ),
  heroModes: pick("Presencial · Online", "Presencial · En línia"),
  heroSignature: pick("Un espacio para volver a ti.", "Un espai per tornar a tu."),

  /* --- Acto II: la pausa ----------------------------------------- */
  pauseLabel: pick("Una pausa", "Una pausa"),
  pauseSentences: pick(
    ["A veces no sabemos exactamente qué necesitamos.", "Solo sabemos que algo no está bien."],
    ["De vegades no sabem exactament què necessitem.", "Només sabem que alguna cosa no va bé."],
  ),
  pauseClose: pick("Empecemos por ahí.", "Comencem per aquí."),

  /* --- Selector -------------------------------------------------- */
  selectorLabel: pick("Un primer paso", "Un primer pas"),
  selectorTitle: pick(["¿Qué te trae", "hasta aquí?"], ["Què et porta", "fins aquí?"]),
  selectorLead: pick(
    "No necesitas tener claro qué te ocurre para dar el primer paso.",
    "No necessites tenir clar què et passa per fer el primer pas.",
  ),
  selectorEmpty: pick(
    "Elige la frase que más se parezca a cómo te sientes ahora.",
    "Tria la frase que més s'assembli a com et sents ara.",
  ),
  relatedAreas: pick(
    "Áreas que pueden estar relacionadas",
    "Àrees que hi poden estar relacionades",
  ),

  /* --- Áreas ----------------------------------------------------- */
  areasLabel: pick("Áreas de acompañamiento", "Àrees d'acompanyament"),
  areasTitle: pick(
    ["Cada persona llega", "desde un lugar distinto."],
    ["Cada persona arriba", "des d'un lloc diferent."],
  ),
  areasNote: pick(
    "Sesiones individuales y, cuando corresponde, grupales. Presenciales u online, según lo que mejor se adapte a ti.",
    "Sessions individuals i, quan correspon, grupals. Presencials o en línia, segons el que millor s'adapti a tu.",
  ),
  areasShort: pick("Áreas", "Àrees"),
  areasCount: pick("áreas", "àrees"),
  videocall: pick("Videollamada", "Videotrucada"),

  /* --- Manifiesto ------------------------------------------------ */
  manifestoLabel: pick(
    "Nuestra forma de entender la terapia",
    "La nostra manera d'entendre la teràpia",
  ),
  manifestoTitle: pick(
    ["No hay dos personas iguales.", "Tampoco debería haber", "dos procesos iguales."],
    ["No hi ha dues persones iguals.", "Tampoc no hi hauria d'haver", "dos processos iguals."],
  ),
  manifestoLead: pick(
    "Cada proceso se adapta a tus necesidades, circunstancias, objetivos y ritmo personal.",
    "Cada procés s'adapta a les teves necessitats, circumstàncies, objectius i ritme personal.",
  ),

  /* --- Laura ----------------------------------------------------- */
  approachesLabel: pick(
    "Una perspectiva integradora, que combina",
    "Una perspectiva integradora, que combina",
  ),
  collegiateNumber: pick("Nº colegiada:", "Núm. de col·legiada:"),

  /* --- Pasos ----------------------------------------------------- */
  stepsLabel: pick("Cómo empezar", "Com començar"),
  stepsTitle: pick(
    ["Empezar puede ser más", "sencillo de lo que parece."],
    ["Començar pot ser més", "senzill del que sembla."],
  ),

  /* --- Modalidades ----------------------------------------------- */
  modalitiesLabel: pick("Modalidades", "Modalitats"),
  modalitiesTitle: pick(["Donde te resulte", "más cómodo."], ["On et resulti", "més còmode."]),
  modalityTablistLabel: pick("Modalidad de sesión", "Modalitat de sessió"),
  inPerson: pick("Presencial", "Presencial"),
  online: pick("Online", "En línia"),
  inPersonOffice: pick("Consulta presencial ·", "Consulta presencial ·"),
  inPersonLeadFallback: pick("Consulta presencial", "Consulta presencial"),
  inPersonText: pick(
    "Sesiones cara a cara para niños, adolescentes, adultos y parejas.",
    "Sessions cara a cara per a infants, adolescents, adults i parelles.",
  ),
  onlineLead: pick(
    "Sesiones mediante videollamada, de forma privada y confidencial.",
    "Sessions mitjançant videotrucada, de manera privada i confidencial.",
  ),
  onlineText: pick(
    "Desde cualquier lugar, sin necesidad de desplazarte, con el mismo enfoque personalizado que en consulta.",
    "Des de qualsevol lloc, sense necessitat de desplaçar-te, amb el mateix enfocament personalitzat que a consulta.",
  ),
  sessionLength: (minutes: number) =>
    pick(
      "Sesiones de aproximadamente " + minutes + " minutos",
      "Sessions d'aproximadament " + minutes + " minuts",
    ),
  forTeensAndAdults: pick("Para adolescentes y adultos", "Per a adolescents i adults"),

  /* --- Recursos / blog ------------------------------------------- */
  resourcesLabel: pick("Recursos", "Recursos"),
  resourcesTitle: pick(
    ["Entender también forma", "parte del proceso."],
    ["Entendre també forma", "part del procés."],
  ),
  allResources: pick("Ver todos los recursos", "Veure tots els recursos"),
  articles: pick("Artículos", "Articles"),
  readingTime: (minutes: number) => pick(minutes + " min de lectura", minutes + " min de lectura"),

  /* --- Reseñas ---------------------------------------------------- */
  reviewsLabel: pick("Reseñas", "Ressenyes"),
  reviewsTitle: pick(
    ["Lo que cuenta", "quien ya ha venido."],
    ["El que explica", "qui ja hi ha vingut."],
  ),
  reviewsNote: pick(
    "Opiniones de personas que han pasado por el centro, publicadas con su permiso y firmadas solo con el nombre para preservar su privacidad.",
    "Opinions de persones que han passat pel centre, publicades amb el seu permís i signades només amb el nom per preservar-ne la privacitat.",
  ),
  reviewsStars: (n: number) =>
    pick(n + " de 5 estrellas", n + " de 5 estrelles"),
  reviewsPrev: pick("Reseña anterior", "Ressenya anterior"),
  reviewsNext: pick("Reseña siguiente", "Ressenya següent"),

  /* --- FAQ ------------------------------------------------------- */
  faqLabel: pick("Preguntas frecuentes", "Preguntes freqüents"),
  allQuestions: pick("Ver todas las preguntas", "Veure totes les preguntes"),
  /* El titular del acto de preguntas de la Home, partido en tres
     líneas a propósito: así cae igual en los dos idiomas. */
  faqHomeTitle: pick(
    ["Lo que suele", "preguntarse antes", "de empezar."],
    ["Allò que se sol", "preguntar abans", "de començar."],
  ),

  /* --- Cierre y CTA ---------------------------------------------- */
  closingTitle: pick(
    ["No necesitas tenerlo todo claro", "para empezar."],
    ["No necessites tenir-ho tot clar", "per començar."],
  ),
  closingText: pick(
    "Si estás pensando en comenzar un proceso de terapia o simplemente quieres resolver alguna duda, puedes escribirnos sin compromiso.",
    "Si estàs pensant a començar un procés de teràpia o simplement vols resoldre algun dubte, pots escriure'ns sense compromís.",
  ),
  ctaTitle: pick(["¿Damos el primer paso?"], ["Fem el primer pas?"]),
  ctaText: pick(
    "Puedes contar brevemente qué necesitas y resolvemos tus primeras dudas, sin compromiso.",
    "Pots explicar breument què necessites i resolem els teus primers dubtes, sense compromís.",
  ),
  topicCtaTitle: pick(
    ["Si te has reconocido", "en algo de esto."],
    ["Si t'has reconegut", "en alguna cosa d'això."],
  ),
  topicCtaText: pick(
    "Puedes contarnos brevemente qué necesitas y resolver tus primeras dudas antes de concertar una primera sesión.",
    "Pots explicar-nos breument què necessites i resoldre els teus primers dubtes abans de concertar una primera sessió.",
  ),

  /* --- Footer ---------------------------------------------------- */
  footerTagline: pick(
    "Psicología para niños, adolescentes, adultos y parejas. Presencial y online.",
    "Psicologia per a infants, adolescents, adults i parelles. Presencial i en línia.",
  ),
  footerExplore: pick("Explora", "Explora"),
  footerServices: pick("Servicios", "Serveis"),
  footerContact: pick("Contacto", "Contacte"),
  footerCollegiate: pick("colegiada:", "col·legiada:"),
  legalLabel: pick("Legal", "Legal"),
  legal: {
    updated: pick("Última actualización:", "Darrera actualització:"),
    draftNotice: pick(
      "Documento provisional. Faltan datos de identificación del titular (razón social, NIF, colegio profesional, número de colegiada y proveedor de alojamiento) y queda pendiente la revisión por un profesional del derecho antes de publicarlo en el dominio definitivo.",
      "Document provisional. Falten dades d'identificació del titular (raó social, NIF, col·legi professional, número de col·legiada i proveïdor d'allotjament) i queda pendent la revisió per un professional del dret abans de publicar-lo al domini definitiu.",
    ),
  },

  /* --- Formulario de contacto ------------------------------------ */
  form: {
    name: pick("Nombre", "Nom"),
    reason: pick("Motivo de consulta", "Motiu de consulta"),
    reasonFree: pick("Prefiero contarlo en el mensaje", "Prefereixo explicar-ho al missatge"),
    reasonMinor: pick("Consulta para un menor", "Consulta per a un menor"),
    reasonCouple: pick("Terapia de pareja", "Teràpia de parella"),
    reasonDoubt: pick("Solo quiero resolver una duda", "Només vull resoldre un dubte"),
    preference: pick("Preferencia de contacto", "Preferència de contacte"),
    phone: pick("Teléfono", "Telèfon"),
    whatsapp: pick("WhatsApp", "WhatsApp"),
    email: pick("Email", "Correu"),
    mesbrand: pick("Mensaje", "Missatge"),
    mesbrandPlaceholder: pick(
      "No hace falta que entres en detalle. Con una idea general es suficiente.",
      "No cal que entris en detall. Amb una idea general n'hi ha prou.",
    ),
    send: pick("Enviar solicitud", "Enviar sol·licitud"),
    sendWhatsapp: pick("Enviar por WhatsApp", "Enviar per WhatsApp"),
    /** Primera línea del mensaje que se abre en WhatsApp. */
    waIntro: (nombre: string) =>
      nombre
        ? pick("Hola, soy " + nombre + ".", "Hola, sóc " + nombre + ".")
        : pick("Hola, quería pedir cita.", "Hola, volia demanar cita."),
    waIdle: pick(
      "Al enviar se abre WhatsApp con el mensaje ya escrito; solo tienes que darle a enviar.",
      "En enviar s'obre WhatsApp amb el missatge ja escrit; només has de prémer enviar.",
    ),
    waSent: pick(
      "Se ha abierto WhatsApp con tu mensaje. Si no se ha abierto, puedes escribir al número o al correo.",
      "S'ha obert WhatsApp amb el teu missatge. Si no s'ha obert, pots escriure al número o al correu.",
    ),
    orByEmail: pick("Escribir por correo", "Escriure per correu"),
    consent: pick(
      "He leído y acepto la política de privacidad y el tratamiento de mis datos para gestionar esta solicitud.",
      "He llegit i accepto la política de privacitat i el tractament de les meves dades per gestionar aquesta sol·licitud.",
    ),
    idle: pick(
      "Te responderemos para resolver tus dudas y buscar el horario que mejor te venga.",
      "Et respondrem per resoldre els teus dubtes i buscar l'horari que millor et vagi.",
    ),
    // TODO(INTEGRACIÓN): el formulario todavía no envía.
    notConnected: pick(
      "El envío del formulario todavía no está conectado. Mientras tanto, puedes escribir por WhatsApp o llamar por teléfono y te responderemos igualmente.",
      "L'enviament del formulari encara no està connectat. Mentrestant, pots escriure per WhatsApp o trucar per telèfon i et respondrem igualment.",
    ),
  },


  /* --- Consentimiento ------------------------------------------ */
  consent: {
    label: pick("Aviso de contenido externo", "Avís de contingut extern"),
    title: pick(
      "Esta web no usa cookies ni te rastrea.",
      "Aquest web no fa servir galetes ni et rastreja.",
    ),
    // Corto a propósito: en un móvil, cuatro líneas de aviso tapan
    // media pantalla. El detalle completo está en la página de cookies.
    body: pick(
      "Lo único que viene de fuera es el mapa de Contacto. ¿Lo cargamos solo cuando llegues?",
      "L'únic que ve de fora és el mapa de Contacte. El carreguem sol quan hi arribis?",
    ),
    accept: pick("Cargar el mapa", "Carregar el mapa"),
    reject: pick("No, gracias", "No, gràcies"),
    more: pick("Más detalle", "Més detall"),
    change: pick("Preferencias de privacidad", "Preferències de privacitat"),
    changed: pick("Preferencia guardada.", "Preferència desada."),
    currentYes: pick("Ahora mismo: el mapa se carga solo.", "Ara mateix: el mapa es carrega sol."),
    currentNo: pick(
      "Ahora mismo: el mapa solo se carga si lo pides.",
      "Ara mateix: el mapa només es carrega si el demanes.",
    ),
    currentUndecided: pick("Todavía no lo has decidido.", "Encara no ho has decidit."),
    ask: pick("Volver a preguntarme", "Tornar-m'ho a preguntar"),
  },

  /* --- Mapa --------------------------------------------------- */
  map: {
    title: pick("Mapa de la consulta", "Mapa de la consulta"),
    load: pick("Ver el mapa", "Veure el mapa"),
    notice: pick(
      "Al abrirlo se carga Google Maps, que puede registrar tu visita.",
      "En obrir-lo es carrega Google Maps, que pot registrar la teva visita.",
    ),
    directions: pick("Cómo llegar", "Com arribar-hi"),
  },

  /* --- Páginas ---------------------------------------------------- */
  pages: {
    services: {
      title: pick("Áreas de psicología", "Àrees de psicologia"),
      label: pick("Servicios", "Serveis"),
      description: pick(
        "Áreas de psicología del centro: adultos, infantil y adolescente, pareja y terapia online. Acompañamiento adaptado a cada persona, presencial y online.",
        "Àrees de psicologia del centre: adults, infantil i adolescent, parella i teràpia en línia. Acompanyament adaptat a cada persona, presencial i en línia.",
      ),
      intro: pick(
        "Cuatro grandes áreas de acompañamiento. Dentro de cada una, el detalle de aquello en lo que se puede trabajar.",
        "Quatre grans àrees d'acompanyament. Dins de cadascuna, el detall d'allò en què es pot treballar.",
      ),
      topicsCount: pick("áreas de trabajo", "àrees de treball"),
    },
    howWeWork: {
      description: pick(
        "Cómo funciona empezar terapia: primer contacto, primera sesión, plan de intervención y seguimiento. Cuatro pasos sencillos y a tu ritmo.",
        "Com funciona començar teràpia: primer contacte, primera sessió, pla d'intervenció i seguiment. Quatre passos senzills i al teu ritme.",
      ),
      howToName: pick(
        "Cómo empezar un proceso de terapia",
        "Com començar un procés de teràpia",
      ),
      intro: pick(
        "Cuatro pasos, sin prisa y sin compromiso. El proceso se revisa y se adapta a medida que avanza.",
        "Quatre passos, sense pressa i sense compromís. El procés es revisa i s'adapta a mesura que avança.",
      ),
      phasesLabel: pick("Las cuatro fases del proceso", "Les quatre fases del procés"),
    },
    faq: {
      description: pick(
        "Duración de las sesiones, modalidad presencial u online, frecuencia, confidencialidad, menores de edad, cómo pedir cita y cancelaciones.",
        "Durada de les sessions, modalitat presencial o en línia, freqüència, confidencialitat, menors d'edat, com demanar cita i cancel·lacions.",
      ),
      headline: pick(
        ["Lo que suele preguntarse", "antes de empezar."],
        ["Allò que se sol preguntar", "abans de començar."],
      ),
      aside: pick(
        "¿Tienes otra duda? Puedes escribirnos sin compromiso.",
        "Tens algun altre dubte? Pots escriure'ns sense compromís.",
      ),
    },
    blog: {
      description: pick(
        "Artículos sobre ansiedad, autoestima, gestión emocional, pareja y primeras sesiones, escritos desde la consulta.",
        "Articles sobre ansietat, autoestima, gestió emocional, parella i primeres sessions, escrits des de la consulta.",
      ),
      jsonName: pick(
        "Recursos y artículos de psicología",
        "Recursos i articles de psicologia",
      ),
      intro: pick(
        "Información clara sobre aquello que más suele preocupar, para poder comprenderlo mejor antes incluso de empezar.",
        "Informació clara sobre allò que més sol preocupar, per poder comprendre-ho millor abans i tot de començar.",
      ),
    },
    contact: {
      title: pick("Pedir cita · Psicología en ", "Demanar cita · Psicologia a "),
      description: pick(
        "Pide cita o resuelve tus dudas por formulario, teléfono o WhatsApp. Sesiones presenciales y online.",
        "Demana cita o resol els teus dubtes per formulari, telèfon o WhatsApp. Sessions presencials i en línia.",
      ),
      headline: pick(["Cuéntanos qué necesitas."], ["Explica'ns què necessites."]),
      intro: pick(
        "No hace falta que lo tengas claro ni que entres en detalle. En el primer contacto resolvemos tus dudas y buscamos el horario que mejor se adapte a ti.",
        "No cal que ho tinguis clar ni que entris en detall. En el primer contacte resolem els teus dubtes i busquem l'horari que millor s'adapti a tu.",
      ),
      loadingForm: pick("Cargando el formulario…", "S'està carregant el formulari…"),
      alsoWriteOrCall: pick(
        "También puedes escribir o llamar",
        "També pots escriure o trucar",
      ),
      writeWhatsapp: pick("Escribir por WhatsApp", "Escriure per WhatsApp"),
      inPersonOffice: pick("Consulta presencial", "Consulta presencial"),
      viewOnMap: pick("Ver en el mapa", "Veure-ho al mapa"),
      schedule: pick("Horario", "Horari"),
      sessionNote: (minutes: number) =>
        pick(
          "Las sesiones duran aproximadamente " + minutes + " minutos y pueden realizarse de forma presencial u online.",
          "Les sessions duren aproximadament " + minutes + " minuts i es poden fer de manera presencial o en línia.",
        ),
    },
    team: {
      title: pick("El centro", "El centre"),
      aboutLabel: pick("Sobre el centro", "Sobre el centre"),
      collegiateNo: pick("Colegiada nº", "Col·legiada núm."),
      ctaTitle: pick(["Conocernos es", "el primer paso."], ["Conèixer-nos és", "el primer pas."]),
      description: pick(
        "Un espacio cercano, seguro y de confianza. Laura Nieto Presa, psicóloga general sanitaria, acompaña cada proceso desde una perspectiva integradora.",
        "Un espai proper, segur i de confiança. Laura Nieto Presa, psicòloga general sanitària, acompanya cada procés des d'una perspectiva integradora.",
      ),
      intro: pick(
        "Entendemos la psicología como un proceso de acompañamiento en el que cada persona necesita sentirse escuchada, comprendida y respetada.",
        "Entenem la psicologia com un procés d'acompanyament en què cada persona necessita sentir-se escoltada, compresa i respectada.",
      ),
    },
    legal: {
      description: pick(
        "Información legal del centro de psicología de Laura Nieto.",
        "Informació legal del centre de psicologia de Laura Nieto.",
      ),
      notice: pick("Aviso legal", "Avís legal"),
      privacy: pick("Política de privacidad", "Política de privacitat"),
      cookies: pick("Política de cookies", "Política de galetes"),
    },
  },

  important: pick("Importante", "Important"),
  inPreparation: pick("Página en preparación.", "Pàgina en preparació."),
  related: pick("Relacionado", "Relacionat"),
  onlineSummary: pick("La modalidad online, en resumen", "La modalitat en línia, en resum"),
  alsoInThisArea: pick("También en esta área", "També en aquesta àrea"),

  /* --- 404 ------------------------------------------------------- */
  notFoundTitle: pick("Página no encontrada", "Pàgina no trobada"),
  notFoundText: pick(
    "Esta página no existe o ha cambiado de lugar.",
    "Aquesta pàgina no existeix o ha canviat de lloc.",
  ),
} as const;
