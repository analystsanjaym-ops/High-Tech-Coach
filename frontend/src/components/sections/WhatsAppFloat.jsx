import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/content";

export default function WhatsAppFloat() {
  return (
    <a
      data-testid="whatsapp-float-cta"
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group inline-flex items-center gap-3"
    >
      <span className="hidden sm:inline-block bg-[#0B132B] text-white text-xs font-bold tracking-wider uppercase px-3 py-2 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
        Chat on WhatsApp
      </span>
      <span className="wa-pulse grid place-items-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg transition-transform group-hover:scale-105">
        <MessageCircle className="h-7 w-7" />
      </span>
    </a>
  );
}
