"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface AreaOption {
  area: string;
  count: number;
}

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

export function HomeSearchCard({ areas }: { areas: AreaOption[] }) {
  const router = useRouter();
  const [purpose, setPurpose] = React.useState<"sale" | "rent">("sale");
  const [type, setType] = React.useState("all");
  const [area, setArea] = React.useState("all");
  const [marla, setMarla] = React.useState("all");
  const [budget, setBudget] = React.useState("any");

  const budgets = purpose === "sale" ? SALE_BUDGETS : RENT_BUDGETS;

  function handlePurposeChange(val: string) {
    setPurpose(val === "rent" ? "rent" : "sale");
    setBudget("any");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("purpose", purpose);
    if (type !== "all") params.set("type", type);
    if (area !== "all") params.set("area", area);
    if (marla !== "all") params.set("marla", marla);
    if (budget !== "any") params.set("budget", budget);
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[12px] border border-[#E3E8EF] bg-white p-4 sm:p-6 shadow-md"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs value={purpose} onValueChange={handlePurposeChange}>
            <TabsList>
              <TabsTrigger value="sale">Buy</TabsTrigger>
              <TabsTrigger value="rent">Rent</TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-xs font-medium text-[#5B6475]">
            Search verified listings in Islamabad
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="home-type" className="mb-1 block text-xs font-semibold text-[#5B6475]">
              Property Type
            </label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="home-type">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="portion">Portion</SelectItem>
                <SelectItem value="plot">Plot</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="shop">Shop</SelectItem>
                <SelectItem value="plaza">Commercial Plaza</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="home-area" className="mb-1 block text-xs font-semibold text-[#5B6475]">
              Area
            </label>
            <Select value={area} onValueChange={setArea}>
              <SelectTrigger id="home-area">
                <SelectValue placeholder="All Areas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Areas</SelectItem>
                {areas.map((a) => (
                  <SelectItem key={a.area} value={a.area}>
                    {a.area} ({a.count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="home-marla" className="mb-1 block text-xs font-semibold text-[#5B6475]">
              Size (Marla)
            </label>
            <Select value={marla} onValueChange={setMarla}>
              <SelectTrigger id="home-marla">
                <SelectValue placeholder="Any Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Size</SelectItem>
                <SelectItem value="2">2 Marla</SelectItem>
                <SelectItem value="2.5">2.5 Marla</SelectItem>
                <SelectItem value="3.5">3.5 Marla</SelectItem>
                <SelectItem value="4">4 Marla</SelectItem>
                <SelectItem value="5">5 Marla</SelectItem>
                <SelectItem value="5.75">5.75 Marla</SelectItem>
                <SelectItem value="10">10 Marla</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="home-budget" className="mb-1 block text-xs font-semibold text-[#5B6475]">
              Budget
            </label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger id="home-budget">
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
          </div>

          <div className="flex items-end">
            <Button type="submit" size="default" className="w-full h-11">
              <Search className="h-4 w-4" />
              <span>Search Properties</span>
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
