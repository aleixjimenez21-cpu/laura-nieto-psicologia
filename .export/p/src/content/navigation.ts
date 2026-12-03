import { areas } from "./areas";
import { pick } from "./locale";

/**
 * Mapa de rutas del sitio. Fuente única para nav, footer y sitemap.
 *
 * TODO(SEO): los slugs son los mismos en ambos idiomas porque los define
 * el árbol de carpetas de `src/app`. Si más adelante se quieren slugs en
 * catalán (/ca/serveis en vez de /ca/servicios) habría que duplicar las
 * rutas con `generateStaticParams`. El `hreflang` y el idioma del
 * contenido ya están resueltos, que es lo que pesa en indexación.
 */
export const routes = {
  home: "/",
  servicios: "/servicios",
  adultos: "/adultos",
  infantil: "/infantil-adolescente",
  pareja: "/pareja",
  online: "/terapia-online",
  equipo: "/equipo",
  comoTrabajamos: "/como-trabajamos",
  preguntas: "/preguntas-frecuentes",
  blog: "/blog",
  contacto: "/contacto",
  avisoLegal: "/aviso-legal",
  privacidad: "/privacidad",
  cookies: "/cookies",
} as const;

export const mainNav = [
  { label: pick("Servicios", "Serveis"), href: routes.servicios },
  { label: pick("El centro", "El centre"), href: routes.equipo },
  { label: pick("Cómo trabajamos", "Com treballem"), href: routes.comoTrabajamos },
  { label: "Blog", href: routes.blog },
] as const;

/** Enlaces secundarios: solo en footer y menú móvil, no en la nav principal. */
export const secondaryNav = [
  { label: pick("Preguntas frecuentes", "Preguntes freqüents"), href: routes.preguntas },
  { label: pick("Pedir cita", "Demanar cita"), href: routes.contacto },
] as const;

/** Áreas para el footer y el menú móvil, derivadas del contenido. */
export const areaNav = areas.map((a) => ({ label: a.title, href: a.href }));

export const legalNav = [
  { label: pick("Aviso legal", "Avís legal"), href: routes.avisoLegal },
  { label: pick("Política de privacidad", "Política de privacitat"), href: routes.privacidad },
  { label: pick("Política de cookies", "Política de galetes"), href: routes.cookies },
] as const;

export const appointmentHref = routes.contacto;
export const questionHref = routes.contacto + "?motivo=duda";
/** Enlace al formulario con el motivo de consulta preseleccionado. */
export const appointmentFor = (motivo: string) =>
  routes.contacto + "?motivo=" + encodeURIComponent(motivo);
