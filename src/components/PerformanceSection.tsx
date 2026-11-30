import { Gauge, Search, Smartphone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Gauge,
    title: "Fast to open",
    description: "Your customers can browse your services without waiting for slow pages to load.",
  },
  {
    icon: Smartphone,
    title: "Looks good on phones",
    description: "Text, pictures, and buttons stay easy to read and use on phones, tablets, and computers.",
  },
  {
    icon: Search,
    title: "Helps people find you",
    description: "We organize your pages so Google can understand your business and the services you offer.",
  },
  {
    icon: MessageCircle,
    title: "Easy to contact you",
    description: "Clear contact buttons and simple forms help interested customers get in touch.",
  },
];

const PerformanceSection = () => (
  <section className="relative overflow-hidden bg-background py-20" aria-labelledby="website-benefits-title">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <h2 id="website-benefits-title" className="mb-6 text-3xl font-heading font-bold leading-tight md:text-4xl lg:text-5xl">
            A website that<br />
            works for<br />
            <span className="text-primary">your business</span>
          </h2>
          <p className="mb-8 max-w-md text-base leading-relaxed text-foreground/70">
            Make a good first impression, show customers what you offer, and make it easy for them to reach you.
          </p>
          <Button asChild className="h-auto whitespace-normal px-8 py-3 text-sm font-semibold">
            <Link to="/contact">Get started</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex min-w-0 flex-col items-start rounded-lg border border-border bg-card p-6 text-card-foreground">
              <Icon className="mb-5 h-9 w-9 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mb-3 text-xl font-heading font-bold leading-snug">{title}</h3>
              <p className="text-sm leading-relaxed text-foreground/70">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default PerformanceSection;
