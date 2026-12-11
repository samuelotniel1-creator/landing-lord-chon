export const WHATSAPP_NUMBER = "523231748271";

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type Pack = {
  id: string;
  level: string;
  name: string;
  anime: string;
  price: string;
  includes: string[];
  image: string;
  alt: string;
};

export const PACKS: Pack[] = [
  {
    id: "guerrero",
    level: "Nivel 01",
    name: "Guerrero Saiyajin",
    anime: "Vegeta · Guerrero saiyajin",
    price: "3,500",
    includes: ["30 bebidas de 1 litro"],
    image: "/img/pack-guerrero.jpg",
    alt: "Vegeta junto a vasos de tejuino, paquete Guerrero Saiyajin",
  },
  {
    id: "super",
    level: "Nivel 02",
    name: "Súper Saiyajin",
    anime: "Goku · Super Saiyajin",
    price: "4,000",
    includes: ["30 bebidas de 1 litro", "50 duritos"],
    image: "/img/pack-super.jpg",
    alt: "Goku Super Saiyajin, paquete Súper Saiyajin",
  },
  {
    id: "ultra",
    level: "Nivel 03",
    name: "Ultra Instinto",
    anime: "Goku · Ultra Instinto",
    price: "6,500",
    includes: ["50 bebidas de 1 litro", "50 duritos", "30 Maruchan"],
    image: "/img/pack-ultra.jpg",
    alt: "Goku Ultra Instinto, paquete Ultra Instinto",
  },
  {
    id: "dios",
    level: "Nivel 04",
    name: "Dios de la Fiesta",
    anime: "Bills (Beerus) · Dios de la Destrucción",
    price: "9,500",
    includes: ["80 bebidas de 1 litro", "80 duritos", "50 Maruchan"],
    image: "/img/pack-dios.jpg",
    alt: "Bills, Dios de la Destrucción, paquete Dios de la Fiesta",
  },
];

export const EVENT_TYPES = [
  "Cumpleaños",
  "XV años",
  "Bodas",
  "Bautizos",
  "Reuniones familiares",
  "Eventos empresariales",
  "Fiestas temáticas",
];
