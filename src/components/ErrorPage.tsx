import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ErrorPageProps {
  code: string;
  title: string;
  message: string;
}

const helpfulLinks = [
  { to: "/services", label: "Our services" },
  { to: "/portfolio", label: "Our work" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact us" },
];

const ErrorPage = ({ code, title, message }: ErrorPageProps) => (
  <div className="min-h-screen bg-background text-foreground flex flex-col">
    <Helmet>
      <title>{`${code} — ${title} | Mesud Technologies`}</title>
      <meta name="robots" content="noindex, follow" />
      <meta name="description" content={message} />
    </Helmet>
    <Navbar />

    <main className="flex-1 pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <p className="font-heading text-7xl md:text-9xl font-black text-primary/25 leading-none mb-4">{code}</p>
        <h1 className="font-heading text-3xl md:text-4xl font-black mb-4">{title}</h1>
        <p className="text-foreground/60 text-lg max-w-xl mx-auto mb-10">{message}</p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition">
            <Home className="w-4 h-4" /> Back to homepage
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 border border-foreground/20 font-bold px-7 py-3.5 rounded-full hover:bg-foreground/5 transition">
            Talk to us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <nav aria-label="Helpful links" className="flex flex-wrap gap-3 justify-center">
          {helpfulLinks.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm text-foreground/60 hover:text-primary underline underline-offset-4 transition">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>

    <Footer />
  </div>
);

export default ErrorPage;
