import tsionImg from "@/assets/team/tsion.jpg";
import bathImg from "@/assets/team/bathabile.jpg";
import kaleabImg from "@/assets/team/kaleab.jpg";
import hannaImg from "@/assets/team/hanna.jpg";
import kenaImg from "@/assets/team/kena.jpg";
import nathanImg from "@/assets/team/nathan.jpg";
import frehiwotImg from "@/assets/team/frehiwot.jpg";
import solomonImg from "@/assets/team/solomon.jpg";

const BuildTrust = () => {
  const trustPoints = [
    { title: "A Decade+ Experience", description: "Over 10 years of expertise in brand identity, web design & development, and digital marketing at your service." },
    { title: "Quality Over Price", description: "We may not be the cheapest, but we deliver exceptional results backed by a wealth of testimonials from those we truly helped." },
    { title: "A Team You Can Trust", description: "We're known for our humility, reliability, and always-available support – even after midnight, on weekends, and holidays." },
    { title: "Continuous Support", description: "We go beyond quality and delivery. We walk with you through your business journey even after our project delivery." },
  ];

  const team = [
    { name: "Tsion Tesfaye", role: "Social Media Manager", img: tsionImg },
    { name: "Bathabile Sibanda", role: "Brand Manager", img: bathImg },
    { name: "Kaleab Fekade", role: "Customer Relations", img: kaleabImg },
    { name: "Hanna Abebe", role: "Marketing Head", img: hannaImg },
    { name: "Kena Adam", role: "Graphic Designer", img: kenaImg },
    { name: "Nathan E. Gebeyeu", role: "Chief Technical Officer", img: nathanImg },
    { name: "Frehiwot Alemu", role: "Chief Sales Officer", img: frehiwotImg },
    { name: "Solomon Kinde", role: "Copywriter", img: solomonImg },
  ];

  return (
    <section className="py-20" style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-white mb-2">
          More Than Just Websites,
        </h2>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-white mb-12">
          We Build <span className="text-gradient-orange">Trust</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustPoints.map((point) => (
            <div key={point.title} className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="font-heading font-bold text-white mb-3">• {point.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>

        {/* Team grid - circular photos with gold border */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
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
              <p className="text-white/50 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildTrust;
