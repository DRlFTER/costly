import React from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';

import { TransactionItem } from './TransactionItem';
import type { Expense } from '../../types/expense';
import { formatDate } from '../../utils/helpers';

interface TransactionsCardProps {
  groupedExpenses: { date: string; expenses: Expense[] }[];
  onExpensePress?: (expense: Expense) => void;
  onExpenseLongPress?: (expense: Expense) => void;
}

export const TransactionsCard: React.FC<TransactionsCardProps> = ({
  groupedExpenses,
  onExpensePress,
  onExpenseLongPress,
}) => {
  if (groupedExpenses.length === 0) {
    return (
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 300, delay: 100 }}
        className="w-full items-center rounded-[30px] bg-card p-8">
        <Text className="text-5xl">💸</Text>
        <Text className="font-sms-bold mt-4 text-xl text-white">No expenses yet</Text>
        <Text className="font-sms-medium mt-2 text-base text-muted">
          Tap the + button to add your first expense
        </Text>
      </MotiView>
    );
  }

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300, delay: 100 }}
      className="w-full rounded-[30px] bg-card p-8">
      {groupedExpenses.map((group, groupIndex) => (
        <View key={group.date} className={groupIndex > 0 ? 'mt-6' : ''}>
          <Text className="mb-3 text-xl text-muted">{formatDate(group.date)}</Text>
          <View className="gap-2">
            {group.expenses.map((expense, index) => (
              <TransactionItem
                key={expense.id}
                expense={expense}
                onPress={() => onExpensePress?.(expense)}
                onLongPress={() => onExpenseLongPress?.(expense)}
                index={index}
              />
            ))}
          </View>
        </View>
      ))}
    </MotiView>
  );
};
