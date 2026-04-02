import { ArrowRight, PenTool, Monitor, Code, Megaphone } from "lucide-react";
import heroPerson from "@/assets/hero-person.png";

const serviceBadges = [
  { icon: PenTool, label: "Copywriting" },
  { icon: Monitor, label: "Web Design" },
  { icon: Code, label: "Coding" },
  { icon: Megaphone, label: "Digital Marketing" },
];

const Hero = () => {
  return (
    <section className="hero-bg min-h-screen flex items-center pt-20 relative overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 bg-primary/20 rounded-full px-4 py-2">
            {serviceBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5" title={label}>
                <Icon className="w-5 h-5 text-primary" />
              </div>
            ))}
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-tight">
            We Design<br />
            Beautiful Websites<br />
            That Will Strengthen<br />
            <span className="text-gradient-orange">Your Brand!</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg">
            …and Increase Sales. With our help, your website becomes your relentless and successful sales officer who works 24/7 using our expert copywriting, consistent branding, custom web design, detailed SEO and digital marketing services.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity glow-orange"
          >
            Get a quote now
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-br from-primary/30 to-primary/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <img
            src={heroPerson}
            alt="Professional web design expert"
            className="relative z-10 w-[350px] lg:w-[450px] object-contain"
            width={800}
            height={1024}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
