import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MotiView } from 'moti';

import type { Expense } from '../types/expense';
import { CATEGORY_INFO } from '../types/expense';
import { formatCurrency, formatTime } from '../utils/helpers';

interface ExpenseItemProps {
  expense: Expense;
  onPress?: (expense: Expense) => void;
  onLongPress?: (expense: Expense) => void;
  index?: number;
}

export const ExpenseItem: React.FC<ExpenseItemProps> = ({
  expense,
  onPress,
  onLongPress,
  index = 0,
}) => {
  const categoryInfo = CATEGORY_INFO[expense.category];

  return (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{
        type: 'timing',
        duration: 300,
        delay: index * 50,
      }}>
      <Pressable
        onPress={() => onPress?.(expense)}
        onLongPress={() => onLongPress?.(expense)}
        className="mb-2 flex-row items-center rounded-2xl bg-white p-4 active:bg-gray-100"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
        }}>
        {/* Category Icon */}
        <View
          className="mr-4 h-12 w-12 items-center justify-center rounded-full"
          style={{ backgroundColor: `${categoryInfo.color}20` }}>
          <Text className="text-xl">{categoryInfo.icon}</Text>
        </View>

        {/* Title and Category */}
        <View className="flex-1">
          <Text className="font-sms-bold text-base text-gray-900" numberOfLines={1}>
            {expense.title}
          </Text>
          <Text className="font-sms-regular mt-0.5 text-sm text-gray-500">
            {categoryInfo.label} • {formatTime(expense.date)}
          </Text>
        </View>

        {/* Amount */}
        <Text className="font-sms-bold text-base text-gray-900">
          -{formatCurrency(expense.amount)}
        </Text>
      </Pressable>
    </MotiView>
  );
};
