import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import heroContact from "@/assets/hero-contact.jpg";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const Contact = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [offers, setOffers] = useState(true);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      message: parsed.data.message,
      offers_opt_in: offers,
    });
    setLoading(false);
    if (error) { toast.error("Something went wrong. Please try again."); return; }
    toast.success("Thanks! We'll be in touch soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
    navigate("/thank-you?type=contact");
  };


  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Contact Mesud Technologies — Web Design & Digital Marketing in Addis Ababa"
        description="Get in touch with Mesud Technologies for web design, SEO, and digital marketing projects in Ethiopia. Book a free consultation with our Addis Ababa team."
        path="/contact"
        keywords="contact web agency Ethiopia, hire web designer Addis Ababa, digital marketing consultation Ethiopia"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Mesud Technologies",
          url: "https://wubsite.lovable.app/contact",
        }}
      />
      <Navbar />

      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">Get in <span className="bg-primary text-primary-foreground px-2 inline-block">touch</span>.</h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">We're excited to hear about your project and explore how we can help you achieve your digital goals. Whether you're looking for a brand-new website, a redesign, or ongoing support, we're here to listen and provide expert guidance.</p>
            <a href="#write" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">Write us</a>
          </div>
          <div className="flex justify-center">
            <img src={heroContact} alt="Contact Mesud Technologies for a project consultation" className="max-h-[400px] object-contain rounded-xl" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-background" id="write">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-start max-w-4xl">
          <div>
            <p className="text-foreground/60 italic text-sm mb-2">Questions, Comments, Requests?</p>
            <h2 className="font-heading text-4xl font-black leading-tight">We'd love<br />to <span className="text-primary">hear</span><br />from you!</h2>
          </div>
          <form className="space-y-4" onSubmit={submit}>
            <input type="text" placeholder="Name" value={form.name} maxLength={100} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition" />
            <input type="email" placeholder="Email" value={form.email} maxLength={255} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition" />
            <input type="tel" placeholder="Phone" value={form.phone} maxLength={30} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition" />
            <textarea placeholder="Message" rows={4} value={form.message} maxLength={2000} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-transparent border-b border-foreground/20 py-3 text-sm outline-none focus:border-primary transition resize-none" />
            <label className="flex items-center gap-2 text-sm text-foreground/70"><input type="checkbox" checked={offers} onChange={(e) => setOffers(e.target.checked)} className="accent-primary" />We can send you offers via email.</label>
            <button type="submit" disabled={loading} className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition float-right disabled:opacity-60">{loading ? "Sending..." : "Submit"}</button>
          </form>

        </div>
      </section>

      <section className="h-[400px] w-full">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.76!3d9.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDEnMDAuMCJOIDM4wrA0NScwMC4wIkU!5e0!3m2!1sen!2set!4v1234567890" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Mesud Technologies Location" />
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
