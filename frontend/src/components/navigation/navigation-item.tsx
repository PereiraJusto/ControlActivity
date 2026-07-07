import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { NavigationItemProps } from "./navigation.types";

const navigationItemVariants = cva(
  "flex flex-col items-center justify-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      active: {
        true: "text-primary",
        false: "text-muted-foreground hover:text-foreground hover:bg-accent",
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

const NavigationItem = React.forwardRef<HTMLButtonElement, NavigationItemProps>(
  ({ className, icon: Icon, label, active, disabled, badge, onClick, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(navigationItemVariants({ active, className }))}
        disabled={disabled}
        onClick={onClick}
        {...props}
      >
        <div className="relative">
          {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
          {badge && (
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
              {badge}
            </span>
          )}
        </div>
        {label && <span className="text-xs">{label}</span>}
      </button>
    );
  }
);
NavigationItem.displayName = "NavigationItem";

export { NavigationItem, navigationItemVariants };
