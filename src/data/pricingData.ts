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
  { id: "company", name: "Basic company website", price: 7_000, description: "A professional online presence for a small business", includedFeatures: ["Professional homepage design", "Mobile and tablet optimization", "WhatsApp and call buttons", "Basic Google SEO setup", "Contact enquiry functionality", "Two rounds of revisions"] },
  { id: "ecommerce", name: "E-commerce website", price: 20_000, description: "Sell products and manage customer orders online", includedFeatures: ["Product catalogue and categories", "Shopping cart and checkout", "Customer order management", "Inventory-ready product setup", "Mobile commerce optimization", "Basic analytics and SEO", "Two rounds of revisions"] },
  { id: "real-estate", name: "Real estate website", price: 23_000, description: "Property listings, filters, and lead capture", includedFeatures: ["Property management dashboard", "Property search and filters", "Detailed property pages and galleries", "Agent and enquiry forms", "Map and location integration", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
  { id: "listing", name: "Listing website", price: 23_000, description: "Searchable listings with filters and enquiries", includedFeatures: ["Searchable listing directory", "Categories and advanced filters", "Individual listing pages", "Listing enquiry forms", "Management dashboard", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
  { id: "freelance", name: "Freelance website", price: 27_000, description: "A service marketplace for clients and professionals", includedFeatures: ["Freelancer and client accounts", "Service or project listings", "Search and category filters", "Profile and portfolio pages", "Enquiry or proposal workflow", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
  { id: "hospital", name: "Hospital website", price: 15_000, description: "Services, specialists, and appointment requests", includedFeatures: ["Healthcare services pages", "Doctor or specialist profiles", "Appointment request form", "Location, hours, and emergency contacts", "Mobile and accessibility optimization", "Basic local SEO setup", "Two rounds of revisions"] },
  { id: "course", name: "Online course website", price: 25_000, description: "Course catalogue, lessons, and learner access", includedFeatures: ["Course catalogue and detail pages", "Student registration and login", "Structured lesson pages", "Learner dashboard", "Mobile learning experience", "Basic analytics and SEO", "Two rounds of revisions"] },
  { id: "news", name: "News and articles website", price: 15_000, description: "Publishing tools, categories, and search", includedFeatures: ["News publishing dashboard", "Article categories and search", "Author and publication pages", "Mobile-optimized article layouts", "Social sharing and basic SEO", "Contact and newsletter forms", "Two rounds of revisions"] },
  { id: "hotel", name: "Hotel website", price: 25_000, description: "Rooms, amenities, galleries, and booking requests", includedFeatures: ["Room and suite listings", "Amenities and image galleries", "Booking request form", "Location and nearby attractions", "WhatsApp and call buttons", "Mobile optimization and basic SEO", "Two rounds of revisions"] },
  { id: "restaurant", name: "Restaurant and café website", price: 18_000, description: "Menus, locations, enquiries, and reservations", includedFeatures: ["Responsive restaurant website", "Digital food and drinks menu", "Location, opening hours, and map", "Reservation or enquiry form", "WhatsApp and call ordering buttons", "Photo gallery and basic local SEO", "Two rounds of revisions"] },
  { id: "portfolio", name: "Portfolio website", price: 7_000, description: "Showcase your work, services, and achievements", includedFeatures: ["Professional portfolio homepage", "Project or work showcase gallery", "About and services presentation", "Contact enquiry functionality", "Mobile and tablet optimization", "Basic Google SEO setup", "Two rounds of revisions"] },
  { id: "fashion", name: "Fashion website", price: 10_000, description: "Present collections, products, and your fashion brand", includedFeatures: ["Fashion-focused visual design", "Collection and lookbook galleries", "Product or service showcase", "Social media and contact links", "Mobile and tablet optimization", "Basic Google SEO setup", "Two rounds of revisions"] },
];

export const standardPages: PriceOption[] = [
  { id: "about", name: "About us", price: 1_000 },
  { id: "contact", name: "Contact us", price: 1_000 },
  { id: "services", name: "Services page", price: 1_000 },
];

export const paymentOptions: PriceOption[] = [
  { id: "telebirr", name: "Telebirr payment", price: 7_500 },
  { id: "international", name: "International card payments", price: 12_500 },
];

export const proServices: PriceOption[] = [
  { id: "seo", name: "SEO (Search Engine Optimization)", price: 4_000 },
  { id: "analytics", name: "Google Analytics setup", price: 3_000 },
  { id: "content", name: "Website content creation", price: 4_000 },
  { id: "blog", name: "Blog platform", price: 5_000 },
  { id: "membership", name: "Membership accounts", price: 12_000 },
  { id: "booking", name: "Booking system", price: 10_000 },
  { id: "multivendor", name: "Multi-vendor marketplace", price: 25_000 },
];

export const EXTRA_PAGE_PRICE = 1_000;
export const EXTRA_LANGUAGE_PRICE = 5_000;

export const formatEtb = (amount: number) => `${new Intl.NumberFormat("en-US").format(amount)} ETB`;
export const formatBirr = (amount: number) => `${new Intl.NumberFormat("en-US").format(amount)} Birr`;