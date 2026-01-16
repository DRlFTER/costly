import React from 'react';
import { View } from 'react-native';

interface BalanceChartProps {
  income: number;
  expense: number;
}

export const BalanceChart: React.FC<BalanceChartProps> = ({ income, expense }) => {
  // If income is 0, avoid division by zero
  const safeIncome = income > 0 ? income : 1;
  const expensePercentage = Math.min((expense / safeIncome) * 100, 100);

  return (
    <View className="my-6 h-6 w-full flex-row overflow-hidden rounded-full bg-income">
      <View className="h-full bg-expense" style={{ width: `${expensePercentage}%` }} />
      {/* The rest is bg-income (teal) for Balance */}
    </View>
  );
};
