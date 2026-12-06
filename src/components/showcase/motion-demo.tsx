"use client";
import { useState } from "react";

export function MotionDemo({ ease, ms }: { ease: string; ms: number }) {
  const [go, setGo] = useState(false);
  return (
    <div>
      <p className="mb-1.5 font-mono text-2xs text-ink-50">ease-{ease.replace("ease-", "")} · duration-{ms}</p>
      <button onClick={() => setGo(!go)} aria-label={`Animate ${ease}`} className="relative block h-10 w-full cursor-pointer overflow-hidden rounded-lg bg-sunken shadow-well">
        <i className="absolute top-1 left-1 size-8 rounded-md bg-ink-button shadow-btn-dark transition-[left]" style={{ left: go ? "calc(100% - 36px)" : 4, transitionDuration: `${ms}ms`, transitionTimingFunction: `var(--${ease})` }} />
      </button>
    </div>
  );
}
