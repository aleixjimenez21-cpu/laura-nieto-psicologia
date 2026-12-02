"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { selectorOptions } from "@/content/selector";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Formulario de contacto.
 * ------------------------------------------------------------------
 * TODO(INTEGRACIÓN): falta conectar el envío. Hoy no manda nada: al
 * pulsar se muestra un aviso pidiendo usar teléfono o WhatsApp, para
 * no dar por enviada una solicitud que se perdería.
 *
 * Para activarlo, sustituir `handleSubmit` por un envío real (una route
 * handler en /api/contacto, o un servicio tipo Formspree o Resend) y
 * revisar antes el consentimiento de datos con la política definitiva.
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

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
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
                className="size-4 accent-[var(--color-sage-deep)]"
              />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="mensaje" className={labelCls}>
          {ui.form.message}
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          placeholder={ui.form.messagePlaceholder}
          className={cn(field, "resize-none")}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-small text-ink-soft">
        <input
          type="checkbox"
          name="consentimiento"
          required
          className="mt-1 size-4 shrink-0 accent-[var(--color-sage-deep)]"
        />
        <span>{ui.form.consent}</span>
      </label>

      <div className="flex flex-wrap items-center gap-6 pt-2">
        <button
          type="submit"
          className="group inline-flex min-h-11 items-center gap-3.5 font-sans text-body font-medium text-ink"
        >
          <span className="relative">
            {ui.form.send}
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
          <span className="text-ink">{ui.form.notConnected}</span>
        ) : (
          <span className="text-muted">{ui.form.idle}</span>
        )}
      </p>
    </form>
  );
}
