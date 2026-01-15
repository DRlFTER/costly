import React from 'react';
import { View } from 'react-native';

import { MainCard } from './MainCard';
import { TransactionsCard } from './TransactionsCard';
import type { Expense, ExpenseSummary } from '../../types/expense';

interface ContentProps {
  summary: ExpenseSummary;
  groupedExpenses: { date: string; expenses: Expense[] }[];
  onExpensePress?: (expense: Expense) => void;
  onExpenseLongPress?: (expense: Expense) => void;
}

export const Content: React.FC<ContentProps> = ({
  summary,
  groupedExpenses,
  onExpensePress,
  onExpenseLongPress,
}) => {
  return (
    <View className="min-h-[65%] w-full gap-5 px-4 pb-24">
      <MainCard summary={summary} />
      <TransactionsCard
        groupedExpenses={groupedExpenses}
        onExpensePress={onExpensePress}
        onExpenseLongPress={onExpenseLongPress}
      />
    </View>
  );
};
