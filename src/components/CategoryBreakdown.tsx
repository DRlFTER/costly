import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import { MotiView } from 'moti';

import type { ExpenseSummary, ExpenseCategory } from '../types/expense';
import { CATEGORY_INFO } from '../types/expense';
import { formatCurrency } from '../utils/helpers';

interface CategoryBreakdownProps {
  summary: ExpenseSummary;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.35;

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({ summary }) => {
  // Sort categories by amount spent
  const sortedCategories = (Object.keys(CATEGORY_INFO) as ExpenseCategory[])
    .map((key) => ({
      key,
      ...CATEGORY_INFO[key],
      amount: summary.byCategory[key],
    }))
    .filter((cat) => cat.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  if (sortedCategories.length === 0) {
    return null;
  }

  const maxAmount = sortedCategories[0]?.amount || 1;

  return (
    <View className="mb-4">
      <Text className="mb-3 px-4 text-lg font-bold text-gray-900">Spending by Category</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + 12}>
        {sortedCategories.map((category, index) => {
          const percentage = (category.amount / maxAmount) * 100;

          return (
            <MotiView
              key={category.key}
              from={{ opacity: 0, translateX: 50 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{
                type: 'timing',
                duration: 400,
                delay: index * 100,
              }}
              className="mr-3 overflow-hidden rounded-2xl bg-white p-4"
              style={{
                width: CARD_WIDTH,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
                elevation: 2,
              }}>
              {/* Icon */}
              <View
                className="mb-3 h-10 w-10 items-center justify-center rounded-full"
                style={{ backgroundColor: `${category.color}20` }}>
                <Text className="text-lg">{category.icon}</Text>
              </View>

              {/* Category Name */}
              <Text className="font-sms-medium mb-1 text-sm text-gray-600" numberOfLines={1}>
                {category.label}
              </Text>

              {/* Amount */}
              <Text className="font-sms-bold mb-3 text-base text-gray-900">
                {formatCurrency(category.amount)}
              </Text>

              {/* Progress Bar */}
              <View className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                <MotiView
                  from={{ width: '0%' }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ type: 'timing', duration: 600, delay: index * 100 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: category.color }}
                />
              </View>
            </MotiView>
          );
        })}
      </ScrollView>
    </View>
  );
};
