import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MotiView } from 'moti';

import type { Expense } from '../../types/expense';

interface TransactionItemProps {
  expense: Expense;
  onPress?: () => void;
  onLongPress?: () => void;
  index?: number;
}

const formatCurrency = (amount: number): string => {
  return `Rs ${amount.toLocaleString()}`;
};

export const TransactionItem: React.FC<TransactionItemProps> = ({
  expense,
  onPress,
  onLongPress,
  index = 0,
}) => {
  const isIncome = expense.category === 'other' && expense.amount < 0; // For future income support

  return (
    <MotiView
      from={{ opacity: 0, translateX: -10 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ type: 'timing', duration: 200, delay: index * 30 }}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        className="flex-row items-center py-2 active:opacity-70">
        <View className={`h-10 w-10 rounded-full ${isIncome ? 'bg-income' : 'bg-expense'}`} />
        <Text className="font-sms-medium ml-4 flex-1 text-lg text-white" numberOfLines={1}>
          {expense.title}
        </Text>
        <Text className="font-sms-bold text-lg text-white">{formatCurrency(expense.amount)}</Text>
      </Pressable>
    </MotiView>
  );
};
