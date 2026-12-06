import { buttonClass } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";
import { TwoTone, h2Class } from "./heading";

const books = [
  { n: 1, roman: "I", title: "How To Start", img: "/books-covers/UI%2004/Frame%202147239727test-img-2.png" },
  { n: 2, roman: "II", title: "How To Build", img: "/books-covers/UI%2004/Frame%202147239728.png" },
  { n: 3, roman: "III", title: "How To Sell", img: "/books-covers/UI%2004/Frame%202147239727test-img.png" },
  { n: 4, roman: "IV", title: "How To Scale", img: "/books-covers/UI%2004/Frame%202147239727.png" },
];

function Book({ b }: { b: (typeof books)[number] }) {
  return (
    <a href="#" className="group flex flex-col items-center">
      <div className="relative isolate">
        <div className="transition-transform duration-300 ease-out-quint group-hover:-translate-y-1.5">
        <div className="relative h-[385px] w-[290px] rounded-[4px_12px_12px_4px] bg-[#fafaf7] shadow-[inset_0_2px_1px_#fff,0_0_0_0.93px_rgb(0_0_0/.08),0_4px_8px_rgb(0_0_0/.03),0_9px_8px_rgb(0_0_0/.02)] dark:bg-surface-raised dark:shadow-card-lg">
          <span className="absolute inset-y-0 left-3 w-px bg-line" />
          <div className="px-5 pt-8 pl-7">
            <h3 className="text-h4 font-[440] text-ink-strong">Chapter {b.n}<br />{b.title}</h3>
            <div className="mt-6 h-px bg-line" />
            <p className="mt-4 font-mono text-[7px] text-ink-faint">Chapter {b.roman}</p>
            <img src={asset(b.img)} alt="" className="mt-3 h-[192px] w-full rounded-md object-cover" />
            <div className="mt-4 flex justify-between font-mono text-[6px] text-ink-faint"><span>by Cofounder</span><span>2026</span></div>
          </div>
        </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute -inset-x-[10px] -top-[10px] -bottom-[14px] -z-10 rounded-[18px] bg-surface-darker/25 shadow-[inset_0_0_0_1px_rgb(255_255_255/.8),0_0_0_1px_var(--color-line)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/.05),0_0_0_1px_var(--color-line)]" />
        <div aria-hidden className="absolute -inset-x-[10px] -bottom-[14px] h-[112px] rounded-b-[18px] bg-surface/35 shadow-[inset_0_1px_0_rgb(255_255_255/.8)] backdrop-blur-[2.5px] dark:shadow-[inset_0_1px_0_rgb(255_255_255/.06)]" />
      </div>
      <span className="mt-[39px] font-mono text-xs leading-4 font-normal text-ink-faint transition-colors group-hover:text-ink">Read this chapter ({b.roman})</span>
    </a>
  );
}

export function Guide() {
  return (
    <section id="guide" className="relative w-full bg-surface pt-0 pb-[145px]">
      <div className="mx-auto flex max-w-site flex-col items-center px-6 text-center">
        <TwoTone lead="Learn how to start a company" rest="" className={h2Class} />
        <p className="mt-4 max-w-[340px] text-body font-book text-ink-muted">Read the guide, then let Cofounder turn each step into a roadmap, tasks, and agents.</p>
        <a href="#" className={buttonClass("cta", "site", "mt-6")}>Put the guide to work</a>
      </div>
      <div className="relative mt-[141px]">
        <div className="line-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_75%)]" />
        <div className="relative mx-auto grid w-fit gap-x-[78px] gap-y-[60px] md:grid-cols-2">
          {books.map((b) => <Book key={b.n} b={b} />)}
        </div>
        <div className="sticky bottom-6 z-10 mt-14 flex justify-center">
          <a href="#" className={cn(buttonClass("surface", "lg"), "gap-3 text-ink-ui")}>Download full guide <span className="grid size-5 place-items-center rounded-[4px] bg-sky-pale text-[11px] text-sky-deep">↓</span></a>
        </div>
      </div>
    </section>
  );
}
