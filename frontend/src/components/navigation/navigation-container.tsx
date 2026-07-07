import * as React from "react";
import { cn } from "@/lib/utils";
import type { NavigationContainerProps } from "./navigation.types";

const NavigationContainer = React.forwardRef<HTMLDivElement, NavigationContainerProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-around px-2", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
NavigationContainer.displayName = "NavigationContainer";

export { NavigationContainer };
