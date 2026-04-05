import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const blogPosts = [
  {
    title: "How to Build a Winning Digital Marketing Strategy for Ethiopian SMEs: Local SEO, Social Media, and Beyond",
    excerpt: "Let's face it: if your business is still relying on flyers pinned to coffee shop bulletin boards or shouting promotions and loud music through a big \"Montarbo\" in Mercato, it's time for an upgrade. Ethiopia's digital landscape is booming—42.5 million internet users as of 2024...",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "How to Build a Winning Digital Marketing Strategy for Ethiopian SMEs: Local SEO, Social Media, and Beyond 1",
    excerpt: "Let's face it: if your business is still relying on flyers pinned to coffee shop bulletin boards or shouting promotions and loud music through a big \"Montarbo\" in Mercato, it's time for an upgrade...",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "Redefining Business Success: Maximizing SEO for Small Businesses in Addis Ababa",
    excerpt: "An ERP system (Enterprise Resource Planning) is like having a trusty assistant who organizes everything for you, from finances and inventory to customer data and sales.",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "ERP Systems in Ethiopia: Your Ultimate Guide to Streamlining Business Operation",
    excerpt: "An ERP system (Enterprise Resource Planning) is like having a trusty assistant who organizes everything for you, from finances and inventory to customer data and sales.",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "10 Ethiopian Web Design Companies Worth Checking Out in 2024 (Our Honest Recommendations!)",
    excerpt: "We've done our homework, scouring the Ethiopian digital landscape for the best website design companies. Here are 10 that consistently deliver impressive results.",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "Boosting Your B2B SEO in Ethiopia: Top Trends and Tips (2024)",
    excerpt: "In the dynamic world of B2B marketing, staying ahead of trends is crucial, especially in Ethiopia's burgeoning digital market.",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "The Analogy of Websites as Bridges: For New Business Owners in Ethiopia",
    excerpt: "Imagine for a moment that your brand-new business in Ethiopia is on one side of a rushing river, and your eager customers are on the other.",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
  {
    title: "The Case of the Overused Term, Underutilized Concept of SEO: Leveraging the outcome of SEO in the Age of AI",
    excerpt: "Have you ever felt like the term \"SEO\" is thrown around so much that it's lost its meaning? Everyone talks about it, but it seems like a mysterious puzzle...",
    image: "https://wubsites.com/images/o/soloptimized-918.png",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(185 45% 8%) 0%, hsl(185 40% 12%) 100%)" }}>
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4">
              WubSites <span className="bg-primary text-primary-foreground px-2 inline-block">Blog</span>.
            </h1>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Welcome to the Wubsites blog page, your comprehensive resource for all things digital marketing and website security. Here you'll find valuable insights and expert advice on e-commerce trends, SEO strategies, website security best practices, and much more.
            </p>
            <a href="/" className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
              Learn more about us
            </a>
          </div>
          <div className="flex justify-center">
            <img src="https://wubsites.com/images/o/soloptimized-918.png" alt="Blog" className="max-h-[350px] object-contain" />
          </div>
        </div>
      </section>

      {/* Blog posts */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 space-y-6 max-w-4xl">
          {blogPosts.map((post, i) => (
            <div key={i} className="bg-card rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start hover:bg-card/80 transition cursor-pointer">
              <img src={post.image} alt={post.title} className="w-full sm:w-28 h-24 object-cover rounded-lg flex-shrink-0" />
              <div>
                <h2 className="font-heading font-bold text-base md:text-lg mb-2">{post.title}</h2>
                <p className="text-foreground/60 text-sm leading-relaxed">{post.excerpt}</p>
                <span className="text-primary text-sm font-semibold mt-2 inline-block">Read More ➔</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
