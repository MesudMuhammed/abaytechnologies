const clients = [
  "Century Mall", "Addis Ababa City Administration Revenues Bureau", "Lighthouse Real Estate",
  "South Gate Hotel Apartment", "The Hot Dog Gourmet", "DG Vision", "Haile Hotels & Resorts",
  "Hedassé Grandmall HGM", "Sunrise Real Estate", "Gofer Coffee", "Universal Medical & Business College",
  "Danke Tour and Travel", "Shemeta", "Admass Travel Agency", "Precision Image",
  "Addis Crafts", "Reach Ethiopia & Beyond", "AEO Ethiopia",
];

const ClientLogos = () => {
  return (
    <section className="py-16" style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {clients.map((client) => (
            <div key={client} className="flex items-center justify-center opacity-50 hover:opacity-80 transition-opacity">
              <span className="text-white/70 font-heading font-bold text-sm md:text-base text-center leading-tight">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
