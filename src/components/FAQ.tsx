import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What services do you provide?", a: "We provide website design and development, SEO, content and copywriting, branding, digital marketing, and ongoing website management." },
  { q: "How long does a website project take?", a: "The timeline depends on the size and requirements of the project. After understanding your requirements, we provide a clear project timeline." },
  { q: "Do you work with businesses outside Ethiopia?", a: "Yes. We can work with businesses locally and internationally, depending on the project requirements." },
  { q: "Do you provide support after launch?", a: "Yes. We offer ongoing website management, maintenance, updates, and technical support." },
  { q: "Can you redesign an existing website?", a: "Yes. We can redesign an existing website to improve its appearance, user experience, performance, and overall effectiveness." },
  { q: "How do we get started?", a: "Contact us to discuss your business and requirements. We'll review your needs and recommend the most appropriate approach." },
];


const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
          Frequently Asked <span className="text-gradient-orange">Questions</span>
        </h2>

        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-lg px-5">
              <AccordionTrigger className="font-heading font-semibold text-sm text-left hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/60 text-sm leading-relaxed">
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
