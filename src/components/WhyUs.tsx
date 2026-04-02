import { Eye, Clock, Lightbulb, HeartHandshake } from "lucide-react";
import teamPhoto from "@/assets/team-photo.jpg";

const reasons = [
  { icon: Lightbulb, title: "Industry Knowledge", description: "We take time to understand our clients' business sector thoroughly." },
  { icon: Clock, title: "Timely Delivery", description: "We push through with grit and meet deadlines, every time." },
  { icon: Eye, title: "Project Transparency", description: "Our clients can track their project progress with ease at any stage." },
  { icon: HeartHandshake, title: "Post-Delivery Care", description: "We would not abandon them. We keep their digital presence thriving." },
];

const WhyUs = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16">
          Why Choose <span className="text-gradient-orange">WubSites?</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="bg-card border border-border rounded-xl p-6 card-shadow">
                <r.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2">{r.title}</h3>
                <p className="text-muted-foreground text-sm">{r.description}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden card-shadow">
            <img src={teamPhoto} alt="WubSites team of experts" className="w-full h-auto" loading="lazy" width={1280} height={720} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
