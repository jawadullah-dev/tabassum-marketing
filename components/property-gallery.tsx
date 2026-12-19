"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, ImageIcon, Video } from "lucide-react";
import { type Listing } from "@/data/listings";
import { buildWhatsAppUrl } from "@/lib/site";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ListingPlaceholder } from "@/components/listing-placeholder";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

export function PropertyGallery({ listing }: { listing: Listing }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const images = listing.gallery;
  const hasVideo = Boolean(listing.videoUrl || listing.videoFile);

  const locationText = listing.subArea
    ? `${listing.subArea}, ${listing.area}`
    : `${listing.area}, Islamabad`;
  const waMessage = `Assalam-o-Alaikum TMBD, please share the video tour for: ${listing.title} (${locationText}) — ${listing.priceDisplay}.`;

  const photosBlock =
    images.length > 0 ? (
      <div className="space-y-3">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-[#E3E8EF] bg-[#F5F7FA]">
          <Image
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover"
            style={{ objectPosition: images[activeIndex].objectPosition }}
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B1F4B] shadow hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B1F4B] shadow hover:bg-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
            {images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View photo ${idx + 1}`}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-[8px] border-2 bg-[#F5F7FA] cursor-pointer",
                  idx === activeIndex ? "border-[#2E3192]" : "border-[#E3E8EF] opacity-80 hover:opacity-100"
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="110px"
                  className="object-cover"
                  style={{ objectPosition: img.objectPosition }}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    ) : (
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-[#E3E8EF]">
        <ListingPlaceholder label="Photos on request — message on WhatsApp" />
      </div>
    );

  if (!hasVideo) {
    return photosBlock;
  }

  return (
    <Tabs defaultValue="photos" className="w-full">
      <TabsList className="mb-3">
        <TabsTrigger value="photos" className="gap-1.5">
          <ImageIcon className="h-4 w-4" />
          <span>Photos ({images.length})</span>
        </TabsTrigger>
        <TabsTrigger value="video" className="gap-1.5">
          <Video className="h-4 w-4" />
          <span>Video tour</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="photos">{photosBlock}</TabsContent>

      <TabsContent value="video">
        <div className="rounded-[12px] border border-[#E3E8EF] bg-[#F5F7FA] p-5 space-y-4">
          {listing.videoFile ? (
            <video
              controls
              playsInline
              preload="none"
              poster={listing.cover?.src}
              className="mx-auto w-full max-w-sm rounded-[10px] bg-black"
              src={listing.videoFile}
            />
          ) : (
            <div className="space-y-4">
              {listing.cover && (
                <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-[10px] border border-[#E3E8EF]">
                  <Image
                    src={listing.cover.src}
                    alt={`${listing.title} video tour preview`}
                    fill
                    sizes="448px"
                    className="object-cover"
                    style={{ objectPosition: listing.cover.objectPosition }}
                  />
                </div>
              )}
              <div className="text-center space-y-2">
                <p className="text-sm font-semibold text-[#0B1F4B]">
                  Full video tour reel on {listing.sourceLabel ?? "TMBD Social"}
                </p>
                <p className="text-xs text-[#5B6475]">
                  Watch the walkthrough reel directly or request it on WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {listing.videoUrl && (
                  <Button asChild variant="default">
                    <a href={listing.videoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      <span>Watch {listing.sourceLabel ?? "Reel"}</span>
                    </a>
                  </Button>
                )}
                <Button asChild variant="whatsapp">
                  <a href={buildWhatsAppUrl(waMessage)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Request Video on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
}
