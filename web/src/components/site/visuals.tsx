"use client";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

const icon = (n: string) => asset(`/homepage/product-ui-1/icon-${n}.png`);

export function TaskCard({ title, sub, img, dim, className }: { title: string; sub: string; img: string; dim?: boolean; className?: string }) {
  return (
    <div className={cn("flex h-10 w-full items-center justify-between rounded-lg bg-elevated py-1.5 pr-2 pl-1.5 shadow-float transition-opacity", dim && "opacity-45", className)}>
      <div className="flex h-full items-center gap-[6.7px]">
        <img src={img} alt="" className="size-[27px] rounded-[4px]" />
        <div className="flex flex-col gap-1">
          <span className="text-[10px] leading-none font-[430] tracking-[0.1px] whitespace-nowrap text-ink-muted">{title}</span>
          <span className="text-[8px] leading-[9.4px] tracking-[0.08px] whitespace-nowrap text-ink-ui-faint">{sub}</span>
        </div>
      </div>
      <span className="mini-btn grid h-4 w-[15px] place-items-center rounded-xs text-[8px] text-ink-ui-muted">→</span>
    </div>
  );
}

export function StageBoard({ columns, cards, links = [], className, frame }: {
  frame?: boolean;
  columns: { label: string; count: string; dim?: number }[];
  cards: { col: number; top: number; title: string; sub: string; icon: string; dim?: boolean }[];
  links?: [number, number, number, number][];
  className?: string;
}) {
  return (
    <div className={cn("relative h-[400px] w-[707px] shrink-0 overflow-hidden", frame && "rounded-xl", className)}>
      <div className="absolute top-[-25px] left-0 flex h-[473px] w-[707px] gap-[5px] bg-surface-darker">
        {columns.map((c, i) => <div key={i} className="flex-1 overflow-hidden rounded-sm bg-surface-sunken" style={{ opacity: c.dim ?? 1 }}><img src={asset("/homepage/product-ui-1/col-bg.png")} alt="" className="h-full w-full object-cover dark:opacity-10" /></div>)}
      </div>
      <div className="absolute top-[9px] left-0 flex w-full gap-x-[5px]">
        {columns.map((c) => (
          <div key={c.label} className="flex min-w-[232px] flex-1 items-center justify-between px-[11px] py-[3px]" style={{ opacity: c.dim ?? 1 }}>
            <span className="stage-pill rounded-full px-2 py-[2.5px] font-mono text-[9px] text-ink-faint">{c.label}</span>
            <span className="font-mono text-[8px] font-medium text-ink-ui-subtle">{c.count}</span>
          </div>
        ))}
      </div>
      <svg className="pointer-events-none absolute inset-0" width="707" height="400" fill="none" aria-hidden>
        {links.map(([x1, y1, x2, y2], i) => (
          <g key={i}>
            <path d={`M${x1} ${y1} H${(x1 + x2) / 2} V${y2} H${x2}`} stroke="#29BCFF" strokeWidth="0.8" strokeDasharray="2 2" />
            <circle cx={x1} cy={y1} r="2" className="fill-surface" stroke="#29BCFF" strokeWidth="0.7" />
          </g>
        ))}
      </svg>
      {cards.map((c) => (
        <div key={c.title} className="absolute w-[232px] px-5 py-1.5 transition-[top] duration-500" style={{ left: c.col * 237, top: c.top }}>
          <TaskCard title={c.title} sub={c.sub} img={icon(c.icon)} dim={c.dim} />
        </div>
      ))}
      {frame && <div className="pointer-events-none absolute inset-0 z-10 rounded-xl shadow-[inset_0_0_0_1px_var(--color-line),inset_0_0_0_4px_rgb(255_255_255/.5)] dark:shadow-[inset_0_0_0_1px_var(--color-line)]" />}
    </div>
  );
}

