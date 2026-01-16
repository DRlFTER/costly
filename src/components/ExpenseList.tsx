import React from 'react';
import { View, Text, SectionList, RefreshControl } from 'react-native';
import { MotiView } from 'moti';

import type { Expense } from '../types/expense';
import { formatDate, formatCurrency } from '../utils/helpers';
import { ExpenseItem } from './ExpenseItem';

interface ExpenseListProps {
  groupedExpenses: { date: string; expenses: Expense[] }[];
  onExpensePress?: (expense: Expense) => void;
  onExpenseLongPress?: (expense: Expense) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  ListHeaderComponent?: React.ReactElement;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({
  groupedExpenses,
  onExpensePress,
  onExpenseLongPress,
  onRefresh,
  isRefreshing = false,
  ListHeaderComponent,
}) => {
  const sections = groupedExpenses.map((group) => ({
    title: formatDate(group.date),
    total: group.expenses.reduce((sum, e) => sum + e.amount, 0),
    data: group.expenses,
  }));

  const renderSectionHeader = ({ section }: { section: { title: string; total: number } }) => (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-row items-center justify-between bg-gray-50 px-4 py-3">
      <Text className="font-sms-bold text-sm text-gray-600">{section.title}</Text>
      <Text className="font-sms-medium text-sm text-gray-500">{formatCurrency(section.total)}</Text>
    </MotiView>
  );

  const renderItem = ({ item, index }: { item: Expense; index: number }) => (
    <View className="px-4">
      <ExpenseItem
        expense={item}
        onPress={onExpensePress}
        onLongPress={onExpenseLongPress}
        index={index}
      />
    </View>
  );

  const renderEmpty = () => (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'timing', duration: 400 }}
      className="flex-1 items-center justify-center px-8 py-20">
      <Text className="mb-2 text-6xl">💸</Text>
      <Text className="font-sms-bold mb-2 text-center text-xl text-gray-900">No expenses yet</Text>
      <Text className="text-center text-base text-gray-500">
        Tap the + button below to add your first expense
      </Text>
    </MotiView>
  );

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={renderEmpty}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 100 }}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor="#3B82F6" />
        ) : undefined
      }
    />
  );
};
