import type { Product, Category, Service } from "@/types";

export const VEHICLE_BRANDS = [
  "BMW", "Ducati", "Honda", "Kawasaki", "KTM", "Suzuki", "Triumph", "Yamaha",
];

export const VEHICLE_MODELS: Record<string, string[]> = {
  Honda: ["CB500F", "CB500X", "CBR600RR", "CBR1000RR", "CRF450R", "Hornet 750"],
  Yamaha: ["MT-07", "MT-09", "R1", "R6", "Ténéré 700", "XSR900"],
  Kawasaki: ["Ninja 400", "Ninja 650", "Z650", "Z900", "ZX-10R", "ZX-6R"],
  BMW: ["S1000RR", "R1250GS", "F900R", "M1000RR", "G310R"],
  Ducati: ["Panigale V4", "Monster", "Multistrada V4", "Streetfighter V4"],
  KTM: ["Duke 390", "Duke 790", "Duke 1290", "RC 390", "Adventure 790"],
  Suzuki: ["GSX-R600", "GSX-R1000", "SV650", "V-Strom 650"],
  Triumph: ["Street Triple", "Tiger 900", "Bonneville T120", "Speed Triple"],
};

export const VEHICLE_YEARS = Array.from({ length: 20 }, (_, i) =>
  String(2025 - i)
);

export const CATEGORIES: Category[] = [
  { id: "1", name: "Moteur & Distribution", slug: "moteur", icon: "⚙️", count: 1240 },
  { id: "2", name: "Freinage & Suspension", slug: "freinage", icon: "🔩", count: 856 },
  { id: "3", name: "Transmission & Chaîne", slug: "transmission", icon: "⛓️", count: 432 },
  { id: "4", name: "Carrosserie & Optiques", slug: "carrosserie", icon: "🏍️", count: 678 },
  { id: "5", name: "Électricité & Diagnostic", slug: "electricite", icon: "⚡", count: 315 },
  { id: "6", name: "Équipement Pilote", slug: "equipement", icon: "🪖", count: 924 },
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Plaquettes de frein EBC FA457HH",
    brand: "EBC",
    price: 48.9,
    originalPrice: 62.0,
    image: "/images/brake-pads.jpg",
    category: "Freinage",
    badge: "promo",
    inStock: true,
    reference: "EBC-FA457HH",
    compatibleWith: ["Honda CB500F 2019-2024", "Honda CB500X 2019-2024"],
  },
  {
    id: "p2",
    name: "Kit chaîne DID X-Ring 525",
    brand: "DID",
    price: 129.0,
    image: "/images/chain-kit.jpg",
    category: "Transmission",
    badge: "bestseller",
    inStock: true,
    reference: "DID-525VX3-116",
    compatibleWith: ["Yamaha MT-07 2014-2024"],
  },
  {
    id: "p3",
    name: "Huile moteur Motul 7100 10W-40 4L",
    brand: "Motul",
    price: 34.5,
    image: "/images/oil.jpg",
    category: "Moteur",
    badge: "nouveau",
    inStock: true,
    reference: "MOTUL-7100-10W40-4L",
  },
  {
    id: "p4",
    name: "Pneu Michelin Pilot Power 5 190/55",
    brand: "Michelin",
    price: 189.0,
    originalPrice: 215.0,
    image: "/images/tyre.jpg",
    category: "Freinage",
    badge: "promo",
    inStock: false,
    reference: "MIC-PP5-190-55-17",
  },
];

export const SERVICES: Service[] = [
  {
    id: "s1",
    name: "Révision complète",
    description: "Vidange, filtres, bougies, réglages — votre moto comme neuve.",
    duration: "2h – 3h",
    price: "À partir de 149 CHF",
    icon: "🔧",
  },
  {
    id: "s2",
    name: "Vidange & Filtres",
    description: "Huile moteur + filtre à huile + filtre à air remplacés.",
    duration: "45 min",
    price: "À partir de 79 CHF",
    icon: "🛢️",
  },
  {
    id: "s3",
    name: "Freins & Pneumatiques",
    description: "Remplacement plaquettes, disques, montage et équilibrage pneus.",
    duration: "1h – 2h",
    price: "À partir de 59 CHF",
    icon: "⚙️",
  },
  {
    id: "s4",
    name: "Diagnostic électronique",
    description: "Lecture des codes défauts sur valise OBD2 compatible moto.",
    duration: "30 min",
    price: "49 CHF",
    icon: "📡",
  },
];
