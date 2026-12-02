import { Bar, BarChart, CartesianGrid, ComposedChart, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const months = [
  { m: "Jun", resolved: 12, unresolved: 10, res: 70, resp: 4.7 },
  { m: "Jul", resolved: 21, unresolved: 12, res: 62.9, resp: 4.1 },
  { m: "Aug", resolved: 14, unresolved: 8, res: 61.7, resp: 4.5 },
  { m: "Sep", resolved: 24, unresolved: 15, res: 58, resp: 4.9 },
  { m: "Oct", resolved: 19, unresolved: 7, res: 83.4, resp: 4.3 },
  { m: "Nov", resolved: 14, unresolved: 8, res: 68.6, resp: 4.1 },
];
const byType = [
  { t: "Broadband", hrs: 71.4, resolved: 40, open: 28, unresolved: 8 },
  { t: "Mobile data", hrs: 71.1, resolved: 30, open: 20, unresolved: 18 },
  { t: "Billing", hrs: 68, resolved: 28, open: 22, unresolved: 14 },
  { t: "SIM / eSIM", hrs: 64, resolved: 9, open: 9, unresolved: 13 },
  { t: "Roaming", hrs: 58.9, resolved: 12, open: 6, unresolved: 11 },
  { t: "Hardware", hrs: 48.8, resolved: 11, open: 10, unresolved: 3 },
];
const c1 = "var(--chart-1)", c2 = "var(--chart-2)", c3 = "var(--chart-3)";
const axis = { fontSize: 11, fill: "var(--muted-foreground)" };

function Card({ title, sub, children, className = "" }: { title: string; sub?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border bg-card p-4 ${className}`}>
      <h3 className="text-sm font-semibold">{title}</h3>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}
function Kpi({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-semibold">Customer Service Performance</h1>
          <p className="text-xs text-muted-foreground">Data refreshed Nov 13, 2025 · 11:11 AM</p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Avg resolution time" value="64.25 hrs" note="−3.1% vs last month" />
        <Kpi label="Avg response time" value="4.48 hrs" note="+0.2% vs last month" />
        <Kpi label="CSAT" value="71.7%" note="215 positive · 70 neutral · 15 negative" />
        <Kpi label="Ticket volume" value="170" note="103 open · 67 unresolved" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Card title="Resolved vs unresolved tickets" sub="Last 6 months">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={months}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="m" tick={axis} /><YAxis tick={axis} width={28} /><Tooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
              <Line dataKey="resolved" name="Resolved" stroke={c1} strokeWidth={2} dot={false} /><Line dataKey="unresolved" name="Unresolved" stroke={c3} strokeWidth={2} dot={false} /></LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Avg resolution time by issue type" sub="Hours">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byType} layout="vertical"><XAxis type="number" tick={axis} /><YAxis type="category" dataKey="t" tick={axis} width={80} /><Tooltip /><Bar dataKey="hrs" name="Hours" fill={c1} radius={[0, 3, 3, 0]} /></BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Resolution and response times" sub="Last 6 months">
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={months}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="m" tick={axis} /><YAxis yAxisId="l" tick={axis} width={28} /><YAxis yAxisId="r" orientation="right" tick={axis} width={28} /><Tooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar yAxisId="l" dataKey="res" name="Resolution (hrs)" fill={c2} radius={[3, 3, 0, 0]} /><Line yAxisId="r" dataKey="resp" name="Response (hrs)" stroke={c3} strokeWidth={2} dot={false} /></ComposedChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Tickets by issue type and status">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byType} layout="vertical"><XAxis type="number" tick={axis} /><YAxis type="category" dataKey="t" tick={axis} width={80} /><Tooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="resolved" name="Resolved" stackId="a" fill={c1} /><Bar dataKey="open" name="Open" stackId="a" fill={c2} /><Bar dataKey="unresolved" name="Unresolved" stackId="a" fill={c3} /></BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
