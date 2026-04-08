import { Button as ShadcnButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";

const buttonVariants = cva("", {
  variants: {
    variant: {
      primary: [
        "bg-primary text-primary-foreground font-display font-semibold",
        "btn-primary-glow transition-smooth",
        "hover:brightness-110 active:scale-[0.98]",
      ],
      outline: [
        "border border-primary/40 bg-transparent text-primary font-display font-semibold",
        "transition-smooth hover:bg-primary/10 hover:border-primary/60",
        "active:scale-[0.98]",
      ],
      ghost: [
        "bg-transparent text-foreground/80 font-display",
        "transition-smooth hover:text-foreground hover:bg-muted/50",
      ],
    },
    size: {
      sm: "h-8 px-4 text-sm rounded-md",
      md: "h-10 px-5 text-sm rounded-lg",
      lg: "h-12 px-7 text-base rounded-xl",
      xl: "h-14 px-9 text-lg rounded-2xl",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "ref">,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <ShadcnButton
        ref={ref}
        variant="ghost"
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
