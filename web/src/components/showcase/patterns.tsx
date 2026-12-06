import { Badge, StatusDot } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import { Section } from "@/components/ui/section";
import { Stepper } from "./stepper";

const metrics = [
  { label: "Sign ups", value: "211", delta: "+34%", bars: [22, 30, 28, 40, 35, 44, 52, 48, 58, 61, 55, 70, 66, 74, 80, 77, 86, 94] },
  { label: "Daily active users", value: "9,262", delta: "+8%", bars: [50, 54, 48, 56, 60, 58, 62, 59, 64, 66, 63, 68, 70, 67, 72, 74, 71, 78] },
  { label: "Monthly active users", value: "44,264", delta: "+37%", bars: [18, 24, 26, 30, 36, 34, 42, 46, 50, 48, 56, 60, 64, 70, 68, 76, 84, 92] },
];
const perks = ["$40 in credits every month", "Unused credits roll over", "Top up when you need more", "Connect your preferred AI agent", "Company tools and managed services"];
const faqs = [
  { q: "What does Cofounder cost?", a: "$40 per month per company, including $40 in usage credits each month. Unused credits roll over." },
  { q: "Do I need my own AI agent subscription?", a: "Yes — your Claude, Codex, or other agent subscription is separate. Services draw from your credit balance." },
  { q: "Can agents take actions without me?", a: "Potentially dangerous actions require approval. You stay in control of what goes live." },
];

export function Patterns() {
  return (
    <Section id="patterns" eyebrow="05 — Patterns" title="Keep building the product." muted="Put Cofounder to work on the company.">
      <Stepper />

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {metrics.map((m) => (
          <Card key={m.label}>
            <span className="text-2xs text-ink-50">{m.label}</span>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[32px] leading-tight text-foreground">{m.value}</span>
              <span className="font-mono text-xs text-success">{m.delta}</span>
            </div>
            <div className="mt-3.5 flex h-12 items-end gap-[3px]" aria-hidden>
              {m.bars.map((b, i) => <i key={i} className={`flex-1 rounded-t-[2px] ${i === m.bars.length - 1 ? "bg-sky" : "bg-muted"}`} style={{ height: `${b}%` }} />)}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-14 grid items-start gap-4 md:grid-cols-2">
        <Card className="overflow-hidden p-0!">
          <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5 text-sm text-foreground"><StatusDot tone="sky" />Email Preview<Badge tone="success" className="ml-auto">Delivered</Badge></div>
          {[["To", "Sarah Chen · sarah@acme.com"], ["From", "Tanner Holloway"], ["Subject", "Thought you could use Cofounder for Acme"]].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[64px_1fr] border-b border-line px-3.5 py-2 text-sm"><span className="text-ink-50">{k}</span><span className={k === "Subject" ? "text-foreground" : ""}>{v}</span></div>
          ))}
          <div className="grid gap-2.5 p-3.5 text-sm text-ink-70">
            <p>Hey Sarah,</p>
            <p>I’ve been following how quickly your team at Acme has been shipping — going from a single product to a full suite in under a year is seriously impressive.</p>
            <div className="mt-1 grid grid-cols-3 gap-2 rounded-lg bg-sunken p-3 shadow-well">
              {[["Open rate", "4%"], ["Opened", "3"], ["Replied", "0"]].map(([k, v]) => <div key={k}><p className="text-micro text-ink-50">{k}</p><p className="font-pixel text-[18px] text-foreground">{v}</p></div>)}
            </div>
            <div><Button variant="light" size="sm">View details</Button></div>
          </div>
        </Card>

        <Card size="lg" className="mx-auto w-full max-w-[440px]">
          <span className="text-foreground">Cofounder</span>
          <div className="relative mt-3.5 mb-5 h-36 overflow-hidden rounded-lg bg-(image:--gradient-panel)">
            <div className="absolute inset-x-0 bottom-0 h-6 bg-grass" />
            <div className="absolute bottom-6 left-1/2 size-14 -translate-x-1/2 rounded-full bg-amber shadow-[0_0_0_6px_rgb(245_158_11/.35)]" />
          </div>
          <span className="text-sm text-ink-50">Per company</span>
          <div className="mt-2 mb-5 flex items-baseline gap-2.5">
            <span className="font-pixel text-pixel tracking-normal text-ink-50">$</span>
            <span className="font-pixel text-[44px] leading-none tracking-[.04em] text-foreground">40</span>
            <span className="text-sm text-ink-50">/ month</span>
          </div>
          <ul className="grid gap-2 text-[14px]">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-success" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="8" cy="8" r="6.5" /><path d="m5.2 8.2 1.9 1.9 3.7-3.9" /></svg>{p}
              </li>
            ))}
          </ul>
          <Button className="mt-6 w-full">Run a company</Button>
        </Card>
      </div>

      <div className="mt-14 max-w-[760px]"><Accordion items={faqs} /></div>

      <div className="mt-18 rounded-2xl bg-(image:--gradient-cta) px-6 py-16 text-center text-white shadow-card-lg">
        <h3 className="text-h3 text-white">Put your agents to work.</h3>
        <p className="mt-2 mb-6 text-white/85">Bring your company context and start with one concrete task.</p>
        <a href="#" className={buttonClass("light")}>Start in Cofounder</a>
      </div>
    </Section>
  );
}
