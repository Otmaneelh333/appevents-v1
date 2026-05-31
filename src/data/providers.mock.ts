import type { Provider } from "@/types/provider";

export const providersMock: Provider[] = [
  {
    id: "provider-001",
    slug: "palais-al-andalous",
    category: "venue",
    city: "casablanca",
    rating: 4.8,
    reviewCount: 86,
    minPrice: 45000,
    featured: true,
    verified: true
  },
  {
    id: "provider-002",
    slug: "studio-noor",
    category: "photography",
    city: "rabat",
    rating: 4.7,
    reviewCount: 64,
    minPrice: 8500,
    featured: true,
    verified: true
  },
  {
    id: "provider-003",
    slug: "saveurs-fassi",
    category: "catering",
    city: "fes",
    rating: 4.9,
    reviewCount: 102,
    minPrice: null,
    featured: true,
    verified: true
  },
  {
    id: "provider-004",
    slug: "riad-ambra",
    category: "venue",
    city: "marrakech",
    rating: 4.6,
    reviewCount: 48,
    minPrice: 38000,
    featured: false,
    verified: true
  },
  {
    id: "provider-005",
    slug: "orchestre-nakhil",
    category: "music",
    city: "agadir",
    rating: 4.5,
    reviewCount: 37,
    minPrice: 12000,
    featured: false,
    verified: false
  },
  {
    id: "provider-006",
    slug: "atelier-yasmine",
    category: "decor",
    city: "tangier",
    rating: 4.8,
    reviewCount: 53,
    minPrice: 15000,
    featured: false,
    verified: true
  },
  {
    id: "provider-007",
    slug: "neggafa-lalla-meryem",
    category: "neggafa",
    city: "casablanca",
    rating: 4.4,
    reviewCount: 29,
    minPrice: 9000,
    featured: false,
    verified: true
  },
  {
    id: "provider-008",
    slug: "objectif-medina",
    category: "photography",
    city: "marrakech",
    rating: 4.6,
    reviewCount: 41,
    minPrice: 7000,
    featured: false,
    verified: false
  }
];
