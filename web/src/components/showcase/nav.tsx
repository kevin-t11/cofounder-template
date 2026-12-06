"use client";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { buttonClass } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";

const links = [["Foundations", "#color"], ["Type", "#type"], ["Tokens", "#tokens"], ["Components", "#components"]];

export function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 560);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={cn("sticky top-0 z-50 flex h-16 items-center justify-between px-6 transition-colors duration-200", solid && "border-b border-line bg-surface/80 backdrop-blur-md")}>
      <a href="#" aria-label="Cofounder" className={cn("transition-colors", solid ? "text-ink-solid" : "text-white")}><Logo className="h-[22px] w-auto" /></a>
      <div className="flex items-center gap-2">
        <div className={cn("hidden items-center rounded-lg p-[3px] md:flex", !solid && "bg-white/14 shadow-[inset_0_0_0_1px_rgb(255_255_255/.18)] backdrop-blur-sm")}>
          <span className={cn("px-3 py-1.5 text-[14px]", solid ? "text-ink-40" : "text-white/60")}>System</span>
          {links.map(([l, h]) => (
            <a key={h} href={h} className={cn("rounded-md px-3 py-1.5 text-[14px] transition-colors", solid ? "text-ink-80 hover:bg-sunken" : "text-white/90 hover:bg-white/16")}>{l}</a>
          ))}
        </div>
        <a href="#patterns" className={cn("hidden rounded-md px-3 py-1.5 text-[14px] md:block", solid ? "text-ink-80 hover:bg-sunken" : "text-white/90 hover:bg-white/16")}>Patterns</a>
        <ThemeToggle onDark={!solid} />
        <a href="#components" className={buttonClass(solid ? "dark" : "light", "sm")}>Run a company</a>
      </div>
    </nav>
  );
}
