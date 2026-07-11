import { WhatsAppIcon } from "../ui/icons";
import { WHATSAPP_URL } from "../../lib/constants";
import { trackCtaClick, notifyWhatsAppOpening } from "../../lib/analytics";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      onClick={() => {
        trackCtaClick("float_whatsapp");
        notifyWhatsAppOpening();
      }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-capsule
                 bg-verde-cerrado py-3.5 pl-4 pr-4 text-luz shadow-[0_10px_35px_-8px_rgba(0,0,0,0.7)]
                 transition-all duration-300 hover:bg-verde-claro hover:-translate-y-0.5
                 sm:pr-5"
    >
      <span className="absolute inset-0 rounded-capsule ring-1 ring-luz/15" />
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-medium sm:inline">Agendar no WhatsApp</span>
    </a>
  );
}
