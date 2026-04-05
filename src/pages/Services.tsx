import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinClients from "@/components/JoinClients";
import CTASection from "@/components/CTASection";
import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Our Core <span className="bg-primary text-primary-foreground px-2 inline-block">Services</span>.
            </h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              At WubSites, we understand that your website is more than just an online presence—it's your digital storefront, your brand ambassador, and your most powerful marketing tool. That's why we offer a comprehensive suite of services designed to transform your online presence and drive real results for your business.
            </p>
            <Link to="/portfolio" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              View our works
            </Link>
          </div>
          <div className="flex justify-center">
            <img src="https://wubsites.com/images/s/wubsites-services-1-1420.png" alt="WubSites services" className="max-h-[400px] object-contain" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16" style={{ background: "linear-gradient(180deg, transparent, hsl(185 45% 10%))" }} />
      </section>

      {/* Core Services - alternating rows */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-16">
          {/* ERP and CRM */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden">
              <img src="https://wubsites.com/images/m/freepik-image-3--1840.jpg" alt="ERP and CRM" className="w-full h-[300px] object-cover rounded-xl" />
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary italic mb-4">ERP and CRM System Solutions</h2>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                With our ERP and CRM solutions, you'll gain valuable insights into your business performance, control your resources, automate repetitive tasks, and empower your team to make data-driven decisions that drive growth.
              </p>
              <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Web Design */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="md:order-2">
              <img src="https://wubsites.com/images/u/web-dev-typing-code-1840.jpg" alt="Web Design" className="w-full h-[300px] object-cover rounded-xl" />
            </div>
            <div className="md:order-1">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary italic mb-4">Web Design & Development</h2>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                Your website is the face of your brand online. Our web design and development services combine creativity and technical expertise to build websites that are not only visually stunning but also highly functional and optimized for performance.
              </p>
              <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Branding */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden">
              <img src="https://wubsites.com/images/v/wubsites-graphic-design-service-1840.jpg" alt="Branding" className="w-full h-[300px] object-cover rounded-xl" />
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary italic mb-4">Branding & Graphic Design</h2>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                We create a strong brand identity with our logo design and brand identity development, marketing collateral design (brochure design, flyer design, company profile design, business card design, ID card design, social media post design, etc.), stationery material design, and custom illustration services.
              </p>
              <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16" style={{ background: "hsl(185 40% 10%)" }}>
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold mb-2">Additional Services</h2>
          <p className="text-foreground/70 text-sm mb-12 max-w-2xl">
            We go beyond website design and development to provide a full range of digital services to enhance your online presence and drive growth.
          </p>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="rounded-xl overflow-hidden">
              <img src="https://wubsites.com/images/a/default_a_small_modern_house_made_with_wood_and_dry_grass_sitt_1_72f246f5-d315-4fd1-afb0-050aa355464d_1-864.jpg" alt="Additional services" className="w-full h-[350px] object-cover rounded-xl" />
            </div>
            <div className="space-y-6">
              <div className="bg-card rounded-xl p-6">
                <h3 className="text-primary font-bold text-lg mb-2">Website Content Creation</h3>
                <p className="text-foreground/70 text-sm">We craft compelling website content that speaks to your target audience, showcases your expertise, and boosts your search engine visibility (SEO).</p>
              </div>
              <div className="bg-card rounded-xl p-6">
                <h3 className="text-primary font-bold text-lg mb-2">Digital Marketing & Consulting</h3>
                <p className="text-foreground/70 text-sm">We help you navigate the complex world of digital marketing, developing strategies that drive traffic, generate leads, and boost conversions for increased sales.</p>
              </div>
              <div className="bg-card rounded-xl p-6">
                <h3 className="text-primary font-bold text-lg mb-2">Website Maintenance</h3>
                <p className="text-foreground/70 text-sm">We know your website is our portfolio. We provide ongoing maintenance and support to keep your website secure, up-to-date, and performing at its best.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value-Added Services */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold mb-2">Value-Added Services</h2>
          <p className="text-foreground/70 text-sm mb-12 max-w-2xl">
            We believe in providing comprehensive solutions that empower your online presence from the ground up. Our value-added services lay a solid foundation for your digital success.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Domain Name Registration", desc: "We help you choose and register the perfect domain name for your brand using the perfect TLD that matches your industry." },
              { title: "Unlimited Email Accounts", desc: "We create you professional email addresses without password compromises for your team that match your domain name." },
              { title: "Affordable Web Hosting", desc: "We offer reliable, secure, and affordable web hosting solutions to ensure your website is always available to your audience." },
              { title: "Free Initial Consultation", desc: "We give personalized advice and recommendations from our experts to kickstart your company's digital journey." },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl p-6 text-center">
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

      {/* The WubSites Difference */}
      <section className="py-16" style={{ background: "hsl(185 40% 10%)" }}>
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold mb-2">The WubSites Difference</h2>
          <p className="text-foreground/70 text-sm mb-12 max-w-2xl">
            By working with WubSites, you're not just getting a service provider; you're gaining a trusted partner committed to your success.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Expertise in UI/UX Design", desc: "We specialize in user-centered design, creating intuitive digital experiences that drive results." },
              { title: "Focus on the Local Market", desc: "We understand the unique challenges and opportunities of businesses in Ethiopia." },
              { title: "24/7 Active Support", desc: "We're always here for you, providing prompt and reliable support whenever you need it." },
              { title: "Client-Focused Approach", desc: "We build strong relationships with our clients, taking the time to understand our goals." },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl p-6 text-center">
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
