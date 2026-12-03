"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { selectorOptions } from "@/content/selector";
import { mailHref, waHref } from "@/content/site";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Formulario de contacto.
 * ------------------------------------------------------------------
 * El envío sale por WhatsApp: al pulsar se abre el chat del centro con
 * el mensaje ya redactado a partir de los campos. La web es estática y
 * no tiene servidor detrás, así que esta es la única forma de que una
 * solicitud llegue de verdad; un formulario que "parece" enviar y se
 * pierde es peor que no tenerlo.
 *
 * Ventaja secundaria: no se almacena ningún dato personal en ningún
 * sitio, lo que simplifica mucho el cumplimiento de RGPD.
 *
 * Si algún día se quiere envío por correo desde la propia web, hará
 * falta un backend (route handler en /api/contacto, Formspree, Resend…)
 * y revisar el consentimiento con la política definitiva.
 * ------------------------------------------------------------------
 */

const field =
  "mt-2 w-full border-b border-line bg-transparent pb-2.5 font-sans text-body text-ink outline-none transition-colors duration-300 placeholder:text-muted/70 focus:border-ink";
const labelCls = "block font-sans text-micro text-muted";

export function ContactForm() {
  const params = useSearchParams();
  const motivoParam = params.get("motivo") ?? "";
  const isDuda = motivoParam === "duda";
  const [sent, setSent] = useState(false);

  /** Redacta el mensaje de WhatsApp con lo que se ha rellenado. */
  function composeMesbrand(form: HTMLFormElement): string {
    const get = (name: string) =>
      (new FormData(form).get(name) as string | null)?.trim() ?? "";
    const nombre = get("nombre");
    const lines = [ui.form.waIntro(nombre)];
    const motivo = get("motivo");
    if (motivo) lines.push(ui.form.reason + ": " + motivo);
    const telefono = get("telefono");
    if (telefono) lines.push(ui.form.phone + ": " + telefono);
    const email = get("email");
    if (email) lines.push(ui.form.email + ": " + email);
    const preferencia = get("preferencia");
    if (preferencia) lines.push(ui.form.preference + ": " + preferencia);
    const mensaje = get("mensaje");
    if (mensaje) lines.push("", mensaje);
    return lines.join("\n");
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        // `noValidate` desactiva los avisos del navegador, así que aquí
        // se piden a mano: sin esto se enviaría un mensaje sin nombre.
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        if (!waHref) {
          setSent(true); // sin número configurado, solo queda avisar
          return;
        }
        window.open(waHref + "?text=" + encodeURIComponent(composeMesbrand(form)), "_blank");
        setSent(true);
      }}
      className="space-y-9"
      aria-describedby="form-estado"
    >
      <div>
        <label htmlFor="nombre" className={labelCls}>
          {ui.form.name}
        </label>
        <input id="nombre" name="nombre" autoComplete="name" required className={field} />
      </div>

      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelCls}>
            {ui.form.email}
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="telefono" className={labelCls}>
            {ui.form.phone}
          </label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="motivo" className={labelCls}>
          {ui.form.reason}
        </label>
        <select
          id="motivo"
          name="motivo"
          defaultValue={isDuda ? "duda" : motivoParam}
          className={cn(field, "appearance-none")}
        >
          <option value="">{ui.form.reasonFree}</option>
          {selectorOptions.map((o) => (
            <option key={o.id} value={o.motivo}>
              {o.motivo}
            </option>
          ))}
          <option value="menor">{ui.form.reasonMinor}</option>
          <option value="pareja">{ui.form.reasonCouple}</option>
          <option value="duda">{ui.form.reasonDoubt}</option>
        </select>
      </div>

      <fieldset>
        <legend className={labelCls}>{ui.form.preference}</legend>
        <div className="mt-3 flex flex-wrap gap-x-7 gap-y-3">
          {[ui.form.phone, ui.form.whatsapp, ui.form.email].map((opt, i) => (
            <label key={opt} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-small">
              <input
                type="radio"
                name="preferencia"
                value={opt}
                defaultChecked={i === 0}
                className="size-4 accent-[var(--color-brand-deep)]"
              />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="mensaje" className={labelCls}>
          {ui.form.mesbrand}
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          placeholder={ui.form.mesbrandPlaceholder}
          className={cn(field, "resize-none")}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-small text-ink-soft">
        <input
          type="checkbox"
          name="consentimiento"
          required
          className="mt-1 size-4 shrink-0 accent-[var(--color-brand-deep)]"
        />
        <span>{ui.form.consent}</span>
      </label>

      <div className="flex flex-wrap items-center gap-6 pt-2">
        <button
          type="submit"
          className="group inline-flex min-h-11 items-center gap-3.5 font-sans text-body font-medium text-ink"
        >
          <span className="relative">
            {waHref ? ui.form.sendWhatsapp : ui.form.send}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-ink transition-transform duration-700 ease-[var(--ease-calm)] group-hover:origin-left group-hover:scale-x-100"
            />
          </span>
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full border border-ink/25 transition-colors duration-500 ease-[var(--ease-calm)] group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
          >
            <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
          </span>
        </button>
      </div>

      <p id="form-estado" role="status" className="text-small">
        {sent ? (
          <span className="text-ink">{waHref ? ui.form.waSent : ui.form.notConnected}</span>
        ) : (
          <span className="text-muted">{waHref ? ui.form.waIdle : ui.form.idle}</span>
        )}
        {mailHref && (
          <>
            {" "}
            <a href={mailHref} className="link-quiet">
              {ui.form.orByEmail}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
