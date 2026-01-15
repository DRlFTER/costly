import { useState, useEffect, useCallback } from 'react';

import type { Expense, ExpenseSummary } from '../types/expense';
import { storageUtils } from '../utils/storage';
import { generateId, calculateExpenseSummary, groupExpensesByDate } from '../utils/helpers';

interface UseExpensesReturn {
  expenses: Expense[];
  groupedExpenses: { date: string; expenses: Expense[] }[];
  summary: ExpenseSummary;
  isLoading: boolean;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => Promise<void>;
  updateExpense: (expense: Expense) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  refreshExpenses: () => Promise<void>;
}

export const useExpenses = (): UseExpensesReturn => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadExpenses = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await storageUtils.getExpenses();
      setExpenses(data);
    } catch (error) {
      console.error('Failed to load expenses:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const addExpense = useCallback(async (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    const updatedExpenses = await storageUtils.addExpense(newExpense);
    setExpenses(updatedExpenses);
  }, []);

  const updateExpense = useCallback(async (expense: Expense) => {
    const updatedExpenses = await storageUtils.updateExpense(expense);
    setExpenses(updatedExpenses);
  }, []);

  const deleteExpense = useCallback(async (id: string) => {
    const updatedExpenses = await storageUtils.deleteExpense(id);
    setExpenses(updatedExpenses);
  }, []);

  const refreshExpenses = useCallback(async () => {
    await loadExpenses();
  }, [loadExpenses]);

  const summary = calculateExpenseSummary(expenses);
  const groupedExpenses = groupExpensesByDate(expenses);

  return {
    expenses,
    groupedExpenses,
    summary,
    isLoading,
    addExpense,
    updateExpense,
    deleteExpense,
    refreshExpenses,
  };
};
