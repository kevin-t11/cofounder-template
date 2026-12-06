"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow, TwoTone, h2Class } from "./heading";
import { GrowVisual, LaunchBoard, OperateVisual, StageBoard } from "./visuals";

type Item = { n: string; title: string; lead: string; how: string; ask: string; icon: string };
type Feature = { id: string; eyebrow: string; lead: string; rest: string; body: string; items: Item[]; visual: React.ReactNode; flip?: boolean };

const features: Feature[] = [
  {
    id: "build", eyebrow: "1.0 — Launch", lead: "Cofounder launches a company", rest: "with you", visual: <LaunchBoard />,
    body: "Give Cofounder the product you built. It turns that context into the positioning, brand, website, and launch materials you need to go to market. Everything Cofounder creates stays aligned to the same company story.",
    items: [
      { n: "1.1", title: "Business positioning", icon: "idea-new", lead: "Turn what your product does into a sharp story for the people most likely to buy it.", how: "Cofounder studies your product, market, and early customer signals together. It turns that context into a clear point of view you can carry into your website, launch, sales conversations, and product decisions.", ask: "Help me position this for technical leaders at growing B2B companies." },
      { n: "1.2", title: "Brand identity", icon: "brand-spec", lead: "Name, logo, palette and voice that feel like one company from day one.", how: "Cofounder drafts brand directions from your positioning, then turns the one you pick into a reusable spec every agent follows.", ask: "Give me three brand directions that feel calm, technical and trustworthy." },
      { n: "1.3", title: "Marketing website", icon: "codebase", lead: "A launch-ready site, written and deployed from your brand spec.", how: "Cofounder writes the copy, builds the pages, connects your domain and keeps the site in sync as your story evolves.", ask: "Build a landing page with pricing, FAQ and a waitlist." },
      { n: "1.4", title: "Launch content", icon: "social-presence", lead: "Posts, emails and announcements queued for go-to-market.", how: "Cofounder prepares launch assets across channels and asks for approval before anything is published.", ask: "Plan a two-week launch across X, LinkedIn and email." },
    ],
  },
  {
    id: "sell", eyebrow: "2.0 — Grow", lead: "Cofounder finds the right customers", rest: "and gives them a reason to care", visual: <GrowVisual />, flip: true,
    body: "Cofounder researches the market, finds promising prospects, and runs coordinated growth work with your company context built in. Research, outreach, and marketing stay coordinated in Cofounder.",
    items: [
      { n: "2.1", title: "Customer research", icon: "idea-new", lead: "Understand who feels the problem most, and what they use today.", how: "Cofounder interviews your context, scans the market and summarizes the segments worth going after first.", ask: "Who are the first 50 companies that would pay for this?" },
      { n: "2.2", title: "Prospect discovery", icon: "company-name", lead: "Find the people and companies that match your ICP.", how: "Agents build lists from public signals like hiring, funding and tech stack, then enrich every contact.", ask: "Find heads of RevOps at Series A SaaS companies in NYC." },
      { n: "2.3", title: "Email outreach", icon: "social-presence", lead: "Personalized sequences you approve before they send.", how: "Cofounder writes multi-step outreach grounded in each prospect’s context and waits for your sign-off.", ask: "Write a 3-step sequence for the RevOps list." },
      { n: "2.4", title: "Marketing and Newsletters", icon: "brand-spec", lead: "Keep your audience warm with consistent content.", how: "Cofounder plans and drafts newsletters and posts, then reports on what resonates.", ask: "Draft this month’s product newsletter." },
    ],
  },
  {
    id: "scale", eyebrow: "3.0 — Operate", lead: "Cofounder keeps the business moving", rest: "after launch", visual: <OperateVisual />,
    body: "Bring formation, analytics, support, and recurring company work into Cofounder without giving up control. The same Cofounder context keeps every part of the business moving together.",
    items: [
      { n: "3.1", title: "LLC incorporation", icon: "llc", lead: "Incorporate through Ramp with AI-guided setup.", how: "Cofounder prepares your filing and you review every attestation before anything is submitted.", ask: "Incorporate a Delaware LLC for Acme Robotics." },
      { n: "3.2", title: "Product analytics", icon: "codebase", lead: "Know what users do, without building dashboards.", how: "Cofounder instruments your product and surfaces the metrics that matter each week.", ask: "What changed in activation this week?" },
      { n: "3.3", title: "Customer support", icon: "social-presence", lead: "Answer customers fast, escalate what needs you.", how: "Support agents draft replies from your docs and product context, flagging anything sensitive.", ask: "Set up a support inbox and triage rules." },
      { n: "3.4", title: "Recurring workflows", icon: "bank", lead: "Schedules for the work that never stops.", how: "Turn any task into a recurring workflow with approvals, from bookkeeping to investor updates.", ask: "Send me a Monday metrics digest every week." },
    ],
  },
];

