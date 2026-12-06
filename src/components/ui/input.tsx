import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const field =
  "w-full rounded-lg bg-elevated px-3 text-[14px] text-foreground shadow-input transition-shadow duration-150 placeholder:text-ink-40 focus:outline-none focus:shadow-input-focus aria-invalid:shadow-input-error";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(field, "h-9", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-24 resize-none py-2.5", className)} {...props} />;
}

export function Field({ label, hint, error, htmlFor, children }: { label: string; hint?: string; error?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={htmlFor} className="text-xs text-ink-70">{label}</label>
      {children}
      {(error || hint) && <p className={cn("text-2xs", error ? "text-orange" : "text-ink-50")}>{error ?? hint}</p>}
    </div>
  );
}
