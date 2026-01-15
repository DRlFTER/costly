import React from 'react';
import { View, Text } from 'react-native';

interface TotalListProps {
  income: number;
  expense: number;
}

const formatCurrency = (amount: number): string => {
  return `Rs ${amount.toLocaleString()}`;
};

export const TotalList: React.FC<TotalListProps> = ({ income, expense }) => {
  const items = [
    { color: 'bg-income', name: 'Income', value: income },
    { color: 'bg-expense', name: 'Expenses', value: expense },
  ];

  return (
    <View className="mt-4 w-full gap-3">
      {items.map((item, index) => (
        <View key={index} className="flex-row items-center">
          <View className={`h-3 w-3 rounded-full ${item.color}`} />
          <Text className="ml-4 text-lg text-white">{item.name}</Text>
          <Text className="ml-auto text-lg text-white">{formatCurrency(item.value)}</Text>
        </View>
      ))}
    </View>
  );
};
