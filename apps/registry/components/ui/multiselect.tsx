"use client";

import * as React from "react";
import { useTextesUi } from "@/lib/textes-ui";
import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type MultiSelectOption = { value: string; label: string; disabled?: boolean };

/** Sélection multiple avec recherche ; les choix s'affichent en puces (ex. UE exigées au rattrapage). */
function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder,
  searchPlaceholder,
  emptyText,
  maxVisible = 3,
  disabled,
  className,
  id,
}: {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  maxVisible?: number;
  disabled?: boolean;
  className?: string;
  id?: string;
}) {
  const { t } = useTextesUi();
  placeholder ??= t("choisir");
  searchPlaceholder ??= t("rechercher");
  emptyText ??= t("aucunResultat");
  const [open, setOpen] = React.useState(false);
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const current = value ?? inner;
  const set = (next: string[]) => {
    setInner(next);
    onValueChange?.(next);
  };
  const toggle = (v: string) => set(current.includes(v) ? current.filter((x) => x !== v) : [...current, v]);
  const selected = options.filter((o) => current.includes(o.value));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          id={id}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-expanded={open}
          aria-disabled={disabled}
          data-slot="multiselect-trigger"
          className={cn(
            "flex min-h-9 w-full cursor-pointer flex-wrap items-center gap-1 rounded-lg border border-[rgba(39,39,42,0.15)] bg-bg-surface py-1 pr-8 pl-1.5 text-sm shadow-xs outline-none transition-[box-shadow,border-color] relative focus-visible:border-brand-blue focus-visible:ring-3 focus-visible:ring-brand-blue/10 aria-disabled:pointer-events-none aria-disabled:bg-neutral-100 dark:border-input dark:bg-white/5",
            className,
          )}
        >
          {selected.length === 0 ? <span className="px-1 text-fg-tertiary">{placeholder}</span> : null}
          {selected.slice(0, maxVisible).map((o) => (
            <span key={o.value} className="inline-flex h-6 items-center gap-1 rounded-md border border-black/10 bg-bg-inset pr-1 pl-2 text-xs font-medium text-fg-secondary dark:border-white/10 dark:bg-white/8">
              {o.label}
              <button
                type="button"
                aria-label={`Retirer ${o.label}`}
                className="flex size-4 cursor-pointer items-center justify-center rounded-sm text-fg-tertiary hover:bg-black/8 hover:text-fg-primary"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(o.value);
                }}
              >
                <XIcon className="size-3" />
              </button>
            </span>
          ))}
          {selected.length > maxVisible ? <span className="px-1 text-xs text-fg-tertiary">+{selected.length - maxVisible}</span> : null}
          <ChevronsUpDownIcon className="absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-fg-tertiary" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) min-w-56 p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => {
                const on = current.includes(o.value);
                return (
                  <CommandItem key={o.value} value={`${o.label} ${o.value}`} disabled={o.disabled} onSelect={() => toggle(o.value)}>
                    <span className={cn("flex size-4 items-center justify-center rounded-(--radius-control) border", on ? "border-brand-blue bg-brand-blue text-white" : "border-[rgba(39,39,42,0.25)]")}>
                      {on ? <CheckIcon className="!size-3 !text-white" strokeWidth={3} /> : null}
                    </span>
                    {o.label}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
          {current.length ? (
            <button type="button" className="w-full cursor-pointer border-t border-border-divider px-3 py-2 text-left text-xs text-fg-tertiary hover:text-fg-primary" onClick={() => set([])}>
              Tout désélectionner
            </button>
          ) : null}
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export { MultiSelect, type MultiSelectOption };
