"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { siteConfig, navLinks, buildWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E3E8EF] bg-white">
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 rounded-[10px] py-1 focus-visible:outline-2 focus-visible:outline-[#2E3192]"
        >
          <Image
            src={siteConfig.logo}
            alt="TMBD Tabassum Marketing logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-contain"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-[#0B1F4B]">
              {siteConfig.brand}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-[#5B6475]">
              {siteConfig.companyName}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = pathname.startsWith(item.href.split("?")[0]);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-[8px] px-3 py-2 text-sm font-semibold transition-colors duration-150",
                  isActive
                    ? "bg-[#F5F7FA] text-[#2E3192]"
                    : "text-[#0B1F4B] hover:bg-[#F5F7FA] hover:text-[#2E3192]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-[#E3E8EF] bg-white px-3.5 text-sm font-semibold text-[#0B1F4B] transition-colors hover:bg-[#F5F7FA]"
          >
            <Phone className="h-4 w-4 text-[#2E3192]" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <Button asChild variant="whatsapp" size="default">
            <a
              href={buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I would like property details.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2.5">
                  <Image
                    src={siteConfig.logo}
                    alt="TMBD logo"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-contain"
                  />
                  <span>{siteConfig.brand}</span>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1">
                <SheetClose asChild>
                  <Link
                    href="/"
                    className="flex h-12 items-center rounded-[10px] px-3 text-base font-semibold text-[#0B1F4B] hover:bg-[#F5F7FA]"
                  >
                    Home
                  </Link>
                </SheetClose>
                {navLinks.map((item) => (
                  <SheetClose asChild key={item.label}>
                    <Link
                      href={item.href}
                      className="flex h-12 items-center rounded-[10px] px-3 text-base font-semibold text-[#0B1F4B] hover:bg-[#F5F7FA]"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href="/sell"
                    className="flex h-12 items-center rounded-[10px] px-3 text-base font-semibold text-[#2E3192] hover:bg-[#F5F7FA]"
                  >
                    List Your Property
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="/overseas"
                    className="flex h-12 items-center rounded-[10px] px-3 text-base font-semibold text-[#0B1F4B] hover:bg-[#F5F7FA]"
                  >
                    Overseas Pakistanis
                  </Link>
                </SheetClose>
              </nav>
              <div className="mt-auto flex flex-col gap-2.5 pt-6 border-t border-[#E3E8EF]">
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href={siteConfig.phoneHref}>
                    <Phone className="h-4 w-4 text-[#2E3192]" />
                    Call {siteConfig.phoneDisplay}
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="lg" className="w-full">
                  <a
                    href={buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I would like property details.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
