"use client";

import * as React from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { withRef } from "@/lib/with-ref";

/** Menu de navigation horizontal (barre supérieure) avec sous-menus. */
const NavigationMenu = withRef(function NavigationMenu({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root data-slot="navigation-menu" className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)} {...props}>
      {children}
      <div className="absolute top-full left-0 isolate z-50 flex justify-center">
        <NavigationMenuPrimitive.Viewport className="relative mt-1.5 h-(--radix-navigation-menu-viewport-height) w-full overflow-hidden rounded-(--radius-card) border border-border-subtle bg-popover text-popover-foreground shadow-(--shadow-pop) md:w-(--radix-navigation-menu-viewport-width)" />
      </div>
    </NavigationMenuPrimitive.Root>
  );
});

const NavigationMenuList = withRef(function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return <NavigationMenuPrimitive.List data-slot="navigation-menu-list" className={cn("flex flex-1 list-none items-center justify-center gap-1", className)} {...props} />;
});

const NavigationMenuItem = withRef(function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />;
});

const navigationMenuTriggerStyle =
  "inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-md px-3 text-sm font-medium tracking-tight text-fg-secondary outline-none transition-colors hover:bg-black/6 hover:text-fg-primary focus-visible:shadow-(--shadow-focus) data-[active]:text-fg-primary data-[state=open]:bg-black/6 data-[state=open]:text-fg-primary dark:hover:bg-white/8";

const NavigationMenuTrigger = withRef(function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger data-slot="navigation-menu-trigger" className={cn(navigationMenuTriggerStyle, "group", className)} {...props}>
      {children}
      <ChevronDownIcon className="size-3.5 text-fg-tertiary transition-transform group-data-[state=open]:rotate-180" aria-hidden />
    </NavigationMenuPrimitive.Trigger>
  );
});

const NavigationMenuContent = withRef(function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return <NavigationMenuPrimitive.Content data-slot="navigation-menu-content" className={cn("top-0 left-0 w-full p-2 md:absolute md:w-auto", className)} {...props} />;
});

const NavigationMenuLink = withRef(function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn("flex flex-col gap-0.5 rounded-md p-2 text-sm outline-none transition-colors hover:bg-black/6 focus-visible:shadow-(--shadow-focus) data-[active=true]:text-brand-blue-deep dark:hover:bg-white/8", className)}
      {...props}
    />
  );
});

export { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, navigationMenuTriggerStyle };
