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
          {/* #1 badge */}
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 bg-primary/15 border border-primary/40 rounded-full px-4 py-1.5 backdrop-blur"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-bold uppercase tracking-widest">
              Ethiopia's #1 Website Growth Team
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl lg:text-[64px] font-heading font-black leading-[1.05] tracking-tight"
          >
            The <span className="text-gradient-orange">#1 Web Team</span><br />
            in Ethiopia That Turns<br />
            Websites Into <span className="text-gradient-orange">Revenue</span>.
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="text-foreground/75 text-base md:text-lg leading-relaxed max-w-xl"
          >
            We don't just design websites — we build customer-acquisition systems for serious Ethiopian businesses. Leads in 30 days, ROI in 60, or we fix it free.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-4">
            <a
              href="/pricing"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground pl-6 pr-2 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.6)] hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.8)] hover:-translate-y-0.5"
            >
              Claim Your #1 Website
              <span className="bg-background/20 rounded-full p-2.5 group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4 text-primary-foreground" />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center text-foreground/80 hover:text-primary text-sm font-semibold underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
            >
              Book a free strategy call →
            </a>
          </motion.div>

          {/* Trust stats strip */}
          <motion.div {...fadeUp(0.55)} className="flex flex-wrap items-center gap-6 pt-4 border-t border-border/40">
            <div>
              <div className="font-heading font-black text-2xl text-primary leading-none">80+</div>
              <div className="text-foreground/55 text-[11px] uppercase tracking-wider mt-1">Businesses Served</div>
            </div>
            <div className="h-8 w-px bg-border/60" />
            <div>
              <div className="font-heading font-black text-2xl text-primary leading-none">10+ yrs</div>
              <div className="text-foreground/55 text-[11px] uppercase tracking-wider mt-1">In Ethiopia</div>
            </div>
            <div className="h-8 w-px bg-border/60" />
            <div>
              <div className="font-heading font-black text-2xl text-primary leading-none">60-day</div>
              <div className="text-foreground/55 text-[11px] uppercase tracking-wider mt-1">ROI Guarantee</div>
            </div>
          </motion.div>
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
