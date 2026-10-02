import { BarChart3, Gauge, Search, ShieldCheck, TrendingUp } from "lucide-react";

const scoreBars = [44, 58, 53, 72, 66, 82, 78, 94];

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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <article className="group relative min-h-[238px] overflow-hidden rounded-lg border border-border bg-card p-5 card-shadow">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Gauge className="h-4 w-4 text-primary" />
                  PageSpeed
                </div>
                <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase text-primary">
                  Target
                </span>
              </div>
              <div className="relative mx-auto mt-5 h-28 w-44 overflow-hidden">
                <svg viewBox="0 0 180 100" className="h-full w-full" aria-hidden="true">
                  <path d="M24 86a66 66 0 0 1 132 0" pathLength="100" fill="none" className="stroke-muted" strokeWidth="11" strokeLinecap="round" />
                  <path d="M24 86a66 66 0 0 1 132 0" pathLength="100" fill="none" className="stroke-primary" strokeWidth="11" strokeLinecap="round" strokeDasharray="98 100" />
                </svg>
                <div className="absolute inset-x-0 bottom-1 text-center">
                  <strong className="font-heading text-4xl font-black leading-none text-foreground">98</strong>
                  <span className="ml-1 text-sm font-bold text-primary">/100</span>
                </div>
              </div>
              <p className="mt-1 text-center text-xs leading-relaxed text-muted-foreground">Fast pages built to keep visitors engaged.</p>
            </article>

            <article className="group relative min-h-[238px] overflow-hidden rounded-lg border border-border bg-card p-5 card-shadow">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Search className="h-4 w-4 text-primary" />
                  Search visibility
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-primary">
                  <TrendingUp className="h-3.5 w-3.5" /> Growth
                </span>
              </div>
              <div className="mt-7 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase text-muted-foreground">Ranking goal</p>
                  <p className="mt-1 font-heading text-4xl font-black text-foreground">Top 3</p>
                </div>
                <div className="flex h-20 items-end gap-1.5" aria-hidden="true">
                  {[34, 46, 61, 78, 96].map((height, index) => (
                    <span
                      key={height}
                      className={`w-2 rounded-sm ${index === 4 ? "bg-primary" : "bg-primary/25"}`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-5 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                Search structure designed around buying intent.
              </div>
            </article>

            <article className="group relative min-h-[238px] overflow-hidden rounded-lg border border-border bg-card p-5 card-shadow">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Traffic growth
                </div>
                <span className="text-xs font-bold text-primary">+150%</span>
              </div>
              <div className="mt-5 flex h-24 items-end gap-2 border-b border-border pb-1" aria-hidden="true">
                {scoreBars.map((height, index) => (
                  <span key={`${height}-${index}`} className="relative flex-1 rounded-t-sm bg-primary/15" style={{ height: `${height}%` }}>
                    <span className="absolute inset-x-0 bottom-0 h-1/2 rounded-t-sm bg-primary/55" />
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase text-muted-foreground">
                <span>Launch</span>
                <span>Growth trend</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Measurement-ready pages for smarter decisions.</p>
            </article>

            <article className="group relative min-h-[238px] overflow-hidden rounded-lg border border-border bg-card p-5 card-shadow">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Domain authority
                </div>
                <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-bold uppercase text-secondary-foreground">Safe SEO</span>
              </div>
              <div className="mt-7 flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[7px] border-primary/20 border-t-primary">
                  <span className="font-heading text-xl font-black text-foreground">500+</span>
                </div>
                <div>
                  <p className="font-heading text-lg font-bold leading-tight text-foreground">Quality backlink potential</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Built on relevant, reputable sources.</p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-3 text-[10px] font-semibold uppercase text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                White-hat approach
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
