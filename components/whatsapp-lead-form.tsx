"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { buildWhatsAppUrl } from "@/lib/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const leadSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter your phone or WhatsApp number"),
  intent: z.enum(["Buy", "Sell", "Rent", "Invest"]),
  area: z.string().min(2, "Please enter preferred area (e.g. H-13, B-17)"),
  budget: z.string().optional(),
  message: z.string().min(5, "Please add a short note about your requirement"),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export function WhatsAppLeadForm({
  defaultIntent = "Buy",
  submitLabel = "Send on WhatsApp",
}: {
  defaultIntent?: "Buy" | "Sell" | "Rent" | "Invest";
  submitLabel?: string;
}) {
  const [submittedUrl, setSubmittedUrl] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      intent: defaultIntent,
      area: "Sector H-13, Islamabad",
    },
  });

  function onSubmit(data: LeadFormValues) {
    const lines = [
      `Assalam-o-Alaikum TMBD,`,
      `Name: ${data.name}`,
      `Phone/WhatsApp: ${data.phone}`,
      `Requirement: ${data.intent}`,
      `Area: ${data.area}`,
      data.budget ? `Budget / Demand: ${data.budget}` : null,
      `Details: ${data.message}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="mb-1 block text-xs font-semibold text-[#0B1F4B]">
            Your Name *
          </label>
          <Input id="lead-name" placeholder="e.g. Ahmed Khan" {...register("name")} />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="lead-phone" className="mb-1 block text-xs font-semibold text-[#0B1F4B]">
            Phone / WhatsApp *
          </label>
          <Input id="lead-phone" placeholder="e.g. 0300-1234567" {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="lead-intent" className="mb-1 block text-xs font-semibold text-[#0B1F4B]">
            I want to *
          </label>
          <select
            id="lead-intent"
            {...register("intent")}
            className="flex h-11 w-full rounded-[10px] border border-[#E3E8EF] bg-white px-3.5 text-sm text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#2E3192]"
          >
            <option value="Buy">Buy Property</option>
            <option value="Sell">Sell Property</option>
            <option value="Rent">Rent Property</option>
            <option value="Invest">Invest</option>
          </select>
        </div>

        <div>
          <label htmlFor="lead-area" className="mb-1 block text-xs font-semibold text-[#0B1F4B]">
            Area *
          </label>
          <Input id="lead-area" placeholder="e.g. H-13, B-17" {...register("area")} />
          {errors.area && (
            <p className="mt-1 text-xs text-red-600">{errors.area.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="lead-budget" className="mb-1 block text-xs font-semibold text-[#0B1F4B]">
            Budget / Demand
          </label>
          <Input id="lead-budget" placeholder="e.g. 2.50 Crore" {...register("budget")} />
        </div>
      </div>

      <div>
        <label htmlFor="lead-message" className="mb-1 block text-xs font-semibold text-[#0B1F4B]">
          Property Details / Message *
        </label>
        <Textarea
          id="lead-message"
          placeholder="Size (Marla), storeys, or requirement..."
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" variant="whatsapp" size="lg" className="w-full sm:w-auto">
        <WhatsAppIcon className="h-5 w-5" />
        <span>{submitLabel}</span>
      </Button>

      {submittedUrl && (
        <p className="text-xs text-[#5B6475]">
          WhatsApp didn&apos;t open?{" "}
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#2E3192] underline"
          >
            Click here to send your message
          </a>
          .
        </p>
      )}
    </form>
  );
}
