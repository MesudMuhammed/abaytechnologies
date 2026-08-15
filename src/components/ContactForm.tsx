import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const ContactForm = () => {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      message: parsed.data.message,
      offers_opt_in: agreed,
    });
    setLoading(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }
    toast.success("Thanks! We'll get back to you shortly.");
    setForm({ name: "", email: "", phone: "", message: "" });
    navigate("/thank-you?type=contact");
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-foreground/70 text-sm italic mb-4 font-heading">
              Questions, Comments, Concerns?
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-8">
              We'd love<br />
              to <span className="text-gradient-orange">hear</span><br />
              from you!
            </h2>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 accent-primary rounded"
              />
              <span className="text-foreground/70 text-sm">We can send you offers via email.</span>
            </label>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100}
              className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40" />
            <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255}
              className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40" />
            <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={30}
              className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40" />
            <textarea placeholder="Message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={2000}
              className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40 resize-none" />
            <div className="flex justify-end">
              <button type="submit" disabled={loading}
                className="bg-primary text-primary-foreground px-12 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60">
                {loading ? "Sending..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
