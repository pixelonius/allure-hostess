export interface Model {
  id: string;
  name: string;
  specialties: { ro: string; en: string };
  image: string;
}

export const models: Model[] = [
  {
    id: "1",
    name: "Alexandra M.",
    specialties: { ro: "Evenimente Corporate", en: "Corporate Events" },
    image: "/images/models/model-1.jpg",
  },
  {
    id: "2",
    name: "Andreea D.",
    specialties: { ro: "Ospitalitate VIP", en: "VIP Hospitality" },
    image: "/images/models/model-2.jpg",
  },
  {
    id: "3",
    name: "Elena R.",
    specialties: { ro: "Ambasador de Brand", en: "Brand Ambassador" },
    image: "/images/models/model-3.jpg",
  },
  {
    id: "4",
    name: "Maria S.",
    specialties: { ro: "Modele Promoționale", en: "Promo Models" },
    image: "/images/models/model-4.jpg",
  },
  {
    id: "5",
    name: "Ioana P.",
    specialties: { ro: "Evenimente Corporate", en: "Corporate Events" },
    image: "/images/models/model-5.jpg",
  },
  {
    id: "6",
    name: "Diana C.",
    specialties: { ro: "Ospitalitate VIP", en: "VIP Hospitality" },
    image: "/images/models/model-6.jpg",
  },
  {
    id: "7",
    name: "Cristina V.",
    specialties: { ro: "Ambasador de Brand", en: "Brand Ambassador" },
    image: "/images/models/model-7.jpg",
  },
  {
    id: "8",
    name: "Bianca L.",
    specialties: { ro: "Modele Promoționale", en: "Promo Models" },
    image: "/images/models/model-8.jpg",
  },
];
