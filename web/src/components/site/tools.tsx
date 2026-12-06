"use client";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

const tabs = ["You stay in control, nothing ships without your approval", "Run multiple tasks in the background at the same time.", "Customize agents with apps, skills, and schedules"];
const DURATION = 6000;

function ApprovalPanel() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="w-[380px] rounded-xl bg-elevated p-3 shadow-float">
        <div className="mb-3 flex gap-1 rounded-md bg-surface p-1 text-[9px] text-ink-ui-muted">
          {["Enrich contacts", "Research contacts", "Send Outreach Emails"].map((t, i) => <span key={t} className={cn("rounded-[4px] px-2 py-1", i === 0 && "bg-elevated text-ink-ui-strong shadow-float")}>{t}</span>)}
        </div>
        <div className="flex items-center gap-2 text-[11px] font-medium text-ink-ui"><img src={asset("/homepage/email-app-icon.svg")} alt="" className="size-3.5" />Email Preview</div>
        <div className="mt-3 grid gap-2 text-[9px] text-ink-ui-muted">
          {[["To", "Sarah Chen · sarah@acme.com"], ["From", "Tanner Holloway · tanner.holloway@ridgepoint.io"], ["Subject", "Thought you could use SignalLayer for Acme"]].map(([k, v]) => <div key={k} className="flex gap-6 border-b border-line pb-2"><span className="w-10">{k}</span><span className="text-ink-ui-strong">{v}</span></div>)}
          <p className="pt-1 leading-[14px]">Hey Sarah, I’ve been following how quickly your team at Acme has been shipping…</p>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-elevated px-3 py-2 text-[10px] text-ink-ui shadow-float">
        <span className="grid size-4 place-items-center rounded-[4px] bg-success/15 text-[9px] text-success-ink">✓</span>Sales outreach campaign
        <span className="ml-3 rounded-[4px] bg-ink-ui-solid px-2 py-1 text-[9px] text-surface">Approve</span>
      </div>
    </div>
  );
}

const groups = [
  { label: "Ready to review", tone: "bg-[#f3e2cf] text-[#8a5a24]", items: [["ICP analysis", "Outreach agent"]] },
  { label: "Running", tone: "bg-sky-pale text-sky-deep", items: [["Q1 analyst report", "Sales agent"]] },
  { label: "Completed", tone: "bg-success/15 text-success-ink", items: [["Q4 ARR review", "Sales agent"], ["Outreach playbook v2", "Outreach agent"], ["Trial conversion study", "Sales agent"]] },
];
const deptRow = [["Support"], ["Marketing", "1 2 3 4"], ["Sales", "1 4 11"], ["Legal"], ["Design", "4 4 4 4"], ["Finance"], ["Engineering", "1 1 2"]];

