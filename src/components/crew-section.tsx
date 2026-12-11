import type { CSSProperties } from "react";
import Image from "next/image";
import { EVENT_TYPES } from "@/lib/site";

export function CrewSection() {
  return (
    <section
      id="eventos"
      className="relative overflow-hidden bg-sky py-24 text-white"
      style={{
        backgroundImage:
          "repeating-conic-gradient(from 10deg at 20% 50%, rgb(255 255 255 / 0.07) 0deg 8deg, transparent 8deg 18deg)",
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div data-reveal className="mx-auto w-full max-w-[540px]">
          <Image
            src="/img/luffy.jpg"
            alt="Luffy sonriendo en la playa con el puño arriba"
            width={344}
            height={206}
            sizes="(min-width: 1024px) 540px, 92vw"
            className="sticker aspect-[5/4] h-auto w-full object-cover object-left"
            style={{ "--tilt": "-3deg" } as CSSProperties}
          />
        </div>
        <div>
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] [text-shadow:4px_4px_0_var(--ink)]">Reúne a tu tripulación</h2>
          <p className="mt-5 max-w-[46ch] text-[1.15rem]">
            Una aventura tropical al estilo One Piece. Llevamos el sabor a cualquier celebración:
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {EVENT_TYPES.map((t) => (
              <li
                key={t}
                className="rounded-lg border-2 border-ink bg-white px-3.5 py-1.5 font-bold text-ink shadow-[3px_3px_0_var(--ink)]"
              >
                {t}
              </li>
            ))}
          </ul>
          <a href="#reservar" className="btn mt-9">
            Arma tu evento
          </a>
        </div>
      </div>
    </section>
  );
}
