import type { Block } from "./article-types";
import { pick } from "./locale";
import { placeholders, site } from "./site";

/**
 * Páginas legales.
 * ------------------------------------------------------------------
 * ATENCIÓN. Esto NO es asesoramiento jurídico: es un borrador técnico,
 * redactado con la estructura que piden la LSSI y el RGPD, para que un
 * profesional lo revise y lo complete. Un centro de psicología trata
 * datos de salud —categoría especial, art. 9 RGPD— y eso sube bastante
 * el listón respecto a una web normal.
 *
 * Lo que falta y bloquea la publicación está en `site.legal` y sale
 * entre corchetes: razón social, NIF, colegio profesional, número de
 * colegiada y proveedor de alojamiento. Mientras haya corchetes, las
 * tres páginas siguen en `noindex`.
 *
 * Lo que sí es exacto, porque describe cómo está hecha la web y lo he
 * comprobado: no hay cookies, no hay analítica, las tipografías están
 * autoalojadas, el formulario no guarda nada y lo único externo es el
 * mapa, que no carga sin permiso.
 * ------------------------------------------------------------------
 */
export type LegalDoc = { title: string; updated: string | null; body: Block[] };

const address = site.contact.address ?? placeholders.address;
const location = [site.contact.postalCode, site.contact.city, site.contact.region]
  .filter(Boolean)
  .join(" · ");
const email = site.contact.email ?? placeholders.email;
const phone = site.contact.phone ?? placeholders.phone;
const entity = site.legal.entity ?? placeholders.entity;
const taxId = site.legal.taxId ?? placeholders.taxId;
const college = site.legal.college ?? placeholders.college;
const host = site.legal.host ?? placeholders.host;
const collegiate = site.professional.collegiateNumber ?? placeholders.collegiate;

/* ------------------------------------------------------------------ */
/* Aviso legal                                                         */
/* ------------------------------------------------------------------ */

const avisoEs: LegalDoc = {
  title: "Aviso legal",
  updated: null,
  body: [
    { t: "h2", x: "Titular del sitio web" },
    {
      t: "p",
      x: "En cumplimiento del artículo 10 de la Ley 34/2002 de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de los datos identificativos del titular de este sitio web:",
    },
    {
      t: "ul",
      items: [
        "Titular: " + entity,
        "NIF: " + taxId,
        "Nombre comercial: " + site.brand,
        "Domicilio: " + address + ", " + location,
        "Correo electrónico: " + email,
        "Teléfono: " + phone,
      ],
    },
    { t: "h2", x: "Datos profesionales" },
    {
      t: "p",
      x: "La actividad sanitaria de este centro la desarrolla " + site.professional.name + ", " + site.professional.role + ", colegiada número " + collegiate + " en el " + college + ". La profesión está regulada en España y se ejerce conforme a la Ley 44/2003 de ordenación de las profesiones sanitarias y al código deontológico del colegio correspondiente.",
    },
    { t: "h2", x: "Objeto" },
    {
      t: "p",
      x: "Este sitio web tiene una finalidad informativa: dar a conocer los servicios del centro y facilitar el contacto con las personas interesadas. No presta asistencia psicológica a través de la web ni sustituye en ningún caso a una consulta profesional.",
    },
    {
      t: "note",
      x: "La información publicada, incluidos los artículos del blog, es de carácter general y divulgativo. No constituye diagnóstico, tratamiento ni consejo clínico individualizado. Si estás atravesando una urgencia médica o psicológica, llama al 112. Si necesitas hablar con alguien ante una conducta suicida, tienes el 024, gratuito y disponible las 24 horas.",
    },
    { t: "h2", x: "Condiciones de uso" },
    {
      t: "p",
      x: "El acceso a este sitio es libre y gratuito, y supone aceptar estas condiciones. La persona usuaria se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas, ni para dañar el sitio, sus sistemas o los derechos de terceros.",
    },
    { t: "h2", x: "Propiedad intelectual e industrial" },
    {
      t: "p",
      x: "Los textos, fotografías, logotipo, diseño y código de este sitio pertenecen a su titular o se usan con autorización, y están protegidos por la normativa de propiedad intelectual e industrial. Se permite enlazar a sus páginas y citarlas indicando la fuente. No se autoriza su reproducción total o parcial con fines comerciales sin permiso previo y por escrito.",
    },
    { t: "h2", x: "Responsabilidad" },
    {
      t: "p",
      x: "Se procura que la información esté actualizada y sea correcta, pero no se garantiza que esté libre de errores ni que el servicio sea ininterrumpido. El titular no se hace responsable del uso que se haga de los contenidos ni de los daños derivados de fallos técnicos ajenos a su control.",
    },
    { t: "h2", x: "Enlaces a otros sitios" },
    {
      t: "p",
      x: "Este sitio puede enlazar a páginas de terceros. Esos enlaces se ofrecen únicamente como referencia; el titular no controla sus contenidos ni responde de ellos.",
    },
    { t: "h2", x: "Protección de datos" },
    {
      t: "p",
      x: "El tratamiento de datos personales se describe en la política de privacidad, que forma parte de este aviso legal.",
    },
    { t: "h2", x: "Legislación aplicable y jurisdicción" },
    {
      t: "p",
      x: "Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio de la persona usuaria cuando esta tenga la condición de consumidora.",
    },
  ],
};

