import * as React from "react";

import { cn } from "@/lib/utils";
import { withRef } from "@/lib/with-ref";

/** Grille de tuiles de tailles variées (page d'accueil, tableau de bord de synthèse). */
const BentoGrid = withRef(function BentoGrid({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bento-grid" className={cn("grid auto-rows-[minmax(140px,auto)] grid-cols-1 gap-4 md:grid-cols-3", className)} {...props} />;
});

const BentoCard = withRef(function BentoCard({
  className,
  colSpan = 1,
  rowSpan = 1,
  icon,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { colSpan?: 1 | 2 | 3; rowSpan?: 1 | 2; icon?: React.ReactNode; title?: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div
      data-slot="bento-card"
      className={cn(
        "flex flex-col gap-3 overflow-hidden rounded-(--radius-card) bg-bg-surface p-5 shadow-(--shadow-card)",
        colSpan === 2 && "md:col-span-2",
        colSpan === 3 && "md:col-span-3",
        rowSpan === 2 && "md:row-span-2",
        className,
      )}
      {...props}
    >
      {icon ? <span className="flex size-9 items-center justify-center rounded-(--radius-row) bg-brand-blue-soft text-brand-blue-deep [&_svg]:size-4.5">{icon}</span> : null}
      {title ? <p className="text-sm font-semibold tracking-tight text-fg-primary">{title}</p> : null}
      {description ? <p className="text-sm text-fg-tertiary">{description}</p> : null}
      {children}
    </div>
  );
});

export { BentoGrid, BentoCard };
