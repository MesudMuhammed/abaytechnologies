import { Star, Monitor, BarChart3, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import joinClient1 from "@/assets/join-client-1.png?w=480&format=webp";
import joinClient2 from "@/assets/join-client-2.png?w=480&format=webp";
import joinClient3 from "@/assets/join-client-3.png?w=480&format=webp";
import joinClient4 from "@/assets/join-client-4.png?w=480&format=webp";

const Stars = () => (
  <div aria-label="5 stars" className="mb-2 flex gap-0.5 text-primary">
    {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" className="h-4 w-4 fill-current" />)}
  </div>
);

const JoinClients = () => (
  <section aria-labelledby="join-clients-title" className="bg-background pb-16">
    <div className="client-band mx-auto max-w-[1124px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
        <div>
          <p className="core-service-gold mb-5 text-lg font-bold leading-snug">
            Are you prepared to join us on your remarkable digital presence adventure?
          </p>
          <h2 id="join-clients-title" className="mb-5 text-4xl font-extrabold leading-tight sm:text-5xl">Join Our Client List</h2>
          <p className="mb-8 text-base leading-[1.8] text-foreground/75">
            Behind every beautiful website, there is a creative company like ours. Let's take you through a captivating digital presence adventure as you partner with us. We use cutting-edge tactics to uncover hidden potential, and amplify your online visibility to make a lasting impression in the digital realm. Join us on this thrilling expedition to maximize your online influence and achieve unprecedented success.
          </p>
          <Button asChild size="lg" className="h-auto min-w-[230px] rounded-full py-4 font-bold text-background">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
        <div className="client-collage" aria-label="Client portraits and service highlights">
          <img src={joinClient1} alt="" loading="lazy" width={240} height={240} className="client-portrait client-portrait-one client-float" />
          <img src={joinClient4} alt="" loading="lazy" width={240} height={240} className="client-portrait client-portrait-two client-float" />
          <div className="client-review client-review-top client-float">
            <img src={joinClient2} alt="" loading="lazy" width={240} height={240} className="client-review-portrait" />
            <Stars /><span className="text-xs sm:text-sm">Best Service</span>
          </div>
          <div className="client-review client-review-bottom client-float">
            <img src={joinClient3} alt="" loading="lazy" width={240} height={240} className="client-review-portrait" />
            <Stars /><span className="text-xs sm:text-sm">Swift Delivery</span>
          </div>
          <img src={joinClient1} alt="" loading="lazy" width={240} height={240} className="client-portrait client-portrait-three client-float" />
          <div className="client-device client-monitor client-float flex items-center justify-center rounded-full text-primary-foreground"><Monitor className="h-7 w-7" /></div>
          <div className="client-chart client-analytics client-float flex items-center justify-center rounded-lg text-primary-foreground"><BarChart3 className="h-14 w-14" strokeWidth={1.5} /></div>
          <div className="client-design client-float flex items-center justify-center rounded-full bg-primary text-primary-foreground"><PenTool className="h-6 w-6" /></div>
        </div>
      </div>
    </div>
  </section>
);

export default JoinClients;