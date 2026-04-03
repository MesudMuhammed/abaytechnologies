const PerformanceSection = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-6">
              Fast Loading,<br />
              Interactive,<br />
              High Performing<br />
              <span className="text-gradient-orange">Websites</span>
            </h2>
            <p className="text-foreground/60 text-sm leading-relaxed mb-8 max-w-md">
              Speed matters. Our websites are optimized for lightning-fast loading times, seamless interactions, and peak performance across all devices and browsers.
            </p>
            <a
              href="#contact"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get started
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-4 space-y-2">
              <div className="w-full h-32 bg-primary/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-heading font-bold text-primary">98%</p>
                  <p className="text-foreground/50 text-xs mt-1">Performance Score</p>
                </div>
              </div>
              <p className="text-foreground/70 text-xs font-medium text-center">Google PageSpeed</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 space-y-2">
              <div className="w-full h-32 bg-primary/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-heading font-bold text-primary">Top 3</p>
                  <p className="text-foreground/50 text-xs mt-1">Keyword Ranking</p>
                </div>
              </div>
              <p className="text-foreground/70 text-xs font-medium text-center">SEO Results</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 space-y-2">
              <div className="w-full h-32 bg-primary/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-heading font-bold text-primary">150%</p>
                  <p className="text-foreground/50 text-xs mt-1">Traffic Growth</p>
                </div>
              </div>
              <p className="text-foreground/70 text-xs font-medium text-center">Analytics Report</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 space-y-2">
              <div className="w-full h-32 bg-primary/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-heading font-bold text-primary">500+</p>
                  <p className="text-foreground/50 text-xs mt-1">Quality Backlinks</p>
                </div>
              </div>
              <p className="text-foreground/70 text-xs font-medium text-center">Backlink Profile</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
