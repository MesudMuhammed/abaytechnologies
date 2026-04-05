import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import heroPricing from "@/assets/hero-pricing.jpg";

const websiteTypes = [
  { title: "Portfolio Website", desc: "This website is perfect for showcasing your company's work and providing potential customers with an overview of what you do. It's an excellent way to get your name out there and make it easy for people to contact you.", icon: "🖼️" },
  { title: "Lead Generation Website", desc: "This type of website is designed to help generate leads and increase your online presence. It uses various marketing techniques to drive traffic and capture qualified leads through forms and CTAs.", icon: "🎯" },
  { title: "Sales Website", desc: "If you want to sell products or services online and collect payments, a sales (e-commerce) website is what you need. Complete with shopping cart and payment processing.", icon: "🛒" },
  { title: "Utility Website", desc: "This type of website is like a tool or service (typically called ERP or CRM). It provides value through functionality rather than direct sales. We usually call it a web app.", icon: "⚙️" },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">Our <span className="bg-primary text-primary-foreground px-2 inline-block">Pricing</span>.</h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">At WubSites, we understand that every project is unique. That's why we don't believe in one-size-fits-all pricing. Once we understand your goal and what kind of website your business needs, we will give you upfront a clear pricing without any hidden fees.</p>
            <a href="#choose" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">Choose your website</a>
          </div>
          <div className="flex justify-center">
            <img src={heroPricing} alt="Pricing" className="max-h-[400px] object-contain rounded-xl" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-background" id="choose">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">Choose the type of website<br />that suits your business.</h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            {websiteTypes.map((type) => (
              <div key={type.title} className="bg-card rounded-2xl p-8 flex gap-6 items-start">
                <div className="text-4xl flex-shrink-0">{type.icon}</div>
                <div>
                  <h3 className="text-primary font-bold text-xl italic mb-3">{type.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-4">{type.desc}</p>
                  <Link to="/contact" className="inline-block border-2 border-primary text-primary font-semibold px-6 py-2 rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition">Get a Quote</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "hsl(185 40% 10%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-start max-w-4xl">
          <div>
            <p className="text-foreground/60 italic text-sm mb-2">Do you have additional request?</p>
            <h2 className="font-heading text-3xl font-bold mb-4">We'd love to<br />hear about it!</h2>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition" />
            <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition" />
            <input type="tel" placeholder="Phone" className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition" />
            <textarea placeholder="Message" rows={3} className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition resize-none" />
            <label className="flex items-center gap-2 text-sm text-foreground/70"><input type="checkbox" defaultChecked className="accent-primary" />We can send you offers via email.</label>
            <button type="submit" className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">Submit</button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Pricing;
