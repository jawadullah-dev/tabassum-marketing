import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#0B1F4B] text-white",
        secondary: "bg-[#F5F7FA] text-[#0F172A] border border-[#E3E8EF]",
        gold: "bg-[#C8A24A]/15 text-[#7A5B14] border border-[#C8A24A]/40",
        blue: "bg-[#2E3192]/10 text-[#2E3192] border border-[#2E3192]/20",
        outline: "border border-[#E3E8EF] text-[#5B6475] bg-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
