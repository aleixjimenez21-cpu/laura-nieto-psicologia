import type { Metadata } from "next";
import { faqHome } from "@/content/faq";
import { routes } from "@/content/navigation";
import { Areas } from "@/components/sections/Areas";
import { Closing } from "@/components/sections/Closing";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Laura } from "@/components/sections/Laura";
import { Manifesto } from "@/components/sections/Manifesto";
import { Modalities } from "@/components/sections/Modalities";
import { Pause } from "@/components/sections/Pause";
import { Resources } from "@/components/sections/Resources";
import { Selector } from "@/components/sections/Selector";
import { Steps } from "@/components/sections/Steps";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  absUrl,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  faqNode,
  graph,
  organizationNode,
  pageMeta,
} from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: routes.home }),
  // En la portada el título va completo, sin la plantilla del layout.
  title: { absolute: DEFAULT_TITLE },
};

/**
 * Home.
 * ------------------------------------------------------------------
 * El recorrido está construido en actos que alternan luz y oscuro:
 *
 *   I   Hero .................. luz   · el plano de apertura
 *   II  Pausa ................. OSCURO · un silencio, a pantalla completa
 *   III Selector / Áreas ...... luz   · reconocerse y explorar
 *   IV  Manifiesto ............ OSCURO · cómo se entiende la terapia
 *   V   Laura / Pasos / etc. .. luz   · quién, cómo y dónde
 *   VI  Cierre ................ OSCURO · la petición de cita, sin prisa
 *
 * El orden importa: cada corte a oscuro funciona como respiración
 * antes de volver a pedir atención.
 * ------------------------------------------------------------------
 */
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationNode(),
          faqNode(faqHome),
          {
            "@type": "WebSite",
            name: DEFAULT_TITLE,
            url: absUrl(routes.home),
            inLanguage: "es",
          },
        )}
      />

      <Hero />
      <Pause />
      <Selector />
      <Areas />
      <Manifesto />
      <Laura />
      <Steps />
      <Modalities />
      <Resources />
      <Faq />
      <Closing />
    </>
  );
}
