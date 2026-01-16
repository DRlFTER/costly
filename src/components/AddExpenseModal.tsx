import React, { useState } from 'react';
import { View, Text, Modal, Pressable, TextInput, StyleSheet } from 'react-native';
import Animated, { FadeIn, SlideInDown, SlideOutDown } from 'react-native-reanimated';

import { CATEGORY_INFO, type ExpenseCategory, type Expense } from '../types/expense';

interface AddExpenseModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
}

const EXPENSE_CATEGORIES = Object.keys(CATEGORY_INFO) as ExpenseCategory[];

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ visible, onClose, onAdd }) => {
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [type, setType] = useState<'expense' | 'income'>('expense'); // Simple type toggle

  const handleSubmit = () => {
    if (!amount || !title) return;

    // In a real app, you'd handle income vs expense logic more robustly
    // For now, if type is income, we use negative amount to signify "Income" if the app logic supports it (based on previous hacks).

    const numAmount = parseFloat(amount);
    const finalAmount = type === 'income' ? -numAmount : numAmount;

    // Note: The app logic in TransactionItem uses `expense.category === 'other' && expense.amount < 0` for income.
    // So if INCOME, force category 'other' and negative amount.
    const finalCategory = type === 'income' ? 'other' : category;

    onAdd({
      title,
      amount: finalAmount,
      category: finalCategory,
      date: new Date().toISOString(),
      note,
    });

    // Reset
    setAmount('');
    setTitle('');
    setNote('');
    onClose();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent>
      {visible && (
        <View style={StyleSheet.absoluteFill} className="justify-end">
          {/* Backdrop */}
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
            <Animated.View entering={FadeIn} className="flex-1 bg-black/60" />
          </Pressable>

          {/* Smart Bottom Sheet */}
          <Animated.View
            entering={SlideInDown.springify().damping(15)}
            exiting={SlideOutDown}
            className="w-full overflow-hidden rounded-t-[32px] bg-card"
            style={{ maxHeight: '90%' }}>
            {/* Drag Handle Area */}
            <View className="items-center pb-6 pt-3">
              <View className="h-1.5 w-12 rounded-full bg-gray-600" />
            </View>

            {/* Content */}
            <View className="gap-6 px-6 pb-12">
              {/* Header with Type Toggle */}
              <View className="mb-2 flex-row items-center justify-between">
                <Text className="font-sms-bold text-2xl text-white">New Transaction</Text>
                <View className="flex-row rounded-full bg-gray-800 p-1">
                  <Pressable
                    onPress={() => setType('expense')}
                    className={`rounded-full px-4 py-1.5 ${type === 'expense' ? 'bg-expense' : 'transparent'}`}>
                    <Text
                      className={`font-sms-medium ${type === 'expense' ? 'text-white' : 'text-gray-400'}`}>
                      Expense
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setType('income')}
                    className={`rounded-full px-4 py-1.5 ${type === 'income' ? 'bg-income' : 'transparent'}`}>
                    <Text
                      className={`font-sms-medium ${type === 'income' ? 'text-white' : 'text-gray-400'}`}>
                      Income
                    </Text>
                  </Pressable>
                </View>
              </View>

              {/* Amount Input */}
              <View>
                <Text className="font-sms-medium mb-2 ml-1 text-sm text-gray-400">AMOUNT</Text>
                <View className="flex-row items-center rounded-2xl border border-gray-800 bg-black/30 px-4 py-3 focus:border-white">
                  <Text className="mr-2 text-2xl text-white">Rs</Text>
                  <TextInput
                    value={amount}
                    onChangeText={setAmount}
                    placeholder="0.00"
                    placeholderTextColor="#555"
                    keyboardType="numeric"
                    className="font-sms-bold flex-1 text-3xl text-white selection:bg-accent"
                    autoFocus
                  />
                </View>
              </View>

              {/* Title Input */}
              <View>
                <Text className="font-sms-medium mb-2 ml-1 text-sm text-gray-400">TITLE</Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="What is this for?"
                  placeholderTextColor="#555"
                  className="rounded-2xl border border-gray-800 bg-black/30 px-4 py-3.5 text-lg text-white"
                />
              </View>

              {/* Category Selector (Horizontal Scroll) */}
              <View>
                <Text className="font-sms-medium mb-2 ml-1 text-sm text-gray-400">CATEGORY</Text>
                <View className="flex-row flex-wrap gap-2">
                  {EXPENSE_CATEGORIES.map((cat) => {
                    const isSelected = category === cat;
                    return (
                      <Pressable
                        key={cat}
                        onPress={() => setCategory(cat)}
                        className={`flex-row items-center gap-2 rounded-xl border px-4 py-2 ${isSelected ? 'border-white bg-white' : 'border-gray-700 bg-transparent'}`}>
                        <Text className="text-base">{CATEGORY_INFO[cat].icon}</Text>
                        <Text
                          className={`font-sms-medium ${isSelected ? 'text-black' : 'text-gray-300'}`}>
                          {CATEGORY_INFO[cat].label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Note Input (Optional) */}
              <View>
                <Text className="font-sms-medium mb-2 ml-1 text-sm text-gray-400">NOTE</Text>
                <TextInput
                  value={note}
                  onChangeText={setNote}
                  placeholder="Add details..."
                  placeholderTextColor="#555"
                  className="rounded-2xl border border-gray-800 bg-black/30 px-4 py-3.5 text-base text-white"
                />
              </View>

              {/* Action Buttons */}
              <View className="mt-4 flex-row gap-3">
                <Pressable
                  onPress={onClose}
                  className="flex-1 items-center rounded-2xl bg-gray-800 py-4">
                  <Text className="font-sms-bold text-lg text-white">Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={handleSubmit}
                  className="flex-1 items-center rounded-2xl bg-blue-600 py-4">
                  <Text className="font-sms-bold text-lg text-white">Save</Text>
                </Pressable>
              </View>
            </View>
          </Animated.View>
        </View>
      )}
    </Modal>
  );
};
