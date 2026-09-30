export type PriceOption = {
  id: string;
  name: string;
  price: number;
  description?: string;
  includedFeatures?: string[];
};

export const packagePrices = {
  starter: 22_500,
  growth: 54_500,
  automation: 129_500,
} as const;

export const websiteTypes: PriceOption[] = [
  { id: "company", name: "Basic company website", price: packagePrices.starter, description: "A professional online presence for a small business", includedFeatures: ["Up to 5 professionally designed pages", "Mobile and tablet optimization", "Contact form with WhatsApp and call buttons", "Basic Google SEO setup", "Performance and security setup", "Two rounds of revisions"] },
  { id: "portfolio", name: "Portfolio website", price: 19_500, description: "Showcase your work, services, and achievements", includedFeatures: ["Up to 5 professionally designed pages", "Project or work showcase gallery", "About and services presentation", "Contact form with WhatsApp and call buttons", "Mobile and tablet optimization", "Basic Google SEO setup", "Two rounds of revisions"] },
  { id: "restaurant", name: "Restaurant or café website", price: 28_500, description: "Menus, locations, enquiries, and reservations", includedFeatures: ["Responsive restaurant website", "Digital food and drinks menu", "Location, opening hours, and map", "Reservation or enquiry form", "WhatsApp and call ordering buttons", "Photo gallery and basic local SEO", "Two rounds of revisions"] },
  { id: "news", name: "News or articles website", price: 34_500, description: "Publishing tools, categories, and search", includedFeatures: ["News publishing dashboard", "Article categories and search", "Author and publication pages", "Mobile-optimized article layouts", "Social sharing and basic SEO", "Contact and newsletter forms", "Two rounds of revisions"] },
  { id: "hospital", name: "Healthcare website", price: 39_500, description: "Services, specialists, and appointment requests", includedFeatures: ["Healthcare services pages", "Doctor or specialist profiles", "Appointment request form", "Location, hours, and emergency contacts", "Mobile and accessibility optimization", "Basic local SEO setup", "Two rounds of revisions"] },
  { id: "hotel", name: "Hotel website", price: 44_500, description: "Rooms, amenities, galleries, and booking requests", includedFeatures: ["Room and suite listings", "Amenities and image galleries", "Booking request form", "Location and nearby attractions", "WhatsApp and call buttons", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
  { id: "course", name: "Online course website", price: 54_500, description: "Course catalogue, lessons, and learner access", includedFeatures: ["Course catalogue and detail pages", "Student registration and login", "Structured lesson pages", "Learner dashboard", "Mobile learning experience", "Basic analytics and SEO", "Two rounds of revisions"] },
  { id: "ecommerce", name: "E-commerce website", price: 59_500, description: "Product catalogue, cart, and order management", includedFeatures: ["Product catalogue and categories", "Shopping cart and checkout", "Customer order management", "Inventory-ready product setup", "Mobile commerce optimization", "Basic analytics and SEO", "Two rounds of revisions"] },
  { id: "listing", name: "Listing website", price: 59_500, description: "Searchable listings with filters and enquiries", includedFeatures: ["Searchable listing directory", "Categories and advanced filters", "Individual listing pages", "Listing enquiry forms", "Management dashboard", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
  { id: "real-estate", name: "Real estate website", price: 69_500, description: "Property listings, filters, and lead capture", includedFeatures: ["Property management dashboard", "Property search and filters", "Detailed property pages and galleries", "Agent and enquiry forms", "Map and location integration", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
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