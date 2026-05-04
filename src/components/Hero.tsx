import { ArrowRight, PenTool, Monitor, Code, Megaphone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import heroPerson from "@/assets/hero-person.png";

const Hero = () => {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section className="hero-bg min-h-screen flex items-center pt-16 relative overflow-hidden">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 items-center">
        {/* Left content */}
        <div className="space-y-6 relative z-10">
          {/* Service badges - orange rounded pill */}
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-3 bg-primary rounded-full px-5 py-2.5"
          >
            <PenTool className="w-5 h-5 text-primary-foreground" />
            <Monitor className="w-5 h-5 text-primary-foreground" />
            <Code className="w-5 h-5 text-primary-foreground" />
            <Megaphone className="w-5 h-5 text-primary-foreground" />
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-[1.1]"
          >
            We Build Websites That<br />
            Bring You <span className="text-gradient-orange">Customers</span><br />
            <span className="text-foreground">— Not Just Design</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="text-foreground/70 text-base leading-relaxed max-w-lg"
          >
            A complete customer acquisition system for Ethiopian businesses to get leads, calls, and sales from their website — built to convert visitors into customers in 30–60 days.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-4">
            <a
              href="/pricing"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground pl-6 pr-2 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity shadow-lg"
            >
              See Pricing & Get Started
              <span className="bg-background/20 rounded-full p-2.5">
                <ArrowRight className="w-4 h-4 text-primary-foreground" />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center text-foreground/80 hover:text-primary text-sm font-semibold underline underline-offset-4"
            >
              Book a free strategy call
            </a>
          </motion.div>

          <motion.p {...fadeUp(0.55)} className="text-xs text-foreground/50 uppercase tracking-wider font-semibold">
            ✓ Trusted by Ethiopian businesses · ROI-focused · Built to generate inquiries
          </motion.p>
        </div>

        {/* Right - person with orange circle */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.92 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Gold/orange vertical line accent */}
          <div className="absolute top-0 right-1/3 w-1 h-32 bg-gradient-to-b from-primary/80 to-transparent hidden lg:block" />

          {/* Orange circle background */}
          <motion.div
            initial={reduce ? undefined : { scale: 0.6, opacity: 0 }}
            animate={reduce ? undefined : { scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.1, ease }}
            className="w-[320px] h-[320px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] rounded-full bg-gradient-to-br from-primary/40 via-primary/20 to-transparent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />

          <img
            src={heroPerson}
            alt="Professional web design expert"
            className="relative z-10 w-[300px] md:w-[380px] lg:w-[440px] object-contain"
            width={800}
            height={1024}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
