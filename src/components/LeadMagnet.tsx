import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { z } from "zod";
import { toast } from "@/components/ui/use-toast";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  website: z.string().trim().min(3, "Enter your website").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
});

const LeadMagnet = () => {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const fe: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { fe[String(i.path[0])] = i.message; });
      setErrors(fe);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast({ title: "Audit request received!", description: "We'll send your free website audit within 48 hours." });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-card border border-border rounded-3xl overflow-hidden grid md:grid-cols-2">
          {/* Left: pitch */}
          <div className="p-8 md:p-10 bg-gradient-to-br from-primary/10 to-transparent">
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-5">
              <Sparkles className="w-3.5 h-3.5" /> 100% Free · No Strings
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-black leading-tight mb-4">
              Get a <span className="text-gradient-orange">Free Website Audit</span> Worth 5,000 Birr
            </h2>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              We'll personally review your current website and send you a detailed report on exactly why it's not bringing customers — and how to fix it.
            </p>
            <ul className="space-y-3">
              {[
                "Conversion analysis — why visitors leave",
                "Speed & mobile performance score",
                "Local SEO ranking gaps in Ethiopia",
                "3 specific changes to get more leads",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <div className="p-8 md:p-10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-2">You're in!</h3>
                <p className="text-foreground/70">Your free audit will arrive in your inbox within 48 hours.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="lm-name" className="text-sm font-semibold mb-1.5 block">Your name</label>
                  <input id="lm-name" name="name" maxLength={100} className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition" placeholder="Abebe Bekele" />
                  {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="lm-email" className="text-sm font-semibold mb-1.5 block">Email</label>
                  <input id="lm-email" name="email" type="email" maxLength={255} className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition" placeholder="you@business.com" />
                  {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="lm-website" className="text-sm font-semibold mb-1.5 block">Your website URL</label>
                  <input id="lm-website" name="website" maxLength={255} className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition" placeholder="www.yourbusiness.com" />
                  {errors.website && <p className="text-destructive text-xs mt-1">{errors.website}</p>}
                </div>
                <div>
                  <label htmlFor="lm-phone" className="text-sm font-semibold mb-1.5 block">Phone / WhatsApp</label>
                  <input id="lm-phone" name="phone" maxLength={20} className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition" placeholder="0911 000 000" />
                  {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                </div>
                <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-full hover:opacity-90 transition">
                  Send My Free Audit →
                </button>
                <p className="text-xs text-foreground/50 text-center">No spam. Ever. We respect your inbox.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
