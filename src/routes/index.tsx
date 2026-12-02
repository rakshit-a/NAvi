import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { BarChart3, Headset, Inbox, LayoutDashboard, Settings, Users } from "lucide-react";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { AssistPanel, type Item } from "@/components/assist/AssistPanel";
import { useCallSim, fmt } from "@/components/assist/useCallSim";
import type { RecId } from "@/lib/assist/data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Agent Assist — Nimbus Telecom (prototype)" },
    { name: "description", content: "Simulated AI agent assist for telecom voice support." },
    { property: "og:title", content: "Agent Assist — Nimbus Telecom (prototype)" },
    { property: "og:description", content: "Simulated AI agent assist for telecom voice support." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

let key = 0;

function Index() {
  const [items, setItems] = useState<Item[]>([]);
  const onTrigger = useCallback((id: RecId) => setItems((it) => [...it, { kind: "rec", id, key: key++ }]), []);
  const call = useCallSim(onTrigger);
  const start = () => { setItems([{ kind: "note", text: "Call started with Rahul Sharma · monitoring", key: key++ }]); call.start(); };
  const end = () => { call.end(); setItems((it) => [...it, { kind: "note", text: `Call ended · ${fmt(call.seconds)} · recommendations stopped`, key: key++ }]); };

  return (
    <div className="grid h-dvh grid-cols-[56px_minmax(0,1fr)_minmax(380px,33%)] grid-rows-[minmax(0,1fr)] overflow-hidden bg-background">
      <nav className="flex flex-col items-center gap-4 bg-foreground py-4 text-background">
        <div className="grid size-8 place-items-center rounded-md bg-primary font-bold text-primary-foreground">N</div>
        {[LayoutDashboard, Inbox, Users, BarChart3, Headset, Settings].map((I, i) => <I key={i} className={`size-5 ${i === 0 ? "" : "opacity-50"}`} />)}
      </nav>
      <main className="min-h-0 min-w-0 overflow-y-auto"><Dashboard /></main>
      <AssistPanel status={call.status} seconds={call.seconds} lines={call.lines} onStart={start} onEnd={end} items={items} setItems={setItems} />
    </div>
  );
}
