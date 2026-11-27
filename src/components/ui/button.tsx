import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        edu: "rounded-sm bg-primary text-primary-foreground shadow-edu-button transition-all duration-300 hover:-translate-y-0.5 hover:bg-edu-red-hover",
        eduInvert:
          "rounded-sm bg-edu-white text-edu-dark shadow-edu-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-edu-white/90",
        eduOutline:
          "rounded-sm border border-edu-dark/20 bg-transparent text-edu-dark transition-all duration-300 hover:border-edu-gold hover:text-edu-red",
        eduRound:
          "rounded-full bg-edu-gold text-edu-dark shadow-edu-gold transition-all duration-300 hover:scale-105 hover:bg-edu-gold/90",
        eduRoundOutline:
          "rounded-full border border-edu-gold bg-background text-edu-gold transition-all duration-300 hover:scale-105 hover:bg-edu-gold hover:text-edu-dark",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        cta: "h-12 px-6 text-sm font-semibold tracking-wide",
        ctaCompact: "h-10 px-4 text-[0.8rem] font-semibold tracking-wide md:h-11 md:px-5 md:text-sm",
        round: "h-10 w-10 md:h-11 md:w-11 [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
