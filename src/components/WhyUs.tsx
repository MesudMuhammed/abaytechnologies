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
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(350 60% 90%) 0%, hsl(30 60% 92%) 100%)" }}>
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4 text-gray-900">
          Our Clients Love Us Because of Our
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {reasons.map((r) => (
            <div key={r.title} className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-4">
                <r.icon className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2 text-gray-900">• {r.title}</h3>
              <p className="text-gray-600 text-sm">{r.description}</p>
            </div>
          ))}
        </div>

        {/* Client logos grid */}
        <div className="grid grid-cols-4 md:grid-cols-5 gap-6 mt-16">
          {clients.map((client) => (
            <div
              key={client}
              className="bg-white/40 rounded-lg p-4 flex items-center justify-center min-h-[80px]"
            >
              <span className="font-heading font-bold text-xs text-gray-500 text-center leading-tight">
                {client}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12">
          <p className="text-gray-600 text-sm max-w-lg">
            We've worked with and helped these companies and many others transform their digital presence. Now, it's your turn.
          </p>
          <a
            href="#portfolio"
            className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            View our works
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
