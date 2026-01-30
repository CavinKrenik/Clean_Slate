import { useStore } from '../store';

const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/28E7sM2Bw9BWdAl1oo6oo02';

export function Paywall() {
  const { transactions, getTotalSpent, getCategoryBreakdown } = useStore();

  const totalSpent = getTotalSpent();
  const categories = getCategoryBreakdown();
  const expenseCount = transactions.filter((t) => t.type === 'expense').length;

  const fmt = (n: number) =>
    '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const handlePay = () => {
    window.location.href = STRIPE_PAYMENT_LINK;
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full animate-fade-in">
        {/* Teaser — show them we already crunched the numbers */}
        <div className="text-center mb-8">
          <img src="/logo.png" alt="Clean-Slate" className="w-14 h-14 rounded-2xl mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
            Your report is ready
          </h2>
          <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            We found <strong style={{ color: 'var(--color-text)' }}>{expenseCount} expenses</strong> totaling{' '}
            <strong style={{ color: 'var(--color-danger)' }}>{fmt(totalSpent)}</strong>
          </p>
        </div>

        {/* Blurred preview — builds FOMO */}
        <div
          className="rounded-2xl border p-6 mb-6 relative overflow-hidden"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        >
          <div className="select-none" style={{ filter: 'blur(6px)', pointerEvents: 'none' }}>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {categories.slice(0, 4).map((cat) => (
                <div key={cat.category} className="flex justify-between text-sm py-1">
                  <span style={{ color: 'var(--color-text)' }}>{cat.category}</span>
                  <span className="font-mono" style={{ color: 'var(--color-danger)' }}>{fmt(cat.total)}</span>
                </div>
              ))}
            </div>
            <div className="h-24 rounded-lg" style={{ backgroundColor: 'var(--color-surface-alt)' }} />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl" style={{ backgroundColor: 'color-mix(in srgb, var(--color-surface) 40%, transparent)' }}>
            <div className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="7" width="10" height="7" rx="1.5" />
                <path d="M5 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              Full breakdown locked
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handlePay}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all hover:opacity-90 active:scale-[0.98] shadow-lg cursor-pointer"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          Unlock Full Report — $5
        </button>

        <p className="text-center text-xs mt-4" style={{ color: 'var(--color-text-secondary)' }}>
          One-time payment. No subscription. Secure checkout via Stripe.
        </p>

        {/* Trust signals */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs" style={{ color: 'var(--color-text-secondary)' }}>
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-base"
              style={{ backgroundColor: 'var(--color-surface-alt)' }}
            >
              &#128274;
            </div>
            <span>Your data never<br />leaves your browser</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-base"
              style={{ backgroundColor: 'var(--color-surface-alt)' }}
            >
              &#128179;
            </div>
            <span>One-time $5<br />No recurring fees</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-base"
              style={{ backgroundColor: 'var(--color-surface-alt)' }}
            >
              &#128196;
            </div>
            <span>PDF export with<br />Stripe receipt</span>
          </div>
        </div>

        {/* What you get */}
        <div
          className="mt-8 rounded-xl border p-5"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        >
          <h3 className="font-semibold mb-3 text-sm" style={{ color: 'var(--color-text)' }}>
            What you get:
          </h3>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            {[
              'Full interactive spending dashboard',
              'Spending by category breakdown (bar chart)',
              'Daily spending timeline (line chart)',
              'Searchable & sortable transaction table',
              'Category re-assignment tools',
              'Accountant-ready PDF export',
              'Professional Stripe receipt for your records',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span style={{ color: 'var(--color-success)' }}>&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
