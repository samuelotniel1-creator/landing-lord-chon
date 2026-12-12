import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { ShaderBackground } from "@/components/ui/mesh-gradient";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

const TITLE = ["Despierta", "el", "poder", "de", "tu", "fiesta."];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[radial-gradient(circle_at_30%_40%,#8f0c11,#140a0b_70%)] pt-28 pb-16"
    >
      {/* Fondo animado: shader de 21st con la paleta del logo */}
      <div className="absolute inset-0 -z-20">
        <ShaderBackground />
      </div>
      {/* Velo para asegurar contraste del texto sobre el degradado */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(20_10_11/0.82)_0%,rgb(20_10_11/0.45)_45%,rgb(20_10_11/0.1)_75%)]"
      />
      <div aria-hidden="true" className="halftone absolute inset-x-0 bottom-0 -z-10 h-40 opacity-50 [mask-image:linear-gradient(transparent,#000)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <div className="relative mb-6 w-full max-w-[560px]">
            <div className="rays" aria-hidden="true" />
            <Image
              src="/img/logo.webp"
              alt="Lord-Chon: tejuino, tuba, duritos preparados y Maruchan"
              width={1400}
              height={683}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 560px, 92vw"
              className="hero-logo relative h-auto w-full"
            />
          </div>

          <h1 className="hero-title text-[clamp(2.4rem,6.2vw,4.9rem)]">
            {TITLE.map((w, i) => (
              <Fragment key={i}>
                <span className="hero-word" style={{ "--i": i } as CSSProperties}>
                  {w}
                </span>
                {i < TITLE.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>

          <p
            className="hero-rise mt-6 max-w-[34ch] text-[1.2rem] leading-relaxed text-cream/95"
            style={{ "--d": "1100ms" } as CSSProperties}
          >
            Tejuino, tuba, chicharrones preparados y Tostilocos. El sabor de Puerto Vallarta en una celebración de otro nivel.
          </p>

          <div
            className="hero-rise mt-8 flex flex-wrap gap-4"
            style={{ "--d": "1250ms" } as CSSProperties}
          >
            <a className="btn" href="#paquetes">
              Ver paquetes <ArrowDown className="size-5" strokeWidth={2.75} />
            </a>
            <a
              className="btn btn-wa"
              href={whatsappUrl("Hola Lord-Chon, quiero cotizar un evento")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-5" /> Escríbenos
            </a>
          </div>
        </div>

        <figure
          className="hero-panel relative mx-auto w-full max-w-[520px]"
          style={{ "--tilt": "-3deg" } as CSSProperties}
        >
          <Image
            src="/img/hero-heroes.jpg"
            alt="Deku, Bakugo y Uraraka listos para la fiesta en la playa"
            width={380}
            height={355}
            loading="eager"
            sizes="(min-width: 1024px) 520px, 92vw"
            className="sticker h-auto w-full"
            style={{ "--tilt": "0deg" } as CSSProperties}
          />
          <figcaption className="absolute -bottom-5 -left-3 rotate-[-4deg] rounded-xl border-[3px] border-ink bg-gold px-4 py-2 font-display text-[1.05rem] text-ink shadow-[4px_5px_0_var(--ink)]">
            Puerto Vallarta · Fiestas y eventos
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
