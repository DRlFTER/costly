import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MotiView } from 'moti';

import type { ExpenseSummary as ExpenseSummaryType } from '../types/expense';
import { formatCurrency } from '../utils/helpers';

interface ExpenseSummaryProps {
  summary: ExpenseSummaryType;
}

type PeriodKey = 'today' | 'thisWeek' | 'thisMonth';

export const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({ summary }) => {
  const [selectedPeriod, setSelectedPeriod] = React.useState<PeriodKey>('thisMonth');

  const periods: { key: PeriodKey; label: string; value: number }[] = [
    { key: 'today', label: 'Today', value: summary.today },
    { key: 'thisWeek', label: 'This Week', value: summary.thisWeek },
    { key: 'thisMonth', label: 'This Month', value: summary.thisMonth },
  ];

  const selectedValue = periods.find((p) => p.key === selectedPeriod)?.value ?? 0;

  return (
    <MotiView
      from={{ opacity: 0, translateY: -20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 400 }}
      className="mx-4 mb-4 overflow-hidden rounded-3xl bg-blue-500"
      style={{
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
      }}>
      {/* Main Amount Display */}
      <View className="items-center px-6 pb-4 pt-8">
        <Text className="font-sms-medium mb-1 text-sm text-blue-100">Total Spent</Text>
        <MotiView
          key={selectedValue}
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}>
          <Text className="font-sms-bold text-4xl text-white">{formatCurrency(selectedValue)}</Text>
        </MotiView>
      </View>

      {/* Period Selector - Samsung One UI Style Tabs */}
      <View className="flex-row rounded-t-3xl bg-white/10 p-2">
        {periods.map((period) => (
          <Pressable
            key={period.key}
            onPress={() => setSelectedPeriod(period.key)}
            className="flex-1">
            <MotiView
              animate={{
                backgroundColor:
                  selectedPeriod === period.key ? 'rgba(255,255,255,0.2)' : 'transparent',
              }}
              transition={{ type: 'timing', duration: 200 }}
              className="items-center rounded-2xl py-3">
              <Text
                className={`text-sm font-semibold ${
                  selectedPeriod === period.key ? 'text-white' : 'text-blue-200'
                }`}>
                {period.label}
              </Text>
              <Text
                className={`mt-0.5 text-xs ${
                  selectedPeriod === period.key ? 'text-white' : 'text-blue-200'
                }`}>
                {formatCurrency(period.value)}
              </Text>
            </MotiView>
          </Pressable>
        ))}
      </View>
    </MotiView>
  );
};
