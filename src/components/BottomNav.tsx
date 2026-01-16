import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Wallet, User as ProfileIcon } from 'lucide-react-native'; // Renaming to avoid conflict if any

export const BottomNav = () => {
  return (
    <View className="absolute bottom-0 left-0 right-0 h-32 justify-end">
      {/*
            Progressive Blur / Gradient Effect:
            1. BlurView creates the glass effect.
            2. LinearGradient creates the fade from transparent at top to black at bottom.
            The user requested "bottom blur high top low" and "opacity bottom 1 top 0".
            Without a mask for the blur radius, we can settle for a gradient opacity over a blur,
            or just the gradient opacity which hides the content behind it effectively.
         */}
      <BlurView intensity={20} className="absolute inset-0" tint="dark" />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.9)', '#000000']}
        locations={[0, 0.4, 1]}
        className="absolute inset-0"
      />

      <View className="flex-row items-end justify-around pb-8">
        <Pressable className="items-center gap-1 opacity-100">
          <Home color="white" size={24} fill="white" />
          <Text className="font-sms-medium text-xs text-white">Home</Text>
        </Pressable>

        <Pressable className="items-center gap-1 opacity-50">
          <Wallet color="white" size={24} />
          <Text className="font-sms-medium text-xs text-white">Wallet</Text>
        </Pressable>

        <Pressable className="items-center gap-1 opacity-50">
          <ProfileIcon color="white" size={24} />
          <Text className="font-sms-medium text-xs text-white">Profile</Text>
        </Pressable>
      </View>
    </View>
  );
};
