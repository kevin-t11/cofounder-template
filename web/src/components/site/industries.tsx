"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const rows = ["QWEAISDRPLATFORMTIA", "RAIVOICEAGENTBVCXZQ", "YOUTUBECHANNELOPLKJ", "WERTVIBECODINGIDETY", "AINEWSLETTERFIRMBNM", "GRECRUITINGFIRMBNMK", "HCONTENTWRITERPOIUY", "JCONSULTINGBVCXZZLQ", "KSUPPORTAGENTMNBVCX", "LRUYADGROWTHAGENCYZ"];
/** [row, firstCol, lastCol] for each industry phrase in the grid */
const words: [number, number, number][] = [[1, 1, 12], [4, 0, 15], [7, 1, 10], [0, 3, 15], [2, 0, 13], [8, 1, 12], [3, 4, 16], [5, 1, 14], [9, 4, 17], [6, 1, 13]];
const sets = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 2, 5]];
const CELL = 46, ROW = 46;

export function Industries() {
  const [set, setSet] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSet((x) => (x + 1) % sets.length), 3200);
    return () => clearInterval(id);
  }, []);
  const active = sets[set].map((i) => words[i]);
  const isLit = (r: number, c: number) => active.some(([wr, f, t]) => wr === r && c >= f && c <= t);

  return (
    <section className="w-full bg-surface pt-24 pb-[131px]">
      <div className="mx-auto flex max-w-site flex-col items-center px-6 text-center">
        <h3 className="text-[32px] leading-[115%] tracking-[0.32px] text-ink">Build across industries</h3>
        <p className="mt-3 max-w-[460px] text-body font-book text-ink-muted">From software products to service platforms and marketplaces Cofounder helps you turn ideas into working companies.</p>
        <div className="mt-[60px] max-w-full overflow-x-auto">
          <div className="relative w-fit select-none" role="img" aria-label="Word search of industries: platform, voice agent, YouTube channel, vibe coding IDE, AI newsletter firm, recruiting firm, content writer, consulting, support agent, ad growth agency">
            <svg key={set} className="pointer-events-none absolute inset-0 overflow-visible" width={19 * CELL} height={10 * ROW} fill="none" aria-hidden>
              {active.map(([r, f, t], i) => (
                <rect key={i} x={f * CELL - 4} y={r * ROW + 5} width={(t - f + 1) * CELL + 8} height={ROW - 10} rx={(ROW - 10) / 2} stroke="#29BCFF" strokeWidth="1.5" pathLength={1} strokeDasharray="1" strokeDashoffset="1" style={{ animation: `ws-draw 1.02s cubic-bezier(.45,.05,.25,1) ${i * 0.25}s forwards`, filter: "drop-shadow(0 1px 1px rgb(41 188 255 / .25))" }} />
              ))}
            </svg>
            {rows.map((r, ri) => (
              <div key={ri} className="flex">
                {[...r].map((ch, ci) => (
                  <span key={ci} className={cn("grid place-items-center font-pixel text-[18px] leading-none tracking-normal transition-colors duration-500 min-[768px]:text-pixel", isLit(ri, ci) ? "text-ink-strongest" : "text-ink-faint")} style={{ width: CELL, height: ROW }}>{ch}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{"@keyframes ws-draw{to{stroke-dashoffset:0}}"}</style>
    </section>
  );
}
