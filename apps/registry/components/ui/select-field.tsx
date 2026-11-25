"use client";

import * as React from "react";

import { withRef } from "@/lib/with-ref";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Option = { value: string; label: React.ReactNode; disabled?: boolean };

/** Select avec libellé, aide et erreur, à partir d'une liste d'options. Au-delà de 10 options, préférer Combobox (charte). */
const SelectField = withRef(function SelectField({
  label,
  options,
  placeholder = "Choisir…",
  description,
  error,
  required,
  value,
  defaultValue,
  onValueChange,
  disabled,
  size,
  className,
  id,
}: {
  label: React.ReactNode;
  options: Option[];
  placeholder?: string;
  description?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  disabled?: boolean;
  size?: "sm" | "lg";
  className?: string;
  id?: string;
  ref?: React.Ref<HTMLButtonElement>;
}) {
  const autoId = React.useId();
  const triggerId = id ?? autoId;
  return (
    <Field invalid={!!error} disabled={disabled} className={className}>
      <FieldLabel htmlFor={triggerId} required={required}>{label}</FieldLabel>
      <Select value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} required={required}>
        <SelectTrigger id={triggerId} size={size} aria-invalid={!!error || undefined}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value} disabled={o.disabled}>{o.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {description && !error ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError>{error}</FieldError>
    </Field>
  );
});

export { SelectField, type Option as SelectFieldOption };
