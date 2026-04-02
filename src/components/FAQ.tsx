import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What services do you offer?", a: "We offer web design, development, SEO optimization, social media marketing, branding, and ERP system development." },
  { q: "How long does it take to develop a website?", a: "The timeline varies depending on the project scope but typically ranges from 2 to 3 weeks." },
  { q: "Do you provide ongoing support after the website launch?", a: "Yes, we offer maintenance and support packages to ensure your website remains up-to-date and secure." },
  { q: "How do you ensure the website is SEO-friendly?", a: "We incorporate best practices for on-page and technical SEO, conduct keyword research, and optimize content to improve your search engine rankings." },
  { q: "Can you help with content creation?", a: "Absolutely! We provide content creation services, including copywriting, graphic design, and video production." },
  { q: "How much does website development cost in Ethiopia?", a: "A basic website might start around $500, while more complex sites with advanced features can range from $1,000 to $5,000 or more." },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4">
          Frequently Asked <span className="text-gradient-orange">Questions</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Got questions? We've got answers.
        </p>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-6 card-shadow">
              <AccordionTrigger className="font-heading font-semibold text-left hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
