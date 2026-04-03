import { useState } from "react";

const ContactForm = () => {
  const [agreed, setAgreed] = useState(true);

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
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

          {/* Right - Form */}
          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40"
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Phone"
                className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40"
              />
            </div>
            <div>
              <textarea
                placeholder="Message"
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/40 resize-none"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-12 py-3 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
