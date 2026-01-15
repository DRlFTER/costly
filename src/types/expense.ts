export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'bills'
  | 'health'
  | 'education'
  | 'other';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // ISO date string
  note?: string;
  createdAt: string;
}

export interface ExpenseSummary {
  total: number;
  byCategory: Record<ExpenseCategory, number>;
  thisMonth: number;
  thisWeek: number;
  today: number;
}

export const CATEGORY_INFO: Record<
  ExpenseCategory,
  { label: string; icon: string; color: string }
> = {
  food: { label: 'Food & Dining', icon: '🍔', color: '#FF6B6B' },
  transport: { label: 'Transport', icon: '🚗', color: '#4ECDC4' },
  shopping: { label: 'Shopping', icon: '🛍️', color: '#9B59B6' },
  entertainment: { label: 'Entertainment', icon: '🎬', color: '#F39C12' },
  bills: { label: 'Bills & Utilities', icon: '📄', color: '#3498DB' },
  health: { label: 'Health', icon: '💊', color: '#2ECC71' },
  education: { label: 'Education', icon: '📚', color: '#E74C3C' },
  other: { label: 'Other', icon: '📦', color: '#95A5A6' },
};
