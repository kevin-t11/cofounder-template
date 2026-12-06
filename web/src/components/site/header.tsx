"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { buttonClass } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";

const howTo = ["Start", "Build", "Sell", "Scale"];

function NavLink({ children, href = "#", onHero }: { children: React.ReactNode; href?: string; onHero: boolean }) {
  return (
    <span className="group relative inline-flex items-center rounded-sm px-[5px] py-[2px]">
      <span className={cn("pointer-events-none absolute inset-0 rounded-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100", onHero ? "bg-white/15" : "bg-surface-darker/80")} />
      <a href={href} className={cn("relative z-10 px-[6px] text-[15px] leading-[150%] font-book tracking-body whitespace-nowrap transition-colors duration-200", onHero ? "text-white" : "text-ink-ui")}>{children}</a>
    </span>
  );
}

export function SiteHeader() {
  const [onHero, setOnHero] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOnHero(window.scrollY < window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const Divider = () => <span aria-hidden className={cn("mx-[7px] h-4 w-px translate-y-[2px]", onHero ? "bg-white/40" : "bg-ink-ui-subtle")} />;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-[201] flex justify-center transition-[background-color,box-shadow] duration-300", !onHero && "bg-surface/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md")}>
      <div className="mx-auto flex w-full max-w-wide items-center justify-between px-5 py-[18px] min-[1000px]:pt-[26px] min-[1000px]:pb-[23px]">
        <Link href="/" aria-label="Cofounder home" className={cn("shrink-0 transition-colors", onHero ? "text-white" : "text-ink-ui-solid")}>
          <Logo className="block h-[18px] w-auto min-[1000px]:h-[26px]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-3 min-[1000px]:flex">
          <div className={cn("relative flex h-[41px] items-center rounded-lg pr-[10px] pl-[14px]", onHero && "glass-pill")}>
            <span className={cn("px-[11px] text-[15px] font-book tracking-body", onHero ? "text-white/60" : "text-ink-ui-faint")}>How to</span>
            {howTo.map((l) => (
              <span key={l} className="contents"><Divider /><NavLink onHero={onHero} href={`#${l.toLowerCase()}`}>{l}</NavLink></span>
            ))}
          </div>
          <div className={cn("flex h-[41px] items-center rounded-lg px-2", onHero && "glass-pill")}><NavLink onHero={onHero} href="#guide">Resources</NavLink></div>
          <div className={cn("flex h-[41px] items-center rounded-lg px-2", onHero && "glass-pill")}><NavLink onHero={onHero} href="#pricing">Pricing</NavLink></div>
          <ThemeToggle onDark={onHero} />
          <a href="#start" className={buttonClass(onHero ? "surface" : "cta", "site", "w-[130px]")}>Run a company</a>
        </nav>
        <div className="flex items-center gap-3 min-[1000px]:hidden">
          <a href="#start" className={buttonClass(onHero ? "surface" : "cta", "site")}>Run a company</a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className={cn("relative grid size-[41px] place-items-center rounded-lg", onHero ? "glass-pill text-white" : "text-ink-ui-solid")}>
            <span className="relative block h-3.5 w-[18px]">
              {[0, 1, 2].map((i) => (
                <span key={i} className={cn("absolute left-0 block h-[1.5px] w-full rounded-full bg-current transition-[transform,opacity] duration-300 ease-out-quint", i === 0 && (open ? "top-1.5 rotate-45" : "top-0"), i === 1 && (open ? "top-1.5 opacity-0" : "top-1.5"), i === 2 && (open ? "top-1.5 -rotate-45" : "top-3"))} />
              ))}
            </span>
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full grid animate-fade gap-1 border-b border-line bg-surface px-5 pt-2 pb-6 min-[1000px]:hidden">
          {[...howTo.map((l) => `How to ${l.toLowerCase()}`), "Resources", "Pricing"].map((l) => <a key={l} href="#" onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 text-[18px] text-ink">{l}</a>)}
          <div className="mt-3"><ThemeToggle /></div>
        </div>
      )}
    </header>
  );
}
