import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useStore } from '../store';

const COLORS = [
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899',
  '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#06b6d4', '#3b82f6', '#64748b', '#78716c', '#a3a3a3', '#d4d4d4',
];

export function CategoryChart() {
  const { getCategoryBreakdown, setSelectedCategory, selectedCategory } = useStore();
  const data = getCategoryBreakdown();

  return (
    <div
      className="rounded-xl border p-5"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold" style={{ color: 'var(--color-text)' }}>
          Spending by Category
        </h3>
        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory(null)}
            className="text-xs px-2 py-1 rounded-md"
            style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
          >
            Clear filter
          </button>
        )}
      </div>
      <ResponsiveContainer width="100%" height={Math.max(300, data.length * 36)}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
          <XAxis
            type="number"
            tickFormatter={(v: number) => `$${v.toLocaleString()}`}
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            width={110}
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value: unknown) => [`$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 'Spent']}
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              color: 'var(--color-text)',
            }}
          />
          <Bar
            dataKey="total"
            radius={[0, 6, 6, 0]}
            cursor="pointer"
            onClick={(_entry, index) => {
              const cat = data[index].category;
              setSelectedCategory(selectedCategory === cat ? null : cat);
            }}
          >
            {data.map((_, i) => (
              <Cell
                key={i}
                fill={COLORS[i % COLORS.length]}
                opacity={selectedCategory && data[i].category !== selectedCategory ? 0.3 : 1}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
