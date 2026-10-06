import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Briefcase, MapPin, Clock, Heart, Zap, Users, TrendingUp, Coffee, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroCareers from "@/assets/hero-careers.jpg?w=1024&format=webp";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const applicationSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(30),
  cover_note: z.string().trim().min(1, "Please tell us why you're a fit").max(1000),
  portfolio_url: z.string().trim().url().max(500).optional().or(z.literal("")),
});

type ApplicationForm = { name: string; email: string; phone: string; cover_note: string; portfolio_url: string };


const positions = [
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    type: "Full-time",
    location: "Addis Ababa (Hybrid)",
    department: "Design",
    description: "Craft brand identities, social creatives, and website visuals for Ethiopian businesses we love working with.",
    requirements: [
      "2+ years designing for brands or agencies",
      "Strong portfolio in Figma, Illustrator & Photoshop",
      "Eye for typography, color, and Ethiopian visual culture",
      "Comfortable presenting work and taking feedback",
    ],
  },
  {
    id: "copywriter",
    title: "Copywriter",
    type: "Full-time",
    location: "Addis Ababa (Hybrid)",
    department: "Marketing",
    description: "Write conversion-focused website copy, ad scripts, and brand voice guides that turn visitors into customers.",
    requirements: [
      "2+ years writing for web, ads, or marketing",
      "Native-level English; Amharic is a strong plus",
      "Understands persuasion, SEO basics, and brand voice",
      "Samples of published or shipped work required",
    ],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    type: "Full-time",
    location: "Remote / Addis Ababa",
    department: "Engineering",
    description: "Build the APIs, integrations, and infrastructure that power our clients' websites, ERPs, and lead engines.",
    requirements: [
      "3+ years with Node.js, Postgres, and REST APIs",
      "Experience with Supabase, Stripe, or payment gateways",
      "Comfortable with Linux servers, Docker, and CI/CD",
      "Writes clean, tested, well-documented code",
    ],
  },
];

const perks = [
  { icon: Heart, title: "Health Coverage", desc: "Private medical insurance for you and your family." },
  { icon: TrendingUp, title: "Career Growth", desc: "Mentorship, paid courses, and yearly skill budgets." },
  { icon: Coffee, title: "Hybrid Schedule", desc: "Work from our Addis Ababa studio or from home." },
  { icon: Zap, title: "Real Impact", desc: "Your work ships to real clients, not internal demos." },
  { icon: Users, title: "Tight Team", desc: "Small, senior team — no politics, no busywork." },
  { icon: Briefcase, title: "Performance Bonus", desc: "Quarterly bonuses tied to client outcomes." },
];

const values = [
  { num: "01", title: "Craft Over Volume", desc: "We ship fewer projects, better. Every pixel and every line of copy matters." },
  { num: "02", title: "Honest by Default", desc: "We tell clients what they need to hear, not what's easiest to sell." },
  { num: "03", title: "Built in Ethiopia", desc: "We're proud to build for Ethiopian businesses and grow Ethiopian talent." },
];

