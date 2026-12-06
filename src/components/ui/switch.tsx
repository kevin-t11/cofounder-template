"use client";
import { useState } from "react";
import { cn } from "@/lib/cn";

export function Switch({ defaultChecked = false, label, onChange }: { defaultChecked?: boolean; label: string; onChange?: (v: boolean) => void }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-[14px] text-ink-80">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => { setOn(!on); onChange?.(!on); }}
        className={cn(
          "relative h-5 w-[34px] rounded-full shadow-well transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:shadow-focus",
          on ? "bg-success" : "bg-muted",
        )}
      >
        <span className={cn("absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/.3)] transition-transform duration-300 ease-out-quint", on && "translate-x-3.5")} />
      </button>
      {label}
    </label>
  );
}
