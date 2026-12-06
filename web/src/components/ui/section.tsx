import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-ink-50", className)}>
      <span className="size-1.5 bg-orange" />
      {children}
    </span>
  );
}

export function Section({ id, eyebrow, title, muted, description, children }: { id: string; eyebrow: string; title: string; muted?: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line py-24">
      <div className="mx-auto max-w-site px-6">
        <header className="mb-10 grid gap-3">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="text-[30px] leading-9 tracking-[-.01em] md:text-h2">
            {title} {muted && <span className="text-ink-40">{muted}</span>}
          </h2>
          {description && <p className="max-w-[560px] text-ink-70">{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("mb-2.5 text-2xs text-ink-50", className)}>{children}</p>;
}
