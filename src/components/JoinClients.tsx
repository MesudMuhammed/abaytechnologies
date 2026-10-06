import { Star, Monitor, BarChart3, LayoutGrid } from "lucide-react";
import joinClient1 from "@/assets/join-client-1.png?w=480&format=webp";
import joinClient2 from "@/assets/join-client-2.png?w=480&format=webp";
import joinClient3 from "@/assets/join-client-3.png?w=480&format=webp";
import joinClient4 from "@/assets/join-client-4.png?w=480&format=webp";

const JoinClients = () => {
  return (
    <section className="py-20 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(175 50% 35%) 0%, hsl(185 45% 40%) 50%, hsl(175 50% 35%) 100%)" }}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <p className="text-[#f5c542] font-heading font-semibold text-lg mb-4">
              Are you prepared to join us on your remarkable<br />digital presence adventure?
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Join Our Client List
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-lg">
              Behind every beautiful website, there is a creative company like ours. Let's take you through a captivating digital presence adventure as you partner with us. We use cutting-edge tactics to uncover hidden potential, and amplify your online visibility to make a lasting impression in the digital realm. Join us on this thrilling expedition to maximize your online influence and achieve unprecedented success.
            </p>
            <a
              href="#contact"
              className="inline-block bg-[#f5a623] hover:bg-[#e09515] text-white font-heading font-bold text-lg px-12 py-4 rounded-full transition-colors"
            >
              Contact us
            </a>
          </div>

          {/* Right side - floating people and review cards */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Person 1 - top right */}
            <div className="absolute top-0 right-16 w-40 h-48">
              <img src={joinClient1} alt="Client" className="w-full h-full object-cover object-top rounded-2xl" loading="lazy" width={640} height={768} />
            </div>

            {/* Person 2 - center with green headscarf */}
            <div className="absolute top-24 left-16 w-36 h-44 rounded-full overflow-hidden border-4 border-white/20">
              <img src={joinClient2} alt="Client" className="w-full h-full object-cover" loading="lazy" width={640} height={768} />
            </div>

            {/* Person 3 - bottom left */}
            <div className="absolute bottom-16 left-4 w-32 h-40 rounded-full overflow-hidden border-4 border-white/20">
              <img src={joinClient3} alt="Client" className="w-full h-full object-cover" loading="lazy" width={640} height={768} />
            </div>

            {/* Person 4 - bottom center */}
            <div className="absolute bottom-0 right-28 w-32 h-40">
              <img src={joinClient4} alt="Client" className="w-full h-full object-cover object-top rounded-2xl" loading="lazy" width={640} height={768} />
            </div>

            {/* Floating icon - Monitor */}
            <div className="absolute top-32 left-0 w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
              <Monitor className="w-7 h-7 text-white" />
            </div>

            {/* Floating icon - Chart */}
            <div className="absolute top-16 right-0 w-16 h-16 bg-[#4da6ff] rounded-2xl flex items-center justify-center shadow-lg">
              <BarChart3 className="w-7 h-7 text-white" />
            </div>

            {/* Floating icon - Grid */}
            <div className="absolute bottom-32 right-0 w-16 h-16 bg-[#4da6ff] rounded-2xl flex items-center justify-center shadow-lg">
              <LayoutGrid className="w-7 h-7 text-white" />
            </div>

            {/* Best Service card */}
            <div className="absolute top-40 right-12 bg-white rounded-xl px-4 py-3 shadow-xl">
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#f5a623] text-[#f5a623]" />
                ))}
              </div>
              <span className="text-gray-700 text-sm font-medium">Best Service</span>
            </div>

            {/* Swift Delivery card */}
            <div className="absolute bottom-36 left-24 bg-white rounded-xl px-4 py-3 shadow-xl">
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#f5a623] text-[#f5a623]" />
                ))}
              </div>
              <span className="text-gray-700 text-sm font-medium">Swift Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinClients;
