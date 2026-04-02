import { Star } from "lucide-react";

const JoinClients = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-2">
          Join Our Client List
        </h2>
        <h3 className="text-xl font-heading font-semibold text-center text-foreground/70 mb-6">
          Are you prepared to join us on your remarkable digital presence adventure?
        </h3>
        <p className="text-foreground/60 text-sm max-w-3xl mx-auto text-center leading-relaxed mb-12">
          Behind every beautiful website, there is a creative company like ours. Let's take you through a captivating digital presence adventure as you partner with us. We use cutting-edge tactics to uncover hidden potential, and amplify your online visibility to make a lasting impression in the digital realm.
        </p>

        {/* Review badges */}
        <div className="flex justify-center gap-8 flex-wrap">
          {["Best Service", "Swift Delivery"].map((label) => (
            <div key={label} className="text-center">
              <div className="flex gap-0.5 justify-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-foreground/60 text-xs">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JoinClients;
