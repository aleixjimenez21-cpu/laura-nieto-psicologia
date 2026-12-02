import type { Metadata } from "next";
import { ui } from "@/content/ui";
import { pageMeta } from "@/lib/seo";
import { PageStub } from "@/components/layout/PageStub";

// TODO(PÁGINA): diseñar y desarrollar con el design system de la Home.
export const metadata: Metadata = pageMeta({
  title: ui.pages.legal.cookies,
  description: ui.pages.legal.description,
  path: "/cookies",
  noindex: true,
});

export default function Page() {
  return (
    <PageStub
      label={ui.legalLabel}
      title={ui.pages.legal.cookies}
    />
  );
}
