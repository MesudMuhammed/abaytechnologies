
import yehuannaImg from "@/assets/portfolio/yehuannalaw.webp";
import havanImg from "@/assets/portfolio/havan.webp";

const portfolioItems = [
  {
    name: "Yehuanna Law Office",
    industryModel: "Law Firm & Legal Services",
    features: "Practice areas (corporate, investment, real estate, disputes), attorney profile, consultation requests",
    image: yehuannaImg,
    url: "https://yehuannalaw.vercel.app/",
  },
  {
    name: "Havan Academy",
    industryModel: "Online Education Platform",
    features: "Freshman courses for Natural & Social Science, video lectures, study notes, student sign-up",
    image: havanImg,
    url: "https://havanacadamy.vercel.app/",
  },
];

const categories = ["Website Design", "Brand Identity", "Digital Marketing", "ERP Solutions"];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
          Websites <span className="text-gradient-orange underline decoration-primary underline-offset-4">we built</span>
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-6 mb-6">
          {categories.map((cat) => (
            <span key={cat} className="font-heading font-bold text-sm text-foreground/80">• {cat}</span>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <p className="text-foreground/60 text-sm max-w-lg">
            Real websites designed and built by Abay Technologies — live, fast, and working for their owners today.
          </p>
          <a
            href="#contact"
            className="inline-block border border-primary text-primary px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap"
          >
            Get a website like this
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
                  alt={`${item.industryModel} website by Abay Technologies — ${item.name}`}
                  className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-5 sm:w-3/5">
                <p className="text-foreground/50 text-xs mb-1">
                  <span className="font-bold text-foreground/70">Industry:</span> {item.industryModel} <span className="text-foreground/40">({item.name})</span>
                </p>
                <p className="text-foreground/50 text-xs">
                  <span className="font-bold text-foreground/70">What we built:</span> {item.features}
                </p>
                <p className="text-primary text-xs font-semibold mt-3">Visit live website →</p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contact" className="text-primary text-sm font-semibold hover:underline">
            Start your project with us →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
