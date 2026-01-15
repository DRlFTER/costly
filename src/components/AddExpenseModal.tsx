import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MotiView } from 'moti';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { CATEGORY_INFO, type ExpenseCategory, type Expense } from '../types/expense';

interface AddExpenseModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const QUICK_AMOUNTS = [5, 10, 20, 50, 100];

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ visible, onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('other');
  const [note, setNote] = useState('');

  const buttonScale = useSharedValue(1);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handleSubmit = useCallback(() => {
    if (!title.trim() || !amount || parseFloat(amount) <= 0) {
      return;
    }

    onAdd({
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString(),
      note: note.trim() || undefined,
    });

    // Reset form
    setTitle('');
    setAmount('');
    setCategory('other');
    setNote('');
    onClose();
  }, [title, amount, category, note, onAdd, onClose]);

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const categories = Object.entries(CATEGORY_INFO) as [
    ExpenseCategory,
    (typeof CATEGORY_INFO)[ExpenseCategory],
  ][];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 bg-gray-50">
        {/* Samsung One UI Style Header - At top but content scrollable */}
        <View className="bg-white px-6 pb-4 pt-6">
          <View className="flex-row items-center justify-between">
            <Pressable onPress={onClose} className="py-2 pr-4">
              <Text className="text-base font-medium text-gray-500">Cancel</Text>
            </Pressable>
            <Text className="text-lg font-bold text-gray-900">Add Expense</Text>
            <View className="w-16" />
          </View>
        </View>

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Amount Input - Large and Centered (One UI Style) */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            className="items-center bg-white px-6 pb-8 pt-4">
            <Text className="mb-2 text-sm font-medium text-gray-500">Amount</Text>
            <View className="flex-row items-center">
              <Text className="text-4xl font-light text-gray-400">$</Text>
              <TextInput
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
                placeholder="0.00"
                placeholderTextColor="#D1D5DB"
                className="text-5xl font-bold text-gray-900"
                style={{ minWidth: 120, textAlign: 'center' }}
              />
            </View>

            {/* Quick Amount Buttons */}
            <View className="mt-6 flex-row flex-wrap justify-center">
              {QUICK_AMOUNTS.map((value) => (
                <Pressable
                  key={value}
                  onPress={() => handleQuickAmount(value)}
                  className="m-1 rounded-full bg-gray-100 px-5 py-2 active:bg-gray-200">
                  <Text className="text-sm font-semibold text-gray-700">${value}</Text>
                </Pressable>
              ))}
            </View>
          </MotiView>

          {/* Title Input */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 100 }}
            className="mx-4 mb-4 overflow-hidden rounded-2xl bg-white">
            <View className="p-4">
              <Text className="mb-2 text-sm font-medium text-gray-500">Description</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="What did you spend on?"
                placeholderTextColor="#9CA3AF"
                className="text-base text-gray-900"
                style={{ fontSize: 16 }}
              />
            </View>
          </MotiView>

          {/* Category Selection - Samsung One UI Grid Style */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 200 }}
            className="mx-4 mb-4 overflow-hidden rounded-2xl bg-white p-4">
            <Text className="mb-4 text-sm font-medium text-gray-500">Category</Text>
            <View className="flex-row flex-wrap">
              {categories.map(([key, info]) => (
                <Pressable
                  key={key}
                  onPress={() => setCategory(key)}
                  className="w-1/4 items-center p-2">
                  <MotiView
                    animate={{
                      scale: category === key ? 1.1 : 1,
                      backgroundColor: category === key ? `${info.color}30` : '#F3F4F6',
                    }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="mb-2 h-14 w-14 items-center justify-center rounded-2xl">
                    <Text className="text-2xl">{info.icon}</Text>
                  </MotiView>
                  <Text
                    className={`text-center text-xs ${
                      category === key ? 'font-semibold text-gray-900' : 'text-gray-600'
                    }`}
                    numberOfLines={1}>
                    {info.label.split(' ')[0]}
                  </Text>
                </Pressable>
              ))}
            </View>
          </MotiView>

          {/* Note Input */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300, delay: 300 }}
            className="mx-4 mb-6 overflow-hidden rounded-2xl bg-white">
            <View className="p-4">
              <Text className="mb-2 text-sm font-medium text-gray-500">Note (optional)</Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Add a note..."
                placeholderTextColor="#9CA3AF"
                multiline
                numberOfLines={3}
                className="text-base text-gray-900"
                style={{ fontSize: 16, minHeight: 60, textAlignVertical: 'top' }}
              />
            </View>
          </MotiView>
        </ScrollView>

        {/* Bottom Action Button - Samsung One UI Style (Within Thumb Reach) */}
        <MotiView
          from={{ opacity: 0, translateY: 50 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'spring', damping: 15, delay: 400 }}
          className="bg-white px-6 pb-10 pt-4"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.05,
            shadowRadius: 12,
            elevation: 10,
          }}>
          <AnimatedPressable
            onPress={handleSubmit}
            onPressIn={() => {
              buttonScale.value = withSpring(0.95);
            }}
            onPressOut={() => {
              buttonScale.value = withSpring(1);
            }}
            style={buttonAnimatedStyle}
            className={`items-center rounded-2xl py-4 ${
              title.trim() && amount && parseFloat(amount) > 0 ? 'bg-blue-500' : 'bg-gray-300'
            }`}>
            <Text className="text-lg font-bold text-white">Add Expense</Text>
          </AnimatedPressable>
        </MotiView>
      </KeyboardAvoidingView>
    </Modal>
  );
};
