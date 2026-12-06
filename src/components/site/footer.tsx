import { buttonClass } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { TwoTone } from "./heading";

const colA = ["Homepage", "Resources", "Research", "Pricing", "Careers"];
const colB = ["Privacy Policy", "Terms of Service", "Docs", "Support"];

function PromoCard() {
  return (
    <div className="w-[345px] rounded-2xl bg-surface-raised/80 p-3 shadow-focus transition-transform duration-500 ease-out-quint hover:-rotate-1 hover:scale-[1.02]">
      <div className="relative h-[450px] overflow-hidden rounded-lg">
        <img src={asset("/footer/img%20footer%20(1).avif")} alt="Cofounder product preview" className="h-full w-full object-cover" />
        <div className="absolute inset-x-3 bottom-6 flex flex-col items-start gap-2.5 rounded-lg bg-[rgb(40_60_30/.35)] p-4 backdrop-blur-md">
          <p className="text-[20px] leading-[125%] font-book text-white/60"><span className="text-white">Cofounder gives your AI agent</span> the tools to run your company.</p>
          <a href="#" className={buttonClass("surface", "sm", "h-8 px-3 text-[13px]")}>Run a company</a>
        </div>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative w-full overflow-x-hidden bg-surface">
      <div className="relative z-10 mx-auto max-w-site px-6 pt-[72px] pb-[151px]">
        <div aria-hidden className="line-grid absolute top-0 -right-[10%] hidden h-full w-[60%] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_70%)] md:block" />
        <div className="relative z-10 flex flex-col gap-12 md:flex-row md:gap-20">
          <div className="flex flex-1 flex-col">
            <TwoTone block lead="Run an entire company" rest="with AI agents" className="max-w-[404px] text-[28px] leading-[115%] md:text-h2" />
            <nav aria-label="Footer" className="mt-12 flex flex-col gap-8">
              <div className="flex flex-wrap gap-x-2 text-[14px]"><span className="text-ink-faint">How to</span>{["start", "build", "sell", "scale"].map((s) => <a key={s} href={`#${s}`} className="text-ink hover:text-foreground">How to {s}</a>)}</div>
              <div className="flex gap-14 text-[14px]">
                <div className="grid gap-2">{colA.map((l) => <a key={l} href="#" className="text-ink transition-colors hover:text-foreground">{l}</a>)}</div>
                <div className="grid content-start gap-2">{colB.map((l) => <a key={l} href="#" className="text-ink transition-colors hover:text-foreground">{l}</a>)}</div>
              </div>
            </nav>
            <div className="mt-10 flex gap-3">
              {[["X", "M4 4l16 16M20 4L4 20"], ["LinkedIn", "M6 9v9M6 6v.01M10 18v-5a3 3 0 0 1 6 0v5M10 9v9"]].map(([n, d]) => (
                <a key={n} href="#" aria-label={n} className="btn-light-surface grid size-9 place-items-center rounded-lg"><svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg></a>
              ))}
            </div>
            <div className="mt-10 grid gap-3 text-[10px] text-ink-faint">
              <p className="flex items-center gap-1.5">Automate with <span className="rounded-full bg-surface-darker px-1.5 py-0.5 font-medium text-ink-muted">🔒 SOC 2</span> compliant security</p>
              <p className="text-ink-ui-faint">Copyright © 2026 The General Intelligence Company Of New York</p>
              <p className="mt-3">Design by <span className="font-medium text-ink">Altalogy</span></p>
            </div>
          </div>
          <div className="hidden items-start md:flex"><PromoCard /></div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[75px]">
        <img src={asset("/footer/footer-bg.avif")} alt="" className="h-full w-full object-cover object-bottom" />
        <p className="absolute inset-x-0 bottom-2 text-center text-[10px] text-[#3c6a1f]">Made with ♡ by The General Intelligence Company Of New York</p>
      </div>
    </footer>
  );
}
