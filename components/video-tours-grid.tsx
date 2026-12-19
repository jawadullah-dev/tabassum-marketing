"use client";

import * as React from "react";
import { type Listing } from "@/data/listings";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VideoTourCard } from "@/components/video-tour-card";

export function VideoToursGrid({ items }: { items: Listing[] }) {
  const [purpose, setPurpose] = React.useState<"all" | "sale" | "rent">("all");

  const filtered = React.useMemo(() => {
    if (purpose === "all") return items;
    return items.filter((i) => i.purpose === purpose);
  }, [items, purpose]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs value={purpose} onValueChange={(v) => setPurpose(v as "all" | "sale" | "rent")}>
          <TabsList>
            <TabsTrigger value="all">All ({items.length})</TabsTrigger>
            <TabsTrigger value="sale">
              For Sale ({items.filter((i) => i.purpose === "sale").length})
            </TabsTrigger>
            <TabsTrigger value="rent">
              For Rent ({items.filter((i) => i.purpose === "rent").length})
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <p className="text-sm font-medium text-[#5B6475]">
          Showing {filtered.length} video tours
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((listing) => (
          <VideoTourCard key={listing.slug} listing={listing} />
        ))}
      </div>
    </div>
  );
}
