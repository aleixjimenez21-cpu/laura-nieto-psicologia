import type { Metadata } from "next";
import { areaById } from "@/content/areas";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { AreaPageView } from "@/components/pages/AreaPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, LOCAL_SUFFIX, pageMeta, serviceNode } from "@/lib/seo";

const area = areaById("infantil");

export const metadata: Metadata = pageMeta({
  title: area.title + LOCAL_SUFFIX,
  description: area.metaDescription,
  path: area.href,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: area.title, description: area.metaDescription, path: area.href }),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.footerServices, path: routes.servicios },
            { name: area.title, path: area.href },
          ]),
        )}
      />
      <AreaPageView area={area} />
    </>
  );
}
