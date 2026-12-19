"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Video, ExternalLink, MapPin } from "lucide-react";
import { type Listing } from "@/data/listings";
import { buildWhatsAppUrl } from "@/lib/site";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function VideoTourCard({ listing }: { listing: Listing }) {
  const [open, setOpen] = React.useState(false);

  const locationText = listing.subArea
    ? `${listing.subArea}, ${listing.area}`
    : `${listing.area}, Islamabad`;

  const waMessage = `Assalam-o-Alaikum TMBD, please send me the video tour and details for: ${listing.title} (${locationText}) — ${listing.priceDisplay}.`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative flex aspect-[9/16] w-full flex-col justify-end overflow-hidden rounded-[12px] border border-[#E3E8EF] bg-[#0B1F4B] text-left transition-shadow duration-150 hover:shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2E3192]"
      >
        {listing.cover && (
          <Image
            src={listing.cover.src}
            alt={listing.title}
            fill
            sizes="(max-width: 640px) 65vw, (max-width: 1024px) 33vw, 240px"
            className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
            style={{ objectPosition: listing.cover.objectPosition }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/95 via-[#0B1F4B]/25 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge variant="default" className="bg-[#0B1F4B]/90 text-white border border-white/15">
            <Video className="h-3 w-3 text-[#C8A24A]" />
            <span>Video tour</span>
          </Badge>
        </div>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#0B1F4B] shadow-md transition-transform duration-150 group-hover:scale-110">
          <Play className="h-5 w-5 fill-[#0B1F4B] ml-0.5" />
        </div>

        <div className="relative z-10 p-3.5 text-white">
          <p className="text-xs font-bold text-[#C8A24A]">{listing.priceDisplay}</p>
          <p className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug">
            {listing.title}
          </p>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-200">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{locationText}</span>
          </p>
        </div>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{listing.title}</DialogTitle>
            <DialogDescription>
              {locationText} · {listing.priceDisplay}
            </DialogDescription>
          </DialogHeader>

          {listing.videoFile ? (
            <video
              controls
              playsInline
              preload="none"
              poster={listing.cover?.src}
              className="w-full max-h-[60vh] rounded-[10px] bg-black"
              src={listing.videoFile}
            />
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {listing.gallery.slice(0, 3).map((img, i) => (
                  <div
                    key={img.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-[#E3E8EF] bg-[#F5F7FA]"
                  >
                    <Image
                      src={img.src}
                      alt={`${listing.title} frame ${i + 1}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                      style={{ objectPosition: img.objectPosition }}
                    />
                  </div>
                ))}
              </div>
              <p className="rounded-[10px] bg-[#F5F7FA] p-3 text-xs leading-relaxed text-[#5B6475] border border-[#E3E8EF]">
                Full walkthrough reel is hosted on TMBD&apos;s{" "}
                {listing.sourceLabel ?? "social channel"}. Watch the reel or request the video
                directly on WhatsApp.
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            {listing.videoUrl && (
              <Button asChild variant="default" className="flex-1">
                <a href={listing.videoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  <span>Watch {listing.sourceLabel ?? "Reel"}</span>
                </a>
              </Button>
            )}
            <Button asChild variant="whatsapp" className="flex-1">
              <a href={buildWhatsAppUrl(waMessage)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
            </Button>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link href={`/properties/${listing.slug}`} onClick={() => setOpen(false)}>
              View Full Property Details
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
