/**
 * Datos del centro.
 * ------------------------------------------------------------------
 * TODO(DATOS REALES): todo valor `null` es un dato pendiente. Mientras
 * sea null, la web muestra el placeholder entre corchetes marcado con
 * el atributo `data-pending`. Al rellenarlo aquí se actualiza a la vez
 * en header, footer, FAQ, contacto, CTAs y datos estructurados.
 * ------------------------------------------------------------------
 */
import { asset } from "@/lib/asset";
import { pick } from "./locale";

export const site = {
  /** Nombre comercial del centro. */
  brand: "JN Alcover",
  brandDescriptor: pick("Psicología", "Psicologia"),
  /** Logotipo. Para sustituirlo, deja el archivo en /public y cambia la ruta. */
  logo: { src: asset("/images/logo-jn-alcover.png"), width: 320, height: 265 },
  professional: {
    name: "Laura Nieto Presa",
    role: pick("Psicóloga General Sanitaria", "Psicòloga General Sanitària"),
    /** TODO: número de colegiada. */
    collegiateNumber: "33304" as string | null,
  },
  /**
   * Dominio de producción. Se puede sobrescribir con
   * NEXT_PUBLIC_SITE_URL para previsualizaciones (Netlify lo hace en
   * las deploy previews). De aquí salen las URL canónicas, el sitemap,
   * los hreflang y los datos estructurados, así que si está mal, está
   * mal en todas partes a la vez.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jnalcover.com",
  contact: {
    /** Dato confirmado por el centro. */
    phone: "614 43 10 72" as string | null,
    /** El mismo número, en formato internacional sin "+", para wa.me. */
    whatsapp: "34614431072" as string | null,
    /** Dato confirmado por el centro. */
    email: "Jnalcover.psico@gmail.com" as string | null,
    /** Dirección de la consulta presencial. */
    address: "Carrer Doctor Pere Güell, 3" as string | null,
    /** TODO(REVISAR): confirmar el código postal con el centro. */
    postalCode: "43460" as string | null,
    city: "Alcover",
    region: "Tarragona",
    /** Ciudad o zona, para textos cortos y SEO local. */
    locationShort: "Alcover, Tarragona" as string | null,
    /**
     * Horario de atención, para mostrar en pantalla. Dato confirmado
     * por el centro. Una línea por tramo: en una web de servicios, el
     * horario se consulta de un vistazo y una línea corrida obliga a
     * releerla entera para encontrar el día de hoy.
     */
    schedule: [
      pick("Lunes: 16:00 – 20:00", "Dilluns: 16.00 – 20.00"),
      pick("Martes a viernes: 9:00 – 13:00 y 16:00 – 20:00", "De dimarts a divendres: 9.00 – 13.00 i 16.00 – 20.00"),
      pick("Sábado: 9:00 – 13:00", "Dissabte: 9.00 – 13.00"),
    ] as string[] | null,
    /**
     * El mismo horario en el formato de schema.org, para los datos
     * estructurados: es lo que lee Google para la ficha del negocio.
     */
    openingHours: [
      "Mo 16:00-20:00",
      "Tu-Fr 09:00-13:00",
      "Tu-Fr 16:00-20:00",
      "Sa 09:00-13:00",
    ] as string[] | null,
    /** Ficha del centro en Google Maps, facilitada por el cliente. */
    mapsUrl: "https://maps.app.goo.gl/qia5ta1q5UMnht6j9" as string | null,
    /** Usuario de Instagram, sin la arroba. null si no hay cuenta. */
    instagram: "jnalcover" as string | null,
  },
  /**
   * Identificación legal, obligatoria en el aviso legal (art. 10 LSSI).
   * TODO(DATOS REALES): sin esto, las páginas legales no se pueden dar
   * por buenas ni quitar del `noindex`.
   */
  legal: {
    /** Nombre fiscal: la sociedad, o el nombre completo si es autónoma. */
    entity: null as string | null,
    /** NIF o CIF. */
    taxId: null as string | null,
    /** Domicilio fiscal si es distinto del de la consulta. */
    fiscalAddress: null as string | null,
    /** Colegio profesional en el que está colegiada. */
    college: null as string | null,
    /** Empresa que aloja la web, con su país. */
    host: null as string | null,
  },

  session: {
    /** Dato confirmado por el centro. */
    durationMinutes: 50,
  },
} as const;

export const placeholders = {
  phone: pick("[TELÉFONO]", "[TELÈFON]"),
  whatsapp: "[WHATSAPP]",
  email: "[EMAIL]",
  address: pick("[DIRECCIÓN]", "[ADREÇA]"),
  location: pick("[UBICACIÓN PENDIENTE]", "[UBICACIÓ PENDENT]"),
  collegiate: pick("[PENDIENTE]", "[PENDENT]"),
  schedule: pick("[HORARIO]", "[HORARI]"),
  date: pick("[FECHA]", "[DATA]"),
  entity: pick("[RAZÓN SOCIAL]", "[RAÓ SOCIAL]"),
  taxId: pick("[NIF]", "[NIF]"),
  college: pick("[COLEGIO PROFESIONAL]", "[COL·LEGI PROFESSIONAL]"),
  host: pick("[PROVEEDOR DE ALOJAMIENTO]", "[PROVEÏDOR D'ALLOTJAMENT]"),
} as const;

/** Enlaces de contacto solo si el dato real existe. */
// El `tel:` va en formato internacional: así funciona igual si quien
// llama está fuera de España o tiene el móvil con otra tarjeta.
export const telHref = site.contact.whatsapp
  ? "tel:+" + site.contact.whatsapp
  : site.contact.phone
    ? "tel:" + site.contact.phone.replace(/\s/g, "")
    : null;
export const waHref = site.contact.whatsapp ? "https://wa.me/" + site.contact.whatsapp : null;
export const mailHref = site.contact.email ? "mailto:" + site.contact.email : null;
export const instagramHref = site.contact.instagram
  ? "https://www.instagram.com/" + site.contact.instagram
  : null;
export const instagramHandle = site.contact.instagram ? "@" + site.contact.instagram : null;
