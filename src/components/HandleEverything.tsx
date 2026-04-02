import { Search, Globe, PenTool, BarChart3, Settings, Palette, ShieldCheck, Mail } from "lucide-react";

const serviceIcons = [
  { icon: Palette, label: "Graphic design" },
  { icon: Search, label: "SEO" },
  { icon: PenTool, label: "Copywriting" },
  { icon: ShieldCheck, label: "24/7 support" },
  { icon: Globe, label: "Domain name registration" },
  { icon: Mail, label: "Email setup" },
  { icon: BarChart3, label: "Digital marketing" },
  { icon: Settings, label: "Secured Hosting" },
];

const HandleEverything = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight mb-6">
              We handle<br />
              <span className="text-gradient-orange underline decoration-primary underline-offset-4">everything</span><br />
              so you don't<br />
              have to
            </h2>
          </div>

          {/* Right */}
          <div>
            <p className="text-foreground/60 text-sm leading-relaxed mb-8">
              A website needs loads of tasks to win the internet. It needs a good logo, a catchy domain name, a clear website copy, a good search ranking (SEO), secured hosting, company email setup, integrated digital marketing and a support team. We handle all this so your website wins the hearts of your customers.
            </p>
            <a
              href="#contact"
              className="inline-block border border-primary text-primary px-8 py-3 rounded-sm text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Get a free consultation
            </a>
          </div>
        </div>

        {/* Service icons grid */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mt-16">
          {serviceIcons.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-foreground/60 text-xs">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HandleEverything;
