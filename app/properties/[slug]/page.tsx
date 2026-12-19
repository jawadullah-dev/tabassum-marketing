import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Calendar,
  CheckCircle2,
  Phone,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { listings, getListingBySlug, LISTING_TYPE_LABELS } from "@/data/listings";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PropertyGallery } from "@/components/property-gallery";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return { title: "Property Not Found" };

  const locationText = listing.subArea
    ? `${listing.subArea}, ${listing.area}`
    : `${listing.area}, Islamabad`;

  return {
    title: `${listing.title} in ${locationText} — ${listing.priceDisplay}`,
    description: `${listing.title} (${listing.sizeLabel}) for ${listing.purpose} in ${locationText}. Demand: ${listing.priceDisplay}. Contact TMBD® on ${siteConfig.phoneDisplay}.`,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const locationText = listing.subArea
    ? `${listing.subArea}, ${listing.area}, Islamabad`
    : `Sector ${listing.area}, Islamabad`;

  const waMessage = `Assalam-o-Alaikum TMBD, I am interested in: ${listing.title} in ${locationText} (${listing.priceDisplay}). Please share details and visit timing.`;

  const similar = listings
    .filter((l) => l.slug !== listing.slug && l.purpose === listing.purpose)
    .slice(0, 3);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Properties",
        item: `${siteConfig.siteUrl}/properties`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: listing.title,
        item: `${siteConfig.siteUrl}/properties/${listing.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#F5F7FA] py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5B6475]">
          <Link href="/" className="hover:text-[#2E3192]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/properties" className="hover:text-[#2E3192]">
            Properties
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/properties?purpose=${listing.purpose}`}
            className="hover:text-[#2E3192]"
          >
            {listing.purpose === "sale" ? "For Sale" : "For Rent"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#0B1F4B] font-semibold truncate">{listing.title}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-4 sm:p-6">
              <PropertyGallery listing={listing} />
            </Card>

            <Card className="p-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  {listing.purpose === "sale" ? "For Sale" : "For Rent"}
                </Badge>
                {listing.brandNew && <Badge variant="gold">Brand New</Badge>}
                <Badge variant="secondary">{LISTING_TYPE_LABELS[listing.type]}</Badge>
                <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#5B6475]">
                  <Calendar className="h-3.5 w-3.5" />
                  Posted {listing.postedLabel}
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                  {listing.title}
                </h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#5B6475]">
                  <MapPin className="h-4 w-4 text-[#2E3192]" />
                  <span>{locationText}</span>
                </p>
              </div>

              {/* Specs Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-[10px] bg-[#F5F7FA] p-4 border border-[#E3E8EF]">
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#5B6475]">Size</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#0B1F4B]">
                    <Maximize2 className="h-4 w-4 text-[#2E3192]" />
                    <span>{listing.sizeLabel}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#5B6475]">Area</p>
                  <p className="mt-0.5 text-sm font-bold text-[#0B1F4B]">{listing.area}</p>
                </div>
                {listing.beds !== undefined && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#5B6475]">Bedrooms</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#0B1F4B]">
                      <BedDouble className="h-4 w-4 text-[#2E3192]" />
                      <span>{listing.beds}</span>
                    </p>
                  </div>
                )}
                {listing.baths !== undefined && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#5B6475]">Bathrooms</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#0B1F4B]">
                      <Bath className="h-4 w-4 text-[#2E3192]" />
                      <span>{listing.baths}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* Features */}
              <div>
                <h2 className="text-lg font-bold text-[#0B1F4B]">Key Features</h2>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {listing.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 rounded-[10px] border border-[#E3E8EF] bg-white p-3 text-sm text-[#0F172A]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E3192]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disclaimer */}
              <div className="flex items-start gap-2.5 rounded-[10px] border border-[#C8A24A]/40 bg-[#C8A24A]/10 p-4 text-xs text-[#0B1F4B]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7420]" />
                <p>{siteConfig.disclaimer}</p>
              </div>
            </Card>
          </div>

          {/* Sticky Enquiry Sidebar */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-4">
              <Card className="p-6 space-y-5">
                <div className="border-b border-[#E3E8EF] pb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                    Demand
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                    {listing.priceDisplay}
                  </p>
                  {listing.priceNote && (
                    <p className="mt-1 text-xs font-medium text-[#5B6475]">{listing.priceNote}</p>
                  )}
                </div>

                <div className="space-y-3">
                  <Button asChild variant="whatsapp" size="lg" className="w-full">
                    <a href={buildWhatsAppUrl(waMessage)} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </Button>
                  <Button asChild variant="default" size="lg" className="w-full">
                    <a href={siteConfig.phoneHref}>
                      <Phone className="h-4 w-4" />
                      <span>Call {siteConfig.phoneDisplay}</span>
                    </a>
                  </Button>
                </div>

                <div className="rounded-[10px] bg-[#F5F7FA] p-4 text-xs leading-relaxed text-[#5B6475] border border-[#E3E8EF]">
                  <p className="font-bold text-[#0B1F4B]">{siteConfig.companyName}</p>
                  <p className="mt-1">{siteConfig.officeAddress}</p>
                  <p className="mt-1">24/7 Helpline: {siteConfig.phoneDisplay}</p>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <section className="pt-6 space-y-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F4B]">
              Similar Properties
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <ListingCard key={item.slug} listing={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
