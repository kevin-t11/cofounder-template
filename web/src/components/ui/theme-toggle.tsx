"use client";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Theme = "light" | "dark" | "system";
const KEY = "theme";
const listeners = new Set<() => void>();
const mq = () => window.matchMedia("(prefers-color-scheme: dark)");

function apply(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && mq().matches);
  document.documentElement.classList.toggle("dark", dark);
}

function setTheme(theme: Theme) {
  localStorage.setItem(KEY, theme);
  apply(theme);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onMq = () => { if (getTheme() === "system") apply("system"); cb(); };
  mq().addEventListener("change", onMq);
  return () => { listeners.delete(cb); mq().removeEventListener("change", onMq); };
}

const getTheme = (): Theme => (localStorage.getItem(KEY) as Theme | null) ?? "system";

/** Inline script for <head>: applies the saved theme before first paint (no flash). */
export const themeScript = `(()=>{try{var t=localStorage.getItem("${KEY}")||"system";if(t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

const icons: Record<Theme, React.ReactNode> = {
  light: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="8" cy="8" r="3" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" /></svg>,
  dark: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" /></svg>,
  system: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="2" y="3" width="12" height="8" rx="1.5" /><path d="M6 14h4M8 11v3" /></svg>,
};

export function ThemeToggle({ onDark }: { onDark?: boolean }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => null);
  return (
    <div role="radiogroup" aria-label="Color theme" className={cn("flex gap-0.5 rounded-lg p-[3px]", onDark ? "bg-white/14 shadow-[inset_0_0_0_1px_rgb(255_255_255/.18)] backdrop-blur-sm" : "bg-sunken shadow-well")}>
      {(["light", "dark", "system"] as const).map((t) => (
        <button
          key={t}
          role="radio"
          aria-checked={theme === t}
          aria-label={`${t} theme`}
          title={`${t[0].toUpperCase()}${t.slice(1)}`}
          onClick={() => setTheme(t)}
          className={cn(
            "grid size-7 cursor-pointer place-items-center rounded-md transition-[color,background-color,box-shadow] duration-150 [&_svg]:size-3.5",
            theme === t
              ? onDark ? "bg-white/90 text-[#1a1918]" : "bg-elevated text-foreground shadow-btn-light"
              : onDark ? "text-white/75 hover:text-white" : "text-ink-50 hover:text-ink-80",
          )}
        >
          {icons[t]}
        </button>
      ))}
    </div>
  );
}
