import { cn } from "@/lib/cn";

const bgs = ["bg-sky", "bg-orange", "bg-success", "bg-amber", "bg-ink-button"];
export function Avatar({ name, i = 0, className }: { name: string; i?: number; className?: string }) {
  return (
    <span className={cn("grid size-8 place-items-center rounded-full font-mono text-[9px] tracking-tight text-white ring-2 ring-raised", bgs[i % bgs.length], className)} title={name}>
      {name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
    </span>
  );
}
export function AvatarGroup({ names }: { names: string[] }) {
  return <div className="flex -space-x-2">{names.map((n, i) => <Avatar key={n} name={n} i={i} />)}</div>;
}
