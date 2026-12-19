import type { Metadata } from "next";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsAppLeadForm } from "@/components/whatsapp-lead-form";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "Contact TMBD® — Sector H-13, Islamabad",
  description:
    "Call or WhatsApp Tabassum Marketing & Business Developers (TMBD®) 24/7 on 0343-7821354. Head Office: Sector H-13, Islamabad (near NUST & Srinagar Highway).",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F5F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
            24/7 Contact
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F4B]">
            Contact {siteConfig.brand}
          </h1>
          <p className="text-base text-[#5B6475]">
            {siteConfig.tagline} — {siteConfig.subTagline}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-5">
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F4B]">{siteConfig.companyName}</h2>

              <div className="space-y-3 text-sm text-[#0F172A]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2E3192]" />
                  <span>{siteConfig.officeAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-5 w-5 shrink-0 text-[#2E3192]" />
                  <a href={siteConfig.phoneHref} className="font-bold hover:text-[#2E3192]">
                    {siteConfig.phoneDisplay} (24/7 Phone / WhatsApp)
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button asChild variant="whatsapp" className="flex-1">
                  <a
                    href={buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I would like to connect.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer">
                    <span>Facebook</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                    <span>{siteConfig.social.instagramHandle}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <iframe
                title="Sector H-13 Islamabad Map"
                src={siteConfig.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Card>
          </div>

          {/* Enquiry Form */}
          <Card className="lg:col-span-7 p-6 sm:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#0B1F4B]">Send an Enquiry</h2>
            <p className="mb-6 text-sm text-[#5B6475]">
              Fill in your requirement below to start a pre-filled WhatsApp chat with our team.
            </p>
            <WhatsAppLeadForm defaultIntent="Buy" submitLabel="Send Enquiry on WhatsApp" />
          </Card>
        </div>
      </div>
    </div>
  );
}
