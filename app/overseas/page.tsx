import type { Metadata } from "next";
import Link from "next/link";
import { Globe2, Video, FileCheck2, ShieldCheck, ArrowRight } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "Overseas Pakistanis Property & Investment Desk",
  description:
    "Invest in Islamabad property from the UK, UAE, Saudi Arabia, Gulf or KPK with video tours, transparent pricing and documentation support.",
};

const overseasHighlights = [
  {
    icon: Video,
    title: "Video Tours Before Anything Else",
    description:
      "Review full property walkthrough reels and frame details before shortlisting.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Pricing",
    description:
      "Clear Demand pricing on houses, plots, apartments and commercial plazas with rental-income details.",
  },
  {
    icon: FileCheck2,
    title: "Documentation Support",
    description:
      "Registry, intiqal and transfer facility handled step by step with our H-13 team.",
  },
  {
    icon: Globe2,
    title: "Dedicated 24/7 WhatsApp Desk",
    description:
      "Direct communication across time zones for clients in KPK, UK, UAE, Saudi Arabia and the Gulf.",
  },
];

export default function OverseasPage() {
  return (
    <div className="bg-[#F5F7FA]">
      <section className="bg-[#0B1F4B] py-14 sm:py-20 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C8A24A]">
            Overseas Pakistanis Desk
          </p>
          <h1
            lang="ur"
            dir="rtl"
            className="font-urdu text-2xl sm:text-4xl font-bold text-white max-w-3xl"
          >
            {siteConfig.urduOverseasHeading}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
            Invest in Islamabad property from the UK, UAE, Saudi Arabia or the Gulf with video
            tours, transparent pricing and complete documentation support. WhatsApp us your budget
            and preferred area.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={buildWhatsAppUrl(
                  "Assalam-o-Alaikum TMBD, I am an overseas Pakistani interested in investing in Islamabad."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Message Overseas Desk</span>
              </a>
            </Button>
            <Button asChild variant="gold" size="lg">
              <Link href="/video-tours">
                <span>Watch Video Tours</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {overseasHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-6 space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#0B1F4B] text-[#C8A24A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-base font-bold text-[#0B1F4B]">{item.title}</h2>
                  <p className="text-sm leading-relaxed text-[#5B6475]">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
