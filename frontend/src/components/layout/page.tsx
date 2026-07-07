import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const pageVariants = cva("min-h-screen w-full bg-background", {
  variants: {
    padding: {
      none: "p-0",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: {
    padding: "none",
  },
});

export interface PageProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof pageVariants> {
  asChild?: boolean;
}

const Page = React.forwardRef<HTMLDivElement, PageProps>(
  ({ className, padding, ...props }, ref) => {
    return (
      <div
        className={cn(pageVariants({ padding, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Page.displayName = "Page";

export { Page, pageVariants };
