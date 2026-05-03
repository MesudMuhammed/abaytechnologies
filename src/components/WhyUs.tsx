import clientLogos from "@/assets/client-logos.png";

const reasons = [
  { title: "Industry Knowledge", description: "We take time to understand our clients' business sector thoroughly." },
  { title: "Project Transparency", description: "Our clients can track their project progress with ease at any stage." },
  { title: "Timely Delivery", description: "We push through with grit and meet deadlines, every time." },
  { title: "Post-Delivery Care", description: "We would not abandon them. We keep their digital presence thriving." },
];

const WhyUs = () => {
  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Heading + CTA */}
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-[1.05] text-white">
              Our Clients{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Love Us</span>
                <span aria-hidden="true" className="absolute left-0 right-0 bottom-1 h-3 bg-primary -z-0" />
              </span>
              <br />
              Because of Our
            </h2>

            <a
              href="#portfolio"
              className="inline-block mt-10 px-10 py-4 rounded-full font-bold text-white shadow-lg hover:opacity-90 transition-opacity"
              style={{ background: "linear-gradient(90deg, hsl(32 100% 50%), hsl(20 100% 55%))" }}
            >
              Join our clients list
            </a>
          </div>

          {/* Right: 2x2 reasons grid */}
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {reasons.map((r) => (
              <div key={r.title}>
                <h3 className="font-heading font-extrabold text-xl mb-3 text-primary">
                  • {r.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client logos — blended natively into background */}
        <div className="mt-20">
          <img
            src={clientLogos}
            alt="Our clients including Century Mall, Lighthouse Real Estate, Haile Hotels, Sunrise Real Estate, Gofer Coffee, and more"
            className="w-full block"
            style={{ mixBlendMode: "luminosity", opacity: 0.85 }}
            loading="lazy"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-10">
          <p className="text-white/70 text-sm max-w-lg">
            We've worked with and helped these companies and many others transform their digital presence. Now, it's your turn.
          </p>
          <a
            href="#portfolio"
            className="inline-block px-10 py-4 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(90deg, hsl(32 100% 50%), hsl(20 100% 55%))" }}
          >
            View our works
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