const avisoCa: LegalDoc = {
  title: "Avís legal",
  updated: null,
  body: [
    { t: "h2", x: "Titular del lloc web" },
    {
      t: "p",
      x: "En compliment de l'article 10 de la Llei 34/2002 de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), s'informa de les dades identificatives del titular d'aquest lloc web:",
    },
    {
      t: "ul",
      items: [
        "Titular: " + entity,
        "NIF: " + taxId,
        "Nom comercial: " + site.brand,
        "Domicili: " + address + ", " + location,
        "Correu electrònic: " + email,
        "Telèfon: " + phone,
      ],
    },
    { t: "h2", x: "Dades professionals" },
    {
      t: "p",
      x: "L'activitat sanitària d'aquest centre la desenvolupa " + site.professional.name + ", " + site.professional.role + ", col·legiada número " + collegiate + " al " + college + ". La professió està regulada a Espanya i s'exerceix d'acord amb la Llei 44/2003 d'ordenació de les professions sanitàries i amb el codi deontològic del col·legi corresponent.",
    },
    { t: "h2", x: "Objecte" },
    {
      t: "p",
      x: "Aquest lloc web té una finalitat informativa: donar a conèixer els serveis del centre i facilitar el contacte amb les persones interessades. No presta assistència psicològica a través del web ni substitueix en cap cas una consulta professional.",
    },
    {
      t: "note",
      x: "La informació publicada, inclosos els articles del blog, és de caràcter general i divulgatiu. No constitueix diagnòstic, tractament ni consell clínic individualitzat. Si estàs travessant una urgència mèdica o psicològica, truca al 112. Si necessites parlar amb algú davant d'una conducta suïcida, tens el 024, gratuït i disponible les 24 hores.",
    },
    { t: "h2", x: "Condicions d'ús" },
    {
      t: "p",
      x: "L'accés a aquest lloc és lliure i gratuït, i suposa acceptar aquestes condicions. La persona usuària es compromet a fer un ús adequat dels continguts i a no emprar-los per a activitats il·lícites, ni per danyar el lloc, els seus sistemes o els drets de tercers.",
    },
    { t: "h2", x: "Propietat intel·lectual i industrial" },
    {
      t: "p",
      x: "Els textos, fotografies, logotip, disseny i codi d'aquest lloc pertanyen al seu titular o s'utilitzen amb autorització, i estan protegits per la normativa de propietat intel·lectual i industrial. Es permet enllaçar a les seves pàgines i citar-les indicant-ne la font. No se n'autoritza la reproducció total o parcial amb finalitats comercials sense permís previ i per escrit.",
    },
    { t: "h2", x: "Responsabilitat" },
    {
      t: "p",
      x: "Es procura que la informació estigui actualitzada i sigui correcta, però no es garanteix que estigui lliure d'errors ni que el servei sigui ininterromput. El titular no es fa responsable de l'ús que es faci dels continguts ni dels danys derivats de errors tècnics aliens al seu control.",
    },
    { t: "h2", x: "Enllaços a altres llocs" },
    {
      t: "p",
      x: "Aquest lloc pot enllaçar a pàgines de tercers. Aquests enllaços s'ofereixen únicament com a referència; el titular no en controla els continguts ni en respon.",
    },
    { t: "h2", x: "Protecció de dades" },
    {
      t: "p",
      x: "El tractament de dades personals es descriu a la política de privacitat, que forma part d'aquest avís legal.",
    },
    { t: "h2", x: "Legislació aplicable i jurisdicció" },
    {
      t: "p",
      x: "Aquestes condicions es regeixen per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals del domicili de la persona usuària quan aquesta tingui la condició de consumidora.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Política de privacidad                                              */
/* ------------------------------------------------------------------ */

const privacidadEs: LegalDoc = {
  title: "Política de privacidad",
  updated: null,
  body: [
    {
      t: "p",
      x: "Esta política explica qué datos personales se tratan, para qué y con qué derechos cuentas. Está redactada conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).",
    },
    { t: "h2", x: "Responsable del tratamiento" },
    {
      t: "ul",
      items: [
        "Responsable: " + entity + " (NIF " + taxId + ")",
        "Dirección: " + address + ", " + location,
        "Correo electrónico: " + email,
        "Teléfono: " + phone,
      ],
    },
    { t: "h2", x: "Qué datos se tratan" },
    {
      t: "p",
      x: "Depende de cómo contactes y de si llegas a iniciar un proceso terapéutico:",
    },
    {
      t: "ul",
      items: [
        "Si escribes a través del formulario de la web: el nombre, el teléfono o correo que facilites, el motivo de consulta que elijas y el mensaje que redactes. Importante: este formulario no envía nada a ningún servidor; abre WhatsApp con el mensaje ya escrito, y eres tú quien decide enviarlo.",
        "Si escribes por WhatsApp, llamas por teléfono o envías un correo: los datos de contacto propios de ese canal y lo que decidas contar.",
        "Si inicias un proceso terapéutico: los datos identificativos y de contacto necesarios para la gestión asistencial y administrativa, y los datos de salud que se recojan en la historia clínica.",
      ],
    },
    {
      t: "note",
      x: "Los datos de salud son categoría especial (art. 9 RGPD) y reciben protección reforzada. Te pedimos que no incluyas información clínica detallada en el primer contacto por WhatsApp, correo o teléfono: basta con una idea general. Lo que necesite detalle se trata en consulta, en un entorno adecuado.",
    },
    { t: "h2", x: "Para qué se tratan y con qué base legal" },
    {
      t: "ul",
      items: [
        "Atender tu solicitud de cita o tu consulta: base legal, tu consentimiento y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b RGPD).",
        "Prestar la asistencia psicológica y llevar la historia clínica: base legal, la ejecución del contrato de servicios y, para los datos de salud, la finalidad de asistencia sanitaria por profesional sujeto a secreto (art. 6.1.b y art. 9.2.h RGPD, en relación con la Ley 41/2002).",
        "Cumplir obligaciones legales, contables y fiscales: base legal, el cumplimiento de una obligación legal (art. 6.1.c RGPD).",
      ],
    },
    {
      t: "p",
      x: "No se elaboran perfiles ni se toman decisiones automatizadas. No se envían comunicaciones comerciales.",
    },
    { t: "h2", x: "Cuánto tiempo se conservan" },
    {
      t: "ul",
      items: [
        "Las consultas que no derivan en una cita: el tiempo necesario para responderte y, después, se eliminan.",
        "La historia clínica: un mínimo de cinco años desde el alta de cada proceso asistencial, conforme al artículo 17 de la Ley 41/2002.",
        "La documentación contable y fiscal: los plazos que marcan la normativa mercantil y tributaria.",
      ],
    },
    { t: "h2", x: "A quién se comunican" },
    {
      t: "p",
      x: "No se ceden datos a terceros, salvo obligación legal. Sí intervienen proveedores que actúan como encargados del tratamiento, con contrato firmado conforme al artículo 28 del RGPD:",
    },
    {
      t: "ul",
      items: [
        "La empresa que aloja este sitio web: " + host + ".",
        "El proveedor de correo electrónico y el de telefonía.",
        "WhatsApp (Meta Platforms Ireland Ltd.), si eliges ese canal para contactar. Al usarlo, tus datos se tratan además conforme a las condiciones de ese servicio, que no dependen de este centro.",
        "Si en el futuro se habilita una herramienta de reserva de citas online, se identificará aquí antes de ponerla en marcha.",
      ],
    },
    { t: "h2", x: "Transferencias internacionales" },
    {
      t: "p",
      x: "Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. Cuando ocurre, la transferencia se ampara en las garantías previstas en el capítulo V del RGPD, como las decisiones de adecuación de la Comisión Europea o las cláusulas contractuales tipo.",
    },
    { t: "h2", x: "Tus derechos" },
    {
      t: "p",
      x: "Puedes ejercer en cualquier momento los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar el consentimiento que hubieras dado, sin que ello afecte a la licitud del tratamiento previo.",
    },
    {
      t: "p",
      x: "Para ejercerlos, escribe a " + email + " indicando qué derecho quieres ejercer y adjuntando una copia de un documento que acredite tu identidad. Si consideras que tus derechos no se han atendido debidamente, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
    },
    { t: "h2", x: "Personas menores de edad" },
    {
      t: "p",
      x: "La atención a menores requiere el consentimiento de quienes ostenten la patria potestad o tutela, salvo en los supuestos legalmente previstos. Para el uso de esta web, los menores de catorce años necesitan igualmente ese consentimiento, conforme al artículo 7 de la LOPDGDD.",
    },
    { t: "h2", x: "Secreto profesional" },
    {
      t: "p",
      x: "Con independencia de la normativa de protección de datos, todo lo tratado en consulta está amparado por el secreto profesional al que está sujeta la psicóloga, con los límites que establecen la ley y el código deontológico.",
    },
    { t: "h2", x: "Seguridad" },
    {
      t: "p",
      x: "Se aplican medidas técnicas y organizativas apropiadas al riesgo, teniendo en cuenta que se tratan datos de salud. Esta web se sirve íntegramente por conexión cifrada (HTTPS) y no almacena datos personales en el navegador.",
    },
  ],
};

const privacidadCa: LegalDoc = {
  title: "Política de privacitat",
  updated: null,
  body: [
    {
      t: "p",
      x: "Aquesta política explica quines dades personals es tracten, per a què i amb quins drets comptes. Està redactada d'acord amb el Reglament (UE) 2016/679 (RGPD) i amb la Llei Orgànica 3/2018 (LOPDGDD).",
    },
    { t: "h2", x: "Responsable del tractament" },
    {
      t: "ul",
      items: [
        "Responsable: " + entity + " (NIF " + taxId + ")",
        "Adreça: " + address + ", " + location,
        "Correu electrònic: " + email,
        "Telèfon: " + phone,
      ],
    },
    { t: "h2", x: "Quines dades es tracten" },
    { t: "p", x: "Depèn de com contactis i de si arribes a iniciar un procés terapèutic:" },
    {
      t: "ul",
      items: [
        "Si escrius a través del formulari del web: el nom, el telèfon o correu que facilitis, el motiu de consulta que triïs i el missatge que redactis. Important: aquest formulari no envia res a cap servidor; obre WhatsApp amb el missatge ja escrit, i ets tu qui decideix enviar-lo.",
        "Si escrius per WhatsApp, truques per telèfon o envies un correu: les dades de contacte pròpies d'aquell canal i allò que decideixis explicar.",
        "Si inicies un procés terapèutic: les dades identificatives i de contacte necessàries per a la gestió assistencial i administrativa, i les dades de salut que es recullin a la història clínica.",
      ],
    },
    {
      t: "note",
      x: "Les dades de salut són categoria especial (art. 9 RGPD) i reben protecció reforçada. Et demanem que no incloguis informació clínica detallada en el primer contacte per WhatsApp, correu o telèfon: n'hi ha prou amb una idea general. Allò que necessiti detall es tracta a consulta, en un entorn adequat.",
    },
    { t: "h2", x: "Per a què es tracten i amb quina base legal" },
    {
      t: "ul",
      items: [
        "Atendre la teva sol·licitud de cita o la teva consulta: base legal, el teu consentiment i l'aplicació de mesures precontractuals a petició teva (art. 6.1.a i 6.1.b RGPD).",
        "Prestar l'assistència psicològica i portar la història clínica: base legal, l'execució del contracte de serveis i, per a les dades de salut, la finalitat d'assistència sanitària per professional subjecte a secret (art. 6.1.b i art. 9.2.h RGPD, en relació amb la Llei 41/2002).",
        "Complir obligacions legals, comptables i fiscals: base legal, el compliment d'una obligació legal (art. 6.1.c RGPD).",
      ],
    },
    {
      t: "p",
      x: "No s'elaboren perfils ni es prenen decisions automatitzades. No s'envien comunicacions comercials.",
    },
    { t: "h2", x: "Quant de temps es conserven" },
    {
      t: "ul",
      items: [
        "Les consultes que no deriven en una cita: el temps necessari per respondre't i, després, s'eliminen.",
        "La història clínica: un mínim de cinc anys des de l'alta de cada procés assistencial, d'acord amb l'article 17 de la Llei 41/2002.",
        "La documentació comptable i fiscal: els terminis que marquen la normativa mercantil i tributària.",
      ],
    },
    { t: "h2", x: "A qui es comuniquen" },
    {
      t: "p",
      x: "No es cedeixen dades a tercers, llevat d'obligació legal. Sí que hi intervenen proveïdors que actuen com a encarregats del tractament, amb contracte signat d'acord amb l'article 28 del RGPD:",
    },
    {
      t: "ul",
      items: [
        "L'empresa que allotja aquest lloc web: " + host + ".",
        "El proveïdor de correu electrònic i el de telefonia.",
        "WhatsApp (Meta Platforms Ireland Ltd.), si tries aquell canal per contactar. En fer-lo servir, les teves dades es tracten a més d'acord amb les condicions d'aquell servei, que no depenen d'aquest centre.",
        "Si en el futur s'habilita una eina de reserva de cites en línia, s'identificarà aquí abans de posar-la en marxa.",
      ],
    },
    { t: "h2", x: "Transferències internacionals" },
    {
      t: "p",
      x: "Alguns d'aquests proveïdors poden tractar dades fora de l'Espai Econòmic Europeu. Quan passa, la transferència s'empara en les garanties previstes al capítol V del RGPD, com ara les decisions d'adequació de la Comissió Europea o les clàusules contractuals tipus.",
    },
    { t: "h2", x: "Els teus drets" },
    {
      t: "p",
      x: "Pots exercir en qualsevol moment els drets d'accés, rectificació, supressió, oposició, limitació del tractament i portabilitat, així com retirar el consentiment que haguessis donat, sense que això afecti la licitud del tractament previ.",
    },
    {
      t: "p",
      x: "Per exercir-los, escriu a " + email + " indicant quin dret vols exercir i adjuntant una còpia d'un document que acrediti la teva identitat. Si consideres que els teus drets no s'han atès degudament, pots reclamar davant l'Agència Espanyola de Protecció de Dades (www.aepd.es).",
    },
    { t: "h2", x: "Persones menors d'edat" },
    {
      t: "p",
      x: "L'atenció a menors requereix el consentiment de qui tingui la pàtria potestat o tutela, llevat dels supòsits legalment previstos. Per a l'ús d'aquest web, els menors de catorze anys necessiten igualment aquest consentiment, d'acord amb l'article 7 de la LOPDGDD.",
    },
    { t: "h2", x: "Secret professional" },
    {
      t: "p",
      x: "Amb independència de la normativa de protecció de dades, tot allò tractat a consulta està emparat pel secret professional al qual està subjecta la psicòloga, amb els límits que estableixen la llei i el codi deontològic.",
    },
    { t: "h2", x: "Seguretat" },
    {
      t: "p",
      x: "S'apliquen mesures tècniques i organitzatives apropiades al risc, tenint en compte que es tracten dades de salut. Aquest web se serveix íntegrament per connexió xifrada (HTTPS) i no emmagatzema dades personals al navegador.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Política de cookies                                                 */
/* ------------------------------------------------------------------ */

const cookiesEs: LegalDoc = {
  title: "Política de cookies",
  updated: null,
  body: [
    { t: "h2", x: "Esta web no usa cookies" },
    {
      t: "p",
      x: "Ni propias ni de terceros. No hay herramientas de analítica, ni píxeles de redes sociales, ni publicidad. Las tipografías están alojadas en el propio servidor, de modo que al cargar una página no se contacta con ningún servicio externo.",
    },
    {
      t: "p",
      x: "Por eso no verás un aviso pidiéndote que aceptes cookies: no hay nada que aceptar. El artículo 22.2 de la LSSI solo exige consentimiento para almacenar información en tu equipo cuando no es estrictamente necesaria, y aquí no se almacena ninguna.",
    },
    { t: "h2", x: "Qué se guarda en tu navegador" },
    {
      t: "p",
      x: "Una sola cosa, y solo si tomas una decisión: tu respuesta al aviso sobre el mapa. Se guarda en el almacenamiento local del navegador (localStorage), no en una cookie, nunca se envía a ningún servidor y sirve únicamente para no volver a preguntarte lo mismo en cada visita. Puedes borrarla desde los ajustes de tu navegador o con el botón que hay al final de esta página.",
    },
    { t: "h2", x: "Contenido externo: el mapa" },
    {
      t: "p",
      x: "La página de contacto puede mostrar un mapa de Google Maps. Es lo único de esta web que procede de un tercero, y no se carga solo: primero ves un recuadro con la dirección y un botón.",
    },
    {
      t: "p",
      x: "El motivo es que, al incrustar el mapa, Google recibe tu dirección IP y datos técnicos de tu navegador. En la web de un centro de psicología, el simple hecho de visitarla puede revelar información sensible sobre ti, así que esa conexión no se establece sin que tú lo pidas. Google trata esos datos conforme a su propia política de privacidad, ajena a este centro.",
    },
    {
      t: "p",
      x: "Si prefieres no cargarlo, el enlace «Cómo llegar» abre Google Maps en una pestaña aparte, con lo que la decisión sigue siendo tuya.",
    },
    { t: "h2", x: "Cambiar tu decisión" },
    {
      t: "p",
      x: "Puedes cambiarla cuando quieras, sin consecuencias: rechazar no limita ninguna función de la web.",
    },
  ],
};

const cookiesCa: LegalDoc = {
  title: "Política de galetes",
  updated: null,
  body: [
    { t: "h2", x: "Aquest web no fa servir galetes" },
    {
      t: "p",
      x: "Ni pròpies ni de tercers. No hi ha eines d'analítica, ni píxels de xarxes socials, ni publicitat. Les tipografies estan allotjades al mateix servidor, de manera que en carregar una pàgina no es contacta amb cap servei extern.",
    },
    {
      t: "p",
      x: "Per això no veuràs un avís demanant-te que acceptis galetes: no hi ha res a acceptar. L'article 22.2 de la LSSI només exigeix consentiment per emmagatzemar informació al teu equip quan no és estrictament necessària, i aquí no se n'emmagatzema cap.",
    },
    { t: "h2", x: "Què es desa al teu navegador" },
    {
      t: "p",
      x: "Una sola cosa, i només si prens una decisió: la teva resposta a l'avís sobre el mapa. Es desa a l'emmagatzematge local del navegador (localStorage), no en una galeta, no s'envia mai a cap servidor i serveix únicament per no tornar-te a preguntar el mateix a cada visita. La pots esborrar des de la configuració del navegador o amb el botó que hi ha al final d'aquesta pàgina.",
    },
    { t: "h2", x: "Contingut extern: el mapa" },
    {
      t: "p",
      x: "La pàgina de contacte pot mostrar un mapa de Google Maps. És l'única cosa d'aquest web que prové d'un tercer, i no es carrega sola: primer veus un requadre amb l'adreça i un botó.",
    },
    {
      t: "p",
      x: "El motiu és que, en incrustar el mapa, Google rep la teva adreça IP i dades tècniques del teu navegador. Al web d'un centre de psicologia, el simple fet de visitar-lo pot revelar informació sensible sobre tu, així que aquella connexió no s'estableix sense que tu ho demanis. Google tracta aquestes dades d'acord amb la seva pròpia política de privacitat, aliena a aquest centre.",
    },
    {
      t: "p",
      x: "Si prefereixes no carregar-lo, l'enllaç «Com arribar-hi» obre Google Maps en una pestanya a part, amb la qual cosa la decisió continua sent teva.",
    },
    { t: "h2", x: "Canviar la teva decisió" },
    {
      t: "p",
      x: "La pots canviar quan vulguis, sense conseqüències: rebutjar no limita cap funció del web.",
    },
  ],
};

export const avisoLegal = pick(avisoEs, avisoCa);
export const privacidad = pick(privacidadEs, privacidadCa);
export const cookies = pick(cookiesEs, cookiesCa);

/** ¿Quedan datos por rellenar? Si sí, las páginas siguen en noindex. */
export const legalIncomplete =
  !site.legal.entity ||
  !site.legal.taxId ||
  !site.legal.college ||
  !site.legal.host ||
  !site.professional.collegiateNumber;
