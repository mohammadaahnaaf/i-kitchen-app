import { useColorScheme, useToggleColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function AppHeader() {
  const colorScheme = useColorScheme();
  const toggleScheme = useToggleColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView
      edges={['top']}
      className={isDark ? 'bg-card-dark' : 'bg-primary'}
    >
      <View className="px-4 pb-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <Ionicons name="location" size={20} color="white" />
            <Text className="text-white text-sm font-medium opacity-90">
              Uttara, Dhaka 1229
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <Pressable
              onPress={toggleScheme}
              className="w-10 h-10 rounded-full bg-white/20 items-center justify-center"
              accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <Ionicons
                name={isDark ? 'sunny' : 'moon-outline'}
                size={22}
                color="white"
              />
            </Pressable>
            <Pressable className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
              <Ionicons name="search" size={22} color="white" />
            </Pressable>
            <Pressable className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
              <Ionicons name="notifications-outline" size={22} color="white" />
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
