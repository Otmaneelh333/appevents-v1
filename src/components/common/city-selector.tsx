import * as React from "react";
import { MapPin } from "lucide-react";

import { cn } from "@/lib/utils";

export type CityOption = {
  value: string;
  label: string;
};

export interface CitySelectorProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: CityOption[];
}

const CitySelector = React.forwardRef<HTMLSelectElement, CitySelectorProps>(
  ({ className, label, options, id, ...props }, ref) => {
    const selectId = id ?? "city-selector";

    return (
      <div className="relative w-full">
        <label htmlFor={selectId} className="sr-only">
          {label}
        </label>
        <MapPin
          className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <select
          id={selectId}
          ref={ref}
          className={cn(
            "h-11 w-full appearance-none rounded-md border bg-background px-3 pe-10 ps-10 text-sm text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/25",
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);
CitySelector.displayName = "CitySelector";

export { CitySelector };
