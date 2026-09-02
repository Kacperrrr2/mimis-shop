export type Product = {
  _id: string;
  name: string;
  slug: string;
  basePrice: number;
  images: string[];
  category: string;
  description: string;
  minimumOrderQuantity: number;
  customizationOptions: {
    upload: boolean;
    text: boolean;
  };
};

export type Order = {
  _id: string;
  userId: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
};

export type MockUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  addresses: {
    label: string;
    street: string;
    city: string;
    postCode: string;
    country: string;
  }[];
};

// Placeholder images — swap for real product photos when available
const PH = (label: string) =>
  `https://placehold.co/800x600/f1ece7/756d69?text=${encodeURIComponent(label)}`;

export const MOCK_PRODUCTS: Product[] = [
  // ── Special Occasions ────────────────────────────────────────────────────
  {
    _id: "1",
    name: "Wedding Photo Magnet",
    slug: "wedding-photo-magnet",
    basePrice: 12.99,
    images: [PH("Wedding Magnet"), PH("Wedding Magnet · back")],
    category: "Special Occasions",
    description:
      "Celebrate your special day with a beautifully personalized photo magnet. Upload your favourite photo and add names or a date — a timeless keepsake for you and your guests.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "2",
    name: "Birthday Magnet Set",
    slug: "birthday-magnet-set",
    basePrice: 9.99,
    images: [PH("Birthday Magnet"), PH("Birthday Magnet · detail")],
    category: "Special Occasions",
    description:
      "Make birthdays unforgettable. A set of custom photo magnets with names and dates — perfect as party favours or a standalone gift.",
    minimumOrderQuantity: 5,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "6",
    name: "Round Photo Magnet",
    slug: "round-photo-magnet",
    basePrice: 8.49,
    images: [PH("Round Magnet")],
    category: "Special Occasions",
    description:
      "A classic round magnet with your chosen photo. Clean edges, vivid print, and strong magnetic backing. Great for baby showers, christenings or any milestone moment.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: false },
  },
  {
    _id: "9",
    name: "Graduation Magnet",
    slug: "graduation-magnet",
    basePrice: 10.49,
    images: [PH("Graduation Magnet")],
    category: "Special Occasions",
    description:
      "Mark the milestone. A personalised graduation magnet with photo, name, year and faculty — a proud keepsake for the graduate and family.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "10",
    name: "Baby Shower Magnet",
    slug: "baby-shower-magnet",
    basePrice: 7.99,
    images: [PH("Baby Shower Magnet")],
    category: "Special Occasions",
    description:
      "Welcome the little one in style. Sweet pastel designs with baby's name and due date — a charming favour for guests to take home.",
    minimumOrderQuantity: 5,
    customizationOptions: { upload: true, text: true },
  },

  // ── For Your Business ─────────────────────────────────────────────────────
  {
    _id: "3",
    name: "Business Card Magnet",
    slug: "business-card-magnet",
    basePrice: 4.99,
    images: [PH("Business Magnet"), PH("Business Magnet · print")],
    category: "For Your Business",
    description:
      "Keep your brand on the fridge. Durable business-card-sized magnets with your logo, contact details and website — a smart alternative to paper cards.",
    minimumOrderQuantity: 50,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "4",
    name: "Restaurant Menu Magnet",
    slug: "restaurant-menu-magnet",
    basePrice: 6.49,
    images: [PH("Menu Magnet")],
    category: "For Your Business",
    description:
      "Put your menu or weekly specials where customers will always find them. Full-colour print, wipe-clean surface, available in multiple sizes.",
    minimumOrderQuantity: 20,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "11",
    name: "Real Estate Agent Magnet",
    slug: "real-estate-agent-magnet",
    basePrice: 5.49,
    images: [PH("Real Estate Magnet")],
    category: "For Your Business",
    description:
      "Stay top-of-mind long after the deal is done. Professional magnets featuring your photo, agency logo and contact info — clients keep them for years.",
    minimumOrderQuantity: 50,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "12",
    name: "Event Promo Magnet",
    slug: "event-promo-magnet",
    basePrice: 3.99,
    images: [PH("Event Magnet")],
    category: "For Your Business",
    description:
      "Promote your next event, open day or product launch. High-impact colour print on a rigid magnet — the promo material that doesn't end up in the bin.",
    minimumOrderQuantity: 100,
    customizationOptions: { upload: true, text: true },
  },

  // ── In Loving Memory ──────────────────────────────────────────────────────
  {
    _id: "5",
    name: "Memorial Keepsake Magnet",
    slug: "memorial-keepsake-magnet",
    basePrice: 14.99,
    images: [PH("Memorial Magnet"), PH("Memorial Magnet · back")],
    category: "In Loving Memory",
    description:
      "A gentle way to remember someone special. Personalised with a portrait, dates and a short message — a meaningful tribute for family and friends.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "13",
    name: "Pet Memorial Magnet",
    slug: "pet-memorial-magnet",
    basePrice: 11.99,
    images: [PH("Pet Memorial Magnet")],
    category: "In Loving Memory",
    description:
      "Honour your beloved pet with a personalised photo magnet. Add their name, breed and the years they brought joy — a quiet tribute on the fridge every day.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: true },
  },

  // ── Calendar Magnets ──────────────────────────────────────────────────────
  {
    _id: "7",
    name: "Calendar Magnet 2025",
    slug: "calendar-magnet-2025",
    basePrice: 7.99,
    images: [PH("Calendar Magnet 2025")],
    category: "Calendar Magnets",
    description:
      "A full-year calendar magnet personalised with your family photo or brand logo. Practical, decorative and kept on the fridge all year long.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "14",
    name: "Mini Monthly Calendar Magnet",
    slug: "mini-monthly-calendar-magnet",
    basePrice: 5.99,
    images: [PH("Mini Calendar Magnet")],
    category: "Calendar Magnets",
    description:
      "A compact month-view calendar magnet. Each sheet features the current month's grid with your custom photo header — peel off when the month ends.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: false },
  },

  // ── More to Discover ──────────────────────────────────────────────────────
  {
    _id: "8",
    name: "Custom Tote Bag",
    slug: "custom-tote-bag",
    basePrice: 24.99,
    images: [PH("Tote Bag"), PH("Tote Bag · detail")],
    category: "More to Discover",
    description:
      "A natural canvas tote bag printed with your design, logo or personal illustration. Eco-friendly and reusable — ideal for events, schools and brand giveaways.",
    minimumOrderQuantity: 10,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "15",
    name: "Personalised Mug",
    slug: "personalised-mug",
    basePrice: 19.99,
    images: [PH("Personalised Mug")],
    category: "More to Discover",
    description:
      "Start every morning with a smile. A ceramic mug wrapped in your favourite photo or custom design — dishwasher safe and available in 11 oz and 15 oz.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: true },
  },
  {
    _id: "16",
    name: "Photo Puzzle",
    slug: "photo-puzzle",
    basePrice: 34.99,
    images: [PH("Photo Puzzle")],
    category: "More to Discover",
    description:
      "Turn your best photo into a 500-piece puzzle. Sturdy cardboard pieces, vibrant colours and a keepsake box — a unique gift that keeps on giving.",
    minimumOrderQuantity: 1,
    customizationOptions: { upload: true, text: false },
  },
];

