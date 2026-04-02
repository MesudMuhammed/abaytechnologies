import { Star } from "lucide-react";

const reviews = [
  {
    text: "Professional and creative! Wubsites transformed our online presence and helped us reach a wider audience. Highly recommend!",
    author: "Alem T.",
  },
  {
    text: "Exceptional service and support. Our website looks fantastic and works flawlessly. Thank you, Wubsites!",
    author: "Mulu E.",
  },
];

const Reviews = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4">
          Google Business <span className="text-gradient-orange">Reviews</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          See what our clients say about us.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((review) => (
            <div key={review.author} className="bg-card border border-border rounded-xl p-8 card-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/90 italic leading-relaxed mb-6">"{review.text}"</p>
              <p className="font-heading font-semibold text-primary">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
