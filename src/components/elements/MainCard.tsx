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
      className="mb-4 w-full rounded-[30px] bg-card p-6">
      <Text className="font-sms-medium text-base text-muted">Total Balance</Text>
      <Text className="font-sms-bold mt-1 text-4xl text-white">{formatCurrency(balance)}</Text>

      <BalanceChart income={income} expense={summary.thisMonth} />
      <TotalList income={income} expense={summary.thisMonth} />
    </MotiView>
  );
};
