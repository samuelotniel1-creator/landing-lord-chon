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
  /** Número total de productos del paquete. */
  total: number;
  image: string;
  alt: string;
};

export const PACKS: Pack[] = [
  {
    id: "naruto",
    level: "Nivel 01",
    name: "El Más Perrón Aquí",
    anime: "Naruto · Naruto Uzumaki",
    price: "3,500",
    includes: ["30 bebidas de 1 litro (tejuino o tuba)", "10 chicharrones preparados de cuadro"],
    total: 40,
    image: "/img/pack-naruto-v2.webp",
    alt: "Naruto lanzando un puño junto a vasos de tejuino y botanas preparadas, paquete El Más Perrón Aquí",
  },
  {
    id: "rey-pirata",
    level: "Nivel 02",
    name: "El Banquete del Rey Pirata",
    anime: "One Piece · Monkey D. Luffy",
    price: "4,000",
    includes: [
      "30 bebidas de 1 litro (tejuino o tuba)",
      "10 chicharrones preparados de cuadro",
      "10 Tostilocos",
    ],
    total: 50,
    image: "/img/pack-onepiece-v2.webp",
    alt: "Luffy riendo junto a vasos de tejuino, paquete El Banquete del Rey Pirata",
  },
  {
    id: "respiracion",
    level: "Nivel 03",
    name: "Respiración del Sabor",
    anime: "Kimetsu no Yaiba · Tanjiro Kamado",
    price: "6,500",
    includes: [
      "40 bebidas de 1 litro (tejuino o tuba)",
      "20 chicharrones preparados de cuadro",
      "15 Tostilocos",
      "15 Maruchan preparadas",
    ],
    total: 90,
    image: "/img/pack-kimetsu-v2.webp",
    alt: "Tanjiro con su espada y respiración del agua junto a tejuino y papas preparadas, paquete Respiración del Sabor",
  },
  {
    id: "ultra-instinto",
    level: "Nivel 04",
    name: "Ultra Instinto del Sabor",
    anime: "Dragon Ball Super · Goku Ultra Instinto",
    price: "9,500",
    includes: [
      "60 bebidas de 1 litro (tejuino o tuba)",
      "30 chicharrones preparados de cuadro",
      "25 Tostilocos",
      "25 Maruchan preparadas",
    ],
    total: 140,
    image: "/img/pack-dragonball-v2.webp",
    alt: "Goku Ultra Instinto junto a bebidas, chicharrón preparado y botanas, paquete Ultra Instinto del Sabor",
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
