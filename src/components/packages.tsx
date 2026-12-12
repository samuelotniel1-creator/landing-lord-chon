"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import type { CSSProperties, PointerEvent } from "react";
import { useQuote } from "@/components/quote-context";
import { PACKS, type Pack } from "@/lib/site";

function PackCard({ pack, index }: { pack: Pack; index: number }) {
  const { pack: selected, choosePack } = useQuote();

  // Inclinación 3D + brillo holográfico siguiendo el puntero (solo ratón).
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.classList.add("is-tilting");
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.classList.remove("is-tilting");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const isSelected = selected === pack.id;

  return (
    <li data-reveal style={{ "--i": index } as CSSProperties}>
      <article
        className="pack h-full"
        data-selected={isSelected}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-labelledby={`pack-${pack.id}`}
      >
        <div className="relative border-b-[3px] border-ink bg-ink">
          <Image
            src={pack.image}
            alt={pack.alt}
            width={1200}
            height={563}
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw"
            className="aspect-[1200/563] w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 w-fit rounded-md border-2 border-ink bg-red px-2 py-0.5 text-[0.78rem] font-extrabold text-white">
            {pack.level}
          </p>
          <h3 id={`pack-${pack.id}`} className="text-[1.45rem] text-ink">
            {pack.name}
          </h3>
          <p className="mt-1 text-[0.9rem] font-bold text-rust">{pack.anime}</p>
          <p className="mt-4 font-display text-[2.1rem] leading-none text-red tabular-nums">
            ${pack.price}
            <span className="ml-1 font-sans text-[0.95rem] font-extrabold text-ink">MXN</span>
          </p>
          <ul className="mt-4 mb-4 space-y-1.5">
            {pack.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 font-semibold">
                <Check className="mt-1 size-4 shrink-0 text-red" strokeWidth={3.5} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mb-5 border-t-2 border-dashed border-ink/30 pt-3 font-extrabold">
            Total: <span className="tabular-nums">{pack.total}</span> productos
          </p>
          <button
            type="button"
            className={`btn mt-auto w-full ${isSelected ? "btn-red" : ""}`}
            onClick={() => choosePack(pack.id)}
            aria-pressed={isSelected}
          >
            {isSelected ? "Paquete elegido" : "Elegir paquete"}
          </button>
        </div>
      </article>
    </li>
  );
}

export function Packages() {
  return (
    <section id="paquetes" className="halftone relative bg-gold pt-28 pb-24 text-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(2.2rem,5vw,4rem)]">Elige tu transformación</h2>
          <p className="mt-4 text-[1.15rem] font-medium">
            Cuatro niveles de poder, cuatro héroes del anime: Naruto, One Piece, Kimetsu no Yaiba y Dragon Ball.
            Precios estimados sujetos a confirmación.
          </p>
        </div>
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {PACKS.map((p, i) => (
            <PackCard key={p.id} pack={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
