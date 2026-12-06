"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

const depts = ["Strategy", "Marketing", "Sales", "Design"];

export function PromptBox() {
  const [text, setText] = useState("");
  const [dept, setDept] = useState(depts[0]);
  const toast = useToast();
  return (
    <form
      className="grid gap-2.5 rounded-xl bg-elevated p-3 shadow-float"
      onSubmit={(e) => { e.preventDefault(); toast(`${dept} task created`); setText(""); }}
    >
      <textarea value={text} onChange={(e) => setText(e.target.value)} aria-label="Task prompt" placeholder="Ask cofounder to spin up new tasks agents..." className="min-h-[52px] resize-none bg-transparent text-[14px] text-foreground placeholder:text-ink-40 focus:outline-none" />
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {depts.map((d) => (
            <button type="button" key={d} onClick={() => setDept(d)} className="cursor-pointer">
              <Badge tone={d === dept ? "solid" : "neutral"}>{d}</Badge>
            </button>
          ))}
        </div>
        <Button size="sm" disabled={!text.trim()}>Send</Button>
      </div>
    </form>
  );
}
