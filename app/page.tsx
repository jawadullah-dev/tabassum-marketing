import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Home,
  KeyRound,
  LandPlot,
  Store,
  Building,
  ShieldCheck,
  FileCheck2,
  Video,
  Globe2,
  PhoneCall,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Phone,
} from "lucide-react";
import {
  siteConfig,
  buildWhatsAppUrl,
  trustStripItems,
  servicesList,
  howItWorksSteps,
  whyTmbdPoints,
  faqItems,
  areasServed,
} from "@/lib/site";
import {
  getFeaturedListings,
  getFeaturedRentals,
  getVideoTourListings,
  getAreaCounts,
} from "@/data/listings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { ListingCard } from "@/components/listing-card";
import { VideoTourCard } from "@/components/video-tour-card";
import { HomeSearchCard } from "@/components/home-search-card";

const categories = [
  { label: "Houses", href: "/properties?purpose=sale&type=house", icon: Home },
  { label: "Plots", href: "/properties?purpose=sale&type=plot", icon: LandPlot },
  { label: "Apartments", href: "/properties?purpose=sale&type=apartment", icon: Building },
  { label: "Shops", href: "/properties?purpose=sale&type=shop", icon: Store },
  { label: "Commercial Plazas", href: "/properties?purpose=sale&type=plaza", icon: Building2 },
  { label: "Rentals", href: "/properties?purpose=rent", icon: KeyRound },
];

