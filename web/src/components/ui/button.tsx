import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  cta: "cta-btn-dark",
  surface: "btn-light-surface",
  dark: "bg-ink-button text-on-ink-button shadow-btn-dark hover:bg-ink-button/88 active:shadow-btn-pressed",
  light: "bg-raised text-foreground shadow-btn-light hover:bg-elevated",
  ghost: "bg-sunken text-foreground hover:bg-muted",
  glass: "glass-btn",
  link: "h-auto! px-0! text-ink-80 underline decoration-ink-40 underline-offset-4 hover:text-foreground hover:decoration-current",
} as const;
const sizes = { sm: "h-7 px-2.5 text-sm rounded-md", md: "h-9 px-3.5 text-[14px] rounded-lg", site: "h-[41px] px-3 text-[15px] font-book! tracking-body rounded-lg", lg: "h-11 px-4 text-[15px] font-book! tracking-body rounded-lg" } as const;

export type ButtonProps = ComponentProps<"button"> & { variant?: keyof typeof variants; size?: keyof typeof sizes };

export const buttonClass = (variant: keyof typeof variants = "dark", size: keyof typeof sizes = "md", className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium leading-none cursor-pointer select-none",
    "transition-[background-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px active:scale-[.99]",
    "focus-visible:outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-[15px]",
    sizes[size],
    variants[variant],
    className,
  );

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}
