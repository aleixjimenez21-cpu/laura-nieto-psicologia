import type { Article } from "./article-types";

/**
 * Blog / Recursos — versión original en castellano.
 * ------------------------------------------------------------------
 * Los textos son los facilitados por el centro y se publican íntegros.
 * Única excepción: el párrafo final de contacto de algunos artículos
 * ("puedes contactar a través de la web, por teléfono o mediante
 * WhatsApp") no se repite dentro del cuerpo porque el bloque de CTA
 * del final del artículo ya lo dice, con los datos reales enlazados.
 *
 * TODO(DATOS REALES): `date` es la fecha de publicación (AAAA-MM-DD).
 * Mientras sea null se muestra [FECHA] y el artículo no emite
 * datePublished en los datos estructurados.
 * ------------------------------------------------------------------
 */
export const articlesEs: Article[] = [
  {
    slug: "como-saber-si-tengo-ansiedad",
    title: "¿Cómo saber si tengo ansiedad? Señales a las que prestar atención",
    listTitle: "¿Cómo saber si tengo ansiedad?",
    category: "Ansiedad",
    lead: "Qué síntomas puede producir la ansiedad, cuándo conviene prestarle atención y en qué momento puede ayudar pedir apoyo profesional.",
    date: null,
    related: ["/adultos/ansiedad-y-estres", "/adultos/gestion-emocional"],
    body: [
      {
        t: "p",
        x: "La ansiedad es una respuesta natural que aparece ante situaciones que percibimos como amenazantes o preocupantes. En determinados momentos puede ser útil y ayudarnos a prepararnos para afrontar diferentes situaciones. Sin embargo, cuando aparece con demasiada frecuencia, intensidad o sin un motivo aparente, puede comenzar a interferir en nuestro bienestar y en nuestra vida cotidiana.",
      },
      { t: "h2", x: "¿Qué síntomas puede producir la ansiedad?" },
      {
        t: "p",
        x: "La ansiedad no se manifiesta de la misma manera en todas las personas. Puede aparecer a través de diferentes síntomas físicos, emocionales y cognitivos. Algunas señales frecuentes pueden ser:",
      },
      {
        t: "ul",
        items: [
          "Preocupación excesiva o dificultad para dejar de pensar en determinados problemas.",
          "Sensación de nerviosismo, inquietud o tensión constante.",
          "Dificultad para relajarse.",
          "Pensamientos anticipatorios, imaginando que algo malo puede ocurrir.",
          "Problemas para concentrarse.",
          "Irritabilidad.",
          "Dificultades para conciliar o mantener el sueño.",
          "Palpitaciones, tensión muscular, sensación de falta de aire o molestias gastrointestinales.",
        ],
      },
      {
        t: "p",
        x: "No es necesario presentar todos estos síntomas para experimentar ansiedad, y tener alguno de ellos de manera puntual no significa necesariamente que exista un trastorno de ansiedad.",
      },
      { t: "h2", x: "¿Cuándo debería preocuparme?" },
      {
        t: "p",
        x: "Puede ser recomendable buscar ayuda profesional cuando la ansiedad se mantiene durante un periodo prolongado, aparece con mucha intensidad o empieza a interferir en diferentes áreas de nuestra vida. Por ejemplo, si comienzas a evitar determinadas situaciones, tienes dificultades para trabajar o estudiar, afecta a tus relaciones, altera tu descanso o sientes que tus preocupaciones ocupan gran parte de tu día.",
      },
      { t: "h2", x: "¿La ansiedad tiene solución?" },
      {
        t: "p",
        x: "La ansiedad puede trabajarse en terapia. El primer paso consiste en comprender qué está ocurriendo y qué factores pueden estar contribuyendo a mantener el malestar. A partir de ahí, se pueden desarrollar herramientas para gestionar las emociones, pensamientos y situaciones que generan ansiedad. Cada persona es diferente, por lo que el proceso terapéutico se adapta a sus necesidades y circunstancias.",
      },
      { t: "h2", x: "¿Cuándo pedir ayuda psicológica?" },
      {
        t: "p",
        x: "No es necesario esperar a que el malestar sea muy intenso para pedir ayuda. Si sientes que la ansiedad está afectando a tu día a día o que te cuesta gestionarla por ti mismo/a, hablar con un profesional puede ayudarte a comprender lo que está ocurriendo y encontrar nuevas herramientas.",
      },
    ],
  },

  {
    slug: "como-gestionar-los-pensamientos-negativos",
    title: "Cómo gestionar los pensamientos negativos",
    category: "Gestión emocional",
    lead: "Aprender a reconocer los pensamientos automáticos y desarrollar una forma de pensar más equilibrada, sin obligarse a pensar en positivo.",
    date: null,
    related: ["/adultos/gestion-emocional", "/adultos/autoestima"],
    body: [
      {
        t: "p",
        x: "Los pensamientos forman parte de nuestra vida cotidiana. Constantemente interpretamos lo que nos ocurre, anticipamos situaciones, recordamos experiencias y tratamos de dar sentido a aquello que vivimos. En determinados momentos, especialmente cuando estamos preocupados, estresados o atravesando una etapa difícil, pueden aparecer pensamientos negativos con mayor frecuencia.",
      },
      {
        t: "p",
        x: "Pensar de forma negativa de manera puntual es algo completamente humano. Sin embargo, cuando determinados pensamientos se repiten constantemente, resultan difíciles de controlar o empiezan a influir en nuestra forma de sentir y comportarnos, pueden convertirse en una fuente importante de malestar.",
      },
      { t: "h2", x: "¿Qué entendemos por pensamientos negativos?" },
      {
        t: "p",
        x: "Podemos hablar de pensamientos negativos cuando nuestra interpretación de una situación tiende a centrarse principalmente en sus aspectos desfavorables o anticipa resultados negativos. Algunos ejemplos habituales pueden ser:",
      },
      {
        t: "ul",
        items: [
          "“No voy a ser capaz de hacerlo.”",
          "“Seguro que algo sale mal.”",
          "“Todo me pasa a mí.”",
          "“Los demás son mejores que yo.”",
          "“Si cometo un error, será un desastre.”",
          "“Nunca voy a conseguir sentirme bien.”",
          "“Seguro que piensa mal de mí.”",
        ],
      },
      {
        t: "p",
        x: "Estos pensamientos pueden aparecer en diferentes ámbitos: trabajo, estudios, relaciones, familia o incluso en la manera en que nos valoramos a nosotros mismos. El problema no está en tener un pensamiento negativo ocasionalmente. Lo importante es observar qué frecuencia tiene, cuánto malestar genera y hasta qué punto condiciona nuestra vida.",
      },
      { t: "h2", x: "¿Por qué aparecen estos pensamientos?" },
      {
        t: "p",
        x: "Nuestro cerebro utiliza constantemente la información disponible para interpretar lo que ocurre y anticipar posibles problemas. Esta capacidad puede ser útil para prepararnos ante determinadas situaciones, pero también puede llevarnos a anticipar peligros que todavía no han ocurrido.",
      },
      {
        t: "p",
        x: "Cuando estamos atravesando periodos de estrés, ansiedad o inseguridad, es más probable que prestemos atención a aquello que puede salir mal y que interpretemos determinadas situaciones desde una perspectiva más negativa. Por ejemplo, si una persona comete un pequeño error en el trabajo, puede pensar: “Me he equivocado, seguramente piensan que no soy competente”. A partir de ese pensamiento puede aparecer ansiedad, inseguridad y miedo a volver a equivocarse.",
      },
      { t: "h2", x: "Aprender a identificar nuestros pensamientos" },
      {
        t: "p",
        x: "El primer paso para gestionarlos es aprender a reconocerlos. Puede ser útil preguntarnos:",
      },
      {
        t: "ul",
        items: [
          "¿Qué estoy pensando exactamente?",
          "¿En qué situaciones aparece este pensamiento?",
          "¿Qué emoción me genera?",
          "¿Estoy dando por hecho algo que realmente no sé?",
          "¿Estoy interpretando la situación de la peor manera posible?",
        ],
      },
      {
        t: "p",
        x: "A veces tenemos pensamientos tan automatizados que ni siquiera somos conscientes de ellos. Simplemente sentimos ansiedad, tristeza o inseguridad sin identificar qué estamos pensando en ese momento.",
      },
      {
        t: "h2",
        x: "¿Tenemos que sustituir los pensamientos negativos por pensamientos positivos?",
      },
      {
        t: "p",
        x: "No necesariamente. El objetivo de la terapia no es obligarnos a pensar que “todo irá bien” o repetir frases positivas cuando realmente no las sentimos. Se trata de desarrollar una forma de pensar más equilibrada y realista.",
      },
      { t: "quote", x: "“Seguro que voy a hacerlo mal.”" },
      {
        t: "p",
        x: "Ante un pensamiento así, podemos preguntarnos: “¿Qué pruebas tengo de que necesariamente vaya a salir mal? ¿Ha ocurrido otras veces? ¿Qué podría hacer si aparece alguna dificultad?”. De esta manera no estamos intentando convencernos de que todo será perfecto, sino ampliando nuestra perspectiva.",
      },
      { t: "h2", x: "Algunas estrategias que pueden ayudar" },
      {
        t: "ul",
        items: [
          "Escribir los pensamientos. Poner por escrito aquello que nos preocupa puede ayudarnos a observarlo con cierta distancia.",
          "Diferenciar hechos de interpretaciones. Que pensemos que alguien está enfadado con nosotros no significa necesariamente que sea así.",
          "Evitar generalizaciones. Un error no significa que “siempre” hagamos todo mal.",
          "Cuidar nuestro diálogo interno. Podemos preguntarnos si estamos siendo excesivamente duros con nosotros mismos.",
          "Centrarnos en aquello que podemos controlar. No podemos controlar todas las circunstancias, pero sí podemos trabajar nuestra respuesta ante ellas.",
        ],
      },
      { t: "h2", x: "¿Cuándo puede ser recomendable pedir ayuda?" },
      {
        t: "p",
        x: "Si los pensamientos negativos son constantes, interfieren en el sueño, afectan a nuestras relaciones, dificultan el trabajo o los estudios o generan un malestar que resulta difícil manejar, puede ser recomendable buscar apoyo profesional.",
      },
      {
        t: "p",
        x: "La terapia psicológica puede ayudar a comprender de dónde proceden estos patrones de pensamiento y a desarrollar nuevas herramientas para relacionarnos con ellos. En terapia se puede trabajar desde diferentes perspectivas y adaptar las estrategias a las necesidades de cada persona.",
      },
      {
        t: "p",
        x: "No se trata de dejar de tener pensamientos negativos, sino de conseguir que estos pensamientos no dirijan nuestra vida.",
      },
    ],
  },

  {
    slug: "que-hacer-ante-una-crisis-de-ansiedad",
    title: "Qué hacer ante una crisis de ansiedad",
    category: "Ansiedad",
    lead: "Por qué aparece una crisis de ansiedad, qué puede ayudar durante esos minutos y cuándo conviene consultar con un profesional.",
    date: null,
    related: ["/adultos/ansiedad-y-estres", "/adultos/gestion-emocional"],
    body: [
      {
        t: "p",
        x: "Una crisis de ansiedad puede aparecer de manera repentina y generar una sensación muy intensa de miedo, angustia o pérdida de control. En esos momentos pueden aparecer síntomas físicos como palpitaciones, temblores, mareo, sensación de falta de aire, presión en el pecho, sudoración o sensación de que algo malo está a punto de ocurrir. La intensidad de estas sensaciones puede hacer que la persona piense que está sucediendo algo grave.",
      },
      {
        t: "p",
        x: "Aunque una crisis de ansiedad puede ser muy desagradable, los síntomas suelen disminuir progresivamente.",
      },
      {
        t: "note",
        x: "Es importante recordar que síntomas físicos intensos o nuevos no deben atribuirse automáticamente a la ansiedad. Ante cualquier duda, especialmente si los síntomas son importantes o diferentes a los habituales, es recomendable buscar valoración médica.",
      },
      { t: "h2", x: "¿Por qué aparece una crisis de ansiedad?" },
      {
        t: "p",
        x: "La ansiedad es una respuesta de nuestro organismo ante situaciones que interpreta como amenazantes. El cuerpo se prepara para responder al peligro: aumenta la activación, cambia la respiración y podemos experimentar tensión muscular o aceleración del ritmo cardíaco. En una crisis, esta respuesta puede aparecer con una intensidad elevada, incluso cuando no existe un peligro inmediato.",
      },
      {
        t: "p",
        x: "Además, el miedo a las propias sensaciones puede aumentar todavía más la ansiedad. Por ejemplo: “Me late muy rápido el corazón → algo malo está ocurriendo → tengo miedo → aumenta mi ansiedad → mi corazón late todavía más rápido”. Este círculo puede hacer que la crisis se intensifique.",
      },
      { t: "h2", x: "¿Qué podemos hacer durante una crisis?" },
      {
        t: "ul",
        items: [
          "Buscar un lugar tranquilo. Si es posible, reducir los estímulos y sentarnos en una posición cómoda.",
          "Intentar respirar de forma pausada. No es recomendable realizar respiraciones exageradamente profundas o rápidas. Lo más útil suele ser intentar recuperar poco a poco una respiración natural y tranquila.",
          "Recordar que las sensaciones son temporales. Durante una crisis puede parecer que nunca van a terminar, pero normalmente la intensidad disminuye progresivamente.",
          "Centrar la atención en el entorno. Podemos observar aquello que vemos, escuchar los sonidos que nos rodean o prestar atención a las sensaciones corporales sin interpretarlas automáticamente como una amenaza.",
          "Evitar luchar desesperadamente contra cada sensación. El intento constante de eliminar inmediatamente el miedo puede aumentar nuestra atención sobre él.",
        ],
      },
      { t: "h2", x: "¿Qué ocurre después de una crisis?" },
      {
        t: "p",
        x: "Después de experimentar una crisis puede aparecer miedo a que vuelva a suceder. Algunas personas empiezan entonces a evitar determinados lugares o situaciones. Por ejemplo, alguien que ha tenido una crisis en un supermercado puede empezar a evitar ir solo/a al supermercado por miedo a volver a experimentarla.",
      },
      {
        t: "p",
        x: "Esta evitación puede proporcionar alivio a corto plazo, pero puede hacer que el miedo se mantenga a largo plazo. Por eso es importante comprender qué está ocurriendo y trabajar progresivamente sobre aquello que genera miedo.",
      },
      { t: "h2", x: "¿Cuándo pedir ayuda?" },
      { t: "p", x: "Puede ser recomendable consultar con un profesional si:" },
      {
        t: "ul",
        items: [
          "Las crisis se repiten.",
          "Existe miedo constante a que vuelvan a aparecer.",
          "Se empiezan a evitar lugares o actividades.",
          "La ansiedad interfiere en el trabajo, estudios o relaciones.",
          "Las preocupaciones ocupan gran parte del día.",
        ],
      },
      {
        t: "p",
        x: "La terapia psicológica puede ayudar a comprender los desencadenantes de la ansiedad y desarrollar herramientas para afrontarla de una manera diferente.",
      },
    ],
  },

  {
    slug: "como-mejorar-la-autoestima",
    title: "Cómo mejorar la autoestima",
    category: "Autoestima",
    lead: "La autoestima se construye con el tiempo, así que una autoestima baja no tiene por qué permanecer igual durante toda la vida.",
    date: null,
    related: ["/adultos/autoestima", "/adultos/dependencia-emocional"],
    body: [
      {
        t: "p",
        x: "La autoestima está relacionada con la manera en que nos percibimos, nos valoramos y nos relacionamos con nosotros mismos. No nacemos con una autoestima completamente definida. Se va construyendo a través de nuestras experiencias, relaciones, aprendizajes y la interpretación que hacemos de aquello que nos ocurre. Por eso, una autoestima baja no tiene por qué permanecer igual durante toda la vida.",
      },
      { t: "h2", x: "¿Cómo puede manifestarse una baja autoestima?" },
      {
        t: "p",
        x: "Cada persona puede experimentarlo de una manera diferente. Algunas señales pueden ser:",
      },
      {
        t: "ul",
        items: [
          "Compararse constantemente con los demás.",
          "Sentir que nunca se es suficientemente bueno/a.",
          "Dar demasiada importancia a los errores.",
          "Tener dificultad para aceptar los propios logros.",
          "Buscar constantemente aprobación.",
          "Tener miedo a equivocarse.",
          "Dificultad para poner límites.",
          "Sentirse inseguro/a al tomar decisiones.",
        ],
      },
      {
        t: "p",
        x: "En ocasiones, la persona puede parecer muy segura desde fuera y, sin embargo, mantener una visión muy negativa de sí misma.",
      },
      { t: "h2", x: "La importancia de nuestro diálogo interno" },
      {
        t: "p",
        x: "Uno de los aspectos que puede influir en la autoestima es la manera en que nos hablamos. Todos cometemos errores. Sin embargo, no es lo mismo pensar “He cometido un error y puedo aprender de él” que “Soy un desastre, nunca hago nada bien”.",
      },
      {
        t: "p",
        x: "El segundo pensamiento convierte un comportamiento concreto en una valoración global de la persona. Aprender a identificar este tipo de pensamientos puede ser un primer paso para construir una relación más saludable con nosotros mismos.",
      },
      { t: "h2", x: "Algunas formas de cuidar nuestra autoestima" },
      {
        t: "ul",
        items: [
          "Reconocer nuestros logros. No tienen que ser grandes. Aprender a valorar los pequeños avances también es importante.",
          "Aceptar nuestras limitaciones. Tener dificultades en determinadas áreas no significa que tengamos menos valor.",
          "Dejar espacio para el error. Equivocarse forma parte del aprendizaje.",
          "Evitar comparaciones constantes. Las redes sociales y nuestro entorno pueden hacernos comparar nuestra vida con una versión seleccionada de la vida de los demás.",
          "Aprender a poner límites. Decir “no” también forma parte del autocuidado.",
          "Cuidar nuestras necesidades. Descanso, relaciones, ocio y tiempo personal también son importantes.",
        ],
      },
      { t: "h2", x: "La autoestima no significa sentirse bien todo el tiempo" },
      {
        t: "p",
        x: "Tener una buena autoestima no significa pensar que somos perfectos o sentirnos seguros constantemente. Significa poder reconocer nuestras capacidades y dificultades sin que un error, una crítica o un fracaso definan completamente nuestra percepción de nosotros mismos.",
      },
      { t: "h2", x: "¿Cuándo puede ser útil trabajar la autoestima en terapia?" },
      {
        t: "p",
        x: "Si la inseguridad condiciona nuestras decisiones, relaciones, trabajo o estudios, o si somos constantemente críticos con nosotros mismos, la terapia puede ofrecer un espacio para comprender de dónde procede esa visión y trabajar en ella. El objetivo no es crear una imagen idealizada de nosotros mismos, sino desarrollar una percepción más realista, flexible y amable.",
      },
    ],
  },

  {
    slug: "como-ayudar-a-un-adolescente-con-ansiedad",
    title: "Cómo ayudar a un adolescente con ansiedad",
    category: "Familias",
    lead: "Qué señales conviene observar y por qué escuchar antes de intentar solucionar suele ayudar más que tranquilizar.",
    date: null,
    related: ["/infantil-adolescente/adolescencia", "/infantil-adolescente/miedos-y-ansiedad"],
    body: [
      {
        t: "p",
        x: "La adolescencia es una etapa de grandes cambios. El cuerpo cambia, aparecen nuevas responsabilidades, las relaciones sociales adquieren una importancia especial y comienza un proceso de construcción de la propia identidad. En este contexto pueden aparecer preocupaciones, inseguridades y momentos de ansiedad.",
      },
      {
        t: "p",
        x: "Para las familias no siempre resulta sencillo saber cómo actuar. A veces se intenta tranquilizar al adolescente diciéndole que “no tiene motivos para preocuparse”, pero esto puede hacer que sienta que sus emociones no están siendo comprendidas.",
      },
      { t: "h2", x: "¿Qué señales pueden indicar que algo está pasando?" },
      { t: "p", x: "Algunas señales pueden ser:" },
      {
        t: "ul",
        items: [
          "Preocupación excesiva.",
          "Irritabilidad.",
          "Cambios en el sueño.",
          "Dificultades para concentrarse.",
          "Descenso del rendimiento escolar.",
          "Evitación de determinadas situaciones.",
          "Aislamiento.",
          "Quejas físicas frecuentes.",
          "Necesidad constante de seguridad.",
          "Cambios importantes en su comportamiento habitual.",
        ],
      },
      {
        t: "p",
        x: "Una señal aislada no significa necesariamente que exista un problema de ansiedad. Lo importante es observar la intensidad, duración y repercusión que tiene en su vida cotidiana.",
      },
      { t: "h2", x: "Escuchar antes de intentar solucionar" },
      {
        t: "p",
        x: "Una de las mejores maneras de ayudar es crear un espacio donde el adolescente pueda hablar sin sentirse juzgado. Frases como “Entiendo que esto te esté preocupando” pueden resultar más útiles que “No tienes ningún motivo para estar así”. Aunque la segunda frase pretenda tranquilizar, puede hacer que el adolescente sienta que sus emociones no son válidas.",
      },
      { t: "h2", x: "Preguntar qué necesita" },
      {
        t: "p",
        x: "No siempre que un adolescente cuenta un problema está buscando una solución inmediata. A veces necesita ser escuchado. Otras veces necesita ayuda para encontrar una solución.",
      },
      {
        t: "quote",
        x: "“¿Quieres que te escuche o prefieres que intentemos buscar juntos una solución?”",
      },
      {
        t: "p",
        x: "Preguntárselo puede ayudar a que sienta que tiene cierta autonomía sobre el proceso.",
      },
      { t: "h2", x: "Evitar la sobreprotección" },
      {
        t: "p",
        x: "Cuando vemos que nuestro hijo tiene miedo, es normal querer evitarle cualquier situación que le genere malestar. Sin embargo, evitar constantemente aquello que produce ansiedad puede hacer que el miedo aumente con el tiempo. Por eso, cuando sea adecuado, puede ser más útil acompañarle progresivamente para que pueda afrontar esas situaciones y descubrir que dispone de recursos para manejarlas.",
      },
      { t: "h2", x: "¿Cuándo acudir a un profesional?" },
      {
        t: "p",
        x: "Si la ansiedad está interfiriendo significativamente en su vida, afecta al colegio, relaciones, descanso o actividades cotidianas, puede ser conveniente consultar con un profesional.",
      },
      {
        t: "p",
        x: "La terapia proporciona al adolescente un espacio propio donde hablar sobre aquello que le preocupa, aprender estrategias de gestión emocional y desarrollar recursos adaptados a su situación. También permite acompañar a la familia y ofrecer orientación para comprender mejor lo que está ocurriendo.",
      },
    ],
  },

  {
    slug: "cuando-acudir-a-terapia-de-pareja",
    title: "¿Cuándo acudir a terapia de pareja?",
    category: "Pareja",
    lead: "Buscar ayuda no significa que la relación esté destinada a terminar. A veces el problema no es el tema de la discusión, sino el patrón.",
    date: null,
    related: ["/pareja/problemas-de-comunicacion", "/pareja/conflictos-recurrentes"],
    body: [
      {
        t: "p",
        x: "Todas las parejas atraviesan dificultades. Tener discusiones o desacuerdos no significa necesariamente que la relación esté en crisis. Sin embargo, cuando determinados problemas se repiten constantemente, resulta difícil comunicarse o existe una sensación de distanciamiento, puede ser útil contar con un espacio profesional.",
      },
      { t: "h2", x: "Algunas situaciones frecuentes" },
      { t: "p", x: "La terapia de pareja puede ser útil ante situaciones como:" },
      {
        t: "ul",
        items: [
          "Problemas de comunicación.",
          "Conflictos recurrentes.",
          "Distanciamiento emocional.",
          "Celos e inseguridad.",
          "Pérdida de confianza.",
          "Infidelidades.",
          "Problemas de convivencia.",
          "Diferencias importantes respecto a proyectos de futuro.",
          "Crisis de pareja.",
          "Rupturas o separación.",
        ],
      },
      { t: "h2", x: "Cuando discutir se convierte en un patrón" },
      {
        t: "p",
        x: "Uno de los problemas más habituales no es necesariamente el tema concreto de una discusión, sino la forma en que la pareja afronta los conflictos. Puede existir un patrón en el que una persona reclama mayor atención mientras la otra se distancia. La primera insiste y la segunda se aleja todavía más. Con el tiempo, ambos pueden sentirse incomprendidos. La terapia permite identificar estos patrones y buscar nuevas formas de relacionarse.",
      },
      { t: "h2", x: "¿Qué se hace en terapia de pareja?" },
      {
        t: "p",
        x: "El objetivo no es determinar quién tiene razón. Se crea un espacio neutral donde ambos miembros puedan expresar sus necesidades, emociones y preocupaciones. Se pueden trabajar:",
      },
      {
        t: "ul",
        items: [
          "Comunicación.",
          "Escucha.",
          "Gestión de conflictos.",
          "Necesidades emocionales.",
          "Confianza.",
          "Límites.",
          "Expectativas.",
          "Formas de relacionarse.",
        ],
      },
      { t: "h2", x: "¿Hay que esperar a estar al límite?" },
      {
        t: "p",
        x: "No necesariamente. Algunas parejas acuden cuando el conflicto lleva mucho tiempo presente, pero también puede ser útil consultar cuando empiezan a detectar dificultades que no consiguen resolver por sí mismas.",
      },
      {
        t: "p",
        x: "Buscar ayuda no significa que la relación esté necesariamente destinada a terminar. El objetivo es comprender qué está ocurriendo y valorar qué necesita la pareja. En algunos casos, la terapia ayudará a reconstruir el vínculo. En otros, puede ayudar a tomar decisiones sobre la relación de una forma más consciente y respetuosa.",
      },
    ],
  },

  {
    slug: "como-afrontar-una-ruptura",
    title: "Cómo afrontar una ruptura",
    category: "Pareja",
    lead: "No existe una forma correcta de superar una ruptura ni un tiempo determinado para hacerlo.",
    date: null,
    related: ["/pareja/rupturas-o-separacion", "/adultos/duelo-y-perdidas"],
    body: [
      {
        t: "p",
        x: "Una ruptura sentimental puede suponer un cambio profundo en nuestra vida. No solo perdemos una relación, sino que también pueden cambiar nuestras rutinas, proyectos, relaciones sociales y expectativas de futuro. Por eso, es normal que aparezcan emociones intensas.",
      },
      { t: "h2", x: "El duelo después de una ruptura" },
      { t: "p", x: "Podemos experimentar:" },
      {
        t: "ul",
        items: [
          "Tristeza.",
          "Rabia.",
          "Culpa.",
          "Nostalgia.",
          "Miedo.",
          "Soledad.",
          "Incertidumbre.",
          "Dificultad para concentrarnos.",
          "Falta de motivación.",
        ],
      },
      {
        t: "p",
        x: "Estas emociones no aparecen necesariamente en un orden determinado. Podemos sentirnos relativamente bien durante unos días y volver a experimentar tristeza posteriormente. Esto no significa que estemos retrocediendo.",
      },
      { t: "h2", x: "No existe una forma correcta de superar una ruptura" },
      {
        t: "p",
        x: "Cada persona necesita un tiempo diferente. Intentar compararnos con alguien que “superó” su ruptura rápidamente puede aumentar nuestra frustración. Es importante permitirnos atravesar el proceso sin exigirnos estar bien inmediatamente.",
      },
      { t: "h2", x: "Cuidar nuestras rutinas" },
      {
        t: "p",
        x: "Durante una ruptura puede ser tentador aislarse o abandonar actividades habituales. Sin embargo, mantener determinadas rutinas puede proporcionar estabilidad:",
      },
      {
        t: "ul",
        items: [
          "Dormir adecuadamente.",
          "Mantener una alimentación regular.",
          "Hacer actividad física.",
          "Mantener contacto con personas de confianza.",
          "Recuperar actividades que disfrutábamos.",
          "Evitar el aislamiento.",
        ],
      },
      { t: "h2", x: "¿Debemos mantener el contacto con nuestra expareja?" },
      {
        t: "p",
        x: "No existe una respuesta universal. En algunas situaciones puede ser útil establecer cierta distancia para poder adaptarnos emocionalmente. En otras, especialmente cuando hay hijos en común, será necesario mantener contacto. Lo importante es establecer una relación que permita afrontar la nueva situación sin mantener dinámicas que dificulten el proceso.",
      },
      { t: "h2", x: "Evitar idealizar el pasado" },
      {
        t: "p",
        x: "Cuando echamos de menos a alguien, podemos recordar especialmente los momentos positivos y olvidar las dificultades que llevaron a la ruptura. Puede ser útil recordar la relación en su conjunto, no únicamente aquello que ahora echamos de menos.",
      },
      { t: "h2", x: "¿Cuándo pedir ayuda?" },
      {
        t: "p",
        x: "Si la ruptura genera un malestar intenso y prolongado, afecta significativamente al trabajo, descanso o relaciones, o sientes que no consigues avanzar, la terapia puede ofrecer un espacio para procesar lo ocurrido y adaptarte a la nueva etapa.",
      },
      {
        t: "p",
        x: "Pedir ayuda no significa que no puedas superar una ruptura por ti mismo/a. Significa que no tienes por qué atravesar el proceso solo/a.",
      },
    ],
  },

  {
    slug: "que-esperar-de-la-primera-sesion-de-psicologia",
    title: "Qué esperar de la primera sesión de psicología",
    category: "Primera sesión",
    lead: "No necesitas preparar un discurso ni contar toda tu historia. La primera sesión sirve, sobre todo, para empezar a conocernos.",
    date: null,
    related: ["/como-trabajamos", "/contacto"],
    body: [
      {
        t: "p",
        x: "Decidir comenzar terapia puede generar muchas dudas. Es habitual preguntarse: “¿Qué voy a tener que contar?”, “¿Y si no sé qué decir?”, “¿Me sentiré cómodo/a?”, “¿El psicólogo va a juzgarme?”. Todas estas dudas son normales, especialmente cuando es la primera vez que acudimos a terapia.",
      },
      { t: "h2", x: "El primer paso: conocernos" },
      {
        t: "p",
        x: "La primera sesión sirve, en primer lugar, para comenzar a conocernos y entender qué te ha llevado a buscar ayuda. Puedes explicar qué está ocurriendo, desde cuándo sucede y cómo está afectando a tu vida. El profesional realizará algunas preguntas para comprender mejor tu situación, pero no tienes que contar toda tu historia en la primera sesión.",
      },
      { t: "h2", x: "¿Tengo que hablar de cosas que me incomodan?" },
      {
        t: "p",
        x: "No tienes obligación de explicar algo para lo que todavía no estás preparado/a. La terapia es un proceso progresivo. A medida que se construye una relación de confianza, será posible profundizar en diferentes aspectos de tu historia. La relación terapéutica debe basarse en la escucha, el respeto y la ausencia de juicios.",
      },
      { t: "h2", x: "¿Qué objetivos tiene la terapia?" },
      {
        t: "p",
        x: "Durante las primeras sesiones se intenta comprender qué está ocurriendo y qué te gustaría conseguir. Los objetivos pueden ser diferentes para cada persona. Alguien puede acudir para aprender a gestionar la ansiedad. Otra persona puede querer mejorar su autoestima, afrontar una ruptura, trabajar una dificultad familiar o simplemente comprender mejor determinados patrones personales. Por eso, no existe un tratamiento idéntico para todas las personas.",
      },
      { t: "h2", x: "¿Qué ocurre después?" },
      {
        t: "p",
        x: "A partir de la información recogida, se pueden establecer conjuntamente los objetivos y decidir cómo trabajar. En función de las necesidades de cada persona pueden utilizarse diferentes técnicas y herramientas procedentes de distintos enfoques psicológicos. En el caso de Laura, el trabajo parte de una perspectiva integradora, combinando recursos de la terapia cognitivo-conductual, sistémica, humanista y psicodinámica.",
      },
      { t: "h2", x: "¿Con qué frecuencia tendré que acudir?" },
      {
        t: "p",
        x: "No existe una frecuencia universal. La periodicidad se establece conjuntamente teniendo en cuenta las necesidades de cada persona, sus objetivos y las circunstancias del proceso. También puede modificarse con el tiempo según la evolución de la terapia.",
      },
      { t: "h2", x: "¿Y si me pongo nervioso/a?" },
      {
        t: "p",
        x: "Es completamente normal. No necesitas saber cómo funciona una terapia ni preparar un discurso antes de acudir.",
      },
      {
        t: "quote",
        x: "“No sé muy bien por dónde empezar, pero últimamente no me encuentro bien.”",
      },
      {
        t: "p",
        x: "Puedes empezar simplemente así. A partir de ahí, el profesional te ayudará a ordenar lo que estás viviendo.",
      },
      { t: "h2", x: "Dar el primer paso" },
      {
        t: "p",
        x: "Pedir ayuda psicológica puede generar dudas, pero también puede ser el comienzo de un proceso de conocimiento y cambio. Si estás pensando en iniciar terapia y quieres saber si este espacio puede ser adecuado para ti, puedes contactar con Laura y resolver tus dudas antes de concertar una primera sesión.",
      },
    ],
  },
];
