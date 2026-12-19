import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { siteConfig, servicesList, buildWhatsAppUrl } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "Real Estate & Investment Services in Islamabad",
  description:
    "Property sale, purchase, rent, commercial plazas, investment consultancy, registry/intiqal/transfer and overseas Pakistani facilitation by TMBD®.",
};

const additionalScope = [
  "Residential & commercial property sale and purchase across Islamabad & Rawalpindi",
  "Houses (2.5 to 10 marla), portions, apartments, shops, offices & commercial plazas",
  "Farm houses, agricultural land & industrial land parcels",
  "Registry, intiqal (mutation) & transfer assistance on sale deals",
  "Adjustment deals (50% cash / 50% adjustment on selected CDA sector properties)",
  "Property marketing for owners, builders & developers",
];

export default function ServicesPage() {
  return (
    <div className="bg-[#F5F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
            What We Offer
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F4B]">
            Real Estate & Investment Services
          </h1>
          <p className="text-base leading-relaxed text-[#5B6475]">
            From a family home near NUST to a commercial plaza with rental income, TMBD® provides
            end-to-end buying, selling, renting and investment consultancy.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <Card key={service.id} className="p-6 space-y-2 hover:shadow-md">
              <h2 className="text-lg font-bold text-[#0B1F4B]">{service.title}</h2>
              <p className="text-sm leading-relaxed text-[#5B6475]">{service.description}</p>
            </Card>
          ))}
        </div>

        <Card className="p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-extrabold text-[#0B1F4B]">
            Complete Scope of Consultancy
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {additionalScope.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E3192]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={buildWhatsAppUrl(
                  "Assalam-o-Alaikum TMBD, I would like to discuss your property services."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Consult on WhatsApp</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/sell">
                <span>List Your Property</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.phoneHref}>
                <Phone className="h-4 w-4 text-[#2E3192]" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
