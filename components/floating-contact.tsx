import { Phone } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function FloatingContact() {
  const waHref = buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I would like property information.");

  return (
    <>
      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E8EF] bg-white/95 backdrop-blur-sm p-2.5 md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={siteConfig.phoneHref}
            className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#0B1F4B] text-sm font-bold text-white transition-colors hover:bg-[#132d6b]"
          >
            <Phone className="h-4 w-4" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#25D366] text-sm font-bold text-[#062815] transition-colors hover:bg-[#1fb858]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Desktop floating WhatsApp button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-13 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-bold text-[#062815] shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#1fb858]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>WhatsApp TMBD</span>
      </a>
    </>
  );
}
