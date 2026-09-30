export type PriceOption = {
  id: string;
  name: string;
  price: number;
  description?: string;
};

export const packagePrices = {
  starter: 14_900,
  growth: 34_900,
  automation: 89_900,
} as const;

export const websiteTypes: PriceOption[] = [
  { id: "company", name: "Basic company website", price: packagePrices.starter, description: "A professional online presence for a small business" },
  { id: "portfolio", name: "Portfolio website", price: 12_900, description: "Showcase your work, services, and achievements" },
  { id: "restaurant", name: "Restaurant or café website", price: 19_900, description: "Menus, locations, enquiries, and reservations" },
  { id: "news", name: "News or articles website", price: 24_900, description: "Publishing tools, categories, and search" },
  { id: "hospital", name: "Healthcare website", price: 29_900, description: "Services, specialists, and appointment requests" },
  { id: "hotel", name: "Hotel website", price: 34_900, description: "Rooms, amenities, galleries, and booking requests" },
  { id: "course", name: "Online course website", price: 39_900, description: "Course catalogue, lessons, and learner access" },
  { id: "ecommerce", name: "E-commerce website", price: 39_900, description: "Product catalogue, cart, and order management" },
  { id: "listing", name: "Listing website", price: 44_900, description: "Searchable listings with filters and enquiries" },
  { id: "real-estate", name: "Real estate website", price: 49_900, description: "Property listings, filters, and lead capture" },
];

export const standardPages: PriceOption[] = [
  { id: "about", name: "About page", price: 1_500 },
  { id: "contact", name: "Contact page", price: 1_500 },
  { id: "services", name: "Services page", price: 2_000 },
];

export const paymentOptions: PriceOption[] = [
  { id: "telebirr", name: "Telebirr payment", price: 6_000 },
  { id: "international", name: "International card payments", price: 12_000 },
];

export const proServices: PriceOption[] = [
  { id: "seo", name: "Advanced SEO setup", price: 7_500 },
  { id: "analytics", name: "Google Analytics setup", price: 3_000 },
  { id: "content", name: "Website content writing", price: 7_500 },
  { id: "blog", name: "Blog platform", price: 5_000 },
  { id: "membership", name: "Membership accounts", price: 12_000 },
  { id: "booking", name: "Booking system", price: 10_000 },
  { id: "multivendor", name: "Multi-vendor marketplace", price: 25_000 },
];

export const EXTRA_PAGE_PRICE = 2_000;
export const EXTRA_LANGUAGE_PRICE = 7_500;

export const formatEtb = (amount: number) => `${new Intl.NumberFormat("en-US").format(amount)} ETB`;