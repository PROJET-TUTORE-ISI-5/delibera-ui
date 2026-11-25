"use client";

import * as React from "react";
import { HoverCard as HoverCardPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import { withRef } from "@/lib/with-ref";

/** Aperçu au survol (fiche résumée d'un étudiant sur son matricule). */
function HoverCard({ openDelay = 300, closeDelay = 100, ...props }: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}

const HoverCardTrigger = withRef(function HoverCardTrigger(props: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
});

const HoverCardContent = withRef(function HoverCardContent({ className, align = "center", sideOffset = 6, ...props }: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn("z-50 w-72 rounded-(--radius-card) border border-border-subtle bg-popover p-4 text-sm text-popover-foreground shadow-(--shadow-pop) outline-none", className)}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  );
});

export { HoverCard, HoverCardTrigger, HoverCardContent };
