import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const websiteTypes = [
  {
    title: "Portfolio Website",
    desc: "This website is perfect for showcasing your company's work and providing potential customers with an overview of what you do. It's an excellent way to get your name out there and make it easy for people to contact you.",
  },
  {
    title: "Lead Generation Website",
    desc: "This type of website is designed to help generate leads and increase your online presence. It does this by using various marketing techniques to drive traffic to the site. The website will usually have a form that visitors can fill out to request more information, which the company can then use to follow up. We use search engine optimization and targeted marketing techniques to help bring in new customers.",
  },
  {
    title: "Sales Website",
    desc: "If you want to sell products or services online and collect payments, then a sales website is what you need. Our sales (e-commerce) websites come with a shopping cart function that allows visitors to add items to their cart and checkout when they're ready to make a purchase. This website also handles payments and shipping.",
  },
  {
    title: "Utility Website",
    desc: "This type of website is like a tool or a service (typically called ERP or CRM). It doesn't necessarily generate sales or leads, but it provides value to the visitor in other ways. We usually call it a web app.",
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Our <span className="bg-primary text-primary-foreground px-2 inline-block">Pricing</span>.
            </h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              At WubSites, we understand that every project is unique. Just as your business has its own distinct personality and goals, so too does your ideal website. That's why we don't believe in one-size-fits-all pricing. But once we understand your goal and what kind of website your business needs, we will give you upfront a clear pricing without any hidden fees.
            </p>
            <a href="#choose" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              Choose your website
            </a>
          </div>
          <div className="flex justify-center">
            <div className="relative bg-card rounded-2xl p-6 max-w-sm">
              <h2 className="text-2xl font-bold mb-2">Your Investment in Digital</h2>
              <p className="text-foreground/70 text-lg mb-4">Presenc</p>
              <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-6 py-2 rounded-full text-sm hover:opacity-90 transition">
                Start your journey with us
              </Link>
              <img src="https://wubsites.com/images/v/wubsites-2-214.png" alt="Pricing" className="absolute -top-8 -right-8 w-32 h-32 object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Website types */}
      <section className="py-16 bg-background" id="choose">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">
            Choose the type of website<br />that suits your business.
          </h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            {websiteTypes.map((type) => (
              <div key={type.title} className="bg-card rounded-2xl p-8">
                <h3 className="text-primary font-bold text-xl italic mb-3">{type.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed mb-4">{type.desc}</p>
                <Link to="/contact" className="inline-block border-2 border-primary text-primary font-semibold px-6 py-2 rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition">
                  Get a Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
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
            <label className="flex items-center gap-2 text-sm text-foreground/70">
              <input type="checkbox" defaultChecked className="accent-primary" />
              We can send you offers via email.
            </label>
            <button type="submit" className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              Submit
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
