import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const tones = {
  neutral: "bg-sunken text-ink-80 ring-line",
  success: "bg-success/10 text-success-ink ring-success/25",
  amber: "bg-amber/12 text-amber-ink ring-amber/30",
  orange: "bg-orange/12 text-orange-ink ring-orange/30",
  sky: "bg-sky/10 text-sky ring-sky/25",
  solid: "bg-ink-button text-on-ink-button ring-transparent",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({ tone = "neutral", mono, className, ...props }: ComponentProps<"span"> & { tone?: BadgeTone; mono?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center gap-1.5 px-2 text-2xs font-medium ring-1 ring-inset",
        mono ? "rounded-xs font-mono text-micro uppercase tracking-[.06em]" : "rounded-sm",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

const dotTones = { success: "bg-success", lime: "bg-lime shadow-[0_0_6px_var(--color-lime)]", amber: "bg-amber shadow-[0_0_6px_var(--color-amber)]", orange: "bg-orange", sky: "bg-sky", neutral: "bg-neutral" } as const;

export function StatusDot({ tone = "success", pulse, className }: { tone?: keyof typeof dotTones; pulse?: boolean; className?: string }) {
  return <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", dotTones[tone], pulse && "animate-pulse-dot", className)} />;
}
