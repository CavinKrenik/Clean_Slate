import { useStore } from '../store';
import { generatePdf } from '../lib/generatePdf';

export function ExportButton() {
  const {
    transactions,
    getCategoryBreakdown,
    getTotalSpent,
    getTotalIncome,
    getTotalRefunds,
    getAverageDailySpend,
    getTopCategory,
    fileName,
  } = useStore();

  const handleExport = () => {
    const dates = transactions.map((t) => t.date).sort();

    generatePdf(transactions, getCategoryBreakdown(), {
      totalSpent: getTotalSpent(),
      totalIncome: getTotalIncome(),
      totalRefunds: getTotalRefunds(),
      avgDaily: getAverageDailySpend(),
      topCategory: getTopCategory(),
      dateRange: dates.length > 0 ? `${dates[0]} to ${dates[dates.length - 1]}` : 'N/A',
      fileName,
    });
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white transition-all hover:opacity-90 active:scale-95"
      style={{ backgroundColor: 'var(--color-primary)' }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2v8M4 7l4 4 4-4M2 13h12" />
      </svg>
      Export PDF
    </button>
  );
}
