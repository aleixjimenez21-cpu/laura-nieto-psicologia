"use client";

import { ui } from "@/content/ui";
import { resetConsent, saveConsent, useConsentState } from "@/lib/consent";

/**
 * Control de la decisión sobre el mapa, al final de la página de
 * cookies. Retirar el consentimiento tiene que ser tan fácil como
 * darlo: ese es el requisito, y por eso está aquí y no escondido en
 * un enlace de pie.
 */
export function ConsentControls() {
  const { state, ready, decided } = useConsentState();

  // Hasta leer el navegador no se sabe qué decidió, y pintar un estado
  // falso durante un instante sería peor que no pintar nada.
  if (!ready) return null;

  const accepted = state.mapas === true;

  return (
    <div className="mt-10 border border-line bg-shell/60 p-6">
      <p className="font-sans text-small text-ink">
        {!decided ? ui.consent.currentUndecided : accepted ? ui.consent.currentYes : ui.consent.currentNo}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={() => saveConsent({ mapas: !accepted })}
          className="min-h-11 border border-ink px-5 font-sans text-small text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
        >
          {accepted ? ui.consent.reject : ui.consent.accept}
        </button>
        {decided && (
          <button type="button" onClick={resetConsent} className="link-quiet font-sans text-small">
            {ui.consent.ask}
          </button>
        )}
      </div>
    </div>
  );
}
