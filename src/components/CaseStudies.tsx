import { ExternalLink } from "lucide-react";

const cases = [
  {
    name: "Universal.edu.et",
    services: ["Branding", "Web Design and Development", "Social Media Advertising"],
    outcome: "We revamped their online identity, creating a user-friendly and visually appealing website. Our targeted social media campaigns increased online engagement by 40%.",
  },
  {
    name: "Danketour.com",
    services: ["Comprehensive Web Development", "SEO Optimization"],
    outcome: "Saw a 50% increase in organic traffic and a 30% rise in tour bookings within six months of launching the new website.",
  },
  {
    name: "Ufcable.com",
    services: ["Website Design", "ERP System Development", "Social Media Advertising"],
    outcome: "We integrated a customized ERP system to streamline operations and developed an engaging website, resulting in a 25% boost in user retention.",
  },
];

const CaseStudies = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4">
          Case <span className="text-gradient-orange">Studies</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Elevate your digital presence with Wubsites. Here are some of our standout projects.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c) => (
            <div key={c.name} className="bg-card border border-border rounded-xl p-8 card-shadow hover:border-primary transition-colors">
              <div className="flex items-center gap-2 mb-6">
                <ExternalLink className="w-5 h-5 text-primary" />
                <h3 className="font-heading text-xl font-bold">{c.name}</h3>
              </div>
              <div className="mb-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Services Provided</p>
                <div className="flex flex-wrap gap-2">
                  {c.services.map((s) => (
                    <span key={s} className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Outcome</p>
                <p className="text-sm text-foreground/80 leading-relaxed">{c.outcome}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
