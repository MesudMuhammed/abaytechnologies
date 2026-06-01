import { Trophy, ShieldCheck, Zap, Globe2, Star, Users } from "lucide-react";

const items = [
  { icon: Trophy, label: "Rated #1", sub: "Ethiopian Web Agency 2025" },
  { icon: Users, label: "80+ Clients", sub: "Across Ethiopia" },
  { icon: Star, label: "4.9 / 5", sub: "Client Satisfaction" },
  { icon: ShieldCheck, label: "60-Day", sub: "ROI Guarantee" },
  { icon: Zap, label: "<2s Load", sub: "Even on 3G" },
  { icon: Globe2, label: "Global-Grade", sub: "Built in Addis" },
];

const AuthorityBar = () => {
  return (
    <section className="border-y border-border/50 bg-card/40 backdrop-blur">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {items.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 group"
            >
              <div className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <div className="font-heading font-black text-sm leading-none text-foreground">{label}</div>
                <div className="text-[11px] text-foreground/55 mt-1 truncate">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AuthorityBar;
