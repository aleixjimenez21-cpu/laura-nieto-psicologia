import type { Block } from "@/content/articles";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";

/**
 * Renderiza el cuerpo de artículos y páginas de área.
 * El contenido vive como datos (src/content), no como JSX, para poder
 * reutilizarlo en metadatos y datos estructurados sin duplicarlo.
 */
export function Prose({ blocks, className }: { blocks: Block[]; className?: string }) {
  return (
    <div className={cn("prose-editorial text-body", className)}>
      {blocks.map((block, i) => {
        switch (block.t) {
          case "h2":
            return <h2 key={i}>{block.x}</h2>;
          case "ul":
            return (
              <ul key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "quote":
            return <blockquote key={i}>{block.x}</blockquote>;
          case "note":
            // Aviso destacado: p. ej. recomendar valoración médica.
            return (
              <aside
                key={i}
                className="my-8 border-y border-brand/50 bg-brand-mist/40 px-5 py-5 text-small text-ink-soft sm:px-6"
              >
                <p className="mb-1.5 font-sans text-micro text-brand-deep">{ui.important}</p>
                <p>{block.x}</p>
              </aside>
            );
          default:
            return <p key={i}>{block.x}</p>;
        }
      })}
    </div>
  );
}

/** Variante simple para listas de párrafos sueltos. */
export function Paragraphs({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <div className={cn("prose-editorial text-body", className)}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}
