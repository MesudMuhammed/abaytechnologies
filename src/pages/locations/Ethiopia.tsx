import LocationPage from "@/components/LocationPage";

const EthiopiaPage = () => (
  <LocationPage
    city="Ethiopia"
    region="Ethiopia"
    slug="ethiopia"
    service="Website Design"
    intro="Abay Technologies builds high-converting websites for businesses across Ethiopia — from Addis Ababa and Adama to Hawassa, Bahir Dar, Mekelle and Dire Dawa. We help Ethiopian companies stop renting space on Facebook and start owning customer-acquisition systems that work 24/7."
    industries={[
      "Coffee Exporters", "Agro-Processing", "Hotels & Lodges",
      "Tour Operators", "Real Estate", "Manufacturing",
      "Healthcare", "Education", "Financial Services",
      "Logistics & Transport", "Government & NGOs", "Diaspora Services",
    ]}
    faqs={[
      { q: "Do you build websites for businesses outside Addis Ababa?", a: "Yes — we serve clients across Ethiopia and many regions remotely. Most of our process is online so location is never a blocker." },
      { q: "How much does a website cost in Ethiopia?", a: "Current pricing starts at 19,999 Birr for a starter business website and scales by features. We publish prices openly in Ethiopian Birr so you know exactly what you're paying — see our pricing page." },
      { q: "Can you build websites for Ethiopian businesses targeting the diaspora?", a: "Absolutely. We build sites optimized for both local Ethiopian users and the global diaspora — with multi-currency, English/Amharic, and international payment options." },
      { q: "Do you offer SEO that ranks in Ethiopia?", a: "Yes. We specialize in local SEO — ranking for searches like 'website design Ethiopia', city names, and industry keywords your customers actually use." },
      { q: "What if my website doesn't bring customers?", a: "If your website doesn't generate leads in 60 days, we fix it — free. That's our written guarantee." },
    ]}
  />
);

export default EthiopiaPage;
