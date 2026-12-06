"use client";
import { createContext, use, useCallback, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const ToastCtx = createContext<(msg: string) => void>(() => {});
export const useToast = () => use(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((m: string) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 1800);
  }, []);
  return (
    <ToastCtx value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-ink-button px-3.5 py-2.5 text-sm text-on-ink-button shadow-btn-dark transition-[opacity,translate] duration-300 ease-out-quint",
          msg ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
        )}
      >
        <span className="size-1.5 rounded-full bg-lime" />
        {msg}
      </div>
    </ToastCtx>
  );
}

export function CopyButton({ text, children, className }: { text: string; children: React.ReactNode; className?: string }) {
  const toast = useToast();
  return (
    <button type="button" className={className} onClick={() => navigator.clipboard?.writeText(text).finally(() => toast(`Copied ${text}`))}>
      {children}
    </button>
  );
}
