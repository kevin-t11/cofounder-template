"use client";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { TwoTone, h2Class } from "./heading";

const CX = 370, CY = 300, R = 200;
const depts = ["Strategy", "Finance", "Marketing", "Support", "Website", "Operations", "Design", "Sales"].map((name, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  return { name, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R };
});
const tabs = ["Home", "Company", "Cofounder", "Work", "Context"];
const agents = [
  { name: "Growth Agent", task: "Building prospect list — LinkedIn + hiring signals", status: "Running" },
  { name: "Sales Agent", task: "Writing personalised 3-step outreach sequence", status: "Queued" },
];

function Counts({ c }: { c: [number, number, number] }) {
  return (
    <div className="absolute -top-[17px] left-0 flex items-center gap-1.5 rounded-[3px] bg-elevated px-1.5 py-[2px] font-mono text-[6.5px] whitespace-nowrap text-ink-ui-muted shadow-float">
      <span className="flex items-center gap-[2px]"><i className="size-[4px] rounded-full bg-amber" />{c[0]}</span>
      <span className="flex items-center gap-[2px] text-sky">◡{c[1]}</span>
      <span className="flex items-center gap-[2px]"><i className="size-[4px] rounded-full bg-success" />{c[2]}</span>
    </div>
  );
}

function Node({ x, y, label, counts, center }: { x: number; y: number; label: string; counts?: [number, number, number]; center?: boolean }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
      {counts && <Counts c={counts} />}
      {center ? (
        <div className="rounded-[5px] bg-surface-sunken px-3 py-[9px] shadow-[inset_0_0_0_1px_var(--color-line-strong),0_1px_2px_rgb(0_0_0/.06)]"><Logo className="h-[11px] w-auto text-ink-ui-solid" /></div>
      ) : (
        <div className="rounded-[5px] bg-elevated px-3.5 py-[7px] text-[9.5px] text-ink-ui shadow-float">{label}</div>
      )}
    </div>
  );
}

const counts: Record<string, [number, number, number]> = { Sales: [3, 2, 2], Marketing: [3, 3, 3], Website: [2, 1, 4] };

function OrgChart() {
  return (
    <div className="relative h-[600px] w-[740px] shrink-0">
      <svg className="absolute inset-0" width="740" height="600" fill="none" aria-hidden>
        <circle cx={CX} cy={CY} r={R} stroke="currentColor" className="text-ink-ui-subtle" strokeWidth="0.7" />
        {depts.map((d) => <line key={d.name} x1={CX} y1={CY} x2={d.x} y2={d.y} stroke="currentColor" className="text-ink-ui-subtle" strokeDasharray="3 3" strokeWidth="0.7" />)}
        {depts.map((d) => {
          const out = d.x < CX - 10 ? -1 : d.x > CX + 10 ? 1 : 0;
          return out ? <path key={`b${d.name}`} d={`M${d.x + out * 34} ${d.y} H${d.x + out * 70} M${d.x + out * 70} ${d.y - 14} V${d.y + 14} M${d.x + out * 70} ${d.y - 14} H${d.x + out * 92} M${d.x + out * 70} ${d.y + 14} H${d.x + out * 92}`} stroke="currentColor" className="text-ink-ui-subtle" strokeDasharray="2 3" strokeWidth="0.6" /> : <path key={`b${d.name}`} d={`M${d.x} ${d.y + (d.y < CY ? -16 : 16)} V${d.y + (d.y < CY ? -40 : 40)} M${d.x - 60} ${d.y + (d.y < CY ? -40 : 40)} H${d.x + 60}`} stroke="currentColor" className="text-ink-ui-subtle" strokeDasharray="2 3" strokeWidth="0.6" />;
        })}
        <circle r="2.5" className="fill-link"><animateMotion dur="3.2s" repeatCount="indefinite" path={`M${CX} ${CY} L${depts[2].x} ${depts[2].y}`} /></circle>
        <circle r="2.5" className="fill-link"><animateMotion dur="2.6s" begin="0.8s" repeatCount="indefinite" path={`M${CX} ${CY} L${depts[7].x} ${depts[7].y}`} /></circle>
        <circle r="2.5" className="fill-link"><animateMotion dur="3.8s" begin="1.4s" repeatCount="indefinite" path={`M${CX} ${CY} L${depts[4].x} ${depts[4].y}`} /></circle>
      </svg>
      {depts.map((d) => {
        const out = d.x < CX - 10 ? -1 : d.x > CX + 10 ? 1 : 0;
        const boxes = out ? [[d.x + out * 112, d.y - 14], [d.x + out * 165, d.y - 14]] : [[d.x - 60, d.y + (d.y < CY ? -54 : 54)], [d.x + 15, d.y + (d.y < CY ? -54 : 54)]];
        return boxes.map(([bx, by], k) => <div key={`${d.name}${k}`} className="absolute h-[28px] w-[40px] -translate-x-1/2 -translate-y-1/2 rounded-[5px] bg-elevated/40 shadow-[0_0_0_0.6px_var(--color-line)]" style={{ left: bx, top: by }} />);
      })}
      {depts.map((d) => <Node key={d.name} x={d.x} y={d.y} label={d.name} counts={counts[d.name]} />)}
      <svg className="absolute" style={{ left: CX - 9, top: CY - 50 }} width="18" height="27" viewBox="0 0 10 15" shapeRendering="crispEdges" aria-hidden>
        <rect x="4" y="7" width="2" height="8" fill="#3f8a30" /><rect x="6" y="10" width="2" height="2" fill="#5aa63f" /><rect x="2" y="11" width="2" height="2" fill="#5aa63f" />
        {[[3, 0], [5, 0], [1, 2], [7, 2], [1, 4], [7, 4], [3, 6], [5, 6]].map(([x, y], i) => <rect key={i} x={x} y={y} width="2" height="2" fill="#f5b81b" />)}
        <rect x="3" y="2" width="4" height="4" fill="#7a4a12" />
      </svg>
      <Node x={CX} y={CY} label="Cofounder" center />
    </div>
  );
}

