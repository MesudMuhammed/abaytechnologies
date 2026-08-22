import { ArrowRight, PenTool, Monitor, Code, Megaphone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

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
      <div className="container mx-auto px-4">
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
            <svg
              viewBox="0 0 160 14"
              className="w-40 h-5"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(195,60%,45%)" />
                  <stop offset="100%" stopColor="hsl(25,95%,55%)" />
                </linearGradient>
              </defs>
              <path
                className="wave-flow"
                d="M0 7 Q10 0,20 7 T40 7 T60 7 T80 7 T100 7 T120 7 T140 7 T160 7"
                fill="none"
                stroke="url(#waveGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="16 8"
              />
            </svg>
            <span className="text-foreground/60 text-sm italic">…and Increase Sales</span>
          </div>

          {/* Mobile-only inline image */}
          <div className="relative flex justify-center lg:hidden py-4">
            
            <div className="relative z-10 w-[260px] sm:w-[320px]">
              <img
                src={heroPerson}
                alt="Abay Technologies founder"
                className="w-full h-auto object-contain"
              />
            </div>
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
      </div>
    </section>
  );
};

export default Hero;
