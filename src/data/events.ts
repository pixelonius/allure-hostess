export interface EventItem {
  id: string;
  title: { ro: string; en: string };
  date: string;
  description: { ro: string; en: string };
  images: string[];
}

export const events: EventItem[] = [
  {
    id: "1",
    title: {
      ro: "Gala Premiilor de Excelență 2025",
      en: "Excellence Awards Gala 2025",
    },
    date: "2025-12-15",
    description: {
      ro: "Echipa noastră a asigurat ospitalitatea pentru peste 500 de invitați la una dintre cele mai prestigioase gale din București.",
      en: "Our team provided hospitality for over 500 guests at one of the most prestigious galas in Bucharest.",
    },
    images: ["/images/events/event-1a.jpg", "/images/events/event-1b.jpg"],
  },
  {
    id: "2",
    title: {
      ro: "Lansare BMW Seria 7 — București",
      en: "BMW 7 Series Launch — Bucharest",
    },
    date: "2025-11-20",
    description: {
      ro: "Prezență elegantă și profesionalism la lansarea exclusivistă BMW, cu servicii de ospitalitate VIP.",
      en: "Elegant presence and professionalism at the exclusive BMW launch, with VIP hospitality services.",
    },
    images: ["/images/events/event-2a.jpg", "/images/events/event-2b.jpg"],
  },
];
