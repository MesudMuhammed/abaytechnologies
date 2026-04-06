import { ArrowRight } from "lucide-react";
import lionImage from "@/assets/lion-pride.webp";

const PrideSection = () => {
  return (
    <section className="py-20 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-6">
              Your Website,<br />
              Your <span className="text-gradient-orange">Pride</span>
            </h2>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6 max-w-md">
              We craft digital experiences that you'll be proud to share. From stunning visuals to seamless functionality, your website becomes an extension of your brand identity — one that commands respect and builds lasting impressions.
            </p>
            <p className="text-foreground/60 text-sm leading-relaxed mb-8 max-w-md">
              Our ongoing management ensures your digital presence stays fresh, secure, and ahead of the competition.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Get a website that roars your brand <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="relative flex justify-center items-end">
            <img
              src={lionImage}
              alt="Majestic lion representing pride in your website"
              className="w-full max-w-lg object-contain drop-shadow-2xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrideSection;
