"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { WhatsAppIcon } from "@/components/icons";
import { useQuote } from "@/components/quote-context";
import { PACKS, whatsappUrl } from "@/lib/site";

const EVENT_OPTIONS = ["Cumpleaños", "Boda", "XV años", "Bautizo", "Reunión familiar", "Evento empresarial", "Otro"];

type Errors = Partial<Record<"nombre" | "fecha" | "invitados" | "lugar", string>>;

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function QuoteSection() {
  const { pack, setPack, pulse } = useQuote();
  const selectRef = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [minDate, setMinDate] = useState<string>();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la fecha de hoy depende del reloj del visitante
    setMinDate(todayISO());
  }, []);

  // Cuando eligen un paquete desde una tarjeta, el selector parpadea.
  useEffect(() => {
    const el = selectRef.current;
    if (!pulse || !el) return;
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }, [pulse]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("nombre")) next.nombre = "Escribe tu nombre para saber con quién hablamos.";
    const fecha = get("fecha");
    if (!fecha) next.fecha = "Elige la fecha de tu evento.";
    else if (minDate && fecha < minDate) next.fecha = "La fecha ya pasó. Elige una de hoy en adelante.";
    const invitados = Number(get("invitados"));
    if (!Number.isInteger(invitados) || invitados < 1) next.invitados = "Indica cuántos invitados esperas (1 o más).";
    if (!get("lugar")) next.lugar = "Dinos la colonia o el salón del evento.";
    setErrors(next);

    const firstError = Object.keys(next)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    const chosen = PACKS.find((p) => p.id === get("paquete"));
    const lines = [
      "¡Hola Lord-Chon! Quiero cotizar un evento:",
      "",
      `• Nombre: ${get("nombre")}`,
      `• Fecha: ${formatDate(fecha)}`,
      `• Tipo de evento: ${get("tipo")}`,
      `• Invitados: ${invitados}`,
      `• Paquete: ${chosen ? `${chosen.name} ($${chosen.price} MXN)` : "Personalizado / por definir"}`,
      `• Lugar: ${get("lugar")}`,
    ];
    const extra = get("extra");
    if (extra) lines.push(`• Comentarios: ${extra}`);

    const url = whatsappUrl(lines.join("\n"));
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setSent(true);
  }

  const fieldError = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="error" role="alert">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <BackgroundGradientAnimation className="py-24" interactive>
      <section id="reservar" aria-labelledby="reservar-title" className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:sticky lg:top-28">
            <h2 id="reservar-title" className="text-[clamp(2.2rem,5vw,4rem)] text-cream [text-shadow:4px_4px_0_var(--ink)]">
              Tu próxima fiesta empieza aquí
            </h2>
            <p className="mt-5 max-w-[40ch] text-[1.15rem] text-cream/95">
              La misión final, al estilo Demon Slayer: llena los datos y te abrimos WhatsApp con tu cotización lista para
              enviar.
            </p>
            <Image
              src="/img/tanjiro.jpg"
              alt="Tanjiro sonriendo"
              width={370}
              height={278}
              sizes="(min-width: 1024px) 340px, 70vw"
              className="sticker mt-10 hidden w-[340px] max-w-full lg:block"
              style={{ "--tilt": "-4deg" } as CSSProperties}
            />
          </div>

          <form
            noValidate
            onSubmit={onSubmit}
            className="rounded-[22px] border-[3px] border-ink bg-ink/88 p-6 shadow-[10px_12px_0_var(--ink)] backdrop-blur-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field sm:col-span-2">
                <label htmlFor="nombre">Tu nombre</label>
                <input id="nombre" name="nombre" autoComplete="name" placeholder="¿Cómo te llamas?" {...aria("nombre")} />
                {fieldError("nombre")}
              </div>
              <div className="field">
                <label htmlFor="fecha">Fecha del evento</label>
                <input id="fecha" name="fecha" type="date" min={minDate} {...aria("fecha")} />
                {fieldError("fecha")}
              </div>
              <div className="field">
                <label htmlFor="invitados">Número de invitados</label>
                <input
                  id="invitados"
                  name="invitados"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  placeholder="Ej. 50"
                  {...aria("invitados")}
                />
                {fieldError("invitados")}
              </div>
              <div className="field">
                <label htmlFor="tipo">Tipo de evento</label>
                <select id="tipo" name="tipo" defaultValue="Cumpleaños">
                  {EVENT_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="paquete">Paquete</label>
                <select
                  ref={selectRef}
                  id="paquete"
                  name="paquete"
                  value={pack}
                  onChange={(e) => setPack(e.target.value)}
                >
                  <option value="">Personalizado / por definir</option>
                  {PACKS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} · ${p.price}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field sm:col-span-2">
                <label htmlFor="lugar">Lugar del evento</label>
                <input
                  id="lugar"
                  name="lugar"
                  autoComplete="address-level3"
                  placeholder="Colonia o salón"
                  {...aria("lugar")}
                />
                {fieldError("lugar")}
              </div>
              <div className="field sm:col-span-2">
                <label htmlFor="extra">
                  Comentarios <span className="font-normal text-cream/80">(opcional)</span>
                </label>
                <textarea id="extra" name="extra" rows={3} placeholder="Cuéntanos qué necesitas" />
              </div>
            </div>

            <button type="submit" className="btn btn-wa mt-7 w-full text-[1.05rem]">
              <WhatsAppIcon className="size-5" /> Enviar cotización por WhatsApp
            </button>
            <p className="mt-4 text-[0.92rem] text-cream/85" aria-live="polite">
              {sent
                ? "Listo: abrimos WhatsApp con tu mensaje. Solo falta que presiones enviar."
                : "Enviar una solicitud no confirma la reservación. Disponibilidad y condiciones por acordar."}
            </p>
          </form>
        </div>
      </section>
    </BackgroundGradientAnimation>
  );
}
