import LocationPage from "@/components/LocationPage";

const AddisAbabaPage = () => (
  <LocationPage
    city="Addis Ababa"
    region="Ethiopia"
    slug="addis-ababa"
    service="Website Design"
    intro="Abay Technologies is the #1 customer-acquisition web agency in Addis Ababa. We don't just design pretty pages — we build conversion systems that turn visitors into leads, calls, and paying customers for businesses across Bole, Kazanchis, CMC, Megenagna and beyond."
    industries={[
      "Real Estate", "Hotels & Resorts", "Restaurants & Cafés",
      "Construction", "Import/Export", "Health Clinics",
      "Schools & Colleges", "Tour & Travel", "Retail & E-commerce",
      "Law Firms", "Manufacturing", "NGOs",
    ]}
    faqs={[
      { q: "How much does a website cost in Addis Ababa?", a: "Our current packages start from 19,999 Birr for a starter business website and scale up based on features. Full pricing is on our pricing page — no hidden costs, no USD shock invoices." },
      { q: "How long does it take to build a website in Addis Ababa?", a: "Most websites launch in 2–4 weeks. Larger e-commerce or ERP integrations take 6–8 weeks. We move fast because we use a proven system." },
      { q: "Do you work with small businesses in Addis Ababa?", a: "Yes. From a single café in Bole to enterprise hotels — if you're serious about getting customers from your website, we'll build the right system for your budget." },
      { q: "Can you integrate Telebirr or CBE Birr?", a: "Yes. We build local payment integrations including Telebirr, CBE Birr, Awash and international card processing for Ethiopians abroad." },
      { q: "Do you offer support after launch?", a: "Always. Support continues even on weekends and holidays. We treat every client as a long-term partnership, not a one-off project." },
    ]}
  />
);

export default AddisAbabaPage;
