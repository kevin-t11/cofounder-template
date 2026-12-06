import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Card({ size = "md", className, ...props }: ComponentProps<"div"> & { size?: "md" | "lg" }) {
  return (
    <div
      className={cn("bg-raised", size === "lg" ? "rounded-2xl p-6 shadow-card-lg" : "rounded-xl p-5 shadow-card", className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("text-h4 font-book", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mt-1 text-sm text-ink-50", className)} {...props} />;
}
