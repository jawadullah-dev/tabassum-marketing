import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, ExternalLink, MapPin, Phone } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "About Tabassum Marketing & Business Developers (TMBD®)",
  description:
    "Registered real-estate and investment consultancy in Sector H-13, Islamabad led by CEO Muhammad Irfan Tabassum.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F5F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        {/* Intro */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
              About Us
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F4B]">
              {siteConfig.companyName} ({siteConfig.brand})
            </h1>
            <p className="text-base leading-relaxed text-[#0F172A]">
              <strong>{siteConfig.companyName}® ({siteConfig.brand})</strong> is a registered
              real-estate and investment consultancy based in Sector H-13, Islamabad, serving buyers,
              sellers, tenants and investors across Islamabad and Rawalpindi.
            </p>
            <p className="text-base leading-relaxed text-[#5B6475]">
              Led by CEO <strong>{siteConfig.ceoName}</strong>, TMBD deals in residential and
              commercial property — houses, plots, apartments, shops, offices and plazas — along
              with farm houses, agricultural and industrial land, and property investment
              consultancy.
            </p>
            <p className="text-base leading-relaxed text-[#5B6475]">
              From a family home near NUST to a commercial plaza with rental income, our promise
              stays the same: <strong>trust, transparency, best service and strong business relationships.</strong>
            </p>

            {/* Prayer */}
            <Card className="bg-[#0B1F4B] text-white p-6 border-none space-y-2">
              <p lang="ur" dir="rtl" className="font-urdu text-xl sm:text-2xl font-bold text-[#C8A24A]">
                {siteConfig.urduPrayer}
              </p>
              <p className="text-sm italic text-slate-200">{siteConfig.urduPrayerEn}</p>
            </Card>

            {/* CEO Block (<=72px circular avatar) */}
            <Card className="p-5 flex items-center gap-4">
              <Image
                src={siteConfig.ceoAvatar}
                alt={siteConfig.ceoName}
                width={72}
                height={72}
                className="h-18 w-18 shrink-0 rounded-full object-cover border-2 border-[#C8A24A]"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                  Leadership
                </p>
                <h2 className="text-lg font-extrabold text-[#0B1F4B]">{siteConfig.ceoName}</h2>
                <p className="text-sm text-[#5B6475]">
                  CEO — {siteConfig.companyName} ({siteConfig.brand})
                </p>
              </div>
            </Card>
          </div>

          {/* Brand Intro Video Poster */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="overflow-hidden p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F4B]">TMBD® Brand Introduction</h2>
              <div className="relative mx-auto aspect-[9/16] max-w-[280px] overflow-hidden rounded-[12px] border border-[#E3E8EF] bg-[#0B1F4B]">
                <Image
                  src="/images/frames/2026-04-05-brand-pitch-1.jpg"
                  alt="TMBD brand introduction reel"
                  fill
                  sizes="280px"
                  className="object-cover"
                  style={{ objectPosition: "50% 25%" }}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Button asChild variant="default">
                  <a
                    href="https://www.facebook.com/reel/1939887099945659/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Watch Brand Reel on Facebook</span>
                  </a>
                </Button>
                <Button asChild variant="whatsapp">
                  <a
                    href={buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I would like to connect with your team.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Recognition Block (behind SHOW_RECOGNITION flag) */}
        {siteConfig.showRecognition && (
          <Card className="p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-7 space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                  <Award className="h-4 w-4" />
                  <span>Recognition</span>
                </p>
                <h2 className="text-xl font-extrabold text-[#0B1F4B]">
                  Authorized Sales Partner certificate — AAMIN Housing 1
                </h2>
                <p className="text-sm text-[#5B6475]">
                  Recognized at the AAMIN Housing 1 Authorized Sales Partners certificate distribution
                  ceremony.
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-[#E3E8EF] bg-[#0B1F4B]">
                  <Image
                    src="/images/frames/youtube-aamin-housing-certificate-3.jpg"
                    alt="Authorized Sales Partner certificate — AAMIN Housing 1"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                    style={{ objectPosition: "50% 18%" }}
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Office Quick Strip */}
        <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm font-bold text-[#0B1F4B]">
              <MapPin className="h-4 w-4 text-[#2E3192]" />
              <span>{siteConfig.officeAddress}</span>
            </p>
            <p className="flex items-center gap-2 text-sm text-[#5B6475]">
              <Phone className="h-4 w-4 text-[#2E3192]" />
              <span>24/7 Helpline: {siteConfig.phoneDisplay}</span>
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/contact">Contact & Directions</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
