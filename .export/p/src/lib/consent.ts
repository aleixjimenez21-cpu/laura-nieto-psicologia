"use client";

import { useSyncExternalStore } from "react";

/**
 * Consentimiento de contenido de terceros.
 * ------------------------------------------------------------------
 * ESTADO ACTUAL: la web no instala NINGUNA cookie propia ni de
 * terceros. No hay analítica, las tipografías están autoalojadas y no
 * se carga nada de fuera al abrir una página. Por eso el aviso no
 * habla de "cookies" en abstracto: pregunta por lo único que hay, que
 * es cargar el mapa de Google en Contacto.
 *
 * Eso importa legalmente. El consentimiento hace falta por el contenido
 * externo —al incrustar el mapa, Google recibe la IP de quien visita la
 * página, y en un centro de psicología esa visita ya es un dato
 * delicado—, no por unas cookies que aquí no existen. Un banner que
 * dijera "usamos cookies para mejorar tu experiencia" sería
 * sencillamente falso.
 *
 * La decisión se guarda en localStorage, no en una cookie: no se envía
 * al servidor y es almacenamiento estrictamente necesario para
 * recordar la propia elección, que es lo que la norma permite sin
 * pedir permiso.
 *
 * CUANDO SE AÑADA LA HERRAMIENTA DE RESERVAS (Cal.com, Calendly,
 * Doctoralia…) habrá que añadir aquí su categoría y envolver su
 * incrustación igual que el mapa: declararla en `categories`, y no
 * cargar el widget hasta que `useConsent("reservas")` sea true.
 *
 * Se usa `useSyncExternalStore` y no `useState` + `useEffect` porque
 * esto es exactamente eso: un almacén externo al árbol de React. Nos
 * evita además el parpadeo de hidratación, porque React sabe usar la
 * instantánea del servidor mientras hidrata y la real después.
 * ------------------------------------------------------------------
 */
export type ConsentCategory = "mapas";

export const categories: ConsentCategory[] = ["mapas"];

export type ConsentState = Partial<Record<ConsentCategory, boolean>> & {
  decided?: boolean;
  /** false mientras no se haya leído el navegador (servidor e hidratación). */
  ready?: boolean;
};

const KEY = "jn-consent-v1";
const EVENT = "jn-consent-change";

/** Instantánea del servidor: aún no se sabe nada. */
const PENDING: ConsentState = Object.freeze({ ready: false });

/* `getSnapshot` tiene que devolver SIEMPRE la misma referencia mientras
   el valor no cambie, o React entra en un bucle de renderizado. Se
   cachea el objeto y se recalcula solo cuando cambia la cadena guardada. */
let cachedRaw: string | null = null;
let cachedState: ConsentState = { ready: true };

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    // Modo privado o almacenamiento deshabilitado: se trata como "aún
    // no ha decidido". Nunca se da por aceptado.
    return null;
  }
}

function getSnapshot(): ConsentState {
  const raw = readRaw();
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  try {
    cachedState = { ...(JSON.parse(raw ?? "{}") as ConsentState), ready: true };
  } catch {
    cachedState = { ready: true };
  }
  return cachedState;
}

function getServerSnapshot(): ConsentState {
  return PENDING;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  // Otra pestaña del mismo sitio también cuenta.
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function saveConsent(value: Partial<Record<ConsentCategory, boolean>>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...value, decided: true }));
  } catch {
    /* sin almacenamiento, la decisión vale solo para esta visita */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Borra la decisión para que vuelva a preguntarse. */
export function resetConsent() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* nada que borrar */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Estado completo, con `ready` para no pintar nada antes de tiempo. */
export function useConsentState() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { state, ready: state.ready === true, decided: state.decided === true };
}

/** ¿Ha consentido esta categoría? */
export function useConsent(category: ConsentCategory): boolean {
  const { state } = useConsentState();
  return state[category] === true;
}
