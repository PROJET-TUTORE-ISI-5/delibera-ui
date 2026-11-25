"use client";

import * as React from "react";
import { ChevronRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type TreeNode = { id: string; label: React.ReactNode; icon?: React.ReactNode; meta?: React.ReactNode; children?: TreeNode[] };

function TreeRow({
  node,
  depth,
  selected,
  onSelect,
  expanded,
  toggle,
}: {
  node: TreeNode;
  depth: number;
  selected?: string;
  onSelect?: (id: string) => void;
  expanded: Set<string>;
  toggle: (id: string) => void;
}) {
  const hasChildren = !!node.children?.length;
  const open = expanded.has(node.id);
  return (
    <li role="treeitem" aria-expanded={hasChildren ? open : undefined} aria-selected={selected === node.id}>
      <div
        className={cn(
          "flex h-8 cursor-pointer items-center gap-1.5 rounded-md pr-2 text-sm text-fg-secondary transition-colors hover:bg-black/4 dark:hover:bg-white/5",
          selected === node.id && "bg-brand-blue-soft font-medium text-brand-blue-deep hover:bg-brand-blue-soft",
        )}
        style={{ paddingLeft: depth * 16 + 4 }}
        onClick={() => {
          if (hasChildren) toggle(node.id);
          onSelect?.(node.id);
        }}
      >
        <ChevronRightIcon className={cn("size-4 shrink-0 text-fg-tertiary transition-transform", open && "rotate-90", !hasChildren && "invisible")} />
        {node.icon ? <span className="flex shrink-0 [&_svg]:size-4">{node.icon}</span> : null}
        <span className="flex-1 truncate">{node.label}</span>
        {node.meta ? <span className="text-xs tabular-nums text-fg-tertiary">{node.meta}</span> : null}
      </div>
      {hasChildren && open ? (
        <ul role="group">
          {node.children!.map((c) => <TreeRow key={c.id} node={c} depth={depth + 1} selected={selected} onSelect={onSelect} expanded={expanded} toggle={toggle} />)}
        </ul>
      ) : null}
    </li>
  );
}

/** Arborescence (référentiel : École › Cycle › Filière › Niveau › UE). */
function Tree({
  nodes,
  selected,
  onSelect,
  defaultExpanded = [],
  className,
}: {
  nodes: TreeNode[];
  selected?: string;
  onSelect?: (id: string) => void;
  defaultExpanded?: string[];
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState(new Set(defaultExpanded));
  const toggle = (id: string) =>
    setExpanded((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  return (
    <ul role="tree" data-slot="tree" className={cn("space-y-0.5", className)}>
      {nodes.map((n) => <TreeRow key={n.id} node={n} depth={0} selected={selected} onSelect={onSelect} expanded={expanded} toggle={toggle} />)}
    </ul>
  );
}

export { Tree, type TreeNode };
