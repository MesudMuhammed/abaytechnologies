import { Link } from "react-router-dom";

type Props = {
  variant?: "pricing" | "service" | "consultation";
  className?: string;
};

const map = {
  pricing: {
    title: "Want a website that actually brings customers?",
    body: "Most Ethiopian businesses choose our Growth System — built to pay for itself in 30–60 days.",
    label: "See our pricing in Birr →",
    href: "/pricing",
  },
  service: {
    title: "Stop buying pretty websites. Buy a customer-acquisition system.",
    body: "We design websites for Ethiopian businesses that turn visitors into paying clients.",
    label: "Explore our web design service →",
    href: "/services/web-design",
  },
  consultation: {
    title: "Get a free growth audit for your Ethiopian business.",
    body: "We'll show you exactly how to turn your website into a lead engine — no fluff.",
    label: "Book a free consultation →",
    href: "/contact",
  },
};

export default function BlogCTA({ variant = "pricing", className = "" }: Props) {
  const c = map[variant];
  return (
    <aside
      className={`not-prose my-10 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent p-6 md:p-8 ${className}`}
    >
      <p className="font-heading text-xl md:text-2xl font-bold mb-2 text-foreground">
        {c.title}
      </p>
      <p className="text-foreground/70 mb-5 text-sm md:text-base">{c.body}</p>
      <Link
        to={c.href}
        className="inline-block bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-full hover:opacity-90 transition"
      >
        {c.label}
      </Link>
    </aside>
  );
}
