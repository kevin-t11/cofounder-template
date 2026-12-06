import { Badge, StatusDot } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

export function TaskItem({ n, color, title, meta, done, running, approval }: { n: string; color: string; title: string; meta?: string; done?: boolean; running?: boolean; approval?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg bg-elevated px-3 py-2.5 text-sm text-foreground shadow-card">
      <span className={cn("grid size-6 shrink-0 place-items-center rounded-md font-mono text-2xs text-white", color)}>{n}</span>
      <span className={cn(done && "text-ink-50 line-through decoration-ink-40")}>{title}</span>
      <span className="ml-auto flex items-center gap-2 text-2xs text-ink-50">
        {approval ? <Badge tone="orange">Requires approval</Badge> : meta}
        {running && <StatusDot tone="amber" pulse />}
        {done && <StatusDot tone="success" />}
      </span>
    </div>
  );
}
