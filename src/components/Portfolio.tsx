import ambassadorImg from "@/assets/portfolio/ambassador.webp";
import admassImg from "@/assets/portfolio/admass.webp";
import alnajahImg from "@/assets/portfolio/alnajah.webp";
import engdaImg from "@/assets/portfolio/engda.webp";
import hermafriqImg from "@/assets/portfolio/hermafriq.webp";
import southgateImg from "@/assets/portfolio/southgate.jpg?w=800&format=webp";

const portfolioItems = [
  {
    name: "Ambassador Mall",
    industryModel: "Retail & Commercial Mall",
    features: "Interactive store directory, high-speed mobile navigation, WhatsApp customer flow",
    image: ambassadorImg,
    url: "https://ambassadormall.com.et/",
  },
  {
    name: "Admass Travel",
    industryModel: "Travel & Tour Booking",
    features: "Tour package showcase, inquiry-driven layout, fast image galleries",
    image: admassImg,
    url: "https://admasstravel.com/",
  },
  {
    name: "Alnajah Trading",
    industryModel: "Import & Trading Company",
    features: "Custom brand presentation, product catalog, clean information architecture",
    image: alnajahImg,
    url: "https://al-najahtrading.com/",
  },
  {
    name: "Engda Coffee",
    industryModel: "Coffee Export Brand",
    features: "Product storytelling, export inquiry flow, elegant brand identity",
    image: engdaImg,
    url: "https://engdacoffee.com/",
  },
  {
    name: "Hermafriq FZE",
    industryModel: "International Business Brand",
    features: "Multi-market presentation, responsive layouts, direct lead capture",
    image: hermafriqImg,
    url: "https://hermafriq.com/",
  },
  {
    name: "Southgate Hotel Apartment",
    industryModel: "Hotel & Hospitality",
    features: "Room showcase, booking-ready structure, direct call and WhatsApp actions",
    image: southgateImg,
    url: "https://southgatehotelapartment.com/",
  },
];

const categories = ["Website Design", "Brand Identity", "Digital Marketing", "ERP Solutions"];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
          Website <span className="text-gradient-orange underline decoration-primary underline-offset-4">standards</span> we build
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-6 mb-6">
          {categories.map((cat) => (
            <span key={cat} className="font-heading font-bold text-sm text-foreground/80">• {cat}</span>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <p className="text-foreground/60 text-sm max-w-lg">
            Explore the calibre of design, speed, and customer-converting architecture we engineer for your business — the level of quality you can expect when you partner with Abay Technologies.
          </p>
          <a
            href="#contact"
            className="inline-block border border-primary text-primary px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap"
          >
            Build a website like this
          </a>
        </div>

        {/* Standards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {portfolioItems.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-colors group flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.industryModel} website design standard — ${item.name}`}
                  className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-5 sm:w-3/5">
                <p className="text-foreground/50 text-xs mb-1">
                  <span className="font-bold text-foreground/70">Industry model:</span> {item.industryModel} <span className="text-foreground/40">({item.name})</span>
                </p>
                <p className="text-foreground/50 text-xs">
                  <span className="font-bold text-foreground/70">Features built in:</span> {item.features}
                </p>
                <p className="text-primary text-xs font-semibold mt-3">Get a website to this standard →</p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contact" className="text-primary text-sm font-semibold hover:underline">
            Get a website to this standard →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
