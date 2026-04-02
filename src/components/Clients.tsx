const clients = [
  "Ambassador Mall", "Enderase Properties", "Century Mall", "DG Vision Wellness",
  "Addis Ababa Revenues Bureau", "Lighthouse Real Estate", "Haile Hotels & Resorts",
  "South Gate Hotel", "The Hot Dog Gourmet", "Hedasse Grand Mall", "Sunrise Real Estate",
  "Gofer Coffee", "Universal Medical College", "Danke Tour & Travel", "Shemeta",
  "Admass Travel Agency", "Precision Image", "Addis Crafts", "Reach Ethiopia", "AEO Ethiopia",
];

const Clients = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4">
          Our Clients <span className="text-gradient-orange">Love Us</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          We've worked with and helped these companies transform their digital presence. Now, it's your turn.
        </p>

        <div className="overflow-hidden relative">
          <div className="flex animate-scroll-left gap-6 w-max">
            {[...clients, ...clients].map((client, i) => (
              <div
                key={`${client}-${i}`}
                className="bg-card border border-border rounded-lg px-6 py-4 whitespace-nowrap card-shadow"
              >
                <span className="font-heading font-semibold text-sm text-foreground/80">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
