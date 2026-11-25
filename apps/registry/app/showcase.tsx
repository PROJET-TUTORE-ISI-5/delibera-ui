"use client";

import * as React from "react";

import { BrandLogo } from "@/components/ui/brand-logo";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import registry from "@/registry.json";
import { ActionsDemo } from "./_demos/actions";
import { DeliberationDemo } from "./_demos/deliberation";
import { DisplayDemo } from "./_demos/display";
import { FormsDemo } from "./_demos/forms";
import { LayoutDemo } from "./_demos/structure";
import { NavigationDemo } from "./_demos/navigation";
import { OverlaysDemo } from "./_demos/overlays";

const NAV = [
  ["maquettes", "Maquettes"],
  ["actions", "Boutons"],
  ["formulaires", "Formulaires"],
  ["donnees", "Données"],
  ["navigation", "Navigation"],
  ["retours", "Retours"],
  ["mise-en-page", "Structure"],
  ["catalogue", "Catalogue"],
];

export function Showcase() {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const items = registry.items.filter((i) => i.type === "registry:ui");

  return (
    <TooltipProvider>
      <Toaster />
      <div className="sticky top-0 z-40 border-b border-border-subtle bg-bg-app/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-6">
          <BrandLogo name="Délibéra UI" />
          <nav className="hidden flex-1 items-center gap-1 overflow-x-auto md:flex">
            {NAV.map(([id, l]) => (
              <a key={id} href={`#${id}`} className="rounded-md px-2.5 py-1.5 text-sm text-fg-tertiary hover:bg-black/6 hover:text-fg-primary dark:hover:bg-white/8">{l}</a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Label htmlFor="dark">Sombre</Label>
            <Switch id="dark" checked={dark} onCheckedChange={setDark} />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-10">
        <header className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-display">Délibéra UI</h1>
          <p className="max-w-2xl text-fg-tertiary">{items.length} composants pour la plateforme de délibération, alignés sur la charte et les maquettes du cahier de conception. Compatibles React 18 et 19.</p>
          <pre className="overflow-x-auto rounded-(--radius-card) bg-bg-marketing p-4 text-sm text-fg-on-marketing">{`npx delibera-ui init --registry=https://ui.ton-domaine.com
npx delibera-ui add data-grid decision-radio-group stat-card credit-gauge …`}</pre>
        </header>
        <DeliberationDemo />
        <ActionsDemo />
        <FormsDemo />
        <DisplayDemo />
        <NavigationDemo />
        <OverlaysDemo />
        <LayoutDemo />
        <section id="catalogue" className="scroll-mt-24 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">Catalogue ({items.length})</h2>
          <ul className="grid gap-px overflow-hidden rounded-(--radius-card) bg-border-divider shadow-(--shadow-card) sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.name} className="flex items-start justify-between gap-4 bg-bg-surface px-4 py-3">
                <div className="min-w-0">
                  <p className="font-medium">{item.title}</p>
                  <p className="line-clamp-2 text-xs text-fg-tertiary">{item.description}</p>
                </div>
                <a className="shrink-0 font-mono text-xs text-brand-blue hover:underline" href={`/r/${item.name}.json`}>{item.name}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </TooltipProvider>
  );
}
