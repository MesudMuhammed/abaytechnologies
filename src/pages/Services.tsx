import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinClients from "@/components/JoinClients";
import CTASection from "@/components/CTASection";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import heroServices from "@/assets/services/services-hero.jpg";
import imgErp from "@/assets/services/service-erp.jpg";
import imgWeb from "@/assets/services/service-web.jpg";
import imgBranding from "@/assets/services/service-branding.jpg";
import imgCopy from "@/assets/services/service-copywriting.jpg";
import imgMarketing from "@/assets/services/service-marketing.jpg";
import imgManagement from "@/assets/services/service-management.jpg";

const Services = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Digital Services in Ethiopia — Web Design, SEO, Branding | Mesud Technologies"
        description="Explore Mesud Technologies' full range of services: web design, development, SEO, branding, copywriting, digital marketing, website management, and ERP for Ethiopian businesses."
        path="/services"
        keywords="digital services Ethiopia, web design services Addis Ababa, SEO services Ethiopia, branding Ethiopia"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Digital agency services",
          provider: { "@type": "Organization", name: "Mesud Technologies" },
          areaServed: "Ethiopia",
        }}
      />
      <Navbar />


      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Our Core <span className="bg-primary text-primary-foreground px-2 inline-block">Services</span>.
            </h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              At Mesud Technologies, we understand that your website is more than just an online presence—it's your digital storefront, your brand ambassador, and your most powerful marketing tool. That's why we offer a comprehensive suite of services designed to transform your online presence and drive real results for your business.
            </p>
            <Link to="/portfolio" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              View our works
            </Link>
          </div>
          <div className="flex justify-center">
            <img src={heroServices} alt="Mesud Technologies services" className="max-h-[400px] object-contain rounded-xl" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16" style={{ background: "linear-gradient(180deg, transparent, hsl(185 45% 10%))" }} />
      </section>

      {/* Core Services */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-16">
          {[
            { img: imgErp, badge: "ERP & CRM Solutions", title: "ERP and CRM System Solutions", desc: "With our ERP and CRM solutions, you'll gain valuable insights into your business performance, control your resources, automate repetitive tasks, and empower your team to make data-driven decisions that drive growth.", to: "/services/erp" },
            { img: imgWeb, badge: "Web Development", title: "Web Design & Development", desc: "Your website is the face of your brand online. Our web design and development services combine creativity and technical expertise to build websites that are not only visually stunning but also highly functional and optimized for performance.", to: "/services/web-design" },
            { img: imgBranding, badge: "Branding & Design", title: "Branding & Graphic Design", desc: "We create a strong brand identity with logo design, marketing collateral, stationery, and custom illustration services that make your business unforgettable.", to: "/services/branding" },
            { img: imgCopy, badge: "Copywriting", title: "Website Copywriting", desc: "Compelling website content that speaks to your target audience, showcases your expertise, and boosts your search engine visibility.", to: "/services/copywriting" },
            { img: imgMarketing, badge: "Digital Marketing", title: "Digital Marketing & Consulting", desc: "We help you navigate the complex world of digital marketing, developing strategies that drive traffic, generate leads, and boost conversions.", to: "/services/digital-marketing" },
            { img: imgManagement, badge: "Website Management", title: "Website Management & Maintenance", desc: "Ongoing maintenance and support to keep your website secure, up-to-date, and performing at its best.", to: "/services/website-management" },
          ].map((s, i) => (
            <div key={s.title} className="grid md:grid-cols-2 gap-8 items-center">
              <div className={`${i % 2 === 1 ? "md:order-2" : ""} bg-card rounded-xl overflow-hidden h-[300px]`}>
                <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{s.badge}</p>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary italic mb-4">{s.title}</h2>
                <p className="text-foreground/70 text-sm leading-relaxed mb-6">{s.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <Link to={s.to} className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
                    Learn More
                  </Link>
                  <Link to="/contact" className="inline-block border-2 border-primary text-primary font-semibold px-8 py-3 rounded-full hover:bg-primary hover:text-primary-foreground transition">
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16" style={{ background: "hsl(185 40% 10%)" }}>
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold mb-2">Additional Services</h2>
          <p className="text-foreground/70 text-sm mb-12 max-w-2xl">
            We go beyond website design and development to provide a full range of digital services to enhance your online presence and drive growth.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Website Content Creation", desc: "We craft compelling website content that speaks to your target audience, showcases your expertise, and boosts your search engine visibility (SEO).", icon: "✍️" },
              { title: "Digital Marketing & Consulting", desc: "We help you navigate the complex world of digital marketing, developing strategies that drive traffic, generate leads, and boost conversions.", icon: "📊" },
              { title: "Website Maintenance", desc: "We provide ongoing maintenance and support to keep your website secure, up-to-date, and performing at its best.", icon: "🛠️" },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl p-6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-primary font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-foreground/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value-Added Services */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold mb-2">Value-Added Services</h2>
          <p className="text-foreground/70 text-sm mb-12 max-w-2xl">
            We believe in providing comprehensive solutions that empower your online presence from the ground up.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Domain Name Registration", desc: "We help you choose and register the perfect domain name for your brand.", icon: "🌐" },
              { title: "Unlimited Email Accounts", desc: "Professional email addresses for your team that match your domain name.", icon: "📧" },
              { title: "Affordable Web Hosting", desc: "Reliable, secure, and affordable web hosting solutions.", icon: "🖥️" },
              { title: "Free Initial Consultation", desc: "Personalized advice from our experts to kickstart your digital journey.", icon: "💬" },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl p-6 text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-primary font-bold mb-3">{item.title}</h3>
                <p className="text-foreground/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              Set up your business for success
            </Link>
          </div>
        </div>
      </section>

      {/* The Mesud Technologies Difference */}
      <section className="py-16" style={{ background: "hsl(185 40% 10%)" }}>
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold mb-2">The Mesud Technologies Difference</h2>
          <p className="text-foreground/70 text-sm mb-12 max-w-2xl">
            By working with Mesud Technologies, you're not just getting a service provider; you're gaining a trusted partner committed to your success.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Expertise in UI/UX Design", desc: "User-centered design creating intuitive digital experiences.", icon: "🎯" },
              { title: "Focus on the Local Market", desc: "Understanding the unique challenges of businesses in Ethiopia.", icon: "📍" },
              { title: "24/7 Active Support", desc: "Prompt and reliable support whenever you need it.", icon: "⏰" },
              { title: "Client-Focused Approach", desc: "Strong relationships built on understanding your goals.", icon: "🤝" },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl p-6 text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-primary font-bold mb-3">{item.title}</h3>
                <p className="text-foreground/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              Build Your Digital Foundation
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <JoinClients />
      <Footer />
    </div>
  );
};

export default Services;