function BoardPanel() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between px-4 pt-5 pb-6">
      <span aria-hidden className="absolute top-[244px] left-1/2 h-[36px] w-px -translate-x-[50px] bg-line-strong" />
      <div className="w-[272px] rounded-xl bg-elevated px-4 py-2 shadow-float">
        {groups.map((g, gi) => (
          <div key={g.label} className={cn("py-2", gi > 0 && "border-t border-dashed border-line")}>
            <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[8px]", g.tone)}><i className="size-1 rounded-full bg-current" />{g.label}</span>
            {g.items.map(([it, ag]) => <div key={it} className="mt-2 flex justify-between text-[10px] text-ink-ui-strong">{it}<span className="text-[6px] tracking-wider text-ink-ui-faint uppercase">{ag}</span></div>)}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {deptRow.map(([d, counts]) => (
          <div key={d} className="relative">
            {counts && <span className="absolute -top-5 left-1/2 flex -translate-x-1/2 gap-1 rounded-[3px] bg-elevated px-1.5 py-[2px] text-[7px] whitespace-nowrap text-ink-ui-muted shadow-float">{counts.split(" ").map((n, i) => <span key={i} className="flex items-center gap-[2px]"><i className={cn("size-[4px] rounded-full", ["bg-amber", "bg-sky", "bg-success", "bg-red"][i])} />{n}</span>)}</span>}
            <span className="block w-[92px] rounded-lg bg-surface py-2.5 text-center text-[10px] text-ink-ui shadow-[0_0_0_1px_var(--color-line),0_1px_2px_rgb(0_0_0/.05)]">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgentPanel() {
  return (
    <div className="flex h-full w-full gap-3 p-3">
      <div className="hidden w-[200px] flex-col gap-3 rounded-lg bg-surface p-3 text-[9px] sm:flex">
        <p className="font-medium text-ink-ui">Customize Agent Template</p>
        <label className="grid gap-1 text-ink-ui-muted">Name<span className="rounded-md bg-elevated px-2 py-1.5 text-ink-ui-strong shadow-float">GTM Lead</span></label>
        <label className="grid gap-1 text-ink-ui-muted">Custom Instructions<span className="h-20 rounded-md bg-elevated px-2 py-1.5 text-ink-ui-faint shadow-float">Add custom instructions on how the agent should behave..</span></label>
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center gap-4">
        <span className="rounded-md border border-dashed border-line-strong px-2 py-1 text-[8px] text-ink-ui-muted">+ Add trigger</span>
        <div className="rounded-lg bg-elevated px-3 py-2 text-center shadow-float"><p className="text-[10px] font-medium text-ink-ui-strong">GTM Lead</p><p className="text-[7px] text-ink-ui-muted">Task Agent</p></div>
        <div className="flex gap-2">
          {["Research", "Copywriter", "Execution"].map((s) => <div key={s} className="rounded-lg bg-elevated px-3 py-2 shadow-float"><p className="text-[9px] text-ink-ui-strong">{s}</p><p className="text-[7px] text-ink-ui-muted">Subagent</p></div>)}
        </div>
        <span className="text-[8px] text-ink-ui-muted">+ Add subagent · +12 apps</span>
      </div>
    </div>
  );
}

export function Tools() {
  const [tab, setTab] = useState(1);
  useEffect(() => {
    const id = setTimeout(() => setTab((t) => (t + 1) % tabs.length), DURATION);
    return () => clearTimeout(id);
  }, [tab]);
  const panels = [<ApprovalPanel key="a" />, <BoardPanel key="b" />, <AgentPanel key="c" />];

  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-sky-deep bg-[url(https://cofounder.co/build-ui-bits/section-bg.avif)] bg-cover bg-center text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] select-none">
        <img src={asset("/build-ui-bits/carousel-top.png")} alt="" className="absolute top-0 h-[92px] w-full object-cover" />
        <img src={asset("/build-ui-bits/left-decor.png")} alt="" className="absolute bottom-10 left-0 h-full max-h-[725px] w-[50vw] max-w-[812px] object-contain object-bottom-left max-[767px]:w-[80vw]" />
        <img src={asset("/build-ui-bits/right-top-decor.png")} alt="" className="absolute top-[70px] -right-[4vw] h-full max-h-[434px] w-full max-w-[694px] object-contain object-top-right max-[767px]:hidden" />
        <img src={asset("/build-ui-bits/right-bottom-decor.png")} alt="" className="absolute right-0 bottom-10 h-full max-h-[684px] w-full max-w-[694px] object-contain object-bottom-right min-[1440px]:w-[36vw]" />
        <img src={asset("/build-ui-bits/carousel-bottom.png")} alt="" className="absolute bottom-0 h-[92px] w-full object-cover object-top" />
      </div>
      <img aria-hidden src={asset("/build-ui-bits/clouds-left.png")} alt="" className="pointer-events-none absolute bottom-1/3 left-0 z-[1] w-[50vw] max-w-[391px] animate-drift" />
      <img aria-hidden src={asset("/build-ui-bits/clouds-right.png")} alt="" className="pointer-events-none absolute right-0 bottom-1/3 z-[1] w-[50vw] max-w-[488px] animate-drift [animation-direction:alternate-reverse]" />
      <div className="relative z-10 flex flex-col pt-[100px] pb-40 min-[1000px]:pb-[278px]">
        <div className="mx-auto mt-[100px] max-w-[800px] px-6">
          <h2 className="mx-auto max-w-[20ch] text-center text-[28px] leading-[115%] text-white min-[768px]:text-[32px] min-[1000px]:text-h2">All the tools and systems <span className="text-white/60">your company needs</span></h2>
          <p className="mx-auto mt-5 max-w-[580px] text-center text-lead leading-[150%] font-book text-white/70">Give agents the context, tools, and approvals they need to keep company work moving.</p>
        </div>
        <div className="relative z-20 mx-auto mt-10 grid w-full max-w-[800px] gap-6 px-6 min-[768px]:grid-cols-2 md:gap-4 min-[1000px]:grid-cols-3 lg:gap-x-6">
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setTab(i)} className={cn("flex cursor-pointer items-center gap-4 text-left transition-colors", tab === i ? "text-white" : "text-white/40 hover:text-white/60")}>
              <span className="relative h-[45px] w-px shrink-0 overflow-hidden bg-white/25">{tab === i && <span key={tab} className="absolute top-0 left-0 w-px animate-[loader-v_6s_linear_both] bg-white" style={{ height: "100%" }} />}</span>
              <span className="text-[15px] leading-[140%] font-book tracking-[0.01em] md:text-lead">{t}</span>
            </button>
          ))}
        </div>
        <div className="relative z-0 mt-[50px] flex justify-center px-4">
          <div className="w-full max-w-[800px] rounded-[20px] bg-[rgba(232,231,230,0.32)] p-3">
            <div key={tab} className="flex h-[347px] animate-fade items-stretch overflow-hidden rounded-xl bg-surface-raised/95 text-left text-ink backdrop-blur-[45px] min-[1000px]:h-[447px]">{panels[tab]}</div>
          </div>
        </div>
      </div>
      <style>{`@keyframes loader-v{from{transform:translateY(-100%)}to{transform:translateY(0)}}`}</style>
    </section>
  );
}
