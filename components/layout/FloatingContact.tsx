import { Phone } from "lucide-react";
import { contact } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const base = "grid size-11 md:size-12 place-items-center rounded-full text-white shadow-[0_10px_28px_rgb(1_8_61/0.25)] transition-transform hover:-translate-y-0.5";

export const FloatingContact = () => (
  <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3 md:left-6">
    <a href={contact.whatsapp} target="_blank" rel="noopener" data-track="whatsapp_click" aria-label="Chat on WhatsApp" className={`${base} bg-[#1fa855]`}><WhatsAppIcon /></a>
    <a href={contact.phoneHref} data-track="phone_click" aria-label="Call us" className={`${base} bg-royal`}><Phone size={20} /></a>
  </div>
);
