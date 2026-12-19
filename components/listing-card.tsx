import Link from "next/link";
import Image from "next/image";
import { MapPin, Maximize2, BedDouble, Bath, Video } from "lucide-react";
import { type Listing, LISTING_TYPE_LABELS } from "@/data/listings";
import { buildWhatsAppUrl } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ListingPlaceholder } from "@/components/listing-placeholder";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function ListingCard({ listing }: { listing: Listing }) {
  const locationText = listing.subArea
    ? `${listing.subArea}, ${listing.area}`
    : `${listing.area}, Islamabad`;

  const waMessage = `Assalam-o-Alaikum TMBD, I am interested in: ${listing.title} (${locationText}) — ${listing.priceDisplay}. Please share details.`;

  return (
    <Card className="group flex h-full flex-col overflow-hidden hover:shadow-md transition-shadow duration-150">
      <Link
        href={`/properties/${listing.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F5F7FA]"
      >
        {listing.cover ? (
          <Image
            src={listing.cover.src}
            alt={listing.cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            style={{ objectPosition: listing.cover.objectPosition }}
          />
        ) : (
          <ListingPlaceholder />
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="default">
            {listing.purpose === "sale" ? "For Sale" : "For Rent"}
          </Badge>
          {listing.brandNew && <Badge variant="gold">Brand New</Badge>}
          <Badge variant="secondary">{LISTING_TYPE_LABELS[listing.type]}</Badge>
        </div>

        {(listing.videoUrl || listing.videoFile) && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#0B1F4B]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
            <Video className="h-3.5 w-3.5 text-[#C8A24A]" />
            <span>Video tour</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A7420]">
            Demand
          </p>
          <p className="text-xl font-extrabold tracking-tight text-[#0B1F4B]">
            {listing.priceDisplay}
          </p>
          {listing.priceNote && (
            <p className="text-xs font-medium text-[#5B6475] mt-0.5">{listing.priceNote}</p>
          )}
        </div>

        <Link href={`/properties/${listing.slug}`} className="group/title">
          <h3 className="text-base font-bold leading-snug text-[#0F172A] group-hover/title:text-[#2E3192] transition-colors">
            {listing.title}
          </h3>
        </Link>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#5B6475]">
          <MapPin className="h-4 w-4 shrink-0 text-[#2E3192]" />
          <span>{locationText}</span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[#E3E8EF] pt-3 text-xs font-medium text-[#5B6475]">
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3.5 w-3.5 text-[#0B1F4B]" />
            {listing.sizeLabel}
          </span>
          {listing.beds !== undefined && (
            <span className="inline-flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5 text-[#0B1F4B]" />
              {listing.beds} {listing.beds === 1 ? "Bed" : "Beds"}
            </span>
          )}
          {listing.baths !== undefined && (
            <span className="inline-flex items-center gap-1">
              <Bath className="h-3.5 w-3.5 text-[#0B1F4B]" />
              {listing.baths} {listing.baths === 1 ? "Bath" : "Baths"}
            </span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={`/properties/${listing.slug}`}>Details</Link>
          </Button>
          <Button asChild variant="whatsapp" size="sm" className="w-full">
            <a href={buildWhatsAppUrl(waMessage)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}
