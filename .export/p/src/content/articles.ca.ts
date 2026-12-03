import type { Article } from "./article-types";

/**
 * Blog / Recursos — versió catalana.
 * ------------------------------------------------------------------
 * Traducció fidel dels textos facilitats pel centre. Els `slug` i els
 * enllaços de `related` són els mateixos que en castellà perquè els
 * defineix l'arbre de rutes.
 *
 * TODO(REVISAR): validar aquesta traducció amb el centre abans de
 * publicar al domini definitiu.
 * ------------------------------------------------------------------
 */
export const articlesCa: Article[] = [
  {
    slug: "como-saber-si-tengo-ansiedad",
    title: "Com saber si tinc ansietat? Senyals a les quals parar atenció",
    listTitle: "Com saber si tinc ansietat?",
    category: "Ansietat",
    lead: "Quins símptomes pot produir l'ansietat, quan convé parar-hi atenció i en quin moment pot ajudar demanar suport professional.",
    date: null,
    related: ["/adultos/ansiedad-y-estres", "/adultos/gestion-emocional"],
    body: [
      {
        t: "p",
        x: "L'ansietat és una resposta natural que apareix davant situacions que percebem com amenaçants o preocupants. En determinats moments pot ser útil i ajudar-nos a preparar-nos per afrontar diferents situacions. Tanmateix, quan apareix amb massa freqüència, intensitat o sense un motiu aparent, pot començar a interferir en el nostre benestar i en la nostra vida quotidiana.",
      },
      { t: "h2", x: "Quins símptomes pot produir l'ansietat?" },
      {
        t: "p",
        x: "L'ansietat no es manifesta de la mateixa manera en totes les persones. Pot aparèixer a través de diferents símptomes físics, emocionals i cognitius. Alguns senyals freqüents poden ser:",
      },
      {
        t: "ul",
        items: [
          "Preocupació excessiva o dificultat per deixar de pensar en determinats problemes.",
          "Sensació de nerviosisme, inquietud o tensió constant.",
          "Dificultat per relaxar-se.",
          "Pensaments anticipatoris, imaginant que pot passar alguna cosa dolenta.",
          "Problemes per concentrar-se.",
          "Irritabilitat.",
          "Dificultats per agafar o mantenir el son.",
          "Palpitacions, tensió muscular, sensació de falta d'aire o molèsties gastrointestinals.",
        ],
      },
      {
        t: "p",
        x: "No és necessari presentar tots aquests símptomes per experimentar ansietat, i tenir-ne algun de manera puntual no significa necessàriament que hi hagi un trastorn d'ansietat.",
      },
      { t: "h2", x: "Quan m'hauria de preocupar?" },
      {
        t: "p",
        x: "Pot ser recomanable buscar ajuda professional quan l'ansietat es manté durant un període prolongat, apareix amb molta intensitat o comença a interferir en diferents àrees de la nostra vida. Per exemple, si comences a evitar determinades situacions, tens dificultats per treballar o estudiar, afecta les teves relacions, altera el teu descans o sents que les teves preocupacions ocupen bona part del teu dia.",
      },
      { t: "h2", x: "L'ansietat té solució?" },
      {
        t: "p",
        x: "L'ansietat es pot treballar en teràpia. El primer pas consisteix a comprendre què està passant i quins factors poden estar contribuint a mantenir el malestar. A partir d'aquí, es poden desenvolupar eines per gestionar les emocions, pensaments i situacions que generen ansietat. Cada persona és diferent, per això el procés terapèutic s'adapta a les seves necessitats i circumstàncies.",
      },
      { t: "h2", x: "Quan demanar ajuda psicològica?" },
      {
        t: "p",
        x: "No cal esperar que el malestar sigui molt intens per demanar ajuda. Si sents que l'ansietat està afectant el teu dia a dia o que et costa gestionar-la pel teu compte, parlar amb un professional pot ajudar-te a comprendre què està passant i a trobar noves eines.",
      },
    ],
  },

  {
    slug: "como-gestionar-los-pensamientos-negativos",
    title: "Com gestionar els pensaments negatius",
    category: "Gestió emocional",
    lead: "Aprendre a reconèixer els pensaments automàtics i desenvolupar una manera de pensar més equilibrada, sense obligar-se a pensar en positiu.",
    date: null,
    related: ["/adultos/gestion-emocional", "/adultos/autoestima"],
    body: [
      {
        t: "p",
        x: "Els pensaments formen part de la nostra vida quotidiana. Constantment interpretem què ens passa, anticipem situacions, recordem experiències i intentem donar sentit a allò que vivim. En determinats moments, especialment quan estem preocupats, estressats o travessant una etapa difícil, poden aparèixer pensaments negatius amb més freqüència.",
      },
      {
        t: "p",
        x: "Pensar de manera negativa de forma puntual és completament humà. Tanmateix, quan determinats pensaments es repeteixen constantment, resulten difícils de controlar o comencen a influir en la nostra manera de sentir i de comportar-nos, poden convertir-se en una font important de malestar.",
      },
      { t: "h2", x: "Què entenem per pensaments negatius?" },
      {
        t: "p",
        x: "Podem parlar de pensaments negatius quan la nostra interpretació d'una situació tendeix a centrar-se principalment en els seus aspectes desfavorables o anticipa resultats negatius. Alguns exemples habituals poden ser:",
      },
      {
        t: "ul",
        items: [
          "«No seré capaç de fer-ho.»",
          "«Segur que alguna cosa surt malament.»",
          "«Tot em passa a mi.»",
          "«Els altres són millors que jo.»",
          "«Si comet un error, serà un desastre.»",
          "«Mai no aconseguiré sentir-me bé.»",
          "«Segur que pensa malament de mi.»",
        ],
      },
      {
        t: "p",
        x: "Aquests pensaments poden aparèixer en diferents àmbits: feina, estudis, relacions, família o fins i tot en la manera com ens valorem a nosaltres mateixos. El problema no és tenir un pensament negatiu ocasionalment. L'important és observar quina freqüència té, quant malestar genera i fins a quin punt condiciona la nostra vida.",
      },
      { t: "h2", x: "Per què apareixen aquests pensaments?" },
      {
        t: "p",
        x: "El nostre cervell utilitza constantment la informació disponible per interpretar què passa i anticipar possibles problemes. Aquesta capacitat pot ser útil per preparar-nos davant determinades situacions, però també pot portar-nos a anticipar perills que encara no han passat.",
      },
      {
        t: "p",
        x: "Quan estem travessant períodes d'estrès, ansietat o inseguretat, és més probable que parem atenció a allò que pot sortir malament i que interpretem determinades situacions des d'una perspectiva més negativa. Per exemple, si una persona comet un petit error a la feina, pot pensar: «M'he equivocat, segurament pensen que no sóc competent». A partir d'aquest pensament pot aparèixer ansietat, inseguretat i por de tornar a equivocar-se.",
      },
      { t: "h2", x: "Aprendre a identificar els nostres pensaments" },
      {
        t: "p",
        x: "El primer pas per gestionar-los és aprendre a reconèixer-los. Pot ser útil preguntar-nos:",
      },
      {
        t: "ul",
        items: [
          "Què estic pensant exactament?",
          "En quines situacions apareix aquest pensament?",
          "Quina emoció em genera?",
          "Estic donant per fet alguna cosa que realment no sé?",
          "Estic interpretant la situació de la pitjor manera possible?",
        ],
      },
      {
        t: "p",
        x: "De vegades tenim pensaments tan automatitzats que ni tan sols en som conscients. Simplement sentim ansietat, tristesa o inseguretat sense identificar què estem pensant en aquell moment.",
      },
      {
        t: "h2",
        x: "Hem de substituir els pensaments negatius per pensaments positius?",
      },
      {
        t: "p",
        x: "No necessàriament. L'objectiu de la teràpia no és obligar-nos a pensar que «tot anirà bé» ni repetir frases positives quan realment no les sentim. Es tracta de desenvolupar una manera de pensar més equilibrada i realista.",
      },
      { t: "quote", x: "«Segur que ho faré malament.»" },
      {
        t: "p",
        x: "Davant d'un pensament així, podem preguntar-nos: «Quines proves tinc que necessàriament hagi de sortir malament? Ha passat altres vegades? Què podria fer si apareix alguna dificultat?». D'aquesta manera no estem intentant convèncer-nos que tot serà perfecte, sinó ampliant la nostra perspectiva.",
      },
      { t: "h2", x: "Algunes estratègies que poden ajudar" },
      {
        t: "ul",
        items: [
          "Escriure els pensaments. Posar per escrit allò que ens preocupa pot ajudar-nos a observar-ho amb certa distància.",
          "Diferenciar fets d'interpretacions. Que pensem que algú està enfadat amb nosaltres no vol dir necessàriament que sigui així.",
          "Evitar generalitzacions. Un error no significa que «sempre» ho fem tot malament.",
          "Cuidar el nostre diàleg intern. Podem preguntar-nos si estem sent excessivament durs amb nosaltres mateixos.",
          "Centrar-nos en allò que podem controlar. No podem controlar totes les circumstàncies, però sí que podem treballar la nostra resposta davant d'elles.",
        ],
      },
      { t: "h2", x: "Quan pot ser recomanable demanar ajuda?" },
      {
        t: "p",
        x: "Si els pensaments negatius són constants, interfereixen en el son, afecten les nostres relacions, dificulten la feina o els estudis o generen un malestar difícil de manejar, pot ser recomanable buscar suport professional.",
      },
      {
        t: "p",
        x: "La teràpia psicològica pot ajudar a comprendre d'on procedeixen aquests patrons de pensament i a desenvolupar noves eines per relacionar-nos-hi. En teràpia es pot treballar des de diferents perspectives i adaptar les estratègies a les necessitats de cada persona.",
      },
      {
        t: "p",
        x: "No es tracta de deixar de tenir pensaments negatius, sinó d'aconseguir que aquests pensaments no dirigeixin la nostra vida.",
      },
    ],
  },

  {
    slug: "que-hacer-ante-una-crisis-de-ansiedad",
    title: "Què fer davant d'una crisi d'ansietat",
    category: "Ansietat",
    lead: "Per què apareix una crisi d'ansietat, què pot ajudar durant aquells minuts i quan convé consultar amb un professional.",
    date: null,
    related: ["/adultos/ansiedad-y-estres", "/adultos/gestion-emocional"],
    body: [
      {
        t: "p",
        x: "Una crisi d'ansietat pot aparèixer de manera repentina i generar una sensació molt intensa de por, angoixa o pèrdua de control. En aquells moments poden aparèixer símptomes físics com palpitacions, tremolors, mareig, sensació de falta d'aire, pressió al pit, sudoració o sensació que alguna cosa dolenta està a punt de passar. La intensitat d'aquestes sensacions pot fer que la persona pensi que està passant alguna cosa greu.",
      },
      {
        t: "p",
        x: "Tot i que una crisi d'ansietat pot ser molt desagradable, els símptomes solen disminuir progressivament.",
      },
      {
        t: "note",
        x: "És important recordar que els símptomes físics intensos o nous no s'han d'atribuir automàticament a l'ansietat. Davant de qualsevol dubte, especialment si els símptomes són importants o diferents dels habituals, és recomanable buscar valoració mèdica.",
      },
      { t: "h2", x: "Per què apareix una crisi d'ansietat?" },
      {
        t: "p",
        x: "L'ansietat és una resposta del nostre organisme davant situacions que interpreta com amenaçants. El cos es prepara per respondre al perill: augmenta l'activació, canvia la respiració i podem experimentar tensió muscular o acceleració del ritme cardíac. En una crisi, aquesta resposta pot aparèixer amb una intensitat elevada, fins i tot quan no hi ha un perill immediat.",
      },
      {
        t: "p",
        x: "A més, la por de les pròpies sensacions pot augmentar encara més l'ansietat. Per exemple: «Em batega molt ràpid el cor → està passant alguna cosa dolenta → tinc por → augmenta la meva ansietat → el meu cor batega encara més ràpid». Aquest cercle pot fer que la crisi s'intensifiqui.",
      },
      { t: "h2", x: "Què podem fer durant una crisi?" },
      {
        t: "ul",
        items: [
          "Buscar un lloc tranquil. Si és possible, reduir els estímuls i asseure'ns en una posició còmoda.",
          "Intentar respirar de manera pausada. No és recomanable fer respiracions exageradament profundes o ràpides. El més útil sol ser intentar recuperar poc a poc una respiració natural i tranquil·la.",
          "Recordar que les sensacions són temporals. Durant una crisi pot semblar que mai no acabaran, però normalment la intensitat disminueix progressivament.",
          "Centrar l'atenció en l'entorn. Podem observar allò que veiem, escoltar els sons que ens envolten o parar atenció a les sensacions corporals sense interpretar-les automàticament com una amenaça.",
          "Evitar lluitar desesperadament contra cada sensació. L'intent constant d'eliminar immediatament la por pot augmentar la nostra atenció sobre ella.",
        ],
      },
      { t: "h2", x: "Què passa després d'una crisi?" },
      {
        t: "p",
        x: "Després d'experimentar una crisi pot aparèixer por que torni a passar. Algunes persones comencen aleshores a evitar determinats llocs o situacions. Per exemple, algú que ha tingut una crisi en un supermercat pot començar a evitar anar-hi sol/a per por de tornar a experimentar-la.",
      },
      {
        t: "p",
        x: "Aquesta evitació pot proporcionar alleujament a curt termini, però pot fer que la por es mantingui a llarg termini. Per això és important comprendre què està passant i treballar progressivament sobre allò que genera por.",
      },
      { t: "h2", x: "Quan demanar ajuda?" },
      { t: "p", x: "Pot ser recomanable consultar amb un professional si:" },
      {
        t: "ul",
        items: [
          "Les crisis es repeteixen.",
          "Hi ha por constant que tornin a aparèixer.",
          "Es comencen a evitar llocs o activitats.",
          "L'ansietat interfereix en la feina, els estudis o les relacions.",
          "Les preocupacions ocupen bona part del dia.",
        ],
      },
      {
        t: "p",
        x: "La teràpia psicològica pot ajudar a comprendre els desencadenants de l'ansietat i a desenvolupar eines per afrontar-la d'una manera diferent.",
      },
    ],
  },

  {
    slug: "como-mejorar-la-autoestima",
    title: "Com millorar l'autoestima",
    category: "Autoestima",
    lead: "L'autoestima es construeix amb el temps, així que una autoestima baixa no ha de romandre igual durant tota la vida.",
    date: null,
    related: ["/adultos/autoestima", "/adultos/dependencia-emocional"],
    body: [
      {
        t: "p",
        x: "L'autoestima està relacionada amb la manera com ens percebem, ens valorem i ens relacionem amb nosaltres mateixos. No naixem amb una autoestima completament definida. Es va construint a través de les nostres experiències, relacions, aprenentatges i la interpretació que fem d'allò que ens passa. Per això, una autoestima baixa no ha de romandre igual durant tota la vida.",
      },
      { t: "h2", x: "Com es pot manifestar una autoestima baixa?" },
      {
        t: "p",
        x: "Cada persona pot experimentar-ho d'una manera diferent. Alguns senyals poden ser:",
      },
      {
        t: "ul",
        items: [
          "Comparar-se constantment amb els altres.",
          "Sentir que mai no s'és prou bo/na.",
          "Donar massa importància als errors.",
          "Tenir dificultat per acceptar els propis assoliments.",
          "Buscar constantment aprovació.",
          "Tenir por d'equivocar-se.",
          "Dificultat per posar límits.",
          "Sentir-se insegur/a a l'hora de prendre decisions.",
        ],
      },
      {
        t: "p",
        x: "De vegades, la persona pot semblar molt segura des de fora i, tanmateix, mantenir una visió molt negativa de si mateixa.",
      },
      { t: "h2", x: "La importància del nostre diàleg intern" },
      {
        t: "p",
        x: "Un dels aspectes que pot influir en l'autoestima és la manera com ens parlem. Tots cometem errors. Tanmateix, no és el mateix pensar «He comès un error i puc aprendre'n» que «Sóc un desastre, mai no faig res bé».",
      },
      {
        t: "p",
        x: "El segon pensament converteix un comportament concret en una valoració global de la persona. Aprendre a identificar aquest tipus de pensaments pot ser un primer pas per construir una relació més saludable amb nosaltres mateixos.",
      },
      { t: "h2", x: "Algunes maneres de cuidar la nostra autoestima" },
      {
        t: "ul",
        items: [
          "Reconèixer els nostres assoliments. No han de ser grans. Aprendre a valorar els petits avenços també és important.",
          "Acceptar les nostres limitacions. Tenir dificultats en determinades àrees no vol dir que tinguem menys valor.",
          "Deixar espai per a l'error. Equivocar-se forma part de l'aprenentatge.",
          "Evitar comparacions constants. Les xarxes socials i el nostre entorn poden fer-nos comparar la nostra vida amb una versió seleccionada de la vida dels altres.",
          "Aprendre a posar límits. Dir «no» també forma part de l'autocura.",
          "Cuidar les nostres necessitats. Descans, relacions, lleure i temps personal també són importants.",
        ],
      },
      { t: "h2", x: "L'autoestima no vol dir sentir-se bé tot el temps" },
      {
        t: "p",
        x: "Tenir una bona autoestima no vol dir pensar que som perfectes ni sentir-nos segurs constantment. Vol dir poder reconèixer les nostres capacitats i dificultats sense que un error, una crítica o un fracàs defineixin completament la nostra percepció de nosaltres mateixos.",
      },
      { t: "h2", x: "Quan pot ser útil treballar l'autoestima en teràpia?" },
      {
        t: "p",
        x: "Si la inseguretat condiciona les nostres decisions, relacions, feina o estudis, o si som constantment crítics amb nosaltres mateixos, la teràpia pot oferir un espai per comprendre d'on prové aquesta visió i treballar-hi. L'objectiu no és crear una imatge idealitzada de nosaltres mateixos, sinó desenvolupar una percepció més realista, flexible i amable.",
      },
    ],
  },

  {
    slug: "como-ayudar-a-un-adolescente-con-ansiedad",
    title: "Com ajudar un adolescent amb ansietat",
    category: "Famílies",
    lead: "Quins senyals convé observar i per què escoltar abans d'intentar solucionar sol ajudar més que tranquil·litzar.",
    date: null,
    related: ["/infantil-adolescente/adolescencia", "/infantil-adolescente/miedos-y-ansiedad"],
    body: [
      {
        t: "p",
        x: "L'adolescència és una etapa de grans canvis. El cos canvia, apareixen noves responsabilitats, les relacions socials adquireixen una importància especial i comença un procés de construcció de la pròpia identitat. En aquest context poden aparèixer preocupacions, inseguretats i moments d'ansietat.",
      },
      {
        t: "p",
        x: "Per a les famílies no sempre és senzill saber com actuar. De vegades s'intenta tranquil·litzar l'adolescent dient-li que «no té motius per preocupar-se», però això pot fer que senti que les seves emocions no estan sent compreses.",
      },
      { t: "h2", x: "Quins senyals poden indicar que està passant alguna cosa?" },
      { t: "p", x: "Alguns senyals poden ser:" },
      {
        t: "ul",
        items: [
          "Preocupació excessiva.",
          "Irritabilitat.",
          "Canvis en el son.",
          "Dificultats per concentrar-se.",
          "Descens del rendiment escolar.",
          "Evitació de determinades situacions.",
          "Aïllament.",
          "Queixes físiques freqüents.",
          "Necessitat constant de seguretat.",
          "Canvis importants en el seu comportament habitual.",
        ],
      },
      {
        t: "p",
        x: "Un senyal aïllat no vol dir necessàriament que hi hagi un problema d'ansietat. L'important és observar la intensitat, la durada i la repercussió que té en la seva vida quotidiana.",
      },
      { t: "h2", x: "Escoltar abans d'intentar solucionar" },
      {
        t: "p",
        x: "Una de les millors maneres d'ajudar és crear un espai on l'adolescent pugui parlar sense sentir-se jutjat. Frases com «Entenc que això t'estigui preocupant» poden resultar més útils que «No tens cap motiu per estar així». Tot i que la segona frase pretengui tranquil·litzar, pot fer que l'adolescent senti que les seves emocions no són vàlides.",
      },
      { t: "h2", x: "Preguntar què necessita" },
      {
        t: "p",
        x: "No sempre que un adolescent explica un problema està buscant una solució immediata. De vegades necessita ser escoltat. Altres vegades necessita ajuda per trobar una solució.",
      },
      {
        t: "quote",
        x: "«Vols que t'escolti o prefereixes que intentem buscar junts una solució?»",
      },
      {
        t: "p",
        x: "Preguntar-ho pot ajudar que senti que té certa autonomia sobre el procés.",
      },
      { t: "h2", x: "Evitar la sobreprotecció" },
      {
        t: "p",
        x: "Quan veiem que el nostre fill té por, és normal voler evitar-li qualsevol situació que li generi malestar. Tanmateix, evitar constantment allò que produeix ansietat pot fer que la por augmenti amb el temps. Per això, quan sigui adequat, pot ser més útil acompanyar-lo progressivament perquè pugui afrontar aquestes situacions i descobrir que disposa de recursos per manejar-les.",
      },
      { t: "h2", x: "Quan acudir a un professional?" },
      {
        t: "p",
        x: "Si l'ansietat està interferint significativament en la seva vida, afecta l'escola, les relacions, el descans o les activitats quotidianes, pot ser convenient consultar amb un professional.",
      },
      {
        t: "p",
        x: "La teràpia proporciona a l'adolescent un espai propi on parlar d'allò que li preocupa, aprendre estratègies de gestió emocional i desenvolupar recursos adaptats a la seva situació. També permet acompanyar la família i oferir orientació per comprendre millor què està passant.",
      },
    ],
  },

  {
    slug: "cuando-acudir-a-terapia-de-pareja",
    title: "Quan acudir a teràpia de parella?",
    category: "Parella",
    lead: "Buscar ajuda no vol dir que la relació estigui destinada a acabar. De vegades el problema no és el tema de la discussió, sinó el patró.",
    date: null,
    related: ["/pareja/problemas-de-comunicacion", "/pareja/conflictos-recurrentes"],
    body: [
      {
        t: "p",
        x: "Totes les parelles travessen dificultats. Tenir discussions o desacords no vol dir necessàriament que la relació estigui en crisi. Tanmateix, quan determinats problemes es repeteixen constantment, resulta difícil comunicar-se o hi ha una sensació de distanciament, pot ser útil comptar amb un espai professional.",
      },
      { t: "h2", x: "Algunes situacions freqüents" },
      { t: "p", x: "La teràpia de parella pot ser útil davant situacions com:" },
      {
        t: "ul",
        items: [
          "Problemes de comunicació.",
          "Conflictes recurrents.",
          "Distanciament emocional.",
          "Gelosia i inseguretat.",
          "Pèrdua de confiança.",
          "Infidelitats.",
          "Problemes de convivència.",
          "Diferències importants respecte a projectes de futur.",
          "Crisi de parella.",
          "Ruptures o separació.",
        ],
      },
      { t: "h2", x: "Quan discutir es converteix en un patró" },
      {
        t: "p",
        x: "Un dels problemes més habituals no és necessàriament el tema concret d'una discussió, sinó la manera com la parella afronta els conflictes. Pot existir un patró en què una persona reclama més atenció mentre l'altra es distancia. La primera insisteix i la segona s'allunya encara més. Amb el temps, tots dos poden sentir-se incompresos. La teràpia permet identificar aquests patrons i buscar noves maneres de relacionar-se.",
      },
      { t: "h2", x: "Què es fa en teràpia de parella?" },
      {
        t: "p",
        x: "L'objectiu no és determinar qui té raó. Es crea un espai neutral on tots dos membres puguin expressar les seves necessitats, emocions i preocupacions. Es poden treballar:",
      },
      {
        t: "ul",
        items: [
          "Comunicació.",
          "Escolta.",
          "Gestió de conflictes.",
          "Necessitats emocionals.",
          "Confiança.",
          "Límits.",
          "Expectatives.",
          "Maneres de relacionar-se.",
        ],
      },
      { t: "h2", x: "Cal esperar a estar al límit?" },
      {
        t: "p",
        x: "No necessàriament. Algunes parelles hi acudeixen quan el conflicte fa molt temps que hi és, però també pot ser útil consultar quan comencen a detectar dificultats que no aconsegueixen resoldre per si mateixes.",
      },
      {
        t: "p",
        x: "Buscar ajuda no vol dir que la relació estigui necessàriament destinada a acabar. L'objectiu és comprendre què està passant i valorar què necessita la parella. En alguns casos, la teràpia ajudarà a reconstruir el vincle. En altres, pot ajudar a prendre decisions sobre la relació d'una manera més conscient i respectuosa.",
      },
    ],
  },

  {
    slug: "como-afrontar-una-ruptura",
    title: "Com afrontar una ruptura",
    category: "Parella",
    lead: "No existeix una manera correcta de superar una ruptura ni un temps determinat per fer-ho.",
    date: null,
    related: ["/pareja/rupturas-o-separacion", "/adultos/duelo-y-perdidas"],
    body: [
      {
        t: "p",
        x: "Una ruptura sentimental pot suposar un canvi profund en la nostra vida. No només perdem una relació, sinó que també poden canviar les nostres rutines, projectes, relacions socials i expectatives de futur. Per això, és normal que apareguin emocions intenses.",
      },
      { t: "h2", x: "El dol després d'una ruptura" },
      { t: "p", x: "Podem experimentar:" },
      {
        t: "ul",
        items: [
          "Tristesa.",
          "Ràbia.",
          "Culpa.",
          "Nostàlgia.",
          "Por.",
          "Solitud.",
          "Incertesa.",
          "Dificultat per concentrar-nos.",
          "Manca de motivació.",
        ],
      },
      {
        t: "p",
        x: "Aquestes emocions no apareixen necessàriament en un ordre determinat. Podem sentir-nos relativament bé durant uns dies i tornar a experimentar tristesa posteriorment. Això no vol dir que estiguem retrocedint.",
      },
      { t: "h2", x: "No existeix una manera correcta de superar una ruptura" },
      {
        t: "p",
        x: "Cada persona necessita un temps diferent. Intentar comparar-nos amb algú que va «superar» la seva ruptura ràpidament pot augmentar la nostra frustració. És important permetre'ns travessar el procés sense exigir-nos estar bé immediatament.",
      },
      { t: "h2", x: "Cuidar les nostres rutines" },
      {
        t: "p",
        x: "Durant una ruptura pot ser temptador aïllar-se o abandonar activitats habituals. Tanmateix, mantenir determinades rutines pot proporcionar estabilitat:",
      },
      {
        t: "ul",
        items: [
          "Dormir adequadament.",
          "Mantenir una alimentació regular.",
          "Fer activitat física.",
          "Mantenir contacte amb persones de confiança.",
          "Recuperar activitats que gaudíem.",
          "Evitar l'aïllament.",
        ],
      },
      { t: "h2", x: "Hem de mantenir el contacte amb la nostra exparella?" },
      {
        t: "p",
        x: "No existeix una resposta universal. En algunes situacions pot ser útil establir certa distància per poder adaptar-nos emocionalment. En altres, especialment quan hi ha fills en comú, serà necessari mantenir contacte. L'important és establir una relació que permeti afrontar la nova situació sense mantenir dinàmiques que dificultin el procés.",
      },
      { t: "h2", x: "Evitar idealitzar el passat" },
      {
        t: "p",
        x: "Quan trobem a faltar algú, podem recordar especialment els moments positius i oblidar les dificultats que van portar a la ruptura. Pot ser útil recordar la relació en el seu conjunt, no únicament allò que ara trobem a faltar.",
      },
      { t: "h2", x: "Quan demanar ajuda?" },
      {
        t: "p",
        x: "Si la ruptura genera un malestar intens i prolongat, afecta significativament la feina, el descans o les relacions, o sents que no aconsegueixes avançar, la teràpia pot oferir un espai per processar el que ha passat i adaptar-te a la nova etapa.",
      },
      {
        t: "p",
        x: "Demanar ajuda no vol dir que no puguis superar una ruptura pel teu compte. Vol dir que no has de travessar el procés sol/a.",
      },
    ],
  },

  {
    slug: "que-esperar-de-la-primera-sesion-de-psicologia",
    title: "Què esperar de la primera sessió de psicologia",
    category: "Primera sessió",
    lead: "No necessites preparar un discurs ni explicar tota la teva història. La primera sessió serveix, sobretot, per començar a conèixer-nos.",
    date: null,
    related: ["/como-trabajamos", "/contacto"],
    body: [
      {
        t: "p",
        x: "Decidir començar teràpia pot generar molts dubtes. És habitual preguntar-se: «Què hauré d'explicar?», «I si no sé què dir?», «Em sentiré còmode/a?», «El psicòleg em jutjarà?». Tots aquests dubtes són normals, especialment quan és la primera vegada que acudim a teràpia.",
      },
      { t: "h2", x: "El primer pas: conèixer-nos" },
      {
        t: "p",
        x: "La primera sessió serveix, en primer lloc, per començar a conèixer-nos i entendre què t'ha portat a buscar ajuda. Pots explicar què està passant, des de quan passa i com està afectant la teva vida. El professional farà algunes preguntes per comprendre millor la teva situació, però no has d'explicar tota la teva història en la primera sessió.",
      },
      { t: "h2", x: "He de parlar de coses que m'incomoden?" },
      {
        t: "p",
        x: "No tens obligació d'explicar alguna cosa per a la qual encara no estàs preparat/da. La teràpia és un procés progressiu. A mesura que es construeix una relació de confiança, serà possible aprofundir en diferents aspectes de la teva història. La relació terapèutica s'ha de basar en l'escolta, el respecte i l'absència de judicis.",
      },
      { t: "h2", x: "Quins objectius té la teràpia?" },
      {
        t: "p",
        x: "Durant les primeres sessions s'intenta comprendre què està passant i què t'agradaria aconseguir. Els objectius poden ser diferents per a cada persona. Algú pot acudir-hi per aprendre a gestionar l'ansietat. Una altra persona pot voler millorar la seva autoestima, afrontar una ruptura, treballar una dificultat familiar o simplement comprendre millor determinats patrons personals. Per això, no existeix un tractament idèntic per a totes les persones.",
      },
      { t: "h2", x: "Què passa després?" },
      {
        t: "p",
        x: "A partir de la informació recollida, es poden establir conjuntament els objectius i decidir com treballar. En funció de les necessitats de cada persona es poden utilitzar diferents tècniques i eines procedents de distints enfocaments psicològics. En el cas de la Laura, el treball parteix d'una perspectiva integradora, combinant recursos de la teràpia cognitivoconductual, sistèmica, humanista i psicodinàmica.",
      },
      { t: "h2", x: "Amb quina freqüència hauré de venir?" },
      {
        t: "p",
        x: "No existeix una freqüència universal. La periodicitat s'estableix conjuntament tenint en compte les necessitats de cada persona, els seus objectius i les circumstàncies del procés. També es pot modificar amb el temps segons l'evolució de la teràpia.",
      },
      { t: "h2", x: "I si em poso nerviós/osa?" },
      {
        t: "p",
        x: "És completament normal. No necessites saber com funciona una teràpia ni preparar un discurs abans de venir.",
      },
      {
        t: "quote",
        x: "«No sé ben bé per on començar, però últimament no em trobo bé.»",
      },
      {
        t: "p",
        x: "Pots començar simplement així. A partir d'aquí, el professional t'ajudarà a ordenar allò que estàs vivint.",
      },
      { t: "h2", x: "Fer el primer pas" },
      {
        t: "p",
        x: "Demanar ajuda psicològica pot generar dubtes, però també pot ser el començament d'un procés de coneixement i canvi. Si estàs pensant a iniciar teràpia i vols saber si aquest espai pot ser adequat per a tu, pots contactar amb la Laura i resoldre els teus dubtes abans de concertar una primera sessió.",
      },
    ],
  },
];
