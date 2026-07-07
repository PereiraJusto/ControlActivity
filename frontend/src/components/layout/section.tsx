import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionVariants = cva("w-full", {
  variants: {
    spacing: {
      none: "py-0",
      sm: "py-4",
      md: "py-8",
      lg: "py-12",
      xl: "py-16",
    },
    background: {
      none: "bg-transparent",
      card: "bg-card",
      muted: "bg-muted",
      accent: "bg-accent",
    },
  },
  defaultVariants: {
    spacing: "md",
    background: "none",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  asChild?: boolean;
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing, background, ...props }, ref) => {
    return (
      <section
        className={cn(sectionVariants({ spacing, background, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Section.displayName = "Section";

export { Section, sectionVariants };
