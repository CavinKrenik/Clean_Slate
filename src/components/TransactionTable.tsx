import { useState } from 'react';
import { useStore } from '../store';

const ALL_CATEGORIES = [
  'Housing', 'Utilities', 'Groceries', 'Dining', 'Transportation', 'Shopping',
  'Healthcare', 'Entertainment', 'Subscriptions', 'Insurance', 'Education',
  'Personal Care', 'Travel', 'Transfers', 'Income', 'Fees', 'Other',
];

export function TransactionTable() {
  const {
    getFilteredTransactions,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDate,
    setSelectedDate,
    overrideCategory,
  } = useStore();
  const transactions = getFilteredTransactions();
  const [sortField, setSortField] = useState<'date' | 'amount' | 'description'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const pageSize = 25;

  const sorted = [...transactions].sort((a, b) => {
    const dir = sortDir === 'asc' ? 1 : -1;
    if (sortField === 'date') return a.date.localeCompare(b.date) * dir;
    if (sortField === 'amount') return (a.amount - b.amount) * dir;
    return a.description.localeCompare(b.description) * dir;
  });

  const paged = sorted.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(sorted.length / pageSize);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortField(field);
      setSortDir('desc');
    }
    setPage(0);
  };

  const fmt = (n: number) =>
    (n < 0 ? '-' : '+') +
    '$' +
    Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const typeLabel = (type: string) => {
    if (type === 'refund') return 'Refund';
    if (type === 'income') return 'Income';
    return '';
  };

  const SortIcon = ({ field }: { field: typeof sortField }) =>
    sortField === field ? <span className="ml-1">{sortDir === 'asc' ? '\u25B2' : '\u25BC'}</span> : null;

  const hasActiveFilters = selectedCategory || selectedDate;

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-semibold" style={{ color: 'var(--color-text)' }}>
            Transactions
          </h3>
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}>
            {sorted.length}
          </span>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 15%, transparent)', color: 'var(--color-primary)' }}
            >
              {selectedCategory} &times;
            </button>
          )}
          {selectedDate && (
            <button
              onClick={() => setSelectedDate(null)}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: 'color-mix(in srgb, var(--color-warning) 15%, transparent)', color: 'var(--color-warning)' }}
            >
              {selectedDate} &times;
            </button>
          )}
          {hasActiveFilters && (
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSelectedDate(null);
              }}
              className="text-xs underline"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Clear all
            </button>
          )}
        </div>
        <input
          type="text"
          placeholder="Search transactions..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(0);
          }}
          className="text-sm px-3 py-1.5 rounded-lg border outline-none focus:ring-2 focus:ring-[var(--color-primary)] w-full sm:w-64"
          style={{
            backgroundColor: 'var(--color-surface-alt)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: 'var(--color-surface-alt)' }}>
              <th
                className="text-left px-4 py-3 font-medium cursor-pointer select-none"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => toggleSort('date')}
              >
                Date <SortIcon field="date" />
              </th>
              <th
                className="text-left px-4 py-3 font-medium cursor-pointer select-none"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => toggleSort('description')}
              >
                Description <SortIcon field="description" />
              </th>
              <th className="text-left px-4 py-3 font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Category
              </th>
              <th className="text-left px-4 py-3 font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Type
              </th>
              <th
                className="text-right px-4 py-3 font-medium cursor-pointer select-none"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => toggleSort('amount')}
              >
                Amount <SortIcon field="amount" />
              </th>
            </tr>
          </thead>
          <tbody>
            {paged.map((txn) => (
              <tr
                key={txn.id}
                className="border-t transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <td className="px-4 py-3 whitespace-nowrap" style={{ color: 'var(--color-text-secondary)' }}>
                  <button
                    onClick={() => setSelectedDate(selectedDate === txn.date ? null : txn.date)}
                    className="hover:underline"
                  >
                    {txn.date}
                  </button>
                </td>
                <td className="px-4 py-3" style={{ color: 'var(--color-text)' }}>
                  <span className="line-clamp-1">{txn.description}</span>
                </td>
                <td className="px-4 py-3">
                  {editingId === txn.id ? (
                    <select
                      autoFocus
                      value={txn.categoryOverride || txn.category}
                      onChange={(e) => {
                        overrideCategory(txn.id, e.target.value);
                        setEditingId(null);
                      }}
                      onBlur={() => setEditingId(null)}
                      className="text-xs rounded-md px-1 py-0.5 border outline-none"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {ALL_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <button
                      onClick={(e) => {
                        if (e.shiftKey) {
                          // Shift+click = edit category
                          setEditingId(txn.id);
                        } else {
                          // Normal click = filter
                          setSelectedCategory(selectedCategory === (txn.categoryOverride || txn.category) ? null : (txn.categoryOverride || txn.category));
                        }
                      }}
                      onDoubleClick={() => setEditingId(txn.id)}
                      className="text-xs px-2 py-0.5 rounded-full transition-opacity hover:opacity-70 relative group"
                      style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
                      title="Click to filter, double-click to change"
                    >
                      {txn.categoryOverride || txn.category}
                      {txn.categoryOverride && (
                        <span className="ml-1 opacity-50" title="User-assigned category">*</span>
                      )}
                    </button>
                  )}
                </td>
                <td className="px-4 py-3">
                  {txn.type !== 'expense' && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: txn.type === 'income'
                          ? 'color-mix(in srgb, var(--color-success) 15%, transparent)'
                          : 'color-mix(in srgb, var(--color-warning) 15%, transparent)',
                        color: txn.type === 'income' ? 'var(--color-success)' : 'var(--color-warning)',
                      }}
                    >
                      {typeLabel(txn.type)}
                    </span>
                  )}
                </td>
                <td
                  className="px-4 py-3 text-right font-mono whitespace-nowrap"
                  style={{
                    color: txn.type === 'expense'
                      ? 'var(--color-danger)'
                      : txn.type === 'income'
                      ? 'var(--color-success)'
                      : 'var(--color-warning)',
                  }}
                >
                  {fmt(txn.amount)}
                </td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center" style={{ color: 'var(--color-text-secondary)' }}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <button
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="text-sm px-3 py-1 rounded-lg disabled:opacity-30 transition-colors"
            style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
          >
            Previous
          </button>
          <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Page {page + 1} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
            className="text-sm px-3 py-1 rounded-lg disabled:opacity-30 transition-colors"
            style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
