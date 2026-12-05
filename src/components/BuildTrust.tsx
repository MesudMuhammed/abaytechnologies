import mesudImg from "@/assets/team/mesud-portrait-blue.webp?w=640&format=webp";
import jemalImg from "@/assets/team/jemal-portrait2.jpg?w=640&format=webp";
import yehuannaImg from "@/assets/team/yehuanna-portrait.jpg?w=640&format=webp";

const BuildTrust = () => {
  const trustPoints = [
    { title: "2+ Years Experience", description: "Over 2 years of expertise in brand identity, web design & development, and digital marketing at your service." },
    { title: "Quality Over Price", description: "We may not be the cheapest, but we deliver exceptional results backed by a wealth of testimonials from those we truly helped." },
    { title: "A Team You Can Trust", description: "We're known for our humility, reliability, and always-available support – even after midnight, on weekends, and holidays." },
    { title: "Continuous Support", description: "We go beyond quality and delivery. We walk with you through your business journey even after our project delivery." },
  ];

  const team = [
    { name: "Mr. Mesud", role: "Chief Technical Officer", img: mesudImg, blurb: "Builds fast, reliable websites and systems that turn visitors into paying customers." },
    { name: "Mr. Jemal", role: "Chief Sales Officer", img: jemalImg, blurb: "Matches businesses with the right digital solutions to grow revenue, not just traffic." },
    { name: "Mr. Yehuanna", role: "Customer Relations", img: yehuannaImg, blurb: "Makes sure every client feels heard, supported, and guided from first call to launch." },
  ];

  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20">
          {/* Left: Heading */}
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-[1.05] text-white">
              More Than<br />
              Just Websites,<br />
              We Build{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Trust</span>
                <span aria-hidden="true" className="absolute left-0 right-0 bottom-1 h-3 bg-primary -z-0" />
              </span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mt-6 max-w-md">
              For over a decade, we've earned the trust of Ethiopian businesses — by showing up, delivering, and standing behind our work.
            </p>
          </div>

          {/* Right: 2x2 trust points grid */}
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {trustPoints.map((point) => (
              <div key={point.title}>
                <h3 className="font-heading font-extrabold text-xl mb-3 text-primary">
                  • {point.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>


        {/* Team heading */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
            The people behind the work
          </span>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold leading-[1.05] text-white">
            <span className="relative inline-block">
              <span className="relative z-10">Our Team</span>
              <span aria-hidden="true" className="absolute left-0 right-0 bottom-1 h-3 bg-primary -z-0" />
            </span>
          </h3>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative w-full max-w-[230px] aspect-[3/4] mx-auto mb-5 overflow-hidden rounded-lg border border-primary/35 bg-background shadow-xl">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-contain object-center"
                  loading="lazy"
                  decoding="async"
                  width={736}
                  height={981}
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
              </div>
              <h4 className="font-heading font-bold text-white text-base">
                <span className="font-bold">{member.name.split(" ")[0]}</span>{" "}
                <span className="font-normal">{member.name.split(" ").slice(1).join(" ")}</span>
              </h4>
              <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
              <p className="text-white/50 text-sm leading-relaxed max-w-[260px] mx-auto">{member.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildTrust;
