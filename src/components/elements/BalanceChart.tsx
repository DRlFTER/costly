import React from 'react';
import { View } from 'react-native';
import { MotiView } from 'moti';

interface BalanceChartProps {
  income: number;
  expense: number;
}

export const BalanceChart: React.FC<BalanceChartProps> = ({ income, expense }) => {
  const expensePercentage = income > 0 ? Math.min(100, (expense / income) * 100) : 0;

  return (
    <View className="bg-income mt-4 h-10 w-full overflow-hidden rounded-full">
      <MotiView
        from={{ width: '0%' }}
        animate={{ width: `${expensePercentage}%` }}
        transition={{ type: 'timing', duration: 600 }}
        className="bg-expense h-full"
      />
    </View>
  );
};
