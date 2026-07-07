import * as React from "react";
import { cn } from "@/lib/utils";
import type { HeaderProps } from "./navigation.types";

const Header = React.forwardRef<HTMLElement, HeaderProps>(
  ({ className, title, subtitle, leading, trailing, children, ...props }, ref) => {
    return (
      <header
        ref={ref}
        className={cn(
          "flex flex-col border-b border-border bg-card px-4 py-4 sm:px-6",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between">
          {leading && <div className="flex-shrink-0">{leading}</div>}
          <div className="flex flex-1 flex-col items-center justify-center px-4">
            {title && (
              <h1 className="text-lg font-semibold text-foreground">{title}</h1>
            )}
            {subtitle && (
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {trailing && <div className="flex-shrink-0">{trailing}</div>}
        </div>
        {children && <div className="mt-4">{children}</div>}
      </header>
    );
  }
);
Header.displayName = "Header";

export { Header };
