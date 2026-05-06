import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => {
  const phone = "251998900160"; // 0998900160 -> intl format
  const msg = encodeURIComponent("Hi WubSites! I'm interested in getting a website that brings me customers. Can we talk?");
  return (
    <a
      href={`https://wa.me/${phone}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
      <span className="relative flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold pl-4 pr-5 py-3 rounded-full shadow-2xl transition-all hover:scale-105">
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline text-sm">Chat with us</span>
      </span>
    </a>
  );
};

export default WhatsAppFloat;