export default function HomePage() {
  const featured = getFeaturedListings();
  const rentals = getFeaturedRentals();
  const videoTours = getVideoTourListings().slice(0, 5);
  const areaCounts = getAreaCounts();
  const countMap = new Map(areaCounts.map((a) => [a.area, a.count]));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Navy Hero */}
      <section className="bg-[#0B1F4B] text-white pt-10 pb-24 sm:pt-14 sm:pb-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#C8A24A]/40 bg-[#C8A24A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C8A24A]">
                {siteConfig.companyName} ({siteConfig.brand})
              </p>

              <p
                lang="ur"
                dir="rtl"
                className="font-urdu text-xl sm:text-2xl font-bold text-[#C8A24A]"
              >
                {siteConfig.urduHeroLine}
              </p>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                  {siteConfig.tagline}
                </h1>
                <p className="text-xl sm:text-2xl font-semibold text-slate-200">
                  {siteConfig.subTagline}
                </p>
              </div>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                Houses, plots, apartments, shops and commercial plazas in H-13, B-17, Faisal Hills,
                Top City and Mumtaz City — buy, sell or rent with a registered Islamabad consultancy
                that puts trust first.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="gold" size="lg">
                  <Link href="/properties">
                    <span>Browse Properties</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="whatsapp" size="lg">
                  <a
                    href={buildWhatsAppUrl(
                      "Assalam-o-Alaikum TMBD, I would like to enquire about properties in Islamabad."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden rounded-[12px] border border-white/20 bg-[#132d6b] shadow-xl">
                <Image
                  src={siteConfig.heroImage.src}
                  alt={siteConfig.heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                  style={{ objectPosition: siteConfig.heroImage.objectPosition }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F4B]/90 via-[#0B1F4B]/40 to-transparent p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C8A24A]">
                    Sector H-13 · Islamabad
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Verified family homes & commercial plazas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Search Card */}
      <section aria-label="Property search" className="relative z-10 -mt-14 sm:-mt-16 pb-6">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <HomeSearchCard areas={areaCounts} />
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-[#E3E8EF] bg-[#F5F7FA] py-5">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustStripItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-[10px] bg-white px-4 py-3 border border-[#E3E8EF]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E3192]" />
                <span className="text-sm font-semibold text-[#0B1F4B]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-[12px] border border-[#E3E8EF] bg-white p-4 text-center transition-all duration-150 hover:border-[#2E3192] hover:shadow-sm min-h-[100px]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#2E3192]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-bold text-[#0B1F4B]">{cat.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                Latest December 2026 Inventory
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                Featured Properties in H-13
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/properties?purpose=sale">
                <span>View all properties</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* Video Tours Strip */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                See Before You Visit
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                Property Video Tours
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/video-tours">
                <span>All Video Tours</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
            {videoTours.map((listing) => (
              <div key={listing.slug} className="w-[220px] shrink-0 snap-start md:w-auto">
                <VideoTourCard listing={listing} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                What We Do
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                Real Estate & Investment Services
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/services">
                <span>Explore all services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service) => (
              <Card key={service.id} className="p-6 hover:shadow-md">
                <h3 className="text-lg font-bold text-[#0B1F4B]">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6475]">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
              Simple 4-Step Process
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              How It Works
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((s) => (
              <Card key={s.step} className="p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F4B] text-sm font-extrabold text-[#C8A24A]">
                  {s.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0B1F4B]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6475]">{s.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why TMBD */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
              Why Choose Us
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Why Buyers & Families Choose TMBD®
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyTmbdPoints.map((pt, i) => {
              const icons = [ShieldCheck, FileCheck2, Video, Globe2, PhoneCall];
              const Icon = icons[i % icons.length];
              return (
                <Card key={pt.title} className="p-6 flex gap-4 items-start">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#0B1F4B] text-[#C8A24A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F4B]">{pt.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5B6475]">{pt.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Areas Served (Typographic Tiles) */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                Islamabad & Rawalpindi
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                Areas We Serve
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/areas">
                <span>Why Sector H-13</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areasServed.map((area) => {
              const count = countMap.get(area.name) ?? 0;
              return (
                <Link
                  key={area.name}
                  href={count > 0 ? `/properties?area=${encodeURIComponent(area.name)}` : "/areas"}
                  className="group flex flex-col justify-between rounded-[12px] border border-[#E3E8EF] bg-[#F5F7FA] p-5 transition-all duration-150 hover:border-[#2E3192] hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <MapPin className="h-4 w-4 text-[#2E3192]" />
                      {count > 0 && (
                        <span className="rounded-full bg-[#0B1F4B] px-2.5 py-0.5 text-xs font-bold text-white">
                          {count} {count === 1 ? "listing" : "listings"}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#0B1F4B] group-hover:text-[#2E3192]">
                      {area.displayName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5B6475]">{area.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Overseas Pakistanis Band */}
      <section className="bg-[#0B1F4B] py-16 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C8A24A]">
                For Overseas Pakistanis
              </p>
              <p
                lang="ur"
                dir="rtl"
                className="font-urdu text-xl sm:text-2xl font-bold text-white"
              >
                {siteConfig.urduOverseasHeading}
              </p>
              <p className="text-base leading-relaxed text-slate-200">
                Invest in Islamabad property from the UK, UAE, Saudi Arabia or the Gulf with video
                tours, transparent pricing and complete documentation support. WhatsApp us your
                budget and preferred area.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsAppUrl(
                    "Assalam-o-Alaikum TMBD, I am an overseas Pakistani looking to invest/buy in Islamabad."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp for Overseas Desk</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white">
                <Link href="/overseas">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Rent Strip */}
      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                Houses & Portions for Families
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
                Properties for Rent in H-13
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/properties?purpose=rent">
                <span>View all rentals</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rentals.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
              Common Questions
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F4B]">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="rounded-[12px] border border-[#E3E8EF] px-5">
            {faqItems.map((item, idx) => (
              <AccordionItem key={item.question} value={`faq-${idx}`} className="last:border-b-0">
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact CTA Band */}
      <section className="border-t border-[#E3E8EF] bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[12px] border border-[#E3E8EF] bg-white p-6 sm:p-10 md:flex-row md:items-center">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9A7420]">
                24/7 Consultancy · Sector H-13, Islamabad
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1F4B]">
                Looking to Buy, Sell or Rent?
              </h2>
              <p className="text-sm text-[#5B6475]">
                Speak directly with our team or send your requirement on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="lg">
                <a href={siteConfig.phoneHref}>
                  <Phone className="h-4 w-4 text-[#2E3192]" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsAppUrl("Assalam-o-Alaikum TMBD, I need help with a property.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
