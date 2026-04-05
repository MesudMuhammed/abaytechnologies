import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const positions = [
  "graphic designer",
  "copywriter",
  "backend developer",
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-16" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 leading-tight">
              Thank you for your interest joining our <span className="bg-primary text-primary-foreground px-2 inline-block">team</span>.
            </h1>
          </div>
          <div>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">
              Please complete the attached form and submit any required documents. Our recruitment team will contact you for an interview. Kindly ensure that you have selected the appropriate job listing and that your contact information is complete. We wish you the best of luck in your application process.
            </p>
            <button className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              Applying for...
            </button>
          </div>
        </div>
      </section>

      {/* Application forms */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-12 max-w-2xl">
          {positions.map((pos) => (
            <div key={pos} className="bg-card rounded-2xl p-8">
              <h2 className="font-heading text-xl font-bold mb-6">
                You are applying for our <span className="text-primary">{pos}</span> position.
              </h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-sm text-foreground/70 block mb-1">Your CV</label>
                  <div className="border border-dashed border-foreground/20 rounded-lg p-4 text-center text-foreground/50 text-sm cursor-pointer hover:border-primary transition">
                    Attach…
                  </div>
                </div>
                <div>
                  <label className="text-sm text-foreground/70 block mb-1">Recent Portfolio</label>
                  <div className="border border-dashed border-foreground/20 rounded-lg p-4 text-center text-foreground/50 text-sm cursor-pointer hover:border-primary transition">
                    Attach…
                  </div>
                </div>
                <button type="submit" className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
                  Submit
                </button>
              </form>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
