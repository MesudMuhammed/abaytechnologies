
import yehuannaImg from "@/assets/portfolio/yehuannalaw.webp";
import havanImg from "@/assets/portfolio/havan.webp";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";

const portfolioItems = [
  {
    name: "Yehuanna Law Office",
    industryModel: "Law Firm & Legal Services",
    features: "Practice areas (corporate, investment, real estate, disputes), attorney profile, consultation requests",
    image: yehuannaImg,
    url: "https://yehuannalaw.vercel.app/",
  },
  {
    name: "Havan Academy",
    industryModel: "Online Education Platform",
    features: "Freshman courses for Natural & Social Science, video lectures, study notes, student sign-up",
    image: havanImg,
    url: "https://havanacadamy.vercel.app/",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="relative mb-8">
          <span className="inline-block font-heading font-bold text-lg md:text-xl pb-4 pl-1"><span className="text-primary mr-1.5">•</span>Website Design</span>
          <span aria-hidden="true" className="absolute left-12 bottom-0 w-0 h-0 border-x-[13px] border-x-transparent border-b-[12px] border-b-primary" />
          <div aria-hidden="true" className="h-px w-full bg-primary/80" />
        </div>
        <div className="flex flex-col md:flex-row gap-5 md:items-center md:justify-between mb-10 md:px-6">
          <p className="text-foreground/75 text-sm md:text-base max-w-md leading-relaxed">Our portfolio shows websites we designed and built — fast, mobile-friendly and made to bring real customers to our clients.</p>
          <Button asChild size="lg" className="rounded-full font-bold text-background"><a href="#portfolio-contact">Contact us now</a></Button>
        </div>
        <PortfolioCards items={portfolioItems} />
        <ContactForm portfolio />
      </div>
    </section>
  );
};

export const PortfolioCards = ({ items }: { items: typeof portfolioItems }) => (
  <div className="flex flex-col gap-6 md:gap-8">
    {items.map((item, i) => (
      <article key={item.name} className={`bg-portfolio-surface rounded-lg p-5 md:p-7 flex flex-col gap-6 md:gap-10 items-center ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="block w-full md:w-[48%] flex-shrink-0">
          <img src={item.image} alt={`${item.industryModel} website by Abay Technologies — ${item.name}`} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-contain rounded-md card-shadow" />
        </a>
        <div className="space-y-3 w-full">
          <p className="text-sm md:text-base"><span className="font-bold">Client:</span> <span className="text-foreground/80">{item.name}</span></p>
          <p className="text-sm md:text-base"><span className="font-bold">Deliverables:</span> <span className="text-foreground/80">Web design, web development</span></p>
          <p className="text-sm text-foreground/80 leading-relaxed">{item.features}</p>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-block text-primary text-sm font-semibold hover:underline">Visit live website →</a>
        </div>
      </article>
    ))}
  </div>
);

export { portfolioItems };
export default Portfolio;
