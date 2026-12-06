import { cn } from "@/lib/cn";

/** Cofounder's two-tone heading: first phrase in ink, the rest in ink-faint. */
export function TwoTone({ lead, rest, as: Tag = "h2", className, block }: { lead: string; rest: string; as?: "h1" | "h2" | "h3"; className?: string; block?: boolean }) {
  return (
    <Tag className={cn("font-normal", className)}>
      <span className="text-ink">{lead}</span>
      {block ? <br /> : " "}
      <span className="text-ink-faint">{rest}</span>
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("font-mono text-2xs leading-[150%] font-normal uppercase tracking-eyebrow text-ink-faint", className)}>{children}</p>;
}

export const h2Class = "text-[28px] leading-[115%] min-[767px]:text-[32px] min-[1000px]:text-h2";
