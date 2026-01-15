import React from 'react';
import { View, Text } from 'react-native';

interface TitleProps {
  name: string;
}

export const Title: React.FC<TitleProps> = ({ name }) => {
  return (
    <View className="flex h-[35%] w-full items-center justify-center">
      <Text className="text-4xl font-bold text-white">{name}</Text>
    </View>
  );
};
