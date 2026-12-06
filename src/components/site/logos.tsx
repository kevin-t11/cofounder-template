import { asset } from "@/lib/asset";

const logos = [
  { img: "/logos/activegraph-wordmark.png", name: "ActiveGraph" },
  { img: "/logos/veery-wordmark.png", name: "Veery" },
  { name: "LearnPath" },
  { name: "Valence OS" },
];

export function Logos() {
  return (
    <div className="flex w-full flex-col items-center bg-surface pt-6 pb-14 min-[700px]:pt-8 min-[700px]:pb-[72px]">
      <div className="grid grid-cols-2 justify-items-center min-[1001px]:flex">
        {logos.map((l) => (
          <a key={l.name} href="#customers" className="group relative p-1.5" aria-label={`${l.name} case study`}>
            <div className="logo-tile flex h-[84px] w-[170px] items-center justify-center p-7 transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5">
              {l.img ? <img src={asset(l.img)} alt={l.name} className="max-h-full object-contain dark:invert" /> : <span className="text-[17px] leading-none font-[520] whitespace-nowrap text-ink/70">{l.name}</span>}
            </div>
            <span className="logo-pill pointer-events-none absolute top-full left-1/2 z-50 -translate-x-1/2 scale-[.8] text-[13px] whitespace-nowrap text-white/90 opacity-0 transition-[opacity,scale] duration-200 ease-out-quint group-hover:scale-100 group-hover:opacity-100">Case Studies ↗</span>
          </a>
        ))}
      </div>
      <p className="mt-6 max-w-[366px] text-center text-sm font-book tracking-[0.13px] text-ink-faint">
        <span className="shimmer-text">over 10,650 companies</span> are running on Cofounder
      </p>
    </div>
  );
}
