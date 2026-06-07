import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ProjectRequest = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Request a Project | Mesud Technologies Ethiopia</title>
      <meta name="description" content="Submit your project request to Mesud Technologies. Tell us about your web design, branding, or digital marketing needs and get a free quote." />
      <link rel="canonical" href="https://wubsite.lovable.app/project-request" />
    </Helmet>

    <section className="pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 text-center">Request a Project</h1>
        <p className="text-foreground/60 text-center text-lg mb-10">Tell us about your project and we'll get back to you with a tailored proposal.</p>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-6 bg-card rounded-2xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name *</label>
              <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="Your name" required />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email *</label>
              <input type="email" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="your@email.com" required />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input type="tel" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="+251 ..." />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Company</label>
              <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" placeholder="Company name" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Service Needed *</label>
            <select className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm" required>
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
            <select className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm">
              <option value="">Select budget</option>
              <option>Under 50,000 ETB</option>
              <option>50,000 - 100,000 ETB</option>
              <option>100,000 - 250,000 ETB</option>
              <option>250,000+ ETB</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Project Details *</label>
            <textarea className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm min-h-[120px]" placeholder="Tell us about your project..." required />
          </div>

          <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-full hover:opacity-90 transition text-lg">
            Submit Request
          </button>
        </form>
      </div>
    </section>

    <Footer />
  </div>
);

export default ProjectRequest;
