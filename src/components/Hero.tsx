import { ArrowRight, PenTool, Monitor, Code, Megaphone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import heroPerson from "@/assets/hero-visual.png";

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
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-orange-400 rounded-full px-5 py-2.5 shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.6)]"
          >
            <PenTool className="w-4 h-4 text-white" />
            <Monitor className="w-4 h-4 text-white" />
            <Code className="w-4 h-4 text-white" />
            <Megaphone className="w-4 h-4 text-white" />
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="text-[2rem] sm:text-4xl md:text-5xl lg:text-[64px] font-heading font-black leading-[1.1] tracking-tight"
          >
            We Design<br />
            Beautiful Websites<br />
            That Will Strengthen<br />
            <span className="text-gradient-orange">Your Brand!</span>
          </motion.h1>

          <div className="flex items-center gap-4 pt-1">
            <div className="h-1 w-24 bg-gradient-to-r from-[hsl(195,60%,45%)] to-transparent rounded-full" />
            <span className="text-foreground/60 text-sm italic">…and Increase Sales</span>
          </div>

          {/* Mobile-only inline image */}
          <div className="relative flex justify-center lg:hidden py-4">
            <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-br from-primary/40 via-primary/20 to-transparent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <img
              src={heroPerson}
              alt="Modern website dashboard with growth charts and analytics"
              className="relative z-10 w-[240px] sm:w-[300px] object-contain"
              width={800}
              height={1024}
            />
          </div>

          <motion.p
            {...fadeUp(0.25)}
            className="text-foreground/75 text-base md:text-lg leading-relaxed max-w-xl"
          >
            With our help, your website becomes your relentless and successful sales officer working 24/7 — powered by expert copywriting, consistent branding, custom web design, detailed SEO, and digital marketing services.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-4">
            <a
              href="/contact"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-primary to-orange-400 text-primary-foreground pl-6 pr-2 py-2 rounded-full text-sm font-bold hover:opacity-95 transition-all shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.6)] hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.8)] hover:-translate-y-0.5"
            >
              Get a quote now
              <span className="bg-background/20 rounded-full p-2.5 group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4 text-primary-foreground" />
              </span>
            </a>
            <a
              href="/pricing"
              className="inline-flex items-center text-foreground/80 hover:text-primary text-sm font-semibold underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
            >
              See pricing →
            </a>
          </motion.div>
        </div>

        {/* Right - person with orange circle */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.92 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative hidden lg:flex justify-center lg:justify-end"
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
            alt="Modern website dashboard with growth charts and analytics"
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
