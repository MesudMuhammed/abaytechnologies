import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional(),
  company: z.string().trim().max(150).optional(),
  service: z.string().trim().min(1, "Please select a service").max(100),
  budget: z.string().trim().max(100).optional(),
  details: z.string().trim().min(1, "Project details required").max(3000),
});

const ProjectRequest = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => ({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: searchParams.get("service")?.slice(0, 100) ?? "",
    budget: searchParams.get("budget")?.slice(0, 100) ?? "",
    details: searchParams.get("details")?.slice(0, 3000) ?? "",
  }));
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { error } = await supabase.from("project_requests").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      company: parsed.data.company || null,
      service: parsed.data.service,
      budget: parsed.data.budget || null,
      details: parsed.data.details,
    });
    setLoading(false);
    if (error) { toast.error("Could not send request. Please try again."); return; }
    toast.success("Request sent! We'll follow up with a tailored proposal.");
    setForm({ name: "", email: "", phone: "", company: "", service: "", budget: "", details: "" });
    navigate("/thank-you?type=project");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Helmet>
        <title>Request a Project | Abay Technologies Ethiopia</title>
        <meta name="description" content="Submit your project request to Abay Technologies. Tell us about your web design, branding, or digital marketing needs and get a free quote." />
        <link rel="canonical" href="https://abaytechnologies.vercel.app/project-request" />
      </Helmet>

      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 text-center">Request a Project</h1>
          <p className="text-foreground/60 text-center text-lg mb-10">Tell us about your project and we'll get back to you with a tailored proposal.</p>

          <form onSubmit={submit} className="space-y-6 bg-card rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input type="text" maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="Your name" required />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input type="email" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="your@email.com" required />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input type="tel" maxLength={30} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="+251 ..." />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Company</label>
                <input type="text" maxLength={150} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="Company name" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Service Needed *</label>
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" required>
                <option value="">Select a service</option>
                <option>Website Design & Development</option>
                <option>Logo & Brand Design</option>
                <option>SEO Services</option>
                <option>Digital Marketing</option>
                <option>Website Copywriting</option>
                <option>Website Management</option>
                <option>ERP System</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Budget Range</label>
              <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm">
                <option value="">Select budget</option>
                {form.budget && !["Under 50,000 ETB", "50,000 - 100,000 ETB", "100,000 - 250,000 ETB", "250,000+ ETB"].includes(form.budget) && (
                  <option value={form.budget}>{form.budget} estimated</option>
                )}
                <option>Under 50,000 ETB</option>
                <option>50,000 - 100,000 ETB</option>
                <option>100,000 - 250,000 ETB</option>
                <option>250,000+ ETB</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Project Details *</label>
              <textarea maxLength={3000} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm min-h-[120px]" placeholder="Tell us about your project..." required />
            </div>

            <Button type="submit" disabled={loading} size="lg" className="h-14 w-full text-lg font-bold">
              {loading ? "Sending..." : "Submit Request"}
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectRequest;
