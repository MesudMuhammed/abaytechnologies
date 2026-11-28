import designIcon from "@/assets/icons/service-graphic-design.svg.asset.json";
import copywritingIcon from "@/assets/icons/service-copywriting.svg.asset.json";
import hostingIcon from "@/assets/icons/service-secured-hosting.svg.asset.json";
import marketingIcon from "@/assets/icons/service-digital-marketing.svg.asset.json";
import seoIcon from "@/assets/icons/service-seo.svg.asset.json";
import emailIcon from "@/assets/icons/service-email-setup.svg.asset.json";
import domainIcon from "@/assets/icons/service-domain-registration.svg.asset.json";
import supportIcon from "@/assets/icons/service-support.svg.asset.json";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const serviceIcons = [
  { label: "Graphic design", icon: designIcon.url },
  { label: "SEO", icon: seoIcon.url },
  { label: "Copywriting", icon: copywritingIcon.url },
  { label: "24/7 support", icon: supportIcon.url },
  { label: "Domain name registration", icon: domainIcon.url },
  { label: "Email setup", icon: emailIcon.url },
  { label: "Digital marketing", icon: marketingIcon.url },
  { label: "Secured Hosting", icon: hostingIcon.url },
];

const HandleEverything = () => {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="handle-everything-title">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[0.95fr_1.15fr_1fr] lg:gap-12 items-center">
          {/* Left: Heading */}
          <div>
            <h2 id="handle-everything-title" className="text-4xl sm:text-5xl font-heading font-extrabold leading-[1.3] text-foreground">
              We handle
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">everything</span>
                <span
                  aria-hidden="true"
                  className="absolute -left-1 -right-1 bottom-2 h-3 bg-primary"
                />
              </span>
              <br />
              so you don&rsquo;t
              <br />
              have to
            </h2>
          </div>

          <div>
          <p className="text-foreground/70 text-base leading-relaxed mb-8">
            A website needs loads of tasks to win the internet. It needs a good logo, a catchy domain name, a clear website copy, a good search ranking (
            <a href="/services/seo" className="underline text-foreground hover:text-primary">SEO</a>
            ), secured hosting, company email setup, integrated digital marketing and a support team. We handle all this so your website wins the hearts of your customers.
          </p>
          <Button asChild className="h-auto whitespace-normal rounded-full px-8 py-4 text-base font-bold">
            <Link to="/contact">Get a free consultation</Link>
          </Button>
          </div>
          <div className="service-symbols relative mx-auto w-full max-w-[340px] aspect-square md:col-span-2 lg:col-span-1" role="list" aria-label="Website services">
            {serviceIcons.map(({ icon, label }) => (
              <div key={label} role="listitem" className="service-symbol service-icon-item group absolute flex items-center justify-center" title={label}>
                <div className="service-symbol-motion flex h-full w-full items-center justify-center">
                  <img src={icon} alt={label} loading="lazy" decoding="async" className="service-icon-glyph h-full w-full object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HandleEverything;
