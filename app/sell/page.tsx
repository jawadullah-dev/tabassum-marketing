import type { Metadata } from "next";
import { CheckCircle2, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { WhatsAppLeadForm } from "@/components/whatsapp-lead-form";

export const metadata: Metadata = {
  title: "Sell or List Your Property — H-13, B-17 Islamabad",
  description:
    "List your house, plot, apartment, shop or commercial plaza with Tabassum Marketing (TMBD®) for marketing to buyers in Pakistan and overseas.",
};

export default function SellPage() {
  return (
    <div className="bg-[#F5F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
            For Property Owners & Builders
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F4B]">
            List Your Property With TMBD®
          </h1>
          <p className="text-base leading-relaxed text-[#5B6475]">
            Share your house, plot, apartment, shop or plaza details below. Our team will contact
            you to arrange a video tour and market it to serious buyers in Pakistan and overseas.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-8 p-6 sm:p-8">
            <h2 className="mb-5 text-lg font-bold text-[#0B1F4B]">Property Submission Form</h2>
            <WhatsAppLeadForm defaultIntent="Sell" submitLabel="Submit Property on WhatsApp" />
          </Card>

          <div className="lg:col-span-4 space-y-4">
            <Card className="p-6 space-y-4">
              <h2 className="text-base font-bold text-[#0B1F4B]">Why List With TMBD®?</h2>
              <ul className="space-y-3 text-sm text-[#5B6475]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E3192]" />
                  <span>Video tour reels shared with ~250K Facebook followers & Instagram</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E3192]" />
                  <span>Active overseas Pakistani & local investor network</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E3192]" />
                  <span>Registry, intiqal & transfer assistance</span>
                </li>
              </ul>
              <div className="border-t border-[#E3E8EF] pt-4">
                <p className="text-xs font-semibold text-[#5B6475]">Prefer to call directly?</p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-1 inline-flex items-center gap-1.5 text-base font-extrabold text-[#0B1F4B] hover:text-[#2E3192]"
                >
                  <Phone className="h-4 w-4 text-[#2E3192]" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
