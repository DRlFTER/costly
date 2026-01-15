import React, { useState, useCallback } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';

import { useExpenses } from '../hooks/useExpenses';
import { ExpenseSummary } from '../components/ExpenseSummary';
import { CategoryBreakdown } from '../components/CategoryBreakdown';
import { ExpenseList } from '../components/ExpenseList';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { AddExpenseModal } from '../components/AddExpenseModal';
import type { Expense } from '../types/expense';

export const HomeScreen: React.FC = () => {
  const { groupedExpenses, summary, addExpense, deleteExpense, refreshExpenses } = useExpenses();

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Animation for Samsung One UI collapsible header
  const scrollY = useSharedValue(0);

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 100], [1, 0], Extrapolation.CLAMP);
    const translateY = interpolate(scrollY.value, [0, 100], [0, -20], Extrapolation.CLAMP);
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const compactHeaderAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [50, 150], [0, 1], Extrapolation.CLAMP);
    return { opacity };
  });

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refreshExpenses();
    setIsRefreshing(false);
  }, [refreshExpenses]);

  const handleExpensePress = useCallback((expense: Expense) => {
    // TODO: Navigate to expense detail or edit
    Alert.alert(expense.title, `Amount: $${expense.amount.toFixed(2)}`);
  }, []);

  const handleExpenseLongPress = useCallback(
    (expense: Expense) => {
      Alert.alert('Delete Expense', `Are you sure you want to delete "${expense.title}"?`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteExpense(expense.id),
        },
      ]);
    },
    [deleteExpense]
  );

  const handleAddExpense = useCallback(
    async (expense: Omit<Expense, 'id' | 'createdAt'>) => {
      await addExpense(expense);
    },
    [addExpense]
  );

  // Get current month name
  const currentMonth = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const ListHeader = (
    <View className="pb-4">
      {/* Summary Card */}
      <ExpenseSummary summary={summary} />

      {/* Category Breakdown */}
      <CategoryBreakdown summary={summary} />

      {/* Recent Transactions Header */}
      {groupedExpenses.length > 0 && (
        <View className="mt-2 flex-row items-center justify-between px-4">
          <Text className="text-lg font-bold text-gray-900">Recent Transactions</Text>
          <Pressable>
            <Text className="text-sm font-semibold text-blue-500">See All</Text>
          </Pressable>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      {/* Samsung One UI Style Large Header - Top of screen, collapses on scroll */}
      <Animated.View style={headerAnimatedStyle}>
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          className="px-6 pb-4 pt-4">
          {/* Large Title at Top - Samsung One UI Style */}
          <Text className="text-3xl font-bold text-gray-900">Expenses</Text>
          <Text className="mt-1 text-base text-gray-500">{currentMonth}</Text>
        </MotiView>
      </Animated.View>

      {/* Compact Header - Shows when scrolling (Samsung One UI behavior) */}
      <Animated.View
        style={[compactHeaderAnimatedStyle]}
        className="absolute left-0 right-0 top-12 z-10 bg-gray-50 px-6 py-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-xl font-bold text-gray-900">Expenses</Text>
          <Text className="text-sm text-gray-500">{currentMonth}</Text>
        </View>
      </Animated.View>

      {/* Main Content */}
      <ExpenseList
        groupedExpenses={groupedExpenses}
        onExpensePress={handleExpensePress}
        onExpenseLongPress={handleExpenseLongPress}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        ListHeaderComponent={ListHeader}
      />

      {/* Floating Action Button - Bottom Right (One-Handed Use) */}
      <FloatingActionButton onPress={() => setIsAddModalVisible(true)} />

      {/* Add Expense Modal */}
      <AddExpenseModal
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onAdd={handleAddExpense}
      />
    </SafeAreaView>
  );
};
