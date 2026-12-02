/**
 * Inserta datos estructurados. El contenido se construye en lib/seo.ts;
 * aquí solo se serializa de forma segura.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
