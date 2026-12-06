import { chromium } from "/Users/kevin/Depot/brainrot/cofounder-design-system/node_modules/playwright/index.mjs";
import { writeFileSync } from "node:fs";
const anchors = ["Cofounder lets you run an entire company with AI", "are running on Cofounder", "Cofounder is an agent orchestration platform", "Agentic departments", "Put your agents to work.", "What Cofounder does", "1.0 — Launch", "2.0 — Grow", "3.0 — Operate", "Learn how to start a company", "Read this chapter (I)", "Download full guide", "All the tools and systems", "Build across industries", "Run an entire company"];
const W = 1440, H = 900;
const b = await chromium.launch();
async function load(url) {
  const ctx = await b.newContext({ viewport: { width: W, height: H } });
  await ctx.addInitScript(() => { try { localStorage.theme = "light"; } catch {} });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
  await p.waitForTimeout(800);
  return p;
}
const real = await load("https://cofounder.co"), mine = await load("http://localhost:3000");
const find = (p, t) => p.evaluate((t) => {
  const el = [...document.querySelectorAll("body *")].filter(e => !e.closest("[role=dialog]")).find(e => e.textContent.trim().startsWith(t) && [...e.children].every(c => !c.textContent.trim().startsWith(t)) && e.getBoundingClientRect().width > 0);
  if (!el) return null; const r = el.getBoundingClientRect(); const c = getComputedStyle(el);
  return { y: Math.round(r.top + scrollY), x: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), fs: c.fontSize, lh: c.lineHeight, fw: c.fontWeight, color: c.color, tag: el.tagName };
}, t);
const rows = [];
for (const a of anchors) {
  const [r, m] = [await find(real, a), await find(mine, a)];
  rows.push({ a, r, m });
  if (!r || !m) continue;
  const top = Math.max(0, r.y - 150), topM = Math.max(0, m.y - 150);
  await real.evaluate(y => scrollTo(0, y), top); await mine.evaluate(y => scrollTo(0, y), topM);
  await real.waitForTimeout(900); await mine.waitForTimeout(900);
  const slug = a.replace(/[^a-z0-9]+/gi, "-").slice(0, 30);
  await real.screenshot({ path: `/tmp/cmp/${slug}-real.png` }); await mine.screenshot({ path: `/tmp/cmp/${slug}-mine.png` });
}
let prevR, prevM;
console.log("anchor".padEnd(48), "realY  mineY  Δgap   real(x,w,h,fs/lh,fw)            mine(x,w,h,fs/lh,fw)");
for (const { a, r, m } of rows) {
  if (!r || !m) { console.log(a.padEnd(48), "MISSING", !r ? "real" : "mine"); continue; }
  const gap = prevR != null ? (m.y - prevM) - (r.y - prevR) : 0; prevR = r.y; prevM = m.y;
  console.log(a.slice(0, 47).padEnd(48), String(r.y).padEnd(6), String(m.y).padEnd(6), String(gap).padEnd(6), `${r.x},${r.w},${r.h},${r.fs}/${r.lh},${r.fw}`.padEnd(32), `${m.x},${m.w},${m.h},${m.fs}/${m.lh},${m.fw}`, r.color === m.color ? "" : `color ${r.color} vs ${m.color}`);
}
console.log("doc height", await real.evaluate(() => document.documentElement.scrollHeight), await mine.evaluate(() => document.documentElement.scrollHeight));
await b.close();
