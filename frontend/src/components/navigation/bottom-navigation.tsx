import * as React from "react";
import { cn } from "@/lib/utils";
import type { BottomNavigationProps } from "./navigation.types";

const BottomNavigation = React.forwardRef<HTMLDivElement, BottomNavigationProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card pb-safe pt-2",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
BottomNavigation.displayName = "BottomNavigation";

export { BottomNavigation };
