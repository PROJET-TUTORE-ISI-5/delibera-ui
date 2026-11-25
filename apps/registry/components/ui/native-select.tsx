import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { withRef } from "@/lib/with-ref";

/** Liste déroulante native (<select>) : légère, idéale sur mobile et dans les formulaires simples. */
const NativeSelect = withRef(function NativeSelect({
  className,
  size = "lg",
  children,
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "sm" | "lg" }) {
  return (
    <div className={cn("relative w-full", className)}>
      <select
        data-slot="native-select"
        className={cn(
          "w-full cursor-pointer appearance-none rounded-lg border border-[rgba(39,39,42,0.15)] bg-bg-surface pr-8 pl-2.5 text-fg-primary shadow-xs outline-none transition-[box-shadow,border-color] focus-visible:border-brand-blue focus-visible:ring-3 focus-visible:ring-brand-blue/10 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-fg-tertiary aria-invalid:border-[#d42422] dark:border-input dark:bg-white/5",
          size === "lg" ? "h-9 text-sm" : "h-8 text-xs",
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-fg-tertiary" />
    </div>
  );
});

export { NativeSelect };
