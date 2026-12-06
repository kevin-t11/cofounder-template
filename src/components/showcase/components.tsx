import { Button } from "@/components/ui/button";
import { Badge, StatusDot } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Segmented } from "@/components/ui/segmented";
import { Dialog } from "@/components/ui/dialog";
import { Tooltip } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { AvatarGroup } from "@/components/ui/avatar";
import { Kbd } from "@/components/ui/kbd";
import { Section } from "@/components/ui/section";
import { PromptBox } from "./prompt-box";
import { TaskItem } from "./task-item";

const ArrowIcon = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10m-4-4 4 4-4 4" /></svg>;
const PlusIcon = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10" /></svg>;

export function Components() {
  return (
    <Section id="components" eyebrow="04 — Components" title="Primitives." muted="Built only from theme tokens.">
      <div className="grid gap-4 md:grid-cols-2">
        <Card size="lg">
          <CardTitle>Button</CardTitle>
          <CardDescription>variant: dark · light · ghost · glass · link — size: sm · md · lg</CardDescription>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button>Run a company</Button>
            <Button variant="light">Copy setup prompt</Button>
            <Button variant="ghost">Resources</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <Button size="lg">Start in Cofounder <ArrowIcon /></Button>
            <Button variant="light" size="sm"><PlusIcon /> New task</Button>
            <Button variant="link">Estimate your usage</Button>
          </div>
          <div className="mt-3 flex gap-2.5 rounded-lg bg-(image:--gradient-cta) p-3.5">
            <Button variant="light">On brand</Button>
            <Button variant="glass">Glass</Button>
          </div>
        </Card>

        <Card size="lg">
          <CardTitle>Badge &amp; status</CardTitle>
          <CardDescription>tone: success · amber · orange · sky · neutral · solid, plus mono tags</CardDescription>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge tone="success"><StatusDot tone="success" />Completed</Badge>
            <Badge tone="amber"><StatusDot tone="amber" pulse />Running</Badge>
            <Badge tone="orange">Requires approval</Badge>
            <Badge tone="sky">Agent task</Badge>
            <Badge>User task</Badge>
            <Badge tone="solid">New</Badge>
            <Badge mono>1.0 — Launch</Badge>
          </div>
          <CardTitle className="mt-7">Segmented tabs</CardTitle>
          <div className="mt-3.5"><Segmented items={["Home", "Company", "Work", "Context"]} /></div>
          <CardTitle className="mt-7">Tooltip, avatars, kbd</CardTitle>
          <div className="mt-3.5 flex flex-wrap items-center gap-5">
            <Tooltip label="Agents need your approval"><Button variant="light" size="sm">Hover me</Button></Tooltip>
            <AvatarGroup names={["Sarah Chen", "Tanner Holloway", "Daria Ansh", "Yohei Nakajima"]} />
            <span className="flex items-center gap-1 text-2xs text-ink-50"><Kbd>⌘</Kbd><Kbd>K</Kbd> to search</span>
          </div>
        </Card>

        <Card size="lg">
          <CardTitle>Form controls</CardTitle>
          <CardDescription>Input, field with hint/error, prompt composer, checkbox, switch</CardDescription>
          <div className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Company name" htmlFor="co" hint="You can change this later."><Input id="co" placeholder="Acme Robotics" /></Field>
              <Field label="Domain" htmlFor="dom" error="acme.com is already taken."><Input id="dom" defaultValue="acme.com" aria-invalid /></Field>
            </div>
            <PromptBox />
            <div className="flex flex-wrap items-center gap-6">
              <Checkbox label="Human in the loop" defaultChecked />
              <Switch label="Auto-approve" defaultChecked />
            </div>
          </div>
        </Card>

        <Card size="lg">
          <CardTitle>Task list &amp; progress</CardTitle>
          <CardDescription>Composite rows built from Badge, StatusDot and Card shadows</CardDescription>
          <div className="mt-5 grid gap-1.5">
            <TaskItem n="01" color="bg-amber" title="Initial Idea" meta="User task" done />
            <TaskItem n="02" color="bg-sky" title="Connect Product Context" meta="Agent task" done />
            <TaskItem n="03" color="bg-orange" title="Incorporate LLC" approval />
            <TaskItem n="04" color="bg-success" title="Logo & Brand Spec" meta="Agent task" running />
          </div>
          <div className="mt-5 grid gap-3">
            <Progress label="Identity stage" value={50} />
            <Progress label="Credits used" value={18} />
          </div>
          <div className="mt-5"><Dialog trigger="Approve LLC filing" title="Incorporate Acme Robotics LLC?" description="Cofounder will file through Ramp. You'll review attestations before anything is submitted." confirm="Approve" /></div>
        </Card>
      </div>
    </Section>
  );
}
