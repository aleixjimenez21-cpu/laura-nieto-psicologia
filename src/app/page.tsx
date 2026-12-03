import type { Metadata } from "next";
import { faqHome } from "@/content/faq";
import { routes } from "@/content/navigation";
import { homeChapters } from "@/content/chapters";
import { Areas } from "@/components/sections/Areas";
import { Closing } from "@/components/sections/Closing";
import { Faq } from "@/components/sections/Faq";
import { Reviews } from "@/components/sections/Reviews";
import { Hero } from "@/components/sections/Hero";
import { Laura } from "@/components/sections/Laura";
import { Manifesto } from "@/components/sections/Manifesto";
import { Modalities } from "@/components/sections/Modalities";
import { Pause } from "@/components/sections/Pause";
import { Resources } from "@/components/sections/Resources";
import { Selector } from "@/components/sections/Selector";
import { Steps } from "@/components/sections/Steps";
import { Chapter } from "@/components/layout/Chapter";
import { ChapterRail } from "@/components/layout/ChapterRail";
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
 *
 * El color también marca el ritmo, no solo el orden. Los dos actos
 * oscuros NO son del mismo color: la pausa y el cierre van en el azul
 * marino del logotipo, y el manifiesto —el único momento en que el
 * centro habla de sí mismo— va en vino. Dentro del tramo en luz, cada
 * bloque cambia de superficie (papel, piedra, azul muy claro) para que
 * quince pantallas seguidas no se lean como una sola.
 *
 * Cada acto va envuelto en <Chapter>, y el índice lateral
 * (ChapterRail) recibe la misma lista: `src/content/chapters.ts`. Para
 * añadir o reordenar un acto se toca esa lista y el envoltorio de aquí;
 * el índice se actualiza solo.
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

      <ChapterRail chapters={homeChapters} />

      <Chapter id="acto-apertura">
        <Hero />
      </Chapter>

      <Chapter id="acto-pausa">
        <Pause />
      </Chapter>

      <Chapter id="acto-reconocerse">
        <Selector />
        <Areas />
      </Chapter>

      <Chapter id="acto-manifiesto">
        <Manifesto />
      </Chapter>

      <Chapter id="acto-centro">
        <Laura />
        <Steps />
        <Modalities />
        <Reviews />
        <Faq />
        <Resources />
      </Chapter>

      <Chapter id="acto-cierre">
        <Closing />
      </Chapter>
    </>
  );
}
