import type { ComponentProps } from "react";

export function Checkbox({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-[14px] text-ink-80">
      <span className="relative grid size-4 place-items-center">
        <input
          type="checkbox"
          className="peer size-4 cursor-pointer appearance-none rounded-sm bg-elevated shadow-input transition-shadow checked:bg-ink-button checked:shadow-btn-dark focus-visible:outline-none focus-visible:shadow-focus"
          {...props}
        />
        <svg viewBox="0 0 12 12" className="pointer-events-none absolute size-2.5 text-on-ink-button opacity-0 peer-checked:opacity-100" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>
      </span>
      {label}
    </label>
  );
}
