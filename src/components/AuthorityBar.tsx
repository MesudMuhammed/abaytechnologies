import { Trophy, ShieldCheck, Zap, Globe2, Star, Users, TrendingUp, Briefcase, Clock } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const items = [
  { icon: Trophy, label: "Rated #1", sub: "Ethiopian Web Agency 2025", hasCounter: false },
  { icon: TrendingUp, label: "2,400+", sub: "Leads Generated", hasCounter: true, target: 2400, suffix: "+" },
  { icon: Briefcase, label: "180+", sub: "Projects Delivered", hasCounter: true, target: 180, suffix: "+" },
  { icon: Clock, label: "10+", sub: "Years Experience", hasCounter: true, target: 10, suffix: "+" },
  { icon: Star, label: "4.9", sub: "Client Satisfaction", hasCounter: true, target: 49, suffix: "", prefix: "4." },
  { icon: Zap, label: "<2s", sub: "Load Time on 3G", hasCounter: false },
];

const AuthorityBar = () => {
  return (
    <section className="border-y border-border/50 bg-card/40 backdrop-blur">
      <div className="container mx-auto px-4 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {items.map(({ icon: Icon, label, sub, hasCounter, target, suffix, prefix }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-3 group"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-heading font-black text-2xl leading-none text-foreground">
                  {hasCounter && target !== undefined ? (
                    <AnimatedCounter
                      target={target}
                      duration={2200}
                      suffix={suffix}
                      prefix={prefix}
                    />
                  ) : (
                    label
                  )}
                </div>
                <div className="text-xs text-foreground/55 mt-1.5">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AuthorityBar;
