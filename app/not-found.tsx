import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F5F7FA] px-4 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white p-1.5 shadow-sm border border-[#E3E8EF]">
        <Image
          src={siteConfig.logo}
          alt="TMBD logo"
          width={64}
          height={64}
          className="h-16 w-16 rounded-full object-contain"
        />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#9A7420]">404</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#5B6475]">
        The page or property listing you are looking for may have moved or been updated.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild variant="default">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/properties">Browse Properties</Link>
        </Button>
      </div>
    </div>
  );
}
