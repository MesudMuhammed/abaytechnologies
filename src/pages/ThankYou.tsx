import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, Phone, Mail, ArrowRight } from "lucide-react";
import { PHONES } from "@/data/contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const copy: Record<string, { title: string; line: string }> = {
  contact: { title: "Message received", line: "Thanks for reaching out. A member of our team will reply within one business day." },
  project: { title: "Project request received", line: "We're reviewing your brief and will come back with a tailored proposal and timeline." },
  career: { title: "Application received", line: "Thanks for applying. If your profile fits, we'll contact you for a first interview." },
  default: { title: "Thank you", line: "We've received your submission and will get back to you shortly." },
};

const ThankYou = () => {
  const [params] = useSearchParams();
  const kind = params.get("type") ?? "default";
  const { title, line } = copy[kind] ?? copy.default;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Helmet>
        <title>Thank You | Abay Technologies</title>
        <meta name="robots" content="noindex, follow" />
        <meta name="description" content="Thanks for contacting Abay Technologies. We'll be in touch shortly." />
      </Helmet>
      <Navbar />

      <main className="flex-1 pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/15 mb-8">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">{title}</h1>
          <p className="text-foreground/60 text-lg max-w-xl mx-auto mb-10">{line}</p>

          <div className="grid sm:grid-cols-3 gap-4 mb-12 text-left">
            <div className="bg-card rounded-2xl p-6">
              <Clock className="w-5 h-5 text-primary mb-3" />
              <p className="font-semibold mb-1">Within 24 hours</p>
              <p className="text-sm text-foreground/60">We review your request and prepare questions.</p>
            </div>
            <div className="bg-card rounded-2xl p-6">
              <Phone className="w-5 h-5 text-primary mb-3" />
              <p className="font-semibold mb-1">Need it faster?</p>
              {PHONES.map((phone) => (
                <a key={phone.telHref} href={phone.telHref} className="block text-sm text-foreground/60 hover:text-primary transition-colors">
                  {phone.display}
                </a>
              ))}
            </div>
            <a href="mailto:mesud.muhammed.dev@gmail.com" className="bg-card rounded-2xl p-6 hover:bg-card/70 transition">
              <Mail className="w-5 h-5 text-primary mb-3" />
              <p className="font-semibold mb-1">Email us</p>
              <p className="text-sm text-foreground/60 break-all">mesud.muhammed.dev@gmail.com</p>
            </a>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/portfolio" className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition">
              See our work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="inline-flex items-center gap-2 border border-foreground/20 font-bold px-7 py-3.5 rounded-full hover:bg-foreground/5 transition">
              View pricing
            </Link>
            <Link to="/blog" className="inline-flex items-center gap-2 border border-foreground/20 font-bold px-7 py-3.5 rounded-full hover:bg-foreground/5 transition">
              Read the blog
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ThankYou;
