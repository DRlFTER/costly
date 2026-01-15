import React from 'react';
import { View, Text, Pressable } from 'react-native';

interface TitleCollapsedProps {
  name: string;
  onAddPress?: () => void;
}

export const TitleCollapsed: React.FC<TitleCollapsedProps> = ({ name, onAddPress }) => {
  return (
    <View className="flex h-[10%] w-full flex-row items-end justify-between px-5 pb-5">
      <Text className="text-3xl font-semibold text-white">{name}</Text>
      {onAddPress && (
        <Pressable
          onPress={onAddPress}
          className="bg-card h-10 w-10 items-center justify-center rounded-full active:opacity-70">
          <Text className="text-2xl text-white">+</Text>
        </Pressable>
      )}
    </View>
  );
};
