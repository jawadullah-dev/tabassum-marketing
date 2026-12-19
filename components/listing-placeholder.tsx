import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ListingPlaceholder({
  className,
  label = "Photos on request",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0B1F4B] p-6 text-center text-white",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-1">
        <Image
          src={siteConfig.logo}
          alt="TMBD logo"
          width={56}
          height={56}
          className="h-14 w-14 rounded-full object-contain"
        />
      </div>
      <div className="space-y-0.5">
        <p className="text-sm font-bold tracking-tight text-white">{siteConfig.brand}</p>
        <p className="text-xs font-medium text-[#C8A24A]">{label}</p>
      </div>
    </div>
  );
}
