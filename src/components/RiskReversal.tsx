import { ShieldCheck } from "lucide-react";

const RiskReversal = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-primary via-orange-500 to-amber-500">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-6 max-w-5xl mx-auto text-white text-center md:text-left">
          <div className="bg-white/20 rounded-2xl p-5 shrink-0">
            <ShieldCheck className="w-12 h-12" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold uppercase tracking-widest opacity-90 mb-1">Our Promise to You</div>
            <h3 className="font-heading font-black text-2xl md:text-3xl leading-tight">
              If your website doesn't generate leads in 60 days, we fix it — free.
            </h3>
            <p className="text-white/90 text-sm mt-2">
              Zero risk. Zero excuses. We're so confident in our system, we put our work on the line.
            </p>
          </div>
          <a
            href="/project-request"
            className="bg-white text-primary font-bold px-7 py-3.5 rounded-full hover:bg-white/90 transition shrink-0"
          >
            Start My Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default RiskReversal;
