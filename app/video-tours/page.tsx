import type { Metadata } from "next";
import { getVideoTourListings } from "@/data/listings";
import { VideoToursGrid } from "@/components/video-tours-grid";

export const metadata: Metadata = {
  title: "Property Video Tours — Houses, Plots & Plazas in H-13 Islamabad",
  description:
    "Watch property walkthrough reels and request full video tours on WhatsApp before visiting Sector H-13 and B-17 Islamabad.",
};

export default function VideoToursPage() {
  const videoListings = getVideoTourListings();

  return (
    <div className="bg-[#F5F7FA] py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
            See Before You Visit
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
            Property Video Tours
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#5B6475]">
            Tap any tour to preview frames, open the original reel, or request the video directly on
            WhatsApp.
          </p>
        </div>

        <VideoToursGrid items={videoListings} />
      </div>
    </div>
  );
}
