import { MessageCircle } from "lucide-react";
import { waLink } from "../config";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hello ODAAB, I have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#128C7E] px-4 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 lg:hidden"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
