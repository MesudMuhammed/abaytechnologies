import type { LocationPageProps } from "@/components/LocationPage";

const baseIndustries = [
  "Restaurants & Cafés", "Retail Shops", "Real Estate", "Hotels & Guest Houses",
  "Clinics", "Import/Export", "Construction", "Schools & Training",
  "Beauty & Salons", "Logistics", "Law & Consulting", "NGOs",
];

const commonFaqs = (area: string): { q: string; a: string }[] => [
  {
    q: `How much does a website cost for a business in ${area}?`,
    a: "Our current packages start at 22,500 Birr for a starter business website, 54,500 Birr for a growth build with SEO and lead capture, and 129,500 Birr for a full business automation system. Payment plans are available.",
  },
  {
    q: `Do you meet clients in ${area}?`,
    a: `Yes. We are based in Addis Ababa at 2P7X+W5G, Sengatera, and we meet clients in ${area} in person or over a call, whichever you prefer.`,
  },
  {
    q: "How long does it take?",
    a: "Most sites launch in two to four weeks. Larger e-commerce or system builds take six to eight weeks.",
  },
  {
    q: "Can you help my business show up on Google Maps?",
    a: "Yes. We set up and optimise your Google Business Profile alongside the website so people searching nearby can find and call you.",
  },
  {
    q: "Can customers pay through Telebirr or CBE Birr?",
    a: "Yes. We integrate Telebirr, CBE Birr and card payments where your business needs online payment.",
  },
];

export const subCities: LocationPageProps[] = [
  {
    city: "Bole",
    region: "Addis Ababa",
    slug: "bole",
    service: "Website Design",
    intro:
      "Bole is the most competitive commercial area in Addis Ababa, and customers there compare businesses on their phones before they choose. We build websites for Bole restaurants, shops, offices and property firms that turn those searches into calls and visits.",
    industries: baseIndustries,
    faqs: commonFaqs("Bole"),
  },
  {
    city: "Kazanchis",
    region: "Addis Ababa",
    slug: "kazanchis",
    service: "Website Development",
    intro:
      "Kazanchis is where offices, NGOs, agencies and hotels sit side by side. We build websites for Kazanchis organisations that explain what you do clearly and capture enquiries from partners, donors and customers.",
    industries: baseIndustries,
    faqs: commonFaqs("Kazanchis"),
  },
  {
    city: "Piassa",
    region: "Addis Ababa",
    slug: "piassa",
    service: "Website Design",
    intro:
      "Piassa traders and family businesses have decades of reputation offline and almost nothing online. We build simple, fast websites that put your shop, prices and location in front of customers who search before they travel.",
    industries: baseIndustries,
    faqs: commonFaqs("Piassa"),
  },
  {
    city: "Kirkos",
    region: "Addis Ababa",
    slug: "kirkos",
    service: "Digital Marketing",
    intro:
      "Kirkos businesses compete for the same nearby customers every day. We combine a conversion-focused website with local search and paid campaigns so people in the area find you first.",
    industries: baseIndustries,
    faqs: commonFaqs("Kirkos"),
  },
  {
    city: "Megenagna",
    region: "Addis Ababa",
    slug: "megenagna",
    service: "Website Design",
    intro:
      "Megenagna sees enormous daily foot traffic, but the buying decision often happens on a phone before anyone arrives. We build websites that make your shop, clinic or office the obvious choice in the area.",
    industries: baseIndustries,
    faqs: commonFaqs("Megenagna"),
  },
  {
    city: "CMC",
    region: "Addis Ababa",
    slug: "cmc",
    service: "Website Design",
    intro:
      "CMC and the surrounding residential areas are full of growing service businesses, schools and property developments. We build websites that make them easy to find, easy to trust, and easy to contact.",
    industries: baseIndustries,
    faqs: commonFaqs("CMC"),
  },
];

export const subCityBySlug = (slug?: string) => subCities.find((c) => c.slug === slug);
