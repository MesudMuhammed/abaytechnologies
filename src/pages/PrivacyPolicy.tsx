import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PHONES } from "@/data/contact";

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <Helmet>
      <title>Privacy Policy | Abay Technologies</title>
      <meta name="description" content="Abay Technologies privacy policy. Learn how we collect, use, and protect your personal information." />
      <link rel="canonical" href="https://abaytechnologies.vercel.app/privacy-policy" />
    </Helmet>

    <section className="pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-3xl prose prose-invert prose-lg">
        <h1 className="font-heading text-4xl font-black mb-8">Privacy Policy</h1>
        <p className="text-foreground/60">Last updated: April 2026</p>

        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us, including your name, email address, phone number, and any other information you choose to provide when you contact us, request a quote, or use our services.</p>

        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, maintain, and improve our services</li>
          <li>Respond to your inquiries and fulfill your requests</li>
          <li>Send you technical notices and support messages</li>
          <li>Communicate with you about products, services, and offers</li>
          <li>Monitor and analyze trends, usage, and activities</li>
        </ul>

        <h2>3. Information Sharing</h2>
        <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law.</p>

        <h2>4. Data Security</h2>
        <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

        <h2>5. Cookies</h2>
        <p>Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors come from.</p>

        <h2>6. Third-Party Links</h2>
        <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites.</p>

        <h2>7. Children's Privacy</h2>
        <p>Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children.</p>

        <h2>8. Changes to This Policy</h2>
        <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>

        <h2>9. Contact Us</h2>
        <p>If you have any questions about this privacy policy, please contact us at:</p>
        <ul>
          <li>Email: mesud.muhammed.dev@gmail.com</li>
          {PHONES.map((phone) => (
            <li key={phone.telHref}>Phone: {phone.display}</li>
          ))}

          <li>Address: Addis Ababa, Ethiopia</li>
        </ul>
      </div>
    </section>

    <Footer />
  </div>
);

export default PrivacyPolicy;