export function LaunchBoard() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 4), 2200);
    return () => clearInterval(id);
  }, []);
  const ys = [148, 200, 252];
  const links: [number, number, number, number][] = step === 0 ? [] : [[212, 200, 257, ys[Math.min(step, 3) - 1]]];
  if (step === 3) links.push([449, 252, 494, 183]);
  return (
    <StageBoard
      frame
      columns={[{ label: "Idea stage", count: "1/1" }, { label: "Initial stage", count: `${Math.max(0, step - 1)}/3` }, { label: "Identity stage", count: step === 3 ? "1/4" : "0/4" }]}
      links={links}
      cards={[
        { col: 0, top: 174, title: "Initial Idea", sub: "User task", icon: "idea-new" },
        { col: 1, top: 122, title: "Pick a Company Name", sub: "User task", icon: "company-name", dim: step !== 1 },
        { col: 1, top: 174, title: "Connect Product Context", sub: "Agent task", icon: "codebase", dim: step !== 2 },
        { col: 1, top: 226, title: "Incorporate LLC", sub: "Agent requires approval", icon: "llc", dim: step !== 3 },
        { col: 2, top: 53, title: "Setup Social Presence", sub: "Agent task", icon: "social-presence", dim: true },
        { col: 2, top: 105, title: "Buy Domain", sub: "User task", icon: "buy-domain", dim: true },
        { col: 2, top: 157, title: "Logo & Brand Spec", sub: "Agent task", icon: "brand-spec", dim: step !== 3 },
        { col: 2, top: 343, title: "Open Bank Account", sub: "Agent requires approval", icon: "bank", dim: true },
      ]}
    />
  );
}

const Row = ({ k, name, mail }: { k: string; name: string; mail: string }) => (
  <div className="flex items-center gap-4 text-[10px] min-[768px]:gap-[34px]">
    <span className="w-[46px] shrink-0 font-medium text-ink-ui-muted">{k}</span>
    <div className="flex min-w-0 items-center gap-[9px]"><span className="font-medium text-nowrap text-ink-ui-strong">{name}</span><span className="truncate text-ink-ui/90">{mail}</span></div>
  </div>
);

