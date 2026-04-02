const portfolioItems = [
  {
    client: "Ambassador Mall",
    deliverables: "Web design, web development, Digital Marketing",
    image: "https://wubsites.com/images/n/screenshot-2024-05-26-at-11.25.57-at-nightoptimized-940.jpg",
    url: "https://ambassadormall.com.et/",
  },
  {
    client: "Admass Travel",
    deliverables: "Web design, web development",
    image: "https://wubsites.com/images/8/screenshot-2024-05-26-at-11.24.21-at-nightoptimized-940.jpg",
    url: "https://admasstravel.com/",
  },
  {
    client: "Alnajah Trading",
    deliverables: "Brand identity design, web copywriting, web design, web development",
    image: "https://wubsites.com/images/p/screenshot-2024-05-26-at-11.25.10-at-nightoptimized-940.jpg",
    url: "https://al-najahtrading.com/",
  },
  {
    client: "Engda Coffee",
    deliverables: "Web copywriting, web design, web development",
    image: "https://wubsites.com/images/l/screenshot-2024-05-26-at-11.29.13-at-nightoptimized-940.jpg",
    url: "https://engdacoffee.com/",
  },
  {
    client: "Hermafriq FZE",
    deliverables: "Web copywriting, design, web development, Digital Marketing",
    image: "https://wubsites.com/images/p/screenshot-2024-05-26-at-11.30.46-at-nightoptimized-940.jpg",
    url: "https://hermafriq.com/",
  },
  {
    client: "Southgate Hotel Apartment",
    deliverables: "Web design, web development, Digital Marketing",
    image: "https://wubsites.com/images/m/screenshot-2024-05-26-at-11.34.41-at-nightoptimized-940.jpg",
    url: "https://southgatehotelapartment.com/",
  },
];

const categories = ["Website Design", "Brand Identity", "Digital Marketing", "ERP Solutions"];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
          Some of our <span className="text-gradient-orange underline decoration-primary underline-offset-4">works</span>
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-6 mb-6">
          {categories.map((cat) => (
            <span key={cat} className="font-heading font-bold text-sm text-foreground/80">• {cat}</span>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <p className="text-foreground/60 text-sm max-w-lg">
            Our portfolio is a testament to our passion for creating digital experiences that not only look great but also deliver measurable results for our clients.
          </p>
          <a
            href="#contact"
            className="inline-block border border-primary text-primary px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Contact us now
          </a>
        </div>

        {/* Portfolio grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {portfolioItems.map((item) => (
            <a
              key={item.client}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-colors group flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.client} website`}
                  className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-5 sm:w-3/5">
                <p className="text-foreground/50 text-xs mb-1">
                  <span className="font-bold text-foreground/70">Client:</span> {item.client}
                </p>
                <p className="text-foreground/50 text-xs">
                  <span className="font-bold text-foreground/70">Deliverables:</span> {item.deliverables}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contact" className="text-primary text-sm font-semibold hover:underline">
            Request our full profile →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