function ChatPanel() {
  const [tab, setTab] = useState("Home");
  const [step, setStep] = useState(1);
  useEffect(() => {
    if (step >= 3) return;
    const id = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(id);
  }, [step]);
  return (
    <div className="my-2 mr-2 flex w-[328px] shrink-0 flex-col overflow-hidden rounded-[8px] bg-elevated/80 shadow-float">
      <div className="flex justify-center gap-0.5 px-2 pt-2.5 pb-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("rounded-[4px] px-2 py-[3px] text-[8.5px] font-medium transition-colors", tab === t ? "bg-surface-darker/80 text-ink-ui-strong" : "text-ink-ui-muted hover:text-ink-ui")}>{t}</button>
        ))}
      </div>
      <div className="mx-2 flex min-w-0 flex-1 flex-col gap-3 rounded-[6px] bg-surface-raised p-3 shadow-[inset_0_0_0_0.6px_var(--color-line)]">
        <p className="ml-auto max-w-[240px] rounded-[6px] bg-surface-darker/50 px-2.5 py-2 text-[11px] leading-[17.6px] text-ink-ui-strong shadow-[inset_0_0_0_0.6px_var(--color-line)]">Let’s reach out to potential customers to validate our idea further.</p>
        <div className={cn("flex gap-2 transition-opacity duration-500", step > 0 ? "opacity-100" : "opacity-0")}>
          <span className="mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full bg-surface-darker text-[6px] text-ink-ui-muted">21</span>
          <p className="text-[11px] leading-[17.6px] text-ink-muted">That’s a great way to make sure we’re building the right features. I’m building a targeted list based on your ICP — LinkedIn activity, hiring signals, the kinds of things that tell us who’s actually ready to buy right now. Once we have the right people, Sales will personalise an email for each one. <b className="font-semibold text-ink-ui-strong">I’ll bring you the emails to approve before anything sends.</b></p>
        </div>
        <div className={cn("grid min-w-0 gap-1 transition-opacity duration-500", step > 1 ? "opacity-100" : "opacity-0")}>
          {agents.map((a) => (
            <div key={a.name} className="flex min-w-0 items-center gap-2 overflow-hidden rounded-[5px] bg-elevated px-2 py-1.5 text-[9px] shadow-[inset_0_0_0_0.6px_var(--color-line)]">
              <span className="text-ink-ui-faint">{a.status === "Running" ? "↯" : "◇"}</span>
              <span className="font-semibold whitespace-nowrap text-ink-ui-strong">{a.name}</span>
              <span className="min-w-0 flex-1 truncate text-ink-ui-muted">{a.task}</span>
              <span className={cn("shrink-0 rounded-[3px] px-1.5 py-[2px] text-[7px]", a.status === "Running" ? "bg-sky-pale text-sky-deep" : "bg-surface text-ink-ui-muted shadow-[inset_0_0_0_0.6px_var(--color-line)]")}>{a.status}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between rounded-[6px] bg-elevated px-2.5 py-2 shadow-float">
          <span className="text-[8.5px] text-ink-ui-faint">Ask cofounder to spin up new tasks agents...</span>
          <span className="grid size-[18px] place-items-center rounded-[4px] bg-ink-ui-solid text-[9px] text-surface">↑</span>
        </div>
      </div>
      <div className="h-2" />
    </div>
  );
}

const pillars = [
  ["Agentic departments", "Cofounder is designed like a real company, with departments, managers, and shared context."],
  ["Human in the loop", "Agents work alongside you, requiring approval when potentially dangerous actions are taken."],
  ["Fully extensible", "Easily connect MCP, custom APIs, custom skills, or an entire custom codebase to cofounder."],
];

export function Orchestration() {
  return (
    <div id="start" className="relative w-full overflow-hidden bg-surface pt-5 pb-[120px]">
      <div className="relative z-10 mx-auto flex max-w-[1128px] flex-col items-center px-6">
        <TwoTone as="h2" block lead="Cofounder is an agent orchestration platform" rest="designed to help you run an entire business" className={cn(h2Class, "text-center")} />
        <div className="orch-frame relative mt-10 flex h-[600px] w-full overflow-hidden rounded-2xl min-[768px]:mt-20 min-[1100px]:w-[1080px]">
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-[4.3px] border-[0.4px] border-line bg-ink-ui-tint px-1.5 py-[5px] backdrop-blur-sm">
              <span className="grid size-5 place-items-center rounded-full bg-surface-darker text-[8px] font-medium text-ink-ui-muted">SG</span>
              <span className="text-[9px] text-ink-ui-strong">General Intelligence...</span>
              <span className="text-[8px] text-ink-ui-faint">⌄</span>
            </div>
            <span className="font-mono text-[8px] text-ink-ui-muted">Z&nbsp;&nbsp;60%</span>
          </div>
          <div className="absolute top-3.5 right-[352px] z-10 hidden gap-3 text-[10px] text-ink-ui-faint min-[900px]:flex"><span>▭</span><span>⌕</span></div>
          <div className="relative min-w-0 flex-1 overflow-hidden"><div className="absolute left-1/2 -translate-x-1/2"><OrgChart /></div></div>
          <div className="hidden min-[900px]:flex"><ChatPanel /></div>
          <span className="absolute bottom-3 left-3 font-mono text-[8px] text-ink-ui-faint">⌘ General-intelligence-company/superoptimizers</span>
        </div>
        <div className="mt-10 grid w-full max-w-[1080px] gap-6 text-body font-book text-ink-muted md:grid-cols-3 md:gap-12">
          {pillars.map(([t, d]) => <p key={t}><span className="font-semibold text-ink">{t} —</span> {d}</p>)}
        </div>
        <div className="mt-[116px] flex w-full max-w-[1080px] flex-col justify-between gap-6 border-y border-line py-11 md:flex-row md:items-center">
          <div>
            <h3 className="text-[24px] leading-9 font-book tracking-body text-ink">Put your agents to work.</h3>
            <p className="mt-1 text-body font-book text-ink-muted">Bring your company context and start with one concrete task.</p>
          </div>
          <a href="#" className={buttonClass("cta", "lg", "w-fit")}>Start in Cofounder <span aria-hidden>→</span></a>
        </div>
      </div>
    </div>
  );
}
