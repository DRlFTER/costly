import React from 'react';
import { View, Text } from 'react-native';

interface TotalListProps {
  income: number;
  expense: number;
}

const formatCurrency = (amount: number): string => {
  return `Rs ${amount.toLocaleString()}`;
};

const Row = ({ label, amount, dotColor }: { label: string; amount: number; dotColor: string }) => (
  <View className="flex-row items-center justify-between py-1">
    <View className="flex-row items-center gap-3">
      <View className={`h-3 w-3 rounded-full ${dotColor}`} />
      <Text className="font-sms-medium text-base text-white">{label}</Text>
    </View>
    <Text className="font-sms-medium text-base text-white">{formatCurrency(amount)}</Text>
  </View>
);

export const TotalList: React.FC<TotalListProps> = ({ income, expense }) => {
  return (
    <View className="gap-2">
      <Row label="Income" amount={income} dotColor="bg-income" />
      <Row label="Expenses" amount={expense} dotColor="bg-expense" />
    </View>
  );
};
