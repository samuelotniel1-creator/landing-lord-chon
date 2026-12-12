import type { CSSProperties } from "react";
import Image from "next/image";

type MenuItem = {
  title: string;
  text: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  tilt: string;
  /** Fotos de producto con fondo blanco: se muestran completas, sin recorte. */
  contain?: boolean;
};

const ITEMS: MenuItem[] = [
  {
    title: "Tejuino y tuba",
    text: "El sabor tradicional de la costa, bien frío y en vaso de litro.",
    image: "/img/bebidas.jpg",
    alt: "Vaso de tejuino con limón y vaso de tuba con canela y hielo",
    width: 768,
    height: 494,
    tilt: "-2deg",
  },
  {
    title: "Chicharrón preparado",
    text: "De cuadro, con repollo, jitomate, pepino, cebolla, crema, queso y salsa.",
    image: "/img/chicharron.webp",
    alt: "Chicharrón de cuadro preparado con repollo, jitomate, pepino, crema, queso y salsa",
    width: 1000,
    height: 563,
    tilt: "1.5deg",
  },
  {
    title: "Tostilocos",
    text: "La bolsa de Tostitos cargada con salsa, crema y chile.",
    image: "/img/tostilocos-v2.webp",
    alt: "Bolsa de Tostitos abierta cargada con salsa, crema y chile en polvo, con limones sobre una mesa de madera",
    width: 1000,
    height: 563,
    tilt: "-1deg",
  },
  {
    title: "Maruchan preparada",
    text: "Con chile, limón y salsas. Incluida en los niveles 03 y 04.",
    image: "/img/maruchan.jpg",
    alt: "Maruchan preparada con botanas",
    width: 768,
    height: 494,
    tilt: "1deg",
  },
];

const EXTRAS = ["Esquites", "Fruta con chamoy", "Gomitas enchiladas", "Paletas locas"];

export function MenuSection() {
  return (
    <section id="menu" className="relative overflow-hidden bg-cream py-24 text-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-[clamp(2.2rem,5vw,4rem)]">El menú de los campeones</h2>
            <p className="mt-4 text-[1.15rem] font-medium">
              Con inspiración ninja de Naruto: lo que no puede faltar para que tu fiesta tenga chakra.
            </p>
          </div>
          <Image
            src="/img/naruto.jpg"
            alt="Naruto con los brazos cruzados"
            width={198}
            height={299}
            sizes="140px"
            className="sticker hidden w-[140px] sm:block"
            style={{ "--tilt": "6deg" } as CSSProperties}
          />
        </div>

        <ul className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-x-7 xl:grid-cols-4">
          {ITEMS.map((item, i) => (
            <li key={item.title} data-reveal style={{ "--i": i, "--r": item.tilt } as CSSProperties}>
              <figure className="group">
                <div
                  className={`overflow-hidden rounded-[18px] border-[3px] border-ink shadow-[7px_8px_0_var(--red)] ${
                    item.contain ? "bg-white" : ""
                  }`}
                  style={{ rotate: item.tilt }}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1280px) 290px, (min-width: 640px) 45vw, 92vw"
                    className={`aspect-[4/3] w-full ${item.contain ? "object-contain p-3" : "object-cover"} transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]`}
                  />
                </div>
                <figcaption className="mt-6">
                  <h3 className="text-[1.6rem]">{item.title}</h3>
                  <p className="mt-2 max-w-[38ch] text-[1.05rem]">{item.text}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-2xl border-[3px] border-dashed border-ink/40 p-6">
          <p className="font-bold">Más opciones por confirmar:</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {EXTRAS.map((e) => (
              <li
                key={e}
                className="rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-semibold shadow-[2px_3px_0_var(--ink)]"
              >
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