export const MOCK_PRODUCTS_MAP = Object.fromEntries(
  MOCK_PRODUCTS.map((p) => [p.slug, p]),
);

// ── Mock logged-in user ───────────────────────────────────────────────────────
export const MOCK_USER: MockUser = {
  id: "mock-user-1",
  name: "Anna Kowalska",
  email: "anna@example.com",
  role: "customer",
  addresses: [
    {
      label: "Home",
      street: "ul. Kwiatowa 12/3",
      city: "Kraków",
      postCode: "30-001",
      country: "Poland",
    },
    {
      label: "Work",
      street: "ul. Floriańska 5",
      city: "Kraków",
      postCode: "31-019",
      country: "Poland",
    },
  ],
};

// ── Mock order history ────────────────────────────────────────────────────────
export const MOCK_ORDERS: Order[] = [
  {
    _id: "order-001",
    userId: "mock-user-1",
    items: [
      { name: "Wedding Photo Magnet", quantity: 2, price: 12.99 },
      { name: "Round Photo Magnet", quantity: 1, price: 8.49 },
    ],
    total: 34.47,
    status: "delivered",
    createdAt: "2025-06-15T10:23:00.000Z",
  },
  {
    _id: "order-002",
    userId: "mock-user-1",
    items: [{ name: "Business Card Magnet", quantity: 100, price: 4.99 }],
    total: 499.0,
    status: "shipped",
    createdAt: "2025-07-28T14:05:00.000Z",
  },
  {
    _id: "order-003",
    userId: "mock-user-1",
    items: [
      { name: "Calendar Magnet 2025", quantity: 3, price: 7.99 },
      { name: "Custom Tote Bag", quantity: 10, price: 24.99 },
    ],
    total: 273.87,
    status: "processing",
    createdAt: "2025-08-20T09:45:00.000Z",
  },
  {
    _id: "order-004",
    userId: "mock-user-1",
    items: [{ name: "Memorial Keepsake Magnet", quantity: 1, price: 14.99 }],
    total: 14.99,
    status: "pending",
    createdAt: "2025-08-29T18:30:00.000Z",
  },
];
