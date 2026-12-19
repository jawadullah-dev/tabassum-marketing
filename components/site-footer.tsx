import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="bg-[#0B1F4B] text-white pb-20 md:pb-0">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <Image
                  src={siteConfig.logo}
                  alt="TMBD Tabassum Marketing logo"
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-contain"
                />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight">{siteConfig.brand}</p>
                <p className="text-xs font-semibold text-[#C8A24A]">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {siteConfig.legalName}. Serving families, tenants and overseas Pakistanis across
              Islamabad and Rawalpindi.
            </p>
            <p className="text-xs font-medium text-[#C8A24A]">
              Invest • Buy • Sell • Rent — Love People with TMBD® · Think Global – Grow Together
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C8A24A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/properties?purpose=sale" className="hover:text-white hover:underline">
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link href="/properties?purpose=rent" className="hover:text-white hover:underline">
                  Properties for Rent
                </Link>
              </li>
              <li>
                <Link href="/video-tours" className="hover:text-white hover:underline">
                  Video Tours
                </Link>
              </li>
              <li>
                <Link href="/areas" className="hover:text-white hover:underline">
                  Areas We Serve
                </Link>
              </li>
              <li>
                <Link href="/overseas" className="hover:text-white hover:underline">
                  Overseas Pakistanis
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C8A24A]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/services" className="hover:text-white hover:underline">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About TMBD®
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-white hover:underline">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C8A24A]">
              Head Office & Contact
            </h3>
            <p className="flex items-start gap-2 text-sm text-slate-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A24A]" />
              <span>{siteConfig.officeAddress}</span>
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-200">
              <Phone className="h-4 w-4 shrink-0 text-[#C8A24A]" />
              <a href={siteConfig.phoneHref} className="font-semibold hover:underline">
                {siteConfig.phoneDisplay} (24/7)
              </a>
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href={buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I would like to enquire about a property.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#25D366] px-4 text-sm font-bold text-[#062815] transition-colors hover:bg-[#1fb858]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-white/20 px-3 text-xs font-semibold text-white hover:bg-white/10"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-white/20 px-3 text-xs font-semibold text-white hover:bg-white/10"
              >
                <span>Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col gap-2 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="text-slate-300">{siteConfig.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
