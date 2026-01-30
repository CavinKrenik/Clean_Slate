import { KpiCards } from './KpiCards';
import { CategoryChart } from './CategoryChart';
import { SpendingTimeline } from './SpendingTimeline';
import { TransactionTable } from './TransactionTable';
import { ExportButton } from './ExportButton';
import { DataQualityBanner } from './DataQualityBanner';

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
          Budget Overview
        </h2>
        <ExportButton />
      </div>
      <DataQualityBanner />
      <KpiCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart />
        <SpendingTimeline />
      </div>
      <TransactionTable />
    </div>
  );
}
