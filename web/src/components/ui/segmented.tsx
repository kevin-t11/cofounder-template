"use client";
import { useState } from "react";
import { cn } from "@/lib/cn";

export function Segmented({ items, defaultValue, onChange }: { items: string[]; defaultValue?: string; onChange?: (v: string) => void }) {
  const [value, setValue] = useState(defaultValue ?? items[0]);
  return (
    <div role="tablist" className="inline-flex gap-0.5 rounded-lg bg-sunken p-[3px] shadow-well">
      {items.map((it) => (
        <button
          key={it}
          role="tab"
          aria-selected={value === it}
          onClick={() => { setValue(it); onChange?.(it); }}
          className={cn(
            "cursor-pointer rounded-md px-3 py-1.5 text-sm transition-[color,background-color,box-shadow] duration-150",
            value === it ? "bg-elevated text-foreground shadow-btn-light" : "text-ink-50 hover:text-ink-80",
          )}
        >
          {it}
        </button>
      ))}
    </div>
  );
}
