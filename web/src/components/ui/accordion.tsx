export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((it, i) => (
        <details key={it.q} open={i === 0} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-foreground [&::-webkit-details-marker]:hidden">
            {it.q}
            <span className="font-mono text-ink-50 transition-transform duration-300 ease-out-quint group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[620px] pb-4 text-ink-70">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
