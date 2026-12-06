import { chromium } from "/Users/kevin/Depot/brainrot/cofounder-design-system/node_modules/playwright/index.mjs";
import { readdirSync, readFileSync } from "node:fs";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2900, height: 930 } });
for (const f of readdirSync("/tmp/cmp").filter(f => f.endsWith("-real.png"))) {
  const s = f.replace("-real.png", "");
  const img = (n) => `data:image/png;base64,${readFileSync(`/tmp/cmp/${n}`).toString("base64")}`;
  await p.setContent(`<body style="margin:0;display:flex;gap:20px;background:#f00;font:14px sans-serif"><div><b>REAL</b><br><img src="${img(f)}"></div><div><b>MINE</b><br><img src="${img(s + "-mine.png")}"></div></body>`);
  await p.screenshot({ path: `/tmp/cmp/sbs-${s}.png` });
}
await b.close();
