import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const StickyCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur border-t border-border shadow-2xl px-4 py-3 pr-20">
      <a
        href="/pricing"
        className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-3 rounded-full text-sm w-full"
      >
        Get My Website Now <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
};

export default StickyCTA;
