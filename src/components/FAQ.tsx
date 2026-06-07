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
  { q: "How much does website development cost in Ethiopia?", a: "The cost of website development in Ethiopia can vary widely based on the complexity and features required. A basic website might start around $500, while more complex sites with advanced features, such as e-commerce capabilities or custom functionalities, can range from $1,000 to $5,000 or more." },
  { q: "What web design services does Mesud Technologies offer in Ethiopia?", a: "Mesud Technologies offers a comprehensive range of web design services in Ethiopia, including custom website design, responsive web design, e-commerce website development, website redesign, and maintenance." },
  { q: "What are the benefits of SEO for my business in Ethiopia?", a: "SEO helps improve your website's visibility in search engine results, driving more organic traffic to your site. This increased visibility can lead to higher brand awareness, more leads, and ultimately more sales." },
  { q: "Does Mesud Technologies offer website redesign services in Ethiopia?", a: "Yes, Mesud Technologies offers website redesign services in Ethiopia. We can help refresh and update your existing website with a modern design, improved functionality, and enhanced user experience." },
  { q: "What web hosting plans are available for Ethiopian businesses?", a: "Mesud Technologies offers various web hosting plans tailored to Ethiopian businesses. These plans include shared hosting for small websites, VPS hosting for growing businesses, and dedicated hosting for large enterprises." },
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
