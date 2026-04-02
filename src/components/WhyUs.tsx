import { Eye, Clock, Lightbulb, HeartHandshake } from "lucide-react";

const reasons = [
  { icon: Lightbulb, title: "Industry Knowledge", description: "We take time to understand our clients' business sector thoroughly." },
  { icon: Clock, title: "Timely Delivery", description: "We push through with grit and meet deadlines, every time." },
  { icon: Eye, title: "Project Transparency", description: "Our clients can track their project progress with ease at any stage." },
  { icon: HeartHandshake, title: "Post-Delivery Care", description: "We would not abandon them. We keep their digital presence thriving." },
];

const clients = [
  "Ambassador Mall", "Enderase Properties", "Century Mall", "DG Vision Wellness and Apartments",
  "Addis Ababa City Administration Revenues Bureau", "Lighthouse Real Estate", "Haile Hotels and Resorts",
  "South Gate Hotel Apartment", "The Hot Dog Gourmet", "Hedasse Grand Mall", "Sunrise Real Estate",
  "Gofer Coffee", "Universal Medical & Business College", "Danke Tour & Travel", "Shemeta",
  "Admass Travel Agency", "Precision Image", "Addis Crafts", "Reach Ethiopia", "AEO Ethiopia",
];

const WhyUs = () => {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4">
          Our Clients Love Us Because of Our
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {reasons.map((r) => (
            <div key={r.title} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <r.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">• {r.title}</h3>
              <p className="text-foreground/60 text-sm">{r.description}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-foreground/60 text-sm mt-12 mb-8 max-w-2xl mx-auto">
          We've worked with and helped these companies and many others transform their digital presence. Now, it's your turn.
        </p>

        {/* Scrolling client logos */}
        <div className="overflow-hidden relative mt-8">
          <div className="flex animate-scroll-left gap-4 w-max">
            {[...clients, ...clients].map((client, i) => (
              <div key={`${client}-${i}`} className="bg-card border border-border rounded px-5 py-3 whitespace-nowrap">
                <span className="font-heading font-semibold text-xs text-foreground/70">{client}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <a href="#portfolio" className="text-primary font-semibold text-sm hover:underline">
            View our works →
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
