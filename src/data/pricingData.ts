export type PriceOption = {
  id: string;
  name: string;
  price: number;
  description?: string;
};

export const websiteTypes: PriceOption[] = [
  { id: "company", name: "Basic company website", price: 4_999, description: "A professional online presence for a small business" },
  { id: "portfolio", name: "Portfolio website", price: 4_999, description: "Showcase your work, services, and achievements" },
  { id: "restaurant", name: "Restaurant or café website", price: 8_999, description: "Menus, locations, enquiries, and reservations" },
  { id: "news", name: "News or articles website", price: 9_999, description: "Publishing tools, categories, and search" },
  { id: "hospital", name: "Healthcare website", price: 11_999, description: "Services, specialists, and appointment requests" },
  { id: "hotel", name: "Hotel website", price: 12_999, description: "Rooms, amenities, galleries, and booking requests" },
  { id: "course", name: "Online course website", price: 13_999, description: "Course catalogue, lessons, and learner access" },
  { id: "ecommerce", name: "E-commerce website", price: 14_999, description: "Product catalogue, cart, and order management" },
  { id: "listing", name: "Listing website", price: 14_999, description: "Searchable listings with filters and enquiries" },
  { id: "real-estate", name: "Real estate website", price: 16_999, description: "Property listings, filters, and lead capture" },
];

export const standardPages: PriceOption[] = [
  { id: "about", name: "About page", price: 600 },
  { id: "contact", name: "Contact page", price: 600 },
  { id: "services", name: "Services page", price: 800 },
];

export const paymentOptions: PriceOption[] = [
  { id: "telebirr", name: "Telebirr payment", price: 2_500 },
  { id: "international", name: "International card payments", price: 5_000 },
];

export const proServices: PriceOption[] = [
  { id: "seo", name: "Advanced SEO setup", price: 3_000 },
  { id: "analytics", name: "Google Analytics setup", price: 1_500 },
  { id: "content", name: "Website content writing", price: 3_000 },
  { id: "blog", name: "Blog platform", price: 2_000 },
  { id: "membership", name: "Membership accounts", price: 4_000 },
  { id: "booking", name: "Booking system", price: 4_000 },
  { id: "multivendor", name: "Multi-vendor marketplace", price: 8_000 },
];

export const EXTRA_PAGE_PRICE = 750;
export const EXTRA_LANGUAGE_PRICE = 3_500;

export const formatEtb = (amount: number) => `${new Intl.NumberFormat("en-US").format(amount)} ETB`;