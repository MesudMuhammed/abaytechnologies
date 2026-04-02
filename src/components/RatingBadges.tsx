import { Star } from "lucide-react";

const badges = [
  { name: "Google", stars: 5 },
  { name: "DESIGNRUSH", stars: 5 },
  { name: "Tech Behemoths", stars: 5 },
  { name: "sortlist", stars: 5 },
];

const RatingBadges = () => {
  return (
    <section className="py-10 bg-background border-t border-border/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-8">
          {badges.map((badge) => (
            <div key={badge.name} className="flex items-center gap-2">
              <span className="font-heading font-bold text-lg text-foreground/90">{badge.name}</span>
              <div className="flex gap-0.5">
                {[...Array(badge.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RatingBadges;
