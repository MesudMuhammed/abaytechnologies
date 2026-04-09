import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const ERPSystem = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>ERP System Solutions in Ethiopia | WubSites</title>
      <meta name="description" content="Custom ERP system solutions for Ethiopian businesses. Streamline operations, manage inventory, accounting, HR, and more. WubSites Addis Ababa." />
      <link rel="canonical" href="https://wubsite.lovable.app/services/erp" />
    </Helmet>

    <section className="pt-28 pb-16 bg-gradient-to-br from-primary/20 to-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">ERP Solutions</span>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black mt-3 mb-6 leading-tight">
          ERP System Solutions
        </h1>
        <p className="text-foreground/60 text-lg max-w-2xl mb-8">
          Streamline your business operations with custom ERP solutions. From inventory management to accounting, we build systems that scale with your business.
        </p>
        <Link to="/contact" className="inline-block bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:opacity-90 transition">
          Request a Demo
        </Link>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-heading text-3xl font-bold mb-10 text-center">ERP Modules</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Inventory Management", desc: "Real-time stock tracking, automated reordering, and warehouse management.", icon: "📦" },
            { title: "Accounting & Finance", desc: "Automated bookkeeping, invoicing, expense tracking, and financial reporting.", icon: "💰" },
            { title: "HR & Payroll", desc: "Employee management, attendance tracking, payroll processing, and leave management.", icon: "👥" },
            { title: "CRM", desc: "Customer relationship management with lead tracking, sales pipeline, and communication tools.", icon: "🤝" },
            { title: "Project Management", desc: "Task management, milestone tracking, resource allocation, and team collaboration.", icon: "📋" },
            { title: "Custom Modules", desc: "Tailored modules built specifically for your unique business processes and requirements.", icon: "🔧" },
          ].map((s) => (
            <div key={s.title} className="bg-card rounded-2xl p-6 hover:shadow-lg transition">
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-foreground/60 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default ERPSystem;
