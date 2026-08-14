const clients = [
  "Century Mall", "Addis Ababa Revenues Bureau", "Lighthouse Real Estate",
  "South Gate Hotel Apartment", "The Hot Dog Gourmet", "DG Vision", "Haile Hotels & Resorts",
  "Hedassé Grandmall HGM", "Sunrise Real Estate", "Gofer Coffee", "Universal Medical College",
  "Danke Tour and Travel", "Shemeta", "Admass Travel Agency", "Precision Image",
  "Addis Crafts", "Reach Ethiopia & Beyond", "AEO Ethiopia",
];

const initials = (name: string) =>
  name
    .replace(/[^A-Za-zÀ-ÿ ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const LogoMark = ({ name }: { name: string }) => (
  <div className="group flex items-center gap-3 px-5 py-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-primary/40 transition-all duration-300 min-w-[220px]">
    <span className="shrink-0 w-10 h-10 rounded-lg grid place-items-center font-heading font-black text-sm text-primary-foreground bg-gradient-to-br from-primary to-primary/60">
      {initials(name)}
    </span>
    <span className="font-heading font-bold text-sm text-white/70 group-hover:text-white leading-tight transition-colors">
      {name}
    </span>
  </div>
);

const ClientLogos = () => {
  const row = [...clients, ...clients];

  return (
    <section
      className="py-16 overflow-hidden"
      style={{ background: "linear-gradient(180deg, hsl(185 45% 10%) 0%, hsl(185 40% 14%) 100%)" }}
      aria-label="Brands that trust Mesud Technologies"
    >
      <div className="container mx-auto px-4 mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary/80">Trusted by</p>
        <h2 className="font-heading text-2xl md:text-3xl font-black text-white mt-2">
          Brands that grow with us
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 z-10 bg-gradient-to-r from-[hsl(185_45%_11%)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 z-10 bg-gradient-to-l from-[hsl(185_42%_13%)] to-transparent" />

        <div className="flex gap-4 w-max animate-[logo-scroll_50s_linear_infinite] hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <LogoMark key={`${c}-${i}`} name={c} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
