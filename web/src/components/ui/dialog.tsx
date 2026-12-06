"use client";
import { useRef } from "react";
import { Button, buttonClass } from "./button";

export function Dialog({ trigger, title, description, confirm, onConfirm }: { trigger: string; title: string; description: string; confirm: string; onConfirm?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={buttonClass("light")} onClick={() => ref.current?.showModal()}>{trigger}</button>
      <dialog
        ref={ref}
        onClick={(e) => e.target === ref.current && ref.current.close()}
        className="m-auto w-[min(420px,calc(100%-32px))] rounded-2xl bg-raised p-0 shadow-float backdrop:bg-black/40 backdrop:backdrop-blur-[2px] open:animate-rise"
      >
        <div className="p-6">
          <h3 className="text-h4 font-book">{title}</h3>
          <p className="mt-2 text-sm text-ink-70">{description}</p>
        </div>
        <div className="flex justify-end gap-2 border-t border-line bg-sunken/60 px-6 py-4">
          <Button variant="ghost" onClick={() => ref.current?.close()}>Cancel</Button>
          <Button onClick={() => { onConfirm?.(); ref.current?.close(); }}>{confirm}</Button>
        </div>
      </dialog>
    </>
  );
}
