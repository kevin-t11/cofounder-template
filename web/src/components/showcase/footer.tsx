import { Logo } from "@/components/ui/logo";

const cols = [["System", [["Color", "#color"], ["Typography", "#type"], ["Tokens", "#tokens"]]], ["Build", [["Components", "#components"], ["Patterns", "#patterns"]]], ["Source", [["cofounder.co", "https://cofounder.co"]]]] as const;

export function Footer() {
  return (
    <footer className="border-t border-line pt-16 pb-10">
      <div className="mx-auto grid max-w-site gap-8 px-6 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-[22px] w-auto text-ink-solid" />
          <p className="mt-3.5 max-w-[260px] text-2xs text-ink-50">Design tokens extracted from cofounder.co for reference. Not affiliated.</p>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <h5 className="mb-3 font-mono text-xs uppercase tracking-[.06em] text-ink-50">{h}</h5>
            {links.map(([l, href]) => <a key={l} href={href} className="block py-0.5 text-[14px] text-ink-70 transition-colors hover:text-foreground">{l}</a>)}
          </div>
        ))}
      </div>
    </footer>
  );
}
