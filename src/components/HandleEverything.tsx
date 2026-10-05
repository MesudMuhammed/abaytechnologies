const serviceIcons = [
  { emoji: "🎨", label: "Graphic design" },
  { emoji: "🔍", label: "SEO" },
  { emoji: "✍️", label: "Copywriting" },
  { emoji: "🛡️", label: "24/7 support" },
  { emoji: "🌐", label: "Domain name registration" },
  { emoji: "📧", label: "Email setup" },
  { emoji: "📊", label: "Digital marketing" },
  { emoji: "🔒", label: "Secured Hosting" },
];

const HandleEverything = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Heading */}
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold leading-[1.05] text-foreground">
              We handle
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">everything</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-3 bg-primary/70 -z-0"
                />
              </span>
              <br />
              so you don&rsquo;t
              <br />
              have to
            </h2>
          </div>

          {/* Right: Service icons grid */}
          <div className="grid grid-cols-4 gap-4">
            {serviceIcons.map(({ emoji, label }) => (
              <div key={label} className="service-icon-item group flex flex-col items-center gap-2 text-center">
                <div className="service-icon-orbit w-16 h-16 rounded-full border border-primary/15 bg-primary/10 flex items-center justify-center text-2xl">
                  <span className="service-icon-glyph" aria-hidden="true">{emoji}</span>
                </div>
                <span className="text-foreground/60 text-xs transition-colors duration-300 group-hover:text-foreground/90">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Paragraph + CTA */}
        <div className="mt-12 lg:mt-16 max-w-3xl">
          <p className="text-foreground/70 text-base leading-relaxed mb-8">
            A website needs loads of tasks to win the internet. It needs a good logo, a catchy domain name, a clear website copy, a good search ranking (
            <a href="/services/seo" className="underline text-foreground hover:text-primary">SEO</a>
            ), secured hosting, company email setup, integrated digital marketing and a support team. We handle all this so your website wins the hearts of your customers.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-4 rounded-full text-base transition-colors shadow-lg"
          >
            Get a free consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default HandleEverything;
