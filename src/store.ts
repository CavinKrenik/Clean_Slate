import { create } from 'zustand';
import type { Transaction, ColumnMapping, AppView, CategoryBreakdown, DailySpending } from './types';

interface DataQuality {
  refundCount: number;
  refundTotal: number;
  incomeCount: number;
  expenseCount: number;
  hasNoIncome: boolean;
}

interface AppState {
  view: AppView;
  transactions: Transaction[];
  columnMapping: ColumnMapping | null;
  fileName: string;
  darkMode: boolean;
  selectedCategory: string | null;
  selectedDate: string | null;
  searchQuery: string;
  isPaid: boolean;

  setView: (view: AppView) => void;
  setTransactions: (txns: Transaction[]) => void;
  setColumnMapping: (mapping: ColumnMapping | null) => void;
  setFileName: (name: string) => void;
  toggleDarkMode: () => void;
  setSelectedCategory: (cat: string | null) => void;
  setSelectedDate: (date: string | null) => void;
  setSearchQuery: (q: string) => void;
  setIsPaid: (paid: boolean) => void;
  overrideCategory: (txnId: string, newCategory: string) => void;
  reset: () => void;

  // Computed helpers
  getEffectiveCategory: (txn: Transaction) => string;
  getCategoryBreakdown: () => CategoryBreakdown[];
  getDailySpending: () => DailySpending[];
  getTotalSpent: () => number;
  getTotalIncome: () => number;
  getTotalRefunds: () => number;
  getTopCategory: () => string;
  getLargestTransaction: () => Transaction | null;
  getAverageDailySpend: () => number;
  getFilteredTransactions: () => Transaction[];
  getDataQuality: () => DataQuality;
}

export const useStore = create<AppState>((set, get) => ({
  view: 'upload',
  transactions: [],
  columnMapping: null,
  fileName: '',
  darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
  selectedCategory: null,
  selectedDate: null,
  searchQuery: '',
  isPaid: false,

  setView: (view) => set({ view }),
  setTransactions: (transactions) => set({ transactions }),
  setColumnMapping: (columnMapping) => set({ columnMapping }),
  setFileName: (fileName) => set({ fileName }),
  toggleDarkMode: () => set((s) => {
    const next = !s.darkMode;
    document.documentElement.classList.toggle('dark', next);
    return { darkMode: next };
  }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setIsPaid: (isPaid) => set({ isPaid }),

  overrideCategory: (txnId, newCategory) => set((s) => ({
    transactions: s.transactions.map((t) =>
      t.id === txnId ? { ...t, categoryOverride: newCategory, category: newCategory } : t
    ),
  })),

  reset: () => set((s) => ({
    view: 'upload',
    transactions: [],
    columnMapping: null,
    fileName: '',
    selectedCategory: null,
    selectedDate: null,
    searchQuery: '',
    // Preserve payment status — they already paid
    isPaid: s.isPaid,
  })),

  getEffectiveCategory: (txn) => txn.categoryOverride || txn.category,

  getCategoryBreakdown: () => {
    const txns = get().transactions.filter((t) => t.type === 'expense');
    const map = new Map<string, { total: number; count: number }>();
    let totalSpent = 0;
    for (const t of txns) {
      const abs = Math.abs(t.amount);
      const cat = t.categoryOverride || t.category;
      totalSpent += abs;
      const entry = map.get(cat) || { total: 0, count: 0 };
      entry.total += abs;
      entry.count += 1;
      map.set(cat, entry);
    }
    return Array.from(map.entries())
      .map(([category, { total, count }]) => ({
        category,
        total: Math.round(total * 100) / 100,
        count,
        percentage: totalSpent > 0 ? Math.round((total / totalSpent) * 1000) / 10 : 0,
      }))
      .sort((a, b) => b.total - a.total);
  },

  getDailySpending: () => {
    const txns = get().transactions.filter((t) => t.type === 'expense').sort((a, b) => a.date.localeCompare(b.date));
    const map = new Map<string, number>();
    for (const t of txns) {
      map.set(t.date, (map.get(t.date) || 0) + Math.abs(t.amount));
    }
    let cumulative = 0;
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, amount]) => {
        cumulative += amount;
        return {
          date,
          amount: Math.round(amount * 100) / 100,
          cumulative: Math.round(cumulative * 100) / 100,
        };
      });
  },

  getTotalSpent: () => {
    return Math.round(
      get().transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0) * 100
    ) / 100;
  },

  getTotalIncome: () => {
    return Math.round(
      get().transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0) * 100
    ) / 100;
  },

  getTotalRefunds: () => {
    return Math.round(
      get().transactions.filter((t) => t.type === 'refund').reduce((sum, t) => sum + t.amount, 0) * 100
    ) / 100;
  },

  getTopCategory: () => {
    const breakdown = get().getCategoryBreakdown();
    return breakdown.length > 0 ? breakdown[0].category : 'N/A';
  },

  getLargestTransaction: () => {
    const txns = get().transactions.filter((t) => t.type === 'expense');
    if (txns.length === 0) return null;
    return txns.reduce((max, t) => (Math.abs(t.amount) > Math.abs(max.amount) ? t : max));
  },

  getAverageDailySpend: () => {
    const daily = get().getDailySpending();
    if (daily.length === 0) return 0;
    const total = daily.reduce((sum, d) => sum + d.amount, 0);
    return Math.round((total / daily.length) * 100) / 100;
  },

  getFilteredTransactions: () => {
    const { transactions, selectedCategory, selectedDate, searchQuery } = get();
    let filtered = transactions;
    if (selectedCategory) {
      filtered = filtered.filter((t) => (t.categoryOverride || t.category) === selectedCategory);
    }
    if (selectedDate) {
      filtered = filtered.filter((t) => t.date === selectedDate);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          (t.categoryOverride || t.category).toLowerCase().includes(q) ||
          t.date.includes(q) ||
          t.amount.toString().includes(q)
      );
    }
    return filtered;
  },

  getDataQuality: () => {
    const txns = get().transactions;
    const refunds = txns.filter((t) => t.type === 'refund');
    const incomes = txns.filter((t) => t.type === 'income');
    const expenses = txns.filter((t) => t.type === 'expense');
    return {
      refundCount: refunds.length,
      refundTotal: Math.round(refunds.reduce((s, t) => s + t.amount, 0) * 100) / 100,
      incomeCount: incomes.length,
      expenseCount: expenses.length,
      hasNoIncome: incomes.length === 0,
    };
  },
}));
