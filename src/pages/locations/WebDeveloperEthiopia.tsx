import LocationPage from "@/components/LocationPage";

const WebDeveloperEthiopiaPage = () => (
  <LocationPage
    city="Ethiopia"
    region="Ethiopia"
    slug="web-developer-ethiopia"
    service="Web Development"
    intro="Looking for a serious web developer in Ethiopia? Mesud Technologies is a full-stack web development team building modern, fast, secure websites and web applications for Ethiopian businesses — from marketing sites and e-commerce stores to custom ERP systems and booking engines."
    industries={[
      "Custom Web Apps", "E-commerce Platforms", "ERP Systems",
      "Booking Engines", "Real Estate Portals", "School Management Systems",
      "Hospital/Clinic Systems", "Logistics Dashboards", "POS Integrations",
      "API Integrations", "Telebirr/CBE Birr", "Mobile-Responsive Sites",
    ]}
    faqs={[
      { q: "Which technologies do you build with?", a: "Modern, production-grade stacks: React, TypeScript, Tailwind, Node.js, PostgreSQL, and headless CMS where it makes sense. We pick the stack that fits the project — never the trendiest one." },
      { q: "Can you build a custom web application, not just a website?", a: "Yes. We build full custom applications — dashboards, ERP, booking systems, marketplaces — anything your business workflow needs." },
      { q: "Do you handle hosting and maintenance in Ethiopia?", a: "Yes. We handle hosting setup, domains, SSL, security updates and ongoing maintenance so you can focus on running your business." },
      { q: "Are your websites optimized for slow Ethiopian internet?", a: "Yes — we obsess over performance. Our sites load fast even on 3G connections, which matters massively for the Ethiopian market." },
      { q: "Can I see your portfolio?", a: "Yes — visit our portfolio page to see real Ethiopian client projects with before/after results." },
    ]}
  />
);

export default WebDeveloperEthiopiaPage;
