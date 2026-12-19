import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E3192] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#0B1F4B] text-white hover:bg-[#132d6b]",
        secondary: "bg-[#F5F7FA] text-[#0F172A] border border-[#E3E8EF] hover:bg-[#E9EEF5]",
        outline: "border border-[#E3E8EF] bg-white text-[#0B1F4B] hover:bg-[#F5F7FA]",
        ghost: "text-[#0B1F4B] hover:bg-[#F5F7FA]",
        whatsapp: "bg-[#25D366] text-[#062815] hover:bg-[#1fb858] font-bold",
        gold: "bg-[#C8A24A] text-[#0B1F4B] hover:bg-[#b8923d] font-bold",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
