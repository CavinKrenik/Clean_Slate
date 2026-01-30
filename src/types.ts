export type TransactionType = 'expense' | 'income' | 'refund';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
  categoryOverride?: string; // user-assigned category
  rawRow: Record<string, string>;
}

export interface ColumnMapping {
  date: string;
  description: string;
  amount: string;
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  count: number;
  percentage: number;
}

export interface DailySpending {
  date: string;
  amount: number;
  cumulative: number;
}

export type AppView = 'upload' | 'paywall' | 'dashboard' | 'success' | 'privacy' | 'terms' | 'disclaimer' | 'refund' | 'cookies';
