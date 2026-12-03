import type { Metadata } from "next";
import { avisoLegal, legalIncomplete } from "@/content/legal";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";
import { LegalPageView } from "@/components/pages/LegalPageView";

// `noindex` mientras el documento sea provisional: ver legalIncomplete
// en src/content/legal.ts. Al completar los datos, quitarlo aquí y en
// el disallow de src/app/robots.ts.
export const metadata: Metadata = pageMeta({
  title: ui.pages.legal.notice,
  description: ui.pages.legal.description,
  path: "/aviso-legal",
  noindex: legalIncomplete,
});

export default function Page() {
  return <LegalPageView doc={avisoLegal} current={routes.avisoLegal} />;
}
