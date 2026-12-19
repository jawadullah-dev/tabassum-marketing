import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertiesBrowser } from "@/components/properties-browser";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent in H-13, B-17 Islamabad",
  description:
    "Browse verified houses, plots, apartments, shops and commercial plazas for sale and rent in Sector H-13 and B-17 Islamabad.",
};

export default function PropertiesPage() {
  return (
    <div className="bg-[#F5F7FA] py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
            TMBD® Inventory
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
            Properties for Sale & Rent
          </h1>
          <p className="mt-1.5 text-sm text-[#5B6475]">{siteConfig.disclaimer}</p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-[12px] border border-[#E3E8EF] bg-white p-8 text-sm text-[#5B6475]">
              Loading properties...
            </div>
          }
        >
          <PropertiesBrowser />
        </Suspense>
      </div>
    </div>
  );
}
