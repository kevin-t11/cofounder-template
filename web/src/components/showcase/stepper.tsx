"use client";
import { useState } from "react";
import { Badge, StatusDot } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

const steps = [
  ["1.1", "Business positioning", "Who it’s for, the problem, and why now — written from your product context."],
  ["1.2", "Brand identity", "Name, logo, palette and voice that stay aligned to one company story."],
  ["1.3", "Marketing website", "A launch-ready site generated and deployed from the brand spec."],
  ["1.4", "Launch content", "Posts, emails and announcements queued for go-to-market."],
];

export function Stepper() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      <div>
        <Badge mono>1.0 — Launch</Badge>
        <h3 className="mt-3.5 mb-2.5 text-h3">Cofounder launches a company with you</h3>
        <p className="mb-5 text-ink-70">Numbered mono index, ink-40 inactive rows, orange active marker.</p>
        <div role="tablist" className="grid border-t border-line">
          {steps.map(([n, t], i) => (
            <button key={n} role="tab" aria-selected={active === i} onClick={() => setActive(i)} className={cn("flex cursor-pointer items-baseline gap-3.5 border-b border-line py-3.5 text-left transition-colors duration-200", active === i ? "text-foreground" : "text-ink-40 hover:text-ink-70")}>
              <span className={cn("font-mono text-xs", active === i && "text-orange")}>{n}</span>{t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid min-h-[300px] content-end gap-2 rounded-xl bg-(image:--gradient-panel) p-5 shadow-card">
        <div key={active} className="flex w-fit animate-rise items-center gap-2 rounded-md bg-[rgb(40_70_60/.55)] px-3 py-2 text-2xs text-white/70 backdrop-blur-md">
          <StatusDot tone="lime" /> Task Completed <b className="text-xs font-medium text-white">{steps[active][1]}</b>
        </div>
        <p key={`p${active}`} className="max-w-[340px] animate-rise text-[14px] text-white">{steps[active][2]}</p>
      </div>
    </div>
  );
}
