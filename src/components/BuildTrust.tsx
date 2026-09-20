import mesudImg from "@/assets/team/mesud.jpg";
import jemalImg from "@/assets/team/jemal.jpg";
import yehuannaImg from "@/assets/team/yehuanna.jpg";

const BuildTrust = () => {
  const trustPoints = [
    { title: "Business Understanding", description: "We don't begin with a template. We begin by understanding your business." },
    { title: "Attention to Detail", description: "From the layout to the smallest interaction, we focus on creating a polished final product." },
    { title: "Clear Communication", description: "You stay informed throughout the project, from the first discussion to launch." },
    { title: "Reliable Support", description: "We provide continued support after your website is delivered." },
  ];


  const team = [
    { name: "Mesud Muhammed", role: "Chief Technical Officer", img: mesudImg, blurb: "Builds fast, reliable websites and systems that turn visitors into paying customers." },
    { name: "Jemal Muhammed", role: "Chief Sales Officer", img: jemalImg, blurb: "Matches businesses with the right digital solutions to grow revenue, not just traffic." },
    { name: "Yehuanna", role: "Customer Relations", img: yehuannaImg, blurb: "Makes sure every client feels heard, supported, and guided from first call to launch." },
  ];

  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20">
          {/* Left: Heading */}
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-[1.05] text-white">
              Why Work<br />
              With{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Us?</span>
                <span aria-hidden="true" className="absolute left-0 right-0 bottom-1 h-3 bg-primary -z-0" />
              </span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mt-6 max-w-md">
              A small, dedicated team that works closely with each client — from the first conversation to long after launch.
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


        {/* Team grid - circular photos with gold border */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="w-36 h-36 md:w-44 md:h-44 mx-auto mb-4 rounded-full p-[3px]" style={{ background: "linear-gradient(135deg, #c8a84e, #e8d48b, #c8a84e)" }}>
                <div className="w-full h-full rounded-full overflow-hidden bg-[hsl(185,45%,10%)] p-[3px]">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                    loading="lazy"
                    width={512}
                    height={512}
                  />
                </div>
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
