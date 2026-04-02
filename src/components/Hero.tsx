import { ArrowRight, PenTool, Monitor, Code, Megaphone } from "lucide-react";
import heroPerson from "@/assets/hero-person.png";

const Hero = () => {
  return (
    <section className="hero-bg min-h-screen flex items-center pt-16 relative overflow-hidden">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 items-center">
        {/* Left content */}
        <div className="space-y-6 relative z-10">
          {/* Service badges - orange rounded pill */}
          <div className="inline-flex items-center gap-3 bg-primary rounded-full px-5 py-2.5">
            <PenTool className="w-5 h-5 text-primary-foreground" />
            <Monitor className="w-5 h-5 text-primary-foreground" />
            <Code className="w-5 h-5 text-primary-foreground" />
            <Megaphone className="w-5 h-5 text-primary-foreground" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-[1.1]">
            We Design<br />
            Beautiful Websites<br />
            That Will Strengthen<br />
            <span className="text-gradient-orange">Your Brand!</span>
            <span className="text-muted-foreground text-lg ml-3 font-body font-normal">...and Increase Sales</span>
          </h1>

          <p className="text-foreground/60 text-sm leading-relaxed max-w-md">
            With our help, your website becomes your relentless and successfull sales officer who work 24/7 using our expert copywriting, consistent branding, custom web design, detailed SEO and digital marketing services.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-4 bg-background/20 border border-foreground/20 text-foreground pl-6 pr-2 py-2 rounded-full text-sm font-medium hover:border-primary transition-colors"
          >
            Get a quote now
            <span className="bg-primary rounded-full p-2.5">
              <ArrowRight className="w-4 h-4 text-primary-foreground" />
            </span>
          </a>
        </div>

        {/* Right - person with orange circle */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Gold/orange vertical line accent */}
          <div className="absolute top-0 right-1/3 w-1 h-32 bg-gradient-to-b from-primary/80 to-transparent hidden lg:block" />
          
          {/* Orange circle background */}
          <div className="w-[320px] h-[320px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] rounded-full bg-gradient-to-br from-primary/40 via-primary/20 to-transparent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          
          <img
            src={heroPerson}
            alt="Professional web design expert"
            className="relative z-10 w-[300px] md:w-[380px] lg:w-[440px] object-contain"
            width={800}
            height={1024}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