const Careers = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [forms, setForms] = useState<Record<string, ApplicationForm>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const getForm = (id: string): ApplicationForm =>
    forms[id] ?? { name: "", email: "", phone: "", cover_note: "", portfolio_url: "" };
  const setForm = (id: string, patch: Partial<ApplicationForm>) =>
    setForms((prev) => ({ ...prev, [id]: { ...getForm(id), ...patch } }));

  const applyToPosition = async (e: React.FormEvent, pos: { id: string; title: string }) => {
    e.preventDefault();
    const data = getForm(pos.id);
    const parsed = applicationSchema.safeParse(data);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoadingId(pos.id);
    const { error } = await supabase.from("job_applications").insert({
      position_id: pos.id,
      position_title: pos.title,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      cover_note: parsed.data.cover_note,
      portfolio_url: parsed.data.portfolio_url || null,
    });
    setLoadingId(null);
    if (error) { toast.error("Could not submit application. Please try again."); return; }
    toast.success("Application submitted! We'll be in touch within 5 business days.");
    navigate("/thank-you?type=career");
    setForms((prev) => ({ ...prev, [pos.id]: { name: "", email: "", phone: "", cover_note: "", portfolio_url: "" } }));
  };


  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-primary/15 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5 ring-1 ring-primary/30">
              <Briefcase className="w-3.5 h-3.5" />
              We're Hiring
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mb-5 leading-[1.05] text-white">
              Build the future of <span className="bg-primary text-primary-foreground px-3 inline-block -rotate-1">Ethiopian</span> web.
            </h1>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-7 max-w-lg">
              Join a small, senior team that designs, writes, and ships websites that actually generate inquiries for Ethiopian businesses.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#open-roles" className="group inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.6)]">
                See open roles
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#culture" className="inline-flex items-center text-white/80 hover:text-primary text-sm font-semibold underline underline-offset-4 decoration-primary/40">
                Why work with us →
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <img src={heroCareers} alt="Abay Technologies team collaborating at the Addis Ababa office" width={1024} height={1024} fetchPriority="high" decoding="async" className="max-h-[400px] w-full object-cover rounded-3xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="culture" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Our Culture</span>
            <h2 className="font-heading text-3xl md:text-5xl font-black mt-3 mb-4">What we stand for</h2>
            <p className="text-foreground/65">Three principles guide every project, every hire, and every conversation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.num} className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/40 hover:-translate-y-1 transition-all">
                <div className="font-heading text-5xl font-black text-primary/30 group-hover:text-primary/60 transition-colors mb-4">{v.num}</div>
                <h3 className="font-heading font-bold text-xl mb-3">{v.title}</h3>
                <p className="text-foreground/65 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 40% 12%) 0%, hsl(185 45% 8%) 100%)" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Perks & Benefits</span>
            <h2 className="font-heading text-3xl md:text-5xl font-black text-white mt-3 mb-4">Why you'll love it here</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-primary/40 transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-white text-lg mb-2">{title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section id="open-roles" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Open Roles</span>
            <h2 className="font-heading text-3xl md:text-5xl font-black mt-3 mb-4">Find your seat at the table</h2>
            <p className="text-foreground/65">{positions.length} positions open · Updated weekly</p>
          </div>

          <div className="space-y-4">
            {positions.map((pos) => {
              const isOpen = selected === pos.id;
              return (
                <div key={pos.id} className={`bg-card border rounded-2xl overflow-hidden transition-all ${isOpen ? "border-primary/50 shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.4)]" : "border-border hover:border-primary/30"}`}>
                  <button
                    onClick={() => setSelected(isOpen ? null : pos.id)}
                    className="w-full text-left p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">{pos.department}</span>
                      </div>
                      <h3 className="font-heading text-xl md:text-2xl font-black mb-1">{pos.title}</h3>
                      <div className="flex flex-wrap gap-4 text-xs text-foreground/60">
                        <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{pos.type}</span>
                        <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{pos.location}</span>
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-full transition ${isOpen ? "bg-primary text-primary-foreground" : "bg-foreground/5 text-foreground/80 hover:bg-primary hover:text-primary-foreground"}`}>
                      {isOpen ? "Close" : "View & Apply"}
                      <ArrowRight className={`w-4 h-4 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-border px-6 md:px-7 py-7 space-y-6">
                      <p className="text-foreground/75 leading-relaxed">{pos.description}</p>

                      <div>
                        <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-foreground/80 mb-3">What we're looking for</h4>
                        <ul className="space-y-2">
                          {pos.requirements.map((r) => (
                            <li key={r} className="flex items-start gap-3 text-sm text-foreground/75">
                              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <form className="space-y-4 pt-2" onSubmit={(e) => applyToPosition(e, pos)}>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <input required type="text" placeholder="Full name" maxLength={100} value={getForm(pos.id).name} onChange={(e) => setForm(pos.id, { name: e.target.value })} className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition" />
                          <input required type="email" placeholder="Email address" maxLength={255} value={getForm(pos.id).email} onChange={(e) => setForm(pos.id, { email: e.target.value })} className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition" />
                        </div>
                        <input required type="tel" placeholder="Phone (WhatsApp preferred)" maxLength={30} value={getForm(pos.id).phone} onChange={(e) => setForm(pos.id, { phone: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition" />
                        <textarea required rows={3} placeholder="Tell us why you're a fit (2-3 sentences)" maxLength={1000} value={getForm(pos.id).cover_note} onChange={(e) => setForm(pos.id, { cover_note: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition resize-none" />

                        <div>
                          <span className="text-xs font-semibold text-foreground/70 block mb-2">Portfolio / CV Link</span>
                          <input type="url" placeholder="https://… (Google Drive, LinkedIn, or portfolio URL)" maxLength={500} value={getForm(pos.id).portfolio_url} onChange={(e) => setForm(pos.id, { portfolio_url: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition" />
                        </div>

                        <button type="submit" disabled={loadingId === pos.id} className="group inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition shadow-lg disabled:opacity-60">
                          {loadingId === pos.id ? "Submitting..." : "Submit application"}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </form>

                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Spontaneous application */}
          <div className="mt-12 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-2xl p-8 text-center">
            <h3 className="font-heading text-2xl font-black mb-2">Don't see your role?</h3>
            <p className="text-foreground/70 mb-5 max-w-md mx-auto">We're always open to exceptional people. Send us your CV and tell us what you'd bring to the team.</p>
            <a href="/contact" className="inline-flex items-center gap-2 bg-foreground text-background font-bold px-7 py-3 rounded-full hover:opacity-90 transition">
              Send open application
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
