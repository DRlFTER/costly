import type { Expense, ExpenseSummary, ExpenseCategory } from '../types/expense';

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });
};

export const formatTime = (dateString: string): string => {
  return new Date(dateString).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const getStartOfDay = (date: Date): Date => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  return start;
};

export const getStartOfWeek = (date: Date): Date => {
  const start = new Date(date);
  const day = start.getDay();
  const diff = start.getDate() - day;
  start.setDate(diff);
  start.setHours(0, 0, 0, 0);
  return start;
};

export const getStartOfMonth = (date: Date): Date => {
  const start = new Date(date);
  start.setDate(1);
  start.setHours(0, 0, 0, 0);
  return start;
};

export const calculateExpenseSummary = (expenses: Expense[]): ExpenseSummary => {
  const now = new Date();
  const startOfDay = getStartOfDay(now);
  const startOfWeek = getStartOfWeek(now);
  const startOfMonth = getStartOfMonth(now);

  const byCategory: Record<ExpenseCategory, number> = {
    food: 0,
    transport: 0,
    shopping: 0,
    entertainment: 0,
    bills: 0,
    health: 0,
    education: 0,
    other: 0,
  };

  let total = 0;
  let thisMonth = 0;
  let thisWeek = 0;
  let today = 0;

  expenses.forEach((expense) => {
    const expenseDate = new Date(expense.date);
    const amount = expense.amount;

    total += amount;
    byCategory[expense.category] += amount;

    if (expenseDate >= startOfMonth) {
      thisMonth += amount;
    }
    if (expenseDate >= startOfWeek) {
      thisWeek += amount;
    }
    if (expenseDate >= startOfDay) {
      today += amount;
    }
  });

  return { total, byCategory, thisMonth, thisWeek, today };
};

export const groupExpensesByDate = (
  expenses: Expense[]
): { date: string; expenses: Expense[] }[] => {
  const grouped: Record<string, Expense[]> = {};

  expenses.forEach((expense) => {
    const dateKey = new Date(expense.date).toDateString();
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(expense);
  });

  return Object.entries(grouped)
    .map(([date, expenses]) => ({
      date,
      expenses: expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
