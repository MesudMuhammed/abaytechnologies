import teamPhoto from "@/assets/team-photo.jpg";

const TeamSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="rounded-2xl overflow-hidden">
            <img src={teamPhoto} alt="Mesud Technologies team" className="w-full h-auto" loading="lazy" width={1280} height={720} />
          </div>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Elevate Your Digital Presence with <span className="text-gradient-orange">Mesud Technologies</span>
          </h2>
          <p className="text-foreground/60 text-sm leading-relaxed mb-6">
            In today's digital age, having a strong online presence is crucial for business success. At Mesud Technologies, we specialize in crafting customized websites, robust SEO strategies, and impactful digital marketing campaigns tailored for the Ethiopian market.
          </p>
          <h3 className="font-heading font-bold text-lg mb-3">What makes us different?</h3>
          <p className="text-foreground/60 text-sm leading-relaxed mb-6">
            We're passionate about helping local businesses like yours thrive online. We don't just build websites; we create digital experiences. Our team combines stunning aesthetics with user-friendly functionality, ensuring your website is both beautiful and effective.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
