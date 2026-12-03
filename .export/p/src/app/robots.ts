import type { MetadataRoute } from "next";

// Necesario con output: "export": robots.txt se genera en el build.
export const dynamic = "force-static";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Las legales son provisionales: fuera del índice en los dos idiomas.
      disallow: [
        "/aviso-legal",
        "/privacidad",
        "/cookies",
        "/ca/aviso-legal",
        "/ca/privacidad",
        "/ca/cookies",
      ],
    },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
