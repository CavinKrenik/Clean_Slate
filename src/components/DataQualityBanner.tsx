import { useStore } from '../store';

export function DataQualityBanner() {
  const { getDataQuality } = useStore();
  const quality = getDataQuality();

  const hints: { icon: string; text: string; color: string }[] = [];

  if (quality.refundCount > 0) {
    const fmt = '$' + quality.refundTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    hints.push({
      icon: '\u21A9',
      text: `${quality.refundCount} refund${quality.refundCount > 1 ? 's' : ''} detected (${fmt}) — excluded from income`,
      color: 'var(--color-warning)',
    });
  }

  if (quality.hasNoIncome) {
    hints.push({
      icon: '\u24D8',
      text: 'No income transactions found — net cash flow may appear skewed',
      color: 'var(--color-text-secondary)',
    });
  }

  if (quality.expenseCount === 0) {
    hints.push({
      icon: '\u26A0',
      text: 'No expense transactions detected — check your CSV format',
      color: 'var(--color-danger)',
    });
  }

  if (hints.length === 0) return null;

  return (
    <div
      className="rounded-xl border p-4 animate-fade-in"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>
          Data Quality
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        {hints.map((h, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span style={{ color: h.color }}>{h.icon}</span>
            <span style={{ color: 'var(--color-text-secondary)' }}>{h.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