function Sheet({ item, onClose }: { item: Item; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[300]">
      <div className="absolute inset-0 animate-fade bg-surface/40 backdrop-blur-[6px]" onClick={onClose} />
      <section role="dialog" aria-modal aria-labelledby="sheet-title" className="absolute right-0 bottom-0 flex max-h-[90dvh] w-full animate-sheet flex-col overflow-hidden rounded-t-[20px] bg-[var(--sheet-bg)] shadow-[-28px_0_90px_rgba(12,14,18,0.18),0_20px_60px_rgba(12,14,18,0.14),0_0_0_1px_var(--color-line),inset_0_1px_0_rgb(255_255_255/.6)] backdrop-blur-[38px] backdrop-saturate-[1.45] min-[768px]:top-4 min-[768px]:right-3 min-[768px]:bottom-4 min-[768px]:max-h-none min-[768px]:w-[min(620px,calc(100vw-40px))] min-[768px]:rounded-2xl">
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 z-20 grid size-10 place-items-center rounded-[11px] border border-white/60 bg-white/45 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_18px_rgba(20,22,26,0.09),0_0_0_1px_var(--color-line)] backdrop-blur-lg transition-[background-color,transform] hover:-translate-y-px hover:bg-white/70 dark:border-white/10 dark:bg-white/10 min-[768px]:right-5">✕</button>
        <div className="overflow-y-auto px-6 pt-7 pb-8 min-[768px]:px-8 min-[768px]:pb-10">
          <p className="font-mono text-2xs tracking-[0.08em] text-ink-faint">{item.n}</p>
          <h3 id="sheet-title" className="mt-3 max-w-[14ch] text-[34px] leading-[106%] tracking-[-0.025em] text-ink min-[768px]:text-[48px]">{item.title}</h3>
          <p className="mt-5 max-w-[500px] text-[15px] leading-[140%] font-book tracking-body text-ink-muted min-[768px]:text-[17px]">{item.lead}</p>
          <div className="relative -mx-6 mt-9 h-[400px] overflow-hidden border-t border-line min-[768px]:-mx-8 min-[768px]:mt-10">
            <div className="absolute left-1/2 -translate-x-1/2">
              <StageBoard
                columns={[{ label: "Company context", count: "1/1", dim: 0.65 }, { label: "Launch stage", count: "1/4" }, { label: "Next stage", count: "0/3", dim: 0.55 }]}
                links={[[212, 200, 257, 200]]}
                cards={[
                  { col: 0, top: 174, title: "Company context", sub: "Cofounder memory", icon: "codebase", dim: true },
                  { col: 1, top: 174, title: item.title, sub: "Selected capability", icon: item.icon },
                  { col: 2, top: 70, title: "Brand identity", sub: "Upcoming capability", icon: "brand-spec", dim: true },
                  { col: 2, top: 174, title: "Marketing website", sub: "Upcoming capability", icon: "codebase", dim: true },
                  { col: 2, top: 278, title: "Launch content", sub: "Upcoming capability", icon: "social-presence", dim: true },
                ]}
              />
            </div>
          </div>
          <p className="mt-10 font-mono text-2xs uppercase tracking-[0.08em] text-ink-faint">How it works</p>
          <p className="mt-3 text-[15px] leading-[150%] font-book text-ink-muted">{item.how}</p>
          <div className="mt-8 rounded-xl bg-surface-raised/80 p-4 shadow-float">
            <p className="font-mono text-2xs uppercase tracking-[0.08em] text-ink-faint">Try asking</p>
            <p className="mt-2 text-[15px] text-ink">“{item.ask}”</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Features() {
  const [open, setOpen] = useState<Item | null>(null);
  return (
    <section className="w-full scroll-mt-20 overflow-x-clip bg-surface py-[88px] min-[768px]:py-28">
      <div className="mx-auto max-w-site px-6">
        <div className="max-w-[760px]">
          <p className="font-mono text-xs leading-[150%] font-normal uppercase tracking-eyebrow text-ink-faint">What Cofounder does</p>
          <TwoTone lead="Keep building the product." rest="Put Cofounder to work on the company." className={cn(h2Class, "mt-4 max-w-[19ch]")} />
          <p className="mt-6 max-w-[560px] text-body font-book text-ink-muted">Start with the outcome you need. Cofounder brings the right company context and capabilities together, then keeps you in control of what goes live.</p>
        </div>
        <div className="mt-[72px]">
          {features.map((f) => (
            <article key={f.id} id={f.id} className={cn("grid min-w-0 scroll-mt-20 gap-12 py-[72px] min-[1000px]:items-center min-[1000px]:gap-[78px] min-[1000px]:py-24", f.flip ? "min-[1000px]:grid-cols-[minmax(0,1fr)_340px]" : "min-[1000px]:grid-cols-[340px_minmax(0,1fr)]")}>
              <div className={cn(f.flip && "min-[1000px]:order-2")}>
                <Eyebrow>{f.eyebrow}</Eyebrow>
                <TwoTone as="h3" lead={f.lead} rest={f.rest} className="mt-4 text-[30px] leading-[112%] tracking-[0.32px] min-[768px]:text-h3" />
                <p className="mt-5 text-body font-book text-ink-muted">{f.body}</p>
                <div className="mt-8 grid gap-2">
                  {f.items.map((it) => (
                    <button key={it.n} onClick={() => setOpen(it)} className="group row-card flex w-full cursor-pointer items-center gap-3 rounded-card px-4 py-3 text-left transition-[background-color,border-color,transform] duration-200 hover:-translate-y-px">
                      <span className="font-mono text-micro text-ink-faint">{it.n}</span>
                      <span className="flex-1 text-[14px] font-medium text-ink">{it.title}</span>
                      <svg viewBox="0 0 16 16" className="size-4 text-ink-faint transition-transform group-hover:rotate-90" fill="none" aria-hidden><path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeLinecap="round" /></svg>
                    </button>
                  ))}
                </div>
              </div>
              <div className={cn("flex min-h-[430px] min-w-0 items-center justify-center overflow-hidden min-[1000px]:overflow-visible", f.flip && "min-[1000px]:order-1")}>
                <div className="max-[767px]:origin-center max-[767px]:scale-[.6]">{f.visual}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open && <Sheet item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
