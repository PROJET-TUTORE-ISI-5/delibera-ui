import * as React from "react";

export function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {description ? <p className="text-sm text-fg-tertiary">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function Demo({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="min-w-0 space-y-2">
      <p className="text-xs font-medium text-fg-tertiary">{label}</p>
      <div className={className ?? "flex flex-wrap items-center gap-3 rounded-(--radius-card) bg-bg-surface p-5 shadow-(--shadow-card)"}>{children}</div>
    </div>
  );
}

export const panel = "rounded-(--radius-card) bg-bg-surface p-5 shadow-(--shadow-card)";
