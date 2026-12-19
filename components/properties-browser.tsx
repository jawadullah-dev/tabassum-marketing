"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, Search, RotateCcw } from "lucide-react";
import {
  listings,
  getAreaCounts,
  LISTING_TYPE_LABELS,
  type ListingType,
} from "@/data/listings";
import { buildWhatsAppUrl } from "@/lib/site";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const SALE_BUDGETS = [
  { value: "any", label: "Any Budget" },
  { value: "under-150", label: "Up to PKR 1.50 Crore" },
  { value: "150-250", label: "PKR 1.50 – 2.50 Crore" },
  { value: "above-250", label: "PKR 2.50 Crore+" },
];

const RENT_BUDGETS = [
  { value: "any", label: "Any Monthly Rent" },
  { value: "under-50k", label: "Up to PKR 50,000 / mo" },
  { value: "50k-100k", label: "PKR 50,000 – 100,000 / mo" },
  { value: "above-100k", label: "PKR 100,000+ / mo" },
];

export function PropertiesBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const purpose = searchParams.get("purpose") || "all";
  const type = searchParams.get("type") || "all";
  const area = searchParams.get("area") || "all";
  const marla = searchParams.get("marla") || "all";
  const budget = searchParams.get("budget") || "any";
  const q = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "newest";

  const areaCounts = React.useMemo(() => getAreaCounts(), []);
  const marlaOptions = React.useMemo(() => {
    const vals = Array.from(
      new Set(listings.map((l) => l.marla).filter((v): v is number => v !== undefined))
    ).sort((a, b) => a - b);
    return vals;
  }, []);

  const budgets = purpose === "rent" ? RENT_BUDGETS : SALE_BUDGETS;

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all" || value === "any") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    if (key === "purpose") {
      params.delete("budget");
    }
    const qs = params.toString();
    router.replace(qs ? `/properties?${qs}` : "/properties", { scroll: false });
  }

  function resetFilters() {
    router.replace("/properties", { scroll: false });
  }

  const filtered = React.useMemo(() => {
    return listings
      .filter((item) => {
        if (purpose !== "all" && item.purpose !== purpose) return false;
        if (type !== "all" && item.type !== type) return false;
        if (area !== "all" && item.area !== area) return false;
        if (marla !== "all" && String(item.marla ?? "") !== marla) return false;

        if (budget !== "any") {
          if (item.pricePkr === null) return false;
          if (purpose === "rent") {
            if (budget === "under-50k" && item.pricePkr > 50000) return false;
            if (budget === "50k-100k" && (item.pricePkr < 50000 || item.pricePkr > 100000))
              return false;
            if (budget === "above-100k" && item.pricePkr < 100000) return false;
          } else {
            if (item.purpose !== "sale") return false;
            if (budget === "under-150" && item.pricePkr > 15000000) return false;
            if (budget === "150-250" && (item.pricePkr < 15000000 || item.pricePkr > 25000000))
              return false;
            if (budget === "above-250" && item.pricePkr < 25000000) return false;
          }
        }

        if (q.trim()) {
          const needle = q.trim().toLowerCase();
          const haystack = [
            item.title,
            item.area,
            item.subArea ?? "",
            item.sizeLabel,
            item.priceDisplay,
            ...item.features,
          ]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(needle)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "price-asc") {
          if (a.pricePkr === null) return 1;
          if (b.pricePkr === null) return -1;
          return a.pricePkr - b.pricePkr;
        }
        if (sort === "price-desc") {
          if (a.pricePkr === null) return 1;
          if (b.pricePkr === null) return -1;
          return b.pricePkr - a.pricePkr;
        }
        return b.postedAt.localeCompare(a.postedAt);
      });
  }, [purpose, type, area, marla, budget, q, sort]);

  const FilterControls = (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <Select value={type} onValueChange={(v) => updateParam("type", v)}>
        <SelectTrigger aria-label="Property type">
          <SelectValue placeholder="All Types" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          {(Object.keys(LISTING_TYPE_LABELS) as ListingType[]).map((k) => (
            <SelectItem key={k} value={k}>
              {LISTING_TYPE_LABELS[k]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={area} onValueChange={(v) => updateParam("area", v)}>
        <SelectTrigger aria-label="Area">
          <SelectValue placeholder="All Areas" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Areas</SelectItem>
          {areaCounts.map((a) => (
            <SelectItem key={a.area} value={a.area}>
              {a.area} ({a.count})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={marla} onValueChange={(v) => updateParam("marla", v)}>
        <SelectTrigger aria-label="Marla size">
          <SelectValue placeholder="Any Size" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any Size</SelectItem>
          {marlaOptions.map((m) => (
            <SelectItem key={m} value={String(m)}>
              {m} Marla
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={budget} onValueChange={(v) => updateParam("budget", v)}>
        <SelectTrigger aria-label="Budget">
          <SelectValue placeholder="Any Budget" />
        </SelectTrigger>
        <SelectContent>
          {budgets.map((b) => (
            <SelectItem key={b.value} value={b.value}>
              {b.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sort} onValueChange={(v) => updateParam("sort", v)}>
        <SelectTrigger aria-label="Sort by">
          <SelectValue placeholder="Newest First" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest First</SelectItem>
          <SelectItem value="price-asc">Price: Low to High</SelectItem>
          <SelectItem value="price-desc">Price: High to Low</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Filter Bar */}
      <div className="rounded-[12px] border border-[#E3E8EF] bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={purpose} onValueChange={(v) => updateParam("purpose", v)}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="sale">For Sale</TabsTrigger>
              <TabsTrigger value="rent">For Rent</TabsTrigger>
            </TabsList>
          </Tabs>

          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="flex flex-1 max-w-md gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6475]" />
              <Input
                value={q}
                onChange={(e) => updateParam("q", e.target.value)}
                placeholder="Search e.g. Paris City, plaza, 5 marla..."
                className="pl-9"
                aria-label="Search properties"
              />
            </div>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button type="button" variant="outline" className="lg:hidden shrink-0">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom">
                <SheetHeader>
                  <SheetTitle>Filter Properties</SheetTitle>
                </SheetHeader>
                <div className="mt-4 space-y-4">
                  {FilterControls}
                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        resetFilters();
                        setSheetOpen(false);
                      }}
                      className="flex-1"
                    >
                      Reset
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setSheetOpen(false)}
                      className="flex-1"
                    >
                      Show {filtered.length} Results
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </form>
        </div>

        <div className="hidden lg:block">{FilterControls}</div>
      </div>

      {/* Count & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-[#0B1F4B]">
          Showing {filtered.length} {filtered.length === 1 ? "property" : "properties"}
        </p>
        {(purpose !== "all" ||
          type !== "all" ||
          area !== "all" ||
          marla !== "all" ||
          budget !== "any" ||
          q.trim() !== "") && (
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear filters</span>
          </Button>
        )}
      </div>

      {/* Grid or Friendly Empty State */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="rounded-[12px] border border-[#E3E8EF] bg-[#F5F7FA] p-10 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#0B1F4B]">
            No matching properties found right now
          </h2>
          <p className="mx-auto max-w-md text-sm text-[#5B6475]">
            New houses, plots and rentals arrive daily on our desk. Message us your requirement on
            WhatsApp and we will share matching options immediately.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button type="button" variant="outline" onClick={resetFilters}>
              Show All Properties
            </Button>
            <Button asChild variant="whatsapp">
              <a
                href={buildWhatsAppUrl(
                  "Assalam-o-Alaikum TMBD, I am looking for a property in Islamabad. Please share available options."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