export function GrowVisual() {
  return (
    <div className="relative min-h-[386px] w-[310px] shrink-0 min-[768px]:w-[624px]">
      <div className="absolute top-1/2 left-0 flex h-[330px] w-[300px] -translate-y-1/2 flex-col gap-6 overflow-hidden rounded-xl bg-surface px-6 py-[18px] shadow-card min-[768px]:w-[427px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid rounded-[4px] bg-white p-1.5"><img src={asset("/homepage/email-app-icon.svg")} alt="" className="size-3" /></span>
            <span className="pt-0.5 text-[10.6px] font-medium text-ink-ui">Email Preview</span>
          </div>
          <span className="text-[10px] text-ink-ui-faint">‹ ›</span>
        </div>
        <div className="flex flex-col gap-3">
          <Row k="To" name="Sarah Chen" mail="sarah@acme.com" /><div className="h-px bg-ink-ui-tint" />
          <Row k="From" name="Tanner Holloway" mail="tanner.holloway@ridgepoint.io" /><div className="h-px bg-ink-ui-tint" />
          <div className="flex items-center gap-4 text-[10px] min-[768px]:gap-[34px]"><span className="w-[46px] shrink-0 font-medium text-ink-ui-muted">Subject</span><span className="font-medium text-ink-ui-strong">Thought you could use Cofounder for Acme</span></div>
        </div>
        <div className="flex flex-col gap-3 text-[9.5px] leading-[15px] text-ink-ui-muted">
          <p>Hey Sarah,</p>
          <p>I’ve been following how quickly your team at Acme has been shipping, going from a single product to a full suite in under a year is seriously impressive.</p>
          <p>At Ridgepoint, we’re building SignalLayer, a platform that helps teams unify and act on real-time customer and product data across their stack.</p>
        </div>
      </div>
      <div className="absolute top-1/2 right-0 hidden h-[386px] w-[270px] -translate-y-1/2 flex-col rounded-xl bg-surface shadow-report min-[768px]:flex">
        <div className="flex items-center justify-between py-2 pr-2 pl-3 text-[10px] font-medium text-ink-ui">Email Campaign Report<span className="text-ink-ui-faint">✕</span></div>
        <div className="mx-1.5 mb-1.5 flex flex-1 flex-col rounded-[10px] bg-surface-raised p-5 shadow-float">
          <span className="text-[10px] text-ink-ui-muted">Open Rate</span>
          <div className="mt-1.5 flex items-center gap-2"><span className="text-[30px] leading-none text-ink-ui-strong">25%</span><span className="rounded-[3px] bg-success/15 px-1 py-0.5 text-[8px] font-medium text-success-ink">↑ 12%</span></div>
          <div className="mt-3 h-[22px] overflow-hidden rounded-[3px] bg-surface-darker/60"><div className="h-full w-[54%] rounded-[3px] bg-[#9ee28a] shadow-[inset_0_-1px_0_rgb(0_0_0/.08)]" /></div>
          <div className="mt-2 flex gap-3 text-[8px] text-ink-ui-muted"><span><i className="mr-1 inline-block size-1.5 rounded-full bg-[#9ee28a]" />Opened 20</span><span><i className="mr-1 inline-block size-1.5 rounded-full bg-neutral" />Unopened 17</span></div>
          <div className="mt-4 grid gap-[11px] text-[9.5px] text-ink-ui-muted">
            {[["Audience", "-"], ["Sent", "31"], ["Delivered", "31"]].map(([k, v]) => <div key={k} className="flex justify-between"><span>{k}</span><span className="text-ink-ui-strong">{v}</span></div>)}
            <div className="flex justify-between"><span>Bounced</span><span className="flex gap-1.5"><span className="rounded-[3px] bg-red/12 px-1 text-[8px] text-red">↓ 4%</span><span className="text-ink-ui-strong">1</span></span></div>
            <div className="flex justify-between"><span>Replied</span><span className="flex gap-1.5"><span className="rounded-[3px] bg-success/15 px-1 text-[8px] text-success-ink">↑ 2%</span><span className="text-ink-ui-strong">2</span></span></div>
          </div>
          <button className="mt-auto rounded-md bg-surface-raised px-3 py-2 text-[10px] font-medium text-ink-ui shadow-[0_1px_1px_rgb(0_0_0/.24),inset_0_2px_0_#fff,0_0_0_1px_var(--color-surface-darker)] dark:shadow-btn-light">View details</button>
        </div>
      </div>
    </div>
  );
}

const meter = (filled: number) => Array.from({ length: 36 }, (_, i) => (i < filled ? (i < 14 ? "bg-success" : i < 26 ? "bg-amber" : "bg-orange") : "bg-surface-darker"));

const users = [["Sarah Chen", "San Francisco, CA", "SC"], ["Jordan Brown", "Denver, CO", "JB"], ["Maya Kim", "Seattle, WA", "MK"], ["Lucas Anderson", "Nashville, TN", "LA"], ["Noah Garcia", "Austin, TX", "NG"]];

