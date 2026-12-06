"use client";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { asset } from "@/lib/asset";

const feed = [
  { s: "Task Completed", t: "Marketing Campaign", done: true },
  { s: "Task Completed", t: "New webpage", done: true },
  { s: "Task running", t: "bug fix", done: false },
  { s: "Task Completed", t: "Investor update", done: true },
  { s: "Task running", t: "Outreach sequence", done: false },
  { s: "Task Completed", t: "Pricing page", done: true },
];
const agents = ["chatgpt.svg", "claude.svg", "grokbot.png", "cursor.svg", "claude-code.svg", "codex.svg"];

export function Hero() {
  const [tick, setTick] = useState(0);
  const toast = useToast();
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2600);
    return () => clearInterval(id);
  }, []);
  const visible = [0, 1, 2].map((i) => ({ ...feed[(tick + i) % feed.length], key: tick + i }));

  return (
    <div className="relative w-full pb-[69px] before:pointer-events-none before:absolute before:bottom-[5px] before:z-[1] before:h-[92px] before:w-full before:bg-[url(https://cofounder.co/decor/hero-pixels.png)] before:bg-[length:1440px_92px] before:bg-repeat-x max-[1400px]:before:bg-cover">
      <div className="relative h-screen min-h-[720px] w-full overflow-hidden bg-sky-deep md:min-h-[620px]">
        <video autoPlay muted loop playsInline poster={asset("/homepage/product-ui-1/col-bg.png")} className="absolute top-0 right-0 h-full max-w-none min-w-full translate-x-1/2 object-cover object-right sm:translate-x-0">
          <source src={asset("/hero/cofounder-2-hero.webm")} type="video/webm" />
          <source src={asset("/hero/cofounder-2-hero.mp4")} type="video/mp4" />
        </video>
        <div className="absolute top-[max(33dvh,240px)] right-[23.5vw] hidden w-[240px] origin-bottom flex-col items-end gap-1 [transform:perspective(700px)_rotateY(-22deg)_rotateX(6deg)_rotateZ(-3deg)_skewY(-2deg)] min-[1120px]:flex" aria-live="polite">
          {visible.map((n) => (
            <div key={n.key} className="notif-glass flex w-full animate-notif items-center gap-1.5 rounded-lg px-3 py-2.5 text-[10px] text-white/70">
              <span className={n.done ? "size-1.5 rounded-full bg-lime shadow-[0_0_6px_var(--color-lime)]" : "size-1.5 animate-pulse-dot rounded-full bg-amber"} />
              {n.s}<b className="ml-1 text-[11.5px] font-medium text-white">{n.t}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 flex items-start justify-center pt-[max(15dvh,92px)] max-[500px]:pt-[166px]">
        <div className="mx-auto w-full max-w-wide px-5">
          <div className="max-w-[720px]">
            <h1 className="max-w-[20ch] animate-rise text-[34px] leading-[110%] min-[500px]:leading-[108%] text-white/95 [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.12))] min-[500px]:text-[38px] min-[900px]:text-display xl:max-w-[580px]">Cofounder lets you run an entire company with AI</h1>
            <p className="mt-5 max-w-[540px] animate-rise pl-[2px] text-lead font-book tracking-body text-white/80 [animation-delay:80ms] [text-shadow:0_1px_1px_rgba(0,0,0,0.08)]">Start with an AI roadmap, then hand off engineering, sales, marketing, design, finance, and ops to agents.</p>
            <div className="mt-6 flex animate-rise flex-wrap items-center gap-3 [animation-delay:160ms]">
              <a href="#start" className={buttonClass("surface", "site")}>Run a company</a>
              <span className="group relative">
                <button onClick={() => navigator.clipboard?.writeText("Set up Cofounder for my company").finally(() => toast("Setup prompt copied"))} className={buttonClass("glass", "site", "gap-2.5 px-2.5")}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" /><path d="M3 10.5V4.5A1.5 1.5 0 0 1 4.5 3h6" /></svg>
                  Copy Setup Prompt
                  <span className="flex w-0 -space-x-1.5 overflow-hidden opacity-0 transition-[width,opacity,margin] duration-300 ease-out-quint group-hover:ml-1 group-hover:w-[78px] group-hover:opacity-100">
                    {agents.map((a) => <img key={a} src={asset(`/agent-icons/${a}`)} alt="" className="size-[18px] rounded-full bg-white p-[2px] ring-1 ring-white/40 transition-transform duration-300 ease-out-quint group-hover:translate-x-0.5" />)}
                  </span>
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
