import * as React from "react";
import { cn } from "@/lib/utils";

export interface ScreenWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

const ScreenWrapper = React.forwardRef<HTMLDivElement, ScreenWrapperProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        className={cn(
          "flex min-h-screen flex-col bg-background",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }
);
ScreenWrapper.displayName = "ScreenWrapper";

export { ScreenWrapper };
