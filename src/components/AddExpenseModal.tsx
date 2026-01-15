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
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { CATEGORY_INFO, type ExpenseCategory, type Expense } from '../types/expense';

interface AddExpenseModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const QUICK_AMOUNTS = [50, 100, 200, 500, 1000];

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
        className="bg-background flex-1">
        {/* Header */}
        <View className="bg-card flex-row items-center justify-between px-5 pb-4 pt-6">
          <Pressable onPress={onClose} className="py-2 pr-4 active:opacity-70">
            <Text className="text-muted text-base font-medium">Cancel</Text>
          </Pressable>
          <Text className="text-lg font-bold text-white">Add Expense</Text>
          <View className="w-16" />
        </View>

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Amount Input */}
          <MotiView
            from={{ opacity: 0, translateY: 15 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 200 }}
            className="bg-card items-center px-6 pb-8 pt-6">
            <Text className="text-muted mb-3 text-base">Amount</Text>
            <View className="flex-row items-center">
              <Text className="text-muted text-4xl font-light">Rs</Text>
              <TextInput
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor="#9A999E"
                className="ml-2 text-5xl font-bold text-white"
                style={{ minWidth: 100, textAlign: 'center' }}
              />
            </View>

            {/* Quick Amount Buttons */}
            <View className="mt-6 flex-row flex-wrap justify-center gap-2">
              {QUICK_AMOUNTS.map((value) => (
                <Pressable
                  key={value}
                  onPress={() => handleQuickAmount(value)}
                  className="bg-background rounded-full px-5 py-2 active:opacity-70">
                  <Text className="text-sm font-medium text-white">Rs {value}</Text>
                </Pressable>
              ))}
            </View>
          </MotiView>

          {/* Title Input */}
          <MotiView
            from={{ opacity: 0, translateY: 15 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 200, delay: 50 }}
            className="rounded-4xl bg-card mx-4 mt-5 p-5">
            <Text className="text-muted mb-2 text-base">Description</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="What did you spend on?"
              placeholderTextColor="#9A999E"
              className="text-lg text-white"
            />
          </MotiView>

          {/* Category Selection */}
          <MotiView
            from={{ opacity: 0, translateY: 15 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 200, delay: 100 }}
            className="rounded-4xl bg-card mx-4 mt-4 p-5">
            <Text className="text-muted mb-4 text-base">Category</Text>
            <View className="flex-row flex-wrap">
              {categories.map(([key, info]) => (
                <Pressable
                  key={key}
                  onPress={() => setCategory(key)}
                  className="w-1/4 items-center p-2">
                  <MotiView
                    animate={{
                      scale: category === key ? 1.05 : 1,
                      backgroundColor: category === key ? `${info.color}40` : '#000000',
                    }}
                    transition={{ type: 'timing', duration: 150 }}
                    className="mb-2 h-12 w-12 items-center justify-center rounded-2xl">
                    <Text className="text-xl">{info.icon}</Text>
                  </MotiView>
                  <Text
                    className={`text-center text-xs ${
                      category === key ? 'font-semibold text-white' : 'text-muted'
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
            from={{ opacity: 0, translateY: 15 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 200, delay: 150 }}
            className="rounded-4xl bg-card mx-4 mb-6 mt-4 p-5">
            <Text className="text-muted mb-2 text-base">Note (optional)</Text>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Add a note..."
              placeholderTextColor="#9A999E"
              multiline
              numberOfLines={3}
              className="text-lg text-white"
              style={{ minHeight: 60, textAlignVertical: 'top' }}
            />
          </MotiView>
        </ScrollView>

        {/* Bottom Action Button */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 200, delay: 200 }}
          className="bg-card px-5 pb-10 pt-4">
          <AnimatedPressable
            onPress={handleSubmit}
            onPressIn={() => {
              buttonScale.value = withTiming(0.97, { duration: 100 });
            }}
            onPressOut={() => {
              buttonScale.value = withTiming(1, { duration: 100 });
            }}
            style={buttonAnimatedStyle}
            className={`items-center rounded-2xl py-4 ${
              title.trim() && amount && parseFloat(amount) > 0 ? 'bg-income' : 'bg-background'
            }`}>
            <Text
              className={`text-lg font-bold ${
                title.trim() && amount && parseFloat(amount) > 0 ? 'text-white' : 'text-muted'
              }`}>
              Add Expense
            </Text>
          </AnimatedPressable>
        </MotiView>
      </KeyboardAvoidingView>
    </Modal>
  );
};
