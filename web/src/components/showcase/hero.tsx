import { buttonClass } from "@/components/ui/button";
import { StatusDot } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/toast";

function PixelCloud({ x, y, s, w }: { x: number; y: number; s: number; w: number }) {
  const rows: [number, number][] = [[3, w - 3], [1, w - 1], [0, w], [0, w], [2, w - 2]];
  const shadow = rows.flatMap(([a, b], r) => Array.from({ length: b - a }, (_, i) => `${(a + i) * s}px ${r * s}px 0 ${r > 2 ? "var(--cloud-shade)" : "var(--cloud)"}`)).join(",");
  return <i aria-hidden className="absolute z-[1] animate-drift" style={{ left: `${x}%`, top: y, width: s, height: s, boxShadow: shadow }} />;
}

const clouds = [{ x: 40, y: 90, s: 12, w: 14 }, { x: 58, y: 170, s: 10, w: 18 }, { x: 78, y: 70, s: 14, w: 12 }, { x: 6, y: 430, s: 10, w: 16 }, { x: 88, y: 250, s: 8, w: 14 }, { x: 30, y: 340, s: 8, w: 10 }];
const stars: [number, number, number][] = Array.from({ length: 36 }, (_, i) => [(i * 37) % 100, 20 + ((i * 53) % 380), i % 3 === 0 ? 3 : 2]);
const hill = (() => {
  const pts: string[] = [];
  for (let x = 0, y = 20; x <= 100; x += 2.5) {
    y = Math.max(4, Math.min(34, y + Math.trunc(Math.sin(x * 0.7) * 8)));
    pts.push(`${x}% ${y}%`, `${x + 2.5}% ${y}%`);
  }
  return `polygon(0 100%,${pts.join(",")},100% 100%)`;
})();

const tasks = [
  { label: "Task Completed", name: "Marketing Campaign", tone: "lime" as const },
  { label: "Task Completed", name: "New webpage", tone: "lime" as const },
  { label: "Task running", name: "bug fix", tone: "amber" as const, pulse: true },
];

export function Hero() {
  return (
    <header className="relative -mt-16 min-h-[720px] overflow-hidden bg-(image:--gradient-hero) text-white">
      <div aria-hidden className="absolute inset-0 hidden dark:block">
        {stars.map(([x, y, s], i) => <i key={i} className="absolute bg-white/80 animate-pulse-dot" style={{ left: `${x}%`, top: y, width: s, height: s, animationDelay: `${(i % 5) * 0.3}s` }} />)}
        <i className="absolute top-20 right-[22%] size-12 bg-[#f4efd9] shadow-[0_0_40px_rgb(244_239_217/.35)] [clip-path:polygon(25%_0,75%_0,75%_8%,92%_8%,92%_25%,100%_25%,100%_75%,92%_75%,92%_92%,75%_92%,75%_100%,25%_100%,25%_92%,8%_92%,8%_75%,0_75%,0_25%,8%_25%,8%_8%,25%_8%)]" />
      </div>
      {clouds.map((c, i) => <PixelCloud key={i} {...c} />)}
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[1] h-[40%] bg-grass" style={{ clipPath: hill }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[1] h-[24%] bg-grass-dark bg-[length:16px_16px] bg-[linear-gradient(45deg,rgb(0_0_0/.08)_25%,transparent_25%_75%,rgb(0_0_0/.08)_75%)]" />
      <div className="relative z-[2] px-6 pt-36">
        <h1 className="max-w-[560px] text-[34px] leading-[1.15] text-white md:text-display">The Cofounder design system, built in Next.js.</h1>
        <p className="mt-4 max-w-[520px] text-white/88">Tailwind v4 theme tokens, React primitives and product patterns — extracted from cofounder.co and rebuilt as composable components.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#components" className={buttonClass("light")}>Browse components</a>
          <CopyButton text='@import "tailwindcss";' className={buttonClass("glass")}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="5" y="5" width="8" height="8" rx="1.5" /><path d="M3 10.5V4a1 1 0 0 1 1-1h6.5" /></svg>
            Copy setup
          </CopyButton>
        </div>
      </div>
      <div className="absolute top-[290px] right-[10%] z-[3] hidden gap-2 md:grid">
        {tasks.map((t, i) => (
          <div key={t.name} className="flex animate-rise items-center gap-2 rounded-md bg-[rgb(40_70_60/.55)] px-3 py-2 text-2xs text-white/70 shadow-[inset_0_1px_0_rgb(255_255_255/.18),0_4px_12px_rgb(0_0_0/.18)] backdrop-blur-md" style={{ animationDelay: `${i * 120}ms` }}>
            <StatusDot tone={t.tone} pulse={t.pulse} />
            {t.label} <b className="text-xs font-medium text-white">{t.name}</b>
          </div>
        ))}
      </div>
    </header>
  );
}
