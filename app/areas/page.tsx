import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { areasServed, buildWhatsAppUrl } from "@/lib/site";
import { getAreaCounts } from "@/data/listings";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "Areas We Serve — H-13, B-17, Faisal Hills, Top City & Mumtaz City",
  description:
    "Explore properties in Sector H-13 Islamabad, B-17 Multi Gardens, Faisal Hills, Top City, Mumtaz City, CDA sectors and Rawalpindi.",
};

export default function AreasPage() {
  const counts = new Map(getAreaCounts().map((a) => [a.area, a.count]));

  return (
    <div className="bg-[#F5F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
            Islamabad & Rawalpindi
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F4B]">
            Areas We Serve
          </h1>
          <p className="text-base leading-relaxed text-[#5B6475]">
            Our head office is based in Sector H-13, Islamabad, with active residential and
            commercial deals across Islamabad and Rawalpindi.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areasServed.map((area) => {
            const count = counts.get(area.name) ?? 0;
            return (
              <Card key={area.name} className="flex flex-col justify-between p-6 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0B1F4B] text-[#C8A24A]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    {count > 0 && (
                      <span className="rounded-full bg-[#2E3192]/10 px-3 py-1 text-xs font-bold text-[#2E3192]">
                        {count} {count === 1 ? "listing" : "listings"}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#0B1F4B]">{area.displayName}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B6475]">
                    {area.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3E8EF]">
                  {count > 0 ? (
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href={`/properties?area=${encodeURIComponent(area.name)}`}>
                        <span>View {area.name} Listings</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild variant="whatsapp" size="sm" className="w-full">
                      <a
                        href={buildWhatsAppUrl(
                          `Assalam-o-Alaikum TMBD, I am interested in properties in ${area.displayName}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Why Sector H-13 */}
        <Card className="bg-[#0B1F4B] text-white p-6 sm:p-10 border-none">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C8A24A]">
              Our Home Turf
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Why Sector H-13, Islamabad?
            </h2>
            <p className="text-base leading-relaxed text-slate-200">
              Sector H-13 sits right next to NUST University and Srinagar Highway, minutes from
              Islamabad International Airport and the M-1/M-2 motorways, positioned directly
              between Islamabad and Rawalpindi. Sub-areas including Khayaban-e-Faiz, Paris City
              F-Block, Plaza 77 and Sapphire Heights 2 offer strong demand for both family living
              and monthly rental income.
            </p>
            <div className="pt-2">
              <Button asChild variant="gold" size="lg">
                <Link href="/properties?area=H-13">
                  <span>Browse H-13 Properties</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
