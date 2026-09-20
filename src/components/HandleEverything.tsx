const steps = [
  { no: "01", title: "Discover", desc: "We learn about your business, audience, objectives, and requirements." },
  { no: "02", title: "Plan", desc: "We develop the structure, content direction, and strategy for your project." },
  { no: "03", title: "Design", desc: "We create a professional visual experience aligned with your brand." },
  { no: "04", title: "Develop", desc: "We build and test your website for performance, responsiveness, and usability." },
  { no: "05", title: "Launch", desc: "We take your website live and make sure everything is working correctly." },
  { no: "06", title: "Support", desc: "We remain available for updates, maintenance, and future improvements." },
];

const HandleEverything = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Heading */}
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold leading-[1.05] text-foreground">
              Our
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">Approach</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-3 bg-primary/70 -z-0"
                />
              </span>
            </h2>
            <p className="text-foreground/70 text-base leading-relaxed mt-6 max-w-md">
              A clear, structured process from the first conversation to long-term support — so you always know what happens next.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-4 rounded-full text-base transition-colors shadow-lg"
            >
              Request a Consultation
            </a>
          </div>

          {/* Right: process steps */}
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {steps.map((s) => (
              <div key={s.no}>
                <p className="font-heading font-extrabold text-primary text-sm tracking-widest mb-2">
                  {s.no} — {s.title}
                </p>
                <p className="text-foreground/60 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HandleEverything;
