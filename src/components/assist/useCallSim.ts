import { useCallback, useEffect, useRef, useState } from "react";
import { SCRIPT, type RecId, type ScriptLine } from "@/lib/assist/data";

export type CallStatus = "idle" | "active" | "ended";

export function useCallSim(onTrigger: (id: RecId) => void) {
  const [status, setStatus] = useState<CallStatus>("idle");
  const [seconds, setSeconds] = useState(0);
  const [lines, setLines] = useState<ScriptLine[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const trig = useRef(onTrigger);
  trig.current = onTrigger;

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
  };

  const start = useCallback(() => {
    clear();
    setStatus("active"); setSeconds(0); setLines([]);
    tick.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    SCRIPT.forEach((line, i) => {
      timers.current.push(setTimeout(() => {
        setLines((l) => [...l, line]);
        if (line.trigger) { const t = line.trigger; timers.current.push(setTimeout(() => trig.current(t), 700)); }
      }, 1200 + i * 3200));
    });
  }, []);

  const end = useCallback(() => { clear(); setStatus("ended"); }, []);
  useEffect(() => clear, []);
  return { status, seconds, lines, start, end };
}

export const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
