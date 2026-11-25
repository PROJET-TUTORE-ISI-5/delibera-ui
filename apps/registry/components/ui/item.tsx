import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { withRef } from "@/lib/with-ref";

const itemVariants = cva("group/item flex items-center gap-3 rounded-(--radius-row) text-sm outline-none transition-colors [a&]:cursor-pointer [a&]:hover:bg-black/4 focus-visible:shadow-(--shadow-focus) dark:[a&]:hover:bg-white/5", {
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border border-border-subtle bg-bg-surface dark:bg-white/5",
      muted: "bg-bg-inset",
    },
    size: { default: "p-3", sm: "px-3 py-2" },
  },
  defaultVariants: { variant: "default", size: "default" },
});

/** Ligne de contenu générique : média + titre/description + actions (EC non validé, document, réglage). */
const Item = withRef(function Item({ className, variant, size, asChild, ...props }: React.ComponentProps<"div"> & VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return <Comp data-slot="item" className={cn(itemVariants({ variant, size }), className)} {...props} />;
});

const ItemMedia = withRef(function ItemMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: "default" | "icon" }) {
  return (
    <div
      data-slot="item-media"
      className={cn("flex shrink-0 items-center justify-center", variant === "icon" && "size-8 rounded-md border border-border-subtle bg-bg-surface text-fg-tertiary shadow-xs [&_svg]:size-4", className)}
      {...props}
    />
  );
});

const ItemContent = withRef(function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)} {...props} />;
});

const ItemTitle = withRef(function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("truncate font-medium text-fg-primary", className)} {...props} />;
});

const ItemDescription = withRef(function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-description" className={cn("line-clamp-2 text-xs text-fg-tertiary", className)} {...props} />;
});

const ItemActions = withRef(function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("flex shrink-0 items-center gap-2", className)} {...props} />;
});

const ItemGroup = withRef(function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="list" data-slot="item-group" className={cn("flex flex-col gap-1", className)} {...props} />;
});

export { Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemGroup, itemVariants };
