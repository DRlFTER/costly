import React from 'react';
import { Text } from 'react-native';
import { MotiView } from 'moti';

import { BalanceChart } from './BalanceChart';
import { TotalList } from './TotalList';
import type { ExpenseSummary } from '../../types/expense';

interface MainCardProps {
  summary: ExpenseSummary;
  income?: number;
}

const formatCurrency = (amount: number): string => {
  return `Rs ${amount.toLocaleString()}`;
};

export const MainCard: React.FC<MainCardProps> = ({ summary, income = 20000 }) => {
  const balance = income - summary.thisMonth;

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300 }}
      className="bg-card w-full rounded-[30px] p-8">
      <Text className="text-muted text-xl">Total Balance</Text>
      <Text className="mt-2 text-3xl font-bold text-white">{formatCurrency(balance)}</Text>

      <BalanceChart income={income} expense={summary.thisMonth} />
      <TotalList income={income} expense={summary.thisMonth} />
    </MotiView>
  );
};
