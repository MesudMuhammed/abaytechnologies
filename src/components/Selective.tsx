import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/selective-portrait.webp.asset.json";

const Selective = () => (
  <section aria-labelledby="selective-title" className="bg-background pt-16 lg:pt-20">
    <div className="mx-auto grid max-w-[1124px] items-center gap-8 px-6 md:grid-cols-2 lg:gap-20">
      <div className="order-2 flex self-end justify-center md:order-1">
        <img src={portrait.url} alt="A man pointing toward the viewer" loading="lazy" decoding="async" width={759} height={1329} className="h-auto w-full max-w-[320px] md:max-w-[380px]" />
      </div>
      <div className="order-1 py-8 md:order-2 md:py-16">
        <h2 id="selective-title" className="mb-7 text-4xl font-extrabold leading-[1.3] sm:text-5xl">
          We're Selective,<br />
          <span className="relative inline-block"><span className="relative z-10">Just Like You</span><span aria-hidden="true" className="absolute inset-x-0 bottom-1 h-3 bg-primary" /></span>
        </h2>
        <p className="mb-8 max-w-lg text-base leading-[1.8] text-foreground/70">
          Your business deserves a website that looks professional and works beautifully. We focus on thoughtful design, reliable performance, and clear communication—creating a website you’ll be proud to share.
        </p>
        <Button asChild size="lg" className="h-auto min-w-[230px] rounded-full py-4 font-bold text-background">
          <Link to="/contact">Contact us now!</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default Selective;