const BuildTrust = () => {
  const trustPoints = [
    { title: "A Decade+ Experience", description: "Over 10 years of expertise in brand identity, web design & development, and digital marketing at your service." },
    { title: "Quality Over Price", description: "We may not be the cheapest, but we deliver exceptional results backed by a wealth of testimonials from those we truly helped." },
    { title: "A Team You Can Trust", description: "We're known for our humility, reliability, and always-available support – even after midnight, on weekends, and holidays." },
    { title: "Continuous Support", description: "We go beyond quality and delivery. We walk with you through your business journey even after our project delivery." },
  ];

  const team = [
    { name: "Tsion Tesfaye", role: "Social Media Manager" },
    { name: "Bathabile Sibanda", role: "Brand Manager" },
    { name: "Kaleab Fekade", role: "Customer Relations" },
    { name: "Hanna Abebe", role: "Marketing Head" },
    { name: "Kena Adam", role: "Graphic Designer" },
    { name: "Nathan E. Gebeyeu", role: "Chief Technical Officer" },
    { name: "Frehiwot Alemu", role: "Chief Sales Officer" },
    { name: "Solomon Kinde", role: "Copywriter" },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-2">
          More Than Just Websites,
        </h2>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
          We Build <span className="text-gradient-orange">Trust</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustPoints.map((point) => (
            <div key={point.title} className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-heading font-bold mb-3">• {point.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {team.map((member) => (
            <div key={member.name} className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-3 flex items-center justify-center">
                <span className="font-heading font-bold text-primary text-lg">
                  {member.name.charAt(0)}
                </span>
              </div>
              <h4 className="font-heading font-semibold text-sm">{member.name}</h4>
              <p className="text-foreground/50 text-xs">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildTrust;
