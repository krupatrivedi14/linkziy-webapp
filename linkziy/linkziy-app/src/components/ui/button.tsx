import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-br from-[#8a6bff] to-[#7c5cff] text-white border border-white/[0.14] shadow-[0_8px_26px_rgba(124,92,255,0.4)] hover:brightness-110 active:scale-[0.98]",
        secondary:
          "bg-white/[0.06] text-foreground border border-white/[0.12] hover:bg-white/[0.1] active:scale-[0.98]",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-white/[0.05] active:scale-[0.98]",
        ghost: "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]",
        accent:
          "bg-gradient-to-br from-[#36e2b4] to-[#2ccaa0] text-[#0a0b10] border border-white/[0.14] shadow-[0_8px_26px_rgba(54,226,180,0.35)] hover:brightness-105 active:scale-[0.98]",
        destructive:
          "bg-destructive/90 text-white border border-destructive/40 hover:bg-destructive active:scale-[0.98]",
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 px-3.5 text-[0.83rem]",
        default: "h-11 px-5",
        lg: "h-[52px] px-7 text-base rounded-[13px]",
        icon: "h-10 w-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {children}
          </>
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