export function OperateVisual() {
  const metrics = [["Sign ups", "234", "+34%", 36], ["Daily active users", "10.291", "+8%", 36], ["Monthly active users", "49.182", "+37%", 36]] as const;
  const series = [["#7ad35f", "M0 70 L40 60 L80 45 L120 45 L160 30 L200 30 L240 38 L280 32"], ["#20b2a0", "M0 80 L40 72 L80 62 L120 62 L160 52 L200 58 L240 52 L280 44"], ["#3b82f6", "M0 88 L60 86 L120 84 L180 84 L280 84"]];
  return (
    <div className="relative min-h-[430px] w-[620px] shrink-0 max-[767px]:w-[360px]">
      <div className="absolute top-[52px] left-[52px] w-[514px] rounded-xl bg-surface-raised p-3 shadow-report max-[767px]:left-0 max-[767px]:w-[340px]">
        <div className="grid grid-cols-3 gap-4 px-1">
          {metrics.map(([k, v, d, f]) => (
            <div key={k}>
              <p className="text-[8px] text-ink-ui-muted">{k}</p>
              <p className="mt-1 font-pixel text-[18px] leading-none text-ink-ui-strong">{v}</p>
              <div className="mt-2 flex gap-[1px]">{meter(f).map((c, i) => <i key={i} className={cn("h-[6px] w-[3px] rounded-[0.5px]", c)} />)}</div>
              <p className="mt-1.5 text-[7px] text-ink-ui-muted">⊘ {d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 px-1 text-[9px] font-medium text-ink-ui">Time Series</p>
        <svg viewBox="0 0 300 110" className="mt-1 h-[110px] w-full" fill="none" aria-hidden>
          {[0, 1, 2, 3].map((i) => <line key={i} x1="20" x2="300" y1={10 + i * 22} y2={10 + i * 22} stroke="currentColor" className="text-ink-ui-tint" strokeWidth="0.6" />)}
          {["400k", "300k", "200k", "100k"].map((l, i) => <text key={l} x="0" y={13 + i * 22} className="fill-ink-ui-faint text-[6px]">{l}</text>)}
          {series.map(([c, d]) => <path key={c} d={d} transform="translate(20 0)" stroke={c} strokeWidth="1.2" />)}
          {["0 ns", "0.50 s", "1.00 s", "1.50 s", "2.00 s", "2.50 s", "3.00 s"].map((t, i) => <g key={t}><path d={`M${22 + i * 44} 96 v4 M${18 + i * 44} 100 h8`} stroke="currentColor" className="text-ink-ui-muted" strokeWidth="0.8" /><text x={14 + i * 44} y="108" className="fill-ink-ui-faint text-[5px]">{t}</text></g>)}
        </svg>
        <div className="flex gap-3 px-1 text-[7px] text-ink-ui-muted">{["Week 1", "Week 2", "Week 3"].map((w, i) => <span key={w}><i className="mr-1 inline-block size-1.5 rounded-full" style={{ background: series[i][0] }} />{w}</span>)}</div>
      </div>
      <div className="absolute top-[166px] -right-[40px] flex h-[268px] w-[262px] flex-col overflow-hidden rounded-xl bg-surface-raised shadow-report max-[767px]:hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 text-[9px] font-medium text-ink-ui"><span className="size-1.5 rounded-full bg-[#7ad35f]" />Live users</div>
        <div className="relative mx-1.5 flex-1 overflow-hidden rounded-lg bg-elevated shadow-float">
          {users.map(([n, c, ini], i) => (
            <div key={n} className="flex animate-rise items-center gap-2 border-b border-line px-2.5 py-[4px]" style={{ animationDelay: `${i * 120}ms`, opacity: i === users.length - 1 ? 0.35 : 1 }}>
              <span className="grid size-5 place-items-center rounded-full bg-surface text-[6.5px] text-ink-ui-muted shadow-[inset_0_0_0_0.6px_var(--color-line)]">{ini}</span>
              <div className="flex-1"><p className="text-[8.5px] font-medium text-ink-ui-strong">{n}</p><p className="text-[7px] text-ink-ui-muted">{c}</p></div>
              <span className="rounded-[3px] bg-sky-pale px-1 py-[3px] text-[6.5px] text-sky-deep">✓ Signed up</span>
            </div>
          ))}
        </div>
        <p className="py-2 text-center text-[7px] text-ink-ui-muted"><b className="font-semibold text-ink-ui">2,856</b> people signed up this week</p>
      </div>
    </div>
  );
}
