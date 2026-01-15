import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Alert, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';

import { useExpenses } from '../hooks/useExpenses';
import { Content } from '../components/elements/Content';
import { AddExpenseModal } from '../components/AddExpenseModal';
import type { Expense } from '../types/expense';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export const HomeScreen: React.FC = () => {
  const { groupedExpenses, summary, addExpense, deleteExpense, refreshExpenses } = useExpenses();

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  // Large title animation - fades out and moves up as user scrolls
  const largeTitleStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 100], [1, 0], Extrapolation.CLAMP);
    const translateY = interpolate(scrollY.value, [0, 100], [0, -30], Extrapolation.CLAMP);
    const scale = interpolate(scrollY.value, [0, 100], [1, 0.8], Extrapolation.CLAMP);

    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  // Compact title animation - fades in as user scrolls
  const compactTitleStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [60, 120], [0, 1], Extrapolation.CLAMP);

    return {
      opacity,
    };
  });

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refreshExpenses();
    setIsRefreshing(false);
  }, [refreshExpenses]);

  const handleExpensePress = useCallback((expense: Expense) => {
    Alert.alert(expense.title, `Amount: Rs ${expense.amount.toLocaleString()}`);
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

  return (
    <View className="bg-background flex-1">
      <SafeAreaView className="flex-1" edges={['top']}>
        {/* Compact Header - Shows when scrolling */}
        <Animated.View
          style={compactTitleStyle}
          className="bg-background absolute left-0 right-0 top-0 z-20 flex-row items-center justify-between px-5 pb-3 pt-12">
          <Text className="text-2xl font-semibold text-white">Costra</Text>
          <Pressable
            onPress={() => setIsAddModalVisible(true)}
            className="bg-card h-9 w-9 items-center justify-center rounded-full active:opacity-70">
            <Text className="text-xl text-white">+</Text>
          </Pressable>
        </Animated.View>

        <AnimatedScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor="#1CCEB6"
              progressBackgroundColor="#171719"
            />
          }>
          <View className="min-h-screen w-full">
            {/* Large Title Section - Samsung One UI Style */}
            <Animated.View
              style={largeTitleStyle}
              className="flex h-[35%] w-full items-center justify-center">
              <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'timing', duration: 250 }}>
                <Text className="text-4xl font-bold text-white">Costra</Text>
              </MotiView>
            </Animated.View>

            {/* Content Section */}
            <Content
              summary={summary}
              groupedExpenses={groupedExpenses}
              onExpensePress={handleExpensePress}
              onExpenseLongPress={handleExpenseLongPress}
            />
          </View>
        </AnimatedScrollView>

        {/* Floating Add Button - Bottom Right for One-Handed Use */}
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 200, delay: 150 }}
          className="absolute bottom-8 right-6">
          <Pressable
            onPress={() => setIsAddModalVisible(true)}
            className="bg-income h-14 w-14 items-center justify-center rounded-full active:opacity-80"
            style={{
              shadowColor: '#1CCEB6',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}>
            <Text className="text-2xl font-light text-white">+</Text>
          </Pressable>
        </MotiView>
      </SafeAreaView>

      {/* Add Expense Modal */}
      <AddExpenseModal
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onAdd={handleAddExpense}
      />
    </View>
  );
};
