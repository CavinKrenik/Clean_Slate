import { useStore } from '../store';

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: string;
}

function KpiCard({ label, value, sub, accent }: KpiCardProps) {
  return (
    <div
      className="rounded-xl p-5 border transition-shadow hover:shadow-md"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
      </p>
      <p className="text-2xl font-bold" style={{ color: accent || 'var(--color-text)' }}>
        {value}
      </p>
      {sub && (
        <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
          {sub}
        </p>
      )}
    </div>
  );
}

export function KpiCards() {
  const {
    transactions,
    getTotalSpent,
    getTotalIncome,
    getTotalRefunds,
    getTopCategory,
    getLargestTransaction,
    getAverageDailySpend,
  } = useStore();

  const totalSpent = getTotalSpent();
  const totalIncome = getTotalIncome();
  const totalRefunds = getTotalRefunds();
  const topCategory = getTopCategory();
  const largest = getLargestTransaction();
  const avgDaily = getAverageDailySpend();
  const netFlow = Math.round((totalIncome + totalRefunds - totalSpent) * 100) / 100;

  const fmt = (n: number) =>
    '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const fmtSigned = (n: number) =>
    (n < 0 ? '-' : n > 0 ? '+' : '') + fmt(n);

  const expenseCount = transactions.filter((t) => t.type === 'expense').length;
  const incomeCount = transactions.filter((t) => t.type === 'income').length;
  const refundCount = transactions.filter((t) => t.type === 'refund').length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
      <KpiCard
        label="Total Spent"
        value={fmt(totalSpent)}
        sub={`${expenseCount} expense${expenseCount !== 1 ? 's' : ''}`}
        accent="var(--color-danger)"
      />
      <KpiCard
        label="Top Category"
        value={topCategory}
        sub="Highest spend area"
        accent="var(--color-primary)"
      />
      <KpiCard
        label="Largest Transaction"
        value={largest ? fmt(Math.abs(largest.amount)) : 'N/A'}
        sub={largest ? largest.description.slice(0, 30) : ''}
      />
      <KpiCard label="Avg Daily Spend" value={fmt(avgDaily)} />
      <KpiCard
        label="Total Income"
        value={fmt(totalIncome)}
        accent="var(--color-success)"
        sub={incomeCount > 0 ? `${incomeCount} deposit${incomeCount !== 1 ? 's' : ''}` : 'No income detected'}
      />
      <KpiCard
        label={netFlow >= 0 ? 'Net Surplus' : 'Net Loss'}
        value={fmtSigned(netFlow)}
        accent={netFlow >= 0 ? 'var(--color-success)' : 'var(--color-danger)'}
        sub={netFlow >= 0 ? 'Income exceeds spending' : 'Spending exceeds income'}
      />
      <KpiCard
        label="Refunds / Credits"
        value={fmt(totalRefunds)}
        accent="var(--color-warning)"
        sub={refundCount > 0 ? `${refundCount} refund${refundCount !== 1 ? 's' : ''} detected` : 'None detected'}
      />
      <KpiCard
        label="Date Range"
        value={
          transactions.length > 0
            ? (() => {
                const dates = transactions.map((t) => t.date).sort();
                return `${dates[0].slice(5)} - ${dates[dates.length - 1].slice(5)}`;
              })()
            : 'N/A'
        }
        sub={`${transactions.length} total records`}
      />
    </div>
  );
}
