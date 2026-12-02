import { useEffect, useRef, useState } from "react";
import { Bot, ChevronDown, FileText, Phone, PhoneOff, Send, ShieldAlert, Sparkle } from "lucide-react";
import { CUSTOMER, FALLBACK, RECOMMENDATIONS, STARTER_QUESTIONS, type RecId } from "@/lib/assist/data";
import { matchAnswer } from "@/lib/assist/match";
import { fmt, type CallStatus } from "./useCallSim";
import type { ScriptLine } from "@/lib/assist/data";

type Item =
  | { kind: "rec"; id: RecId; key: number }
  | { kind: "user"; text: string; key: number }
  | { kind: "bot"; text: string; sop?: string; followUps: string[]; fallback?: boolean; key: number }
  | { kind: "note"; text: string; key: number };

export interface AssistHandle { push: (id: RecId) => void }

export function AssistPanel({ status, seconds, lines, onStart, onEnd, items, setItems }: {
  status: CallStatus; seconds: number; lines: ScriptLine[]; onStart: () => void; onEnd: () => void;
  items: Item[]; setItems: React.Dispatch<React.SetStateAction<Item[]>>;
}) {
  const [input, setInput] = useState("");
  const [showTranscript, setShowTranscript] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const k = useRef(1000);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [items]);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const ask = (q: string) => {
    const text = q.trim(); if (!text) return;
    const a = matchAnswer(text);
    setItems((it) => [...it, { kind: "user", text, key: k.current++ }]);
    setInput("");
    setTimeout(() => setItems((it) => [...it, a
      ? { kind: "bot", text: a.answer, sop: a.sop, followUps: a.followUps, key: k.current++ }
      : { kind: "bot", text: FALLBACK, followUps: STARTER_QUESTIONS.slice(0, 2), fallback: true, key: k.current++ }]), 450);
    inputRef.current?.focus();
  };

  const lastBot = [...items].reverse().find((i) => i.kind === "bot");
  const chips = lastBot && lastBot.kind === "bot" ? lastBot.followUps : STARTER_QUESTIONS;

  return (
    <aside className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden border-l bg-card">
      <header className="shrink-0 border-b px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground"><Bot className="size-4" /></div>
            <div>
              <p className="text-sm font-semibold leading-tight">Agent Assist</p>
              <p className="text-xs text-muted-foreground">
                {status === "active" ? <span className="inline-flex items-center gap-1 text-brand"><span className="size-1.5 animate-pulse rounded-full bg-brand" />Monitoring call (simulated)</span>
                  : status === "ended" ? "Call ended · monitoring stopped" : "Idle · start a demo call to activate"}
              </p>
            </div>
          </div>
          {status === "active" ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium tabular-nums"><span className="size-2 rounded-full bg-destructive" />Live {fmt(seconds)}</span>
              <button onClick={onEnd} className="inline-flex items-center gap-1 rounded-md bg-destructive px-3 py-1.5 text-xs font-medium text-destructive-foreground"><PhoneOff className="size-3.5" />End Call</button>
            </div>
          ) : (
            <button onClick={onStart} className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"><Phone className="size-3.5" />Start Demo Call</button>
          )}
        </div>
        {status !== "idle" && (
          <div className="mt-3 rounded-md bg-background px-3 py-2 text-xs">
            <p className="font-medium">{CUSTOMER.name} <span className="font-normal text-muted-foreground">· {CUSTOMER.id}</span></p>
            <p className="text-muted-foreground">{CUSTOMER.plan} · {CUSTOMER.location} · {CUSTOMER.since}</p>
          </div>
        )}
      </header>

      {status !== "idle" && (
        <div className="shrink-0 border-b">
          <button onClick={() => setShowTranscript((s) => !s)} className="flex w-full items-center justify-between px-4 py-2 text-xs font-medium text-muted-foreground">
            Live transcript (simulated) <ChevronDown className={`size-4 transition-transform ${showTranscript ? "" : "-rotate-90"}`} />
          </button>
          {showTranscript && (
            <div className="max-h-36 space-y-1.5 overflow-y-auto px-4 pb-3 text-xs">
              {lines.length === 0 && <p className="text-muted-foreground">Connecting…</p>}
              {lines.map((l, i) => (
                <p key={i} className="animate-in fade-in"><span className={`font-semibold ${l.speaker === "customer" ? "text-brand" : ""}`}>{l.speaker === "customer" ? "Customer" : "You"}:</span> {l.text}</p>
              ))}
            </div>
          )}
        </div>
      )}

      <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-background px-4 py-4">
        {items.length === 0 && (
          <div className="py-8 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full border-2 border-brand/40 bg-card"><Bot className="size-6 text-brand" /></div>
            <p className="mt-3 text-base font-semibold">Hi Alex, how can I help?</p>
            <p className="mt-1 text-xs text-muted-foreground">Start a demo call and I'll suggest approved SOP steps as the customer talks. You can also ask me anything below.</p>
          </div>
        )}
        {items.map((it) => {
          if (it.kind === "rec") return <RecCard key={it.key} id={it.id} />;
          if (it.kind === "note") return <p key={it.key} className="text-center text-xs text-muted-foreground">{it.text}</p>;
          if (it.kind === "user") return <div key={it.key} className="flex justify-end"><p className="max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-sm text-background">{it.text}</p></div>;
          return (
            <div key={it.key} className="flex gap-2 animate-in fade-in">
              <div className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Bot className="size-3.5" /></div>
              <div className="min-w-0 text-sm">
                <p className={it.fallback ? "text-muted-foreground" : ""}>{it.text}</p>
                {it.sop && <p className="mt-1 inline-flex items-center gap-1 text-xs text-brand"><FileText className="size-3" />{it.sop}</p>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="shrink-0 border-t bg-card px-4 py-3">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {chips.map((c) => <button key={c} onClick={() => ask(c)} className="rounded-full border px-2.5 py-1 text-xs hover:border-brand hover:text-brand">{c}</button>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 focus-within:border-brand">
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about this call or an SOP…" aria-label="Ask Agent Assist" className="min-w-0 flex-1 bg-transparent text-sm outline-hidden" />
          <button type="submit" aria-label="Send" className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Send className="size-3.5" /></button>
        </form>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">Simulated AI · suggestions only — you make the final decision.</p>
      </div>
    </aside>
  );
}

function RecCard({ id }: { id: RecId }) {
  const r = RECOMMENDATIONS[id];
  const [done, setDone] = useState<boolean[]>(r.steps.map(() => false));
  const [sopOpen, setSopOpen] = useState(false);
  const [escalated, setEscalated] = useState<"no" | "confirm" | "yes">("no");
  const esc = r.kind === "escalation";
  return (
    <div className={`animate-in fade-in rounded-lg border border-l-4 bg-card p-3 ${esc ? "border-l-warning" : "border-l-brand"}`}>
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
        {esc ? <ShieldAlert className="size-3.5 text-warning" /> : <Sparkle className="size-3.5 text-brand" />}
        <span className={esc ? "text-warning" : "text-brand"}>{esc ? "Escalation guidance" : "Proactive recommendation"}</span>
        <span className="ml-auto font-normal normal-case tracking-normal text-muted-foreground">{r.issue}</span>
      </div>
      <p className="mt-1.5 text-sm font-semibold">{r.title}</p>
      <ol className="mt-2 space-y-1.5">
        {r.steps.map((s, i) => (
          <li key={i}>
            <label className="flex cursor-pointer gap-2 text-sm">
              <input type="checkbox" checked={done[i] ?? false} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} className="mt-0.5 accent-[var(--brand)]" />
              <span className={done[i] ? "text-muted-foreground line-through" : ""}><span className="font-medium">{i + 1}.</span> {s}</span>
            </label>
          </li>
        ))}
      </ol>
      <button onClick={() => setSopOpen((o) => !o)} className="mt-2 inline-flex items-center gap-1 rounded bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
        <FileText className="size-3" />{r.sop.code} — {r.sop.title}<ChevronDown className={`size-3 ${sopOpen ? "rotate-180" : ""}`} />
      </button>
      {sopOpen && <p className="mt-2 rounded bg-background p-2 text-xs text-muted-foreground">{r.sop.summary}</p>}
      {esc && (
        <div className="mt-3">
          {escalated === "no" && <button onClick={() => setEscalated("confirm")} className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">Create escalation (simulated)</button>}
          {escalated === "confirm" && (
            <div className="flex items-center gap-2 text-xs"><span>Submit Tier 2 escalation?</span>
              <button onClick={() => setEscalated("yes")} className="rounded-md bg-primary px-2.5 py-1 font-medium text-primary-foreground">Confirm</button>
              <button onClick={() => setEscalated("no")} className="rounded-md border px-2.5 py-1">Cancel</button></div>
          )}
          {escalated === "yes" && <p className="text-xs font-medium text-brand">Escalation ESC-20931 created (simulated). Callback within 24h.</p>}
        </div>
      )}
    </div>
  );
}

export type { Item };
