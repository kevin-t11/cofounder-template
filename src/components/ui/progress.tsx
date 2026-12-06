export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div className="grid gap-1.5">
      <div className="flex justify-between text-2xs text-ink-50"><span>{label}</span><span className="font-mono">{value}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-sunken shadow-well" role="progressbar" aria-valuenow={value} aria-label={label}>
        <div className="h-full rounded-full bg-sky shadow-[inset_0_1px_0_rgb(255_255_255/.3)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
