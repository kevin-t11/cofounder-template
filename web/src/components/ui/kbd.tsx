export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-grid h-5 min-w-5 place-items-center rounded-xs bg-elevated px-1 font-mono text-micro text-ink-70 shadow-btn-light">
      {children}
    </kbd>
  );
}
