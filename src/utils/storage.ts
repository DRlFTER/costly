import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Expense } from '../types/expense';

const EXPENSES_KEY = '@finance_tracker_expenses';

export const storageUtils = {
  async getExpenses(): Promise<Expense[]> {
    try {
      const data = await AsyncStorage.getItem(EXPENSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading expenses:', error);
      return [];
    }
  },

  async saveExpenses(expenses: Expense[]): Promise<void> {
    try {
      await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses:', error);
    }
  },

  async addExpense(expense: Expense): Promise<Expense[]> {
    const expenses = await this.getExpenses();
    const updatedExpenses = [expense, ...expenses];
    await this.saveExpenses(updatedExpenses);
    return updatedExpenses;
  },

  async updateExpense(updatedExpense: Expense): Promise<Expense[]> {
    const expenses = await this.getExpenses();
    const updatedExpenses = expenses.map((expense) =>
      expense.id === updatedExpense.id ? updatedExpense : expense
    );
    await this.saveExpenses(updatedExpenses);
    return updatedExpenses;
  },

  async deleteExpense(id: string): Promise<Expense[]> {
    const expenses = await this.getExpenses();
    const updatedExpenses = expenses.filter((expense) => expense.id !== id);
    await this.saveExpenses(updatedExpenses);
    return updatedExpenses;
  },

  async clearAllExpenses(): Promise<void> {
    try {
      await AsyncStorage.removeItem(EXPENSES_KEY);
    } catch (error) {
      console.error('Error clearing expenses:', error);
    }
  },
};
