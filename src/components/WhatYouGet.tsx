import { ArrowRight, Compass, PenTool, Code2, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Compass,
    title: "Strategy",
    desc: "We define what your website needs to achieve and how it should serve your customers.",
  },
  {
    icon: PenTool,
    title: "Design",
    desc: "We create a visual experience that reflects your brand and communicates your business clearly.",
  },
  {
    icon: Code2,
    title: "Development",
    desc: "We turn the design into a fast, responsive, and reliable website.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    desc: "We help you improve your visibility, generate inquiries, and maintain your digital presence.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const WhatYouGet = () => {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mb-5 leading-[1.05] tracking-tight">
            More Than <span className="text-gradient-orange">a Website</span>
          </h2>
          <p className="text-foreground/65 text-base md:text-lg leading-relaxed mb-4">
            A professional website should do more than display information. It should communicate your value, establish credibility, make it easy for customers to contact you, and support your business goals.
          </p>
          <p className="text-foreground/65 text-base md:text-lg leading-relaxed">
            That is why we approach every project as a complete digital solution — not simply a web design project.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="bg-card border border-border rounded-2xl p-7 hover:border-primary/60 transition-colors"
            >
              <span className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <p.icon className="w-5 h-5 text-primary" />
              </span>
              <h3 className="font-heading font-extrabold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-foreground text-background font-bold px-10 py-4 rounded-full hover:opacity-90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            Request a Consultation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
