const reasons = [
  { title: "Business-Focused Strategy", description: "We first understand your business, your audience, and your goals before we design your solution." },
  { title: "Professional Design", description: "We create modern, clear, and memorable digital experiences that represent your brand professionally." },
  { title: "Reliable Development", description: "We build fast, responsive, secure websites that work smoothly across devices." },
  { title: "Long-Term Support", description: "Our relationship does not end when your website goes live. We remain available to maintain and improve your digital presence." },
];

const WhyUs = () => {
  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Heading + CTA */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-[1.05] text-white">
              Digital Solutions{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Designed</span>
                <span aria-hidden="true" className="absolute left-0 right-0 bottom-1 h-3 bg-primary -z-0" />
              </span>
              <br />
              Around Your Business
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mt-6 max-w-md">
              Your website is an important part of how customers experience your company.
            </p>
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


        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-10">
          <p className="text-white/70 text-sm max-w-lg">
            We combine strategy, design, technology, and digital marketing to create digital experiences that are professional, effective, and built around your business objectives.
          </p>
          <a
            href="#portfolio"
            className="inline-block px-10 py-4 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(90deg, hsl(32 100% 50%), hsl(20 100% 55%))" }}
          >
            View Our Work
          </a>
        </div>

      </div>
    </section>
  );
};

export default WhyUs;
