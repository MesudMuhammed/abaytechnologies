export type PriceOption = {
  id: string;
  name: string;
  price: number;
  description?: string;
};

export const packagePrices = {
  starter: 22_500,
  growth: 54_500,
  automation: 129_500,
} as const;

export const websiteTypes: PriceOption[] = [
  { id: "company", name: "Basic company website", price: packagePrices.starter, description: "A professional online presence for a small business" },
  { id: "portfolio", name: "Portfolio website", price: 19_500, description: "Showcase your work, services, and achievements" },
  { id: "restaurant", name: "Restaurant or café website", price: 28_500, description: "Menus, locations, enquiries, and reservations" },
  { id: "news", name: "News or articles website", price: 34_500, description: "Publishing tools, categories, and search" },
  { id: "hospital", name: "Healthcare website", price: 39_500, description: "Services, specialists, and appointment requests" },
  { id: "hotel", name: "Hotel website", price: 44_500, description: "Rooms, amenities, galleries, and booking requests" },
  { id: "course", name: "Online course website", price: 54_500, description: "Course catalogue, lessons, and learner access" },
  { id: "ecommerce", name: "E-commerce website", price: 59_500, description: "Product catalogue, cart, and order management" },
  { id: "listing", name: "Listing website", price: 59_500, description: "Searchable listings with filters and enquiries" },
  { id: "real-estate", name: "Real estate website", price: 69_500, description: "Property listings, filters, and lead capture" },
];

export const standardPages: PriceOption[] = [
  { id: "about", name: "About page", price: 1_500 },
  { id: "contact", name: "Contact page", price: 1_500 },
  { id: "services", name: "Services page", price: 2_000 },
];

export const paymentOptions: PriceOption[] = [
  { id: "telebirr", name: "Telebirr payment", price: 7_500 },
  { id: "international", name: "International card payments", price: 12_500 },
];

export const proServices: PriceOption[] = [
  { id: "seo", name: "Advanced SEO setup", price: 9_500 },
  { id: "analytics", name: "Google Analytics setup", price: 3_000 },
  { id: "content", name: "Website content writing", price: 7_500 },
  { id: "blog", name: "Blog platform", price: 5_000 },
  { id: "membership", name: "Membership accounts", price: 12_000 },
  { id: "booking", name: "Booking system", price: 10_000 },
  { id: "multivendor", name: "Multi-vendor marketplace", price: 25_000 },
];

export const EXTRA_PAGE_PRICE = 2_000;
export const EXTRA_LANGUAGE_PRICE = 8_500;

export const formatEtb = (amount: number) => `${new Intl.NumberFormat("en-US").format(amount)} ETB`;