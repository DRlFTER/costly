import React, { useState, useCallback } from 'react';
import { View, Text, Alert, Pressable, RefreshControl, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Plus, MoreVertical } from 'lucide-react-native';

import { useExpenses } from '../hooks/useExpenses';
import { Content } from '../components/elements/Content';
import { AddExpenseModal } from '../components/AddExpenseModal';
import { BottomNav } from '../components/BottomNav';
import type { Expense } from '../types/expense';

const { height } = Dimensions.get('window');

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

  const HEADER_HEIGHT_MAX = height * 0.35;
  const HEADER_HEIGHT_MIN = 100;
  const SCROLL_DISTANCE = HEADER_HEIGHT_MAX - HEADER_HEIGHT_MIN;

  // Large Header Title Animation
  const largeTitleStyle = useAnimatedStyle(() => {
    // Parallax effect: Title moves at half speed
    const translateY = interpolate(
      scrollY.value,
      [0, SCROLL_DISTANCE],
      [0, SCROLL_DISTANCE * 0.5],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      scrollY.value,
      [0, SCROLL_DISTANCE * 0.6],
      [1, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  // Compact Header Animation
  const compactHeaderStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [SCROLL_DISTANCE * 0.8, SCROLL_DISTANCE],
      [0, 1],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      zIndex: 100,
    };
  });

  const handleAddExpense = async (expense: Omit<Expense, 'id' | 'createdAt'>) => {
    try {
      await addExpense(expense);
      setIsAddModalVisible(false);
    } catch {
      Alert.alert('Error', 'Failed to add expense');
    }
  };

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refreshExpenses();
    setIsRefreshing(false);
  }, [refreshExpenses]);

  return (
    <View className="flex-1 bg-background">
      {/* Compact Header (Sticky Top Bar) */}
      <Animated.View
        style={[compactHeaderStyle]}
        className="absolute left-0 right-0 top-0 z-[100] flex-row items-center justify-between border-b border-card bg-background px-6 pb-2 pt-12">
        <Text className="font-sms-bold text-xl text-white">Costra</Text>
        <View className="flex-row gap-4">
          <Pressable onPress={() => setIsAddModalVisible(true)}>
            <Plus color="white" size={24} />
          </Pressable>
          <Pressable>
            <MoreVertical color="white" size={22} />
          </Pressable>
        </View>
      </Animated.View>

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 150 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#fff"
            progressViewOffset={40}
          />
        }>
        {/* Large Header Area (Scrolls nicely) */}
        <View style={{ height: HEADER_HEIGHT_MAX }} className="relative w-full justify-center">
          <SafeAreaView className="w-full flex-1">
            {/* Title with Parallax */}
            <Animated.View style={[largeTitleStyle]} className="flex-1 items-center justify-center">
              <Text className="font-sms-bold text-5xl tracking-tight text-white shadow-lg">
                Costra
              </Text>
            </Animated.View>

            {/* Action Buttons (Bottom Right of Header) */}
            <View className="absolute bottom-6 right-6 flex-row gap-6">
              <Pressable onPress={() => setIsAddModalVisible(true)}>
                <Plus color="white" size={30} />
              </Pressable>
              <Pressable>
                <MoreVertical color="white" size={26} />
              </Pressable>
            </View>
          </SafeAreaView>
        </View>

        <Content
          summary={summary}
          groupedExpenses={groupedExpenses}
          onExpensePress={(expense) => Alert.alert('Expense', expense.title)}
          onExpenseLongPress={(expense) =>
            Alert.alert('Delete Expense', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(expense.id) },
            ])
          }
        />
      </Animated.ScrollView>

      <BottomNav />

      <AddExpenseModal
        visible={isAddModalVisible}
        onClose={() => setIsAddModalVisible(false)}
        onAdd={handleAddExpense}
      />
    </View>
  );
};
