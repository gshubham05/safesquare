export type Property = {
  slug: string;
  title: string;
  location: string;
  price: string;
  priceValue: number;
  area: string;
  type: "Residential" | "Investment" | "Agricultural" | "Commercial";
  verified: boolean;
  images: string[];
  description: string;
  documents: string[];
  mapQuery: string;
};

const img = (n: number) => `/img/plot-${n}.svg`;

export const properties: Property[] = [
  {
    slug: "residential-plot-sahastradhara-road",
    title: "Premium Residential Plot, Sahastradhara Road",
    location: "Sahastradhara Road, Dehradun",
    price: "₹ 68 Lakh",
    priceValue: 6800000,
    area: "200 sq yd",
    type: "Residential",
    verified: true,
    images: [img(1), img(2), img(3)],
    description:
      "A clear-title corner plot close to the Sahastradhara Road corridor, with wide road access and nearby schools and hospitals. Land records cross-checked against government revenue records before listing.",
    documents: ["Khatauni", "Registry copy", "Land-use certificate", "Encumbrance report"],
    mapQuery: "Sahastradhara Road, Dehradun",
  },
  {
    slug: "investment-plot-raipur",
    title: "Investment Plot near Raipur",
    location: "Raipur, Dehradun",
    price: "₹ 42 Lakh",
    priceValue: 4200000,
    area: "150 sq yd",
    type: "Investment",
    verified: true,
    images: [img(2), img(3), img(1)],
    description:
      "Well-located plot in a fast-developing pocket of Raipur, suited to long-term appreciation. Boundaries marked and documents verified.",
    documents: ["Khatauni", "Registry copy", "Map approval"],
    mapQuery: "Raipur, Dehradun",
  },
  {
    slug: "villa-plot-rajpur-road",
    title: "Villa Plot, Rajpur Road",
    location: "Rajpur Road, Dehradun",
    price: "₹ 1.2 Crore",
    priceValue: 12000000,
    area: "300 sq yd",
    type: "Residential",
    verified: true,
    images: [img(3), img(1), img(2)],
    description:
      "A rare villa-ready plot in a quiet residential belt with mountain views and excellent connectivity.",
    documents: ["Khatauni", "Registry copy", "Land-use certificate", "Tax receipts"],
    mapQuery: "Rajpur Road, Dehradun",
  },
  {
    slug: "agricultural-land-selaqui",
    title: "Agricultural Land, Selaqui",
    location: "Selaqui, Dehradun",
    price: "₹ 55 Lakh",
    priceValue: 5500000,
    area: "0.5 acre",
    type: "Agricultural",
    verified: false,
    images: [img(2), img(1), img(3)],
    description:
      "Level agricultural land near the Selaqui industrial area. Verification is in progress; documents will be updated shortly.",
    documents: ["Khatauni"],
    mapQuery: "Selaqui, Dehradun",
  },
  {
    slug: "commercial-plot-ballupur",
    title: "Commercial Plot, Ballupur",
    location: "Ballupur, Dehradun",
    price: "₹ 2.4 Crore",
    priceValue: 24000000,
    area: "400 sq yd",
    type: "Commercial",
    verified: true,
    images: [img(1), img(3), img(2)],
    description: "Main-road commercial frontage in a high-footfall area, ideal for showrooms or offices.",
    documents: ["Khatauni", "Registry copy", "Commercial use certificate"],
    mapQuery: "Ballupur, Dehradun",
  },
  {
    slug: "residential-plot-premnagar",
    title: "Residential Plot, Premnagar",
    location: "Premnagar, Dehradun",
    price: "₹ 36 Lakh",
    priceValue: 3600000,
    area: "120 sq yd",
    type: "Residential",
    verified: true,
    images: [img(3), img(2), img(1)],
    description: "Compact, affordable plot in an established neighbourhood with all utilities at hand.",
    documents: ["Khatauni", "Registry copy"],
    mapQuery: "Premnagar, Dehradun",
  },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  sections: { id: string; heading: string; body: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "how-to-verify-land-records-in-uttarakhand",
    title: "How to Verify Land Records in Uttarakhand",
    category: "Guides",
    excerpt: "A simple step-by-step checklist to confirm ownership and title before you buy land.",
    date: "2026-11-02",
    readTime: "5 min",
    sections: [
      {
        id: "why",
        heading: "Why verification matters",
        body: [
          "Buying land is often the biggest purchase of a lifetime. A missing document or disputed title can turn a good deal into years of litigation.",
          "Verification confirms that the seller is the legal owner and that the land is free of claims.",
        ],
      },
      {
        id: "documents",
        heading: "Documents to check",
        body: [
          "Ask for the Khatauni, the registry (sale deed), and recent tax receipts. Compare the plot number and area across every document.",
          "Check the land-use classification to ensure it permits what you plan to build.",
        ],
      },
      {
        id: "records",
        heading: "Cross-check government records",
        body: [
          "Match the seller's papers with the official revenue records, and visit the tehsil office if anything looks inconsistent.",
          "Always get an encumbrance report to confirm there are no loans or legal holds on the property.",
        ],
      },
    ],
  },
  {
    slug: "best-areas-to-invest-in-dehradun",
    title: "Best Areas to Invest in Dehradun Land",
    category: "Investment",
    excerpt: "Growth corridors worth watching if you are buying land for long-term appreciation.",
    date: "2026-10-18",
    readTime: "4 min",
    sections: [
      {
        id: "growth",
        heading: "Where growth is happening",
        body: [
          "Areas along major road and infrastructure projects tend to appreciate fastest. Look at upcoming connectivity, not just current prices.",
        ],
      },
      {
        id: "tips",
        heading: "Investment tips",
        body: [
          "Prioritise clear title, road access and proximity to schools and hospitals. Visit the site at different times of day before deciding.",
        ],
      },
    ],
  },
];

export const videos = [
  { id: "v1", title: "Plot walkthrough: Sahastradhara Road", platform: "youtube" as const, url: "https://www.youtube.com/shorts/dQw4w9WgXcQ", ytId: "dQw4w9WgXcQ" },
  { id: "v2", title: "Why verified land matters", platform: "instagram" as const, url: "https://www.instagram.com/safesquare", ytId: "" },
  { id: "v3", title: "Raipur investment plot tour", platform: "youtube" as const, url: "https://www.youtube.com/shorts/dQw4w9WgXcQ", ytId: "dQw4w9WgXcQ" },
  { id: "v4", title: "3 documents to ask every seller", platform: "instagram" as const, url: "https://www.instagram.com/safesquare", ytId: "" },
];
