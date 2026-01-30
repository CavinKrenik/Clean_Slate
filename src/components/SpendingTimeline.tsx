import { Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, ComposedChart } from 'recharts';
import { useStore } from '../store';

export function SpendingTimeline() {
  const { getDailySpending, selectedDate, setSelectedDate } = useStore();
  const data = getDailySpending();

  const handleClick = (payload: unknown) => {
    const p = payload as { activePayload?: Array<{ payload?: { date?: string } }> };
    const date = p?.activePayload?.[0]?.payload?.date;
    if (date) {
      setSelectedDate(selectedDate === date ? null : date);
    }
  };

  return (
    <div
      className="rounded-xl border p-5"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold" style={{ color: 'var(--color-text)' }}>
          Spending Over Time
        </h3>
        {selectedDate && (
          <button
            onClick={() => setSelectedDate(null)}
            className="text-xs px-2 py-1 rounded-md"
            style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
          >
            {selectedDate} &times;
          </button>
        )}
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data} margin={{ left: 0, right: 20, top: 10, bottom: 0 }} onClick={handleClick}>
          <defs>
            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tickFormatter={(d: string) => d.slice(5)}
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tickFormatter={(v: number) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value: unknown, name: unknown) => [
              `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
              name === 'amount' ? 'Daily' : 'Cumulative',
            ]}
            labelFormatter={(label: unknown) => `Date: ${label}`}
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              color: 'var(--color-text)',
            }}
          />
          <Area type="monotone" dataKey="amount" fill="url(#colorAmount)" stroke="none" />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#6366f1"
            strokeWidth={2}
            dot={(props: unknown) => {
              const p = props as { cx: number; cy: number; payload: { date: string } };
              const isSelected = selectedDate === p?.payload?.date;
              if (!isSelected) return <circle key={p.cx} cx={p.cx} cy={p.cy} r={0} />;
              return (
                <circle
                  key={p.cx}
                  cx={p.cx}
                  cy={p.cy}
                  r={6}
                  fill="#6366f1"
                  stroke="white"
                  strokeWidth={2}
                />
              );
            }}
            activeDot={{ r: 5, fill: '#6366f1', stroke: 'white', strokeWidth: 2, cursor: 'pointer' }}
          />
          <Line type="monotone" dataKey="cumulative" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="4 4" />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-6 mt-3 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 rounded" style={{ backgroundColor: '#6366f1' }} />
          Daily Spend
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 rounded border-dashed border-t-2" style={{ borderColor: '#f59e0b' }} />
          Cumulative
        </span>
        <span className="opacity-60">Click a point to filter transactions</span>
      </div>
    </div>
  );
}
