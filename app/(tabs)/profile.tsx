import React from 'react';
import { ScrollView, View, Pressable, Text } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Page } from '@/components/page';

const orders = [
  { id: '#4521', title: 'Jerk chicken plate', status: 'On the way', eta: '12 min' },
  { id: '#4388', title: 'Arepa trio', status: 'Delivered', eta: 'Yesterday' },
];

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';

  const handleLogout = () => {
    router.replace('/login');
  };

  return (
    <Page>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, gap: 16, flexGrow: 1 }}
      >
        <Text className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
          Profile
        </Text>

        <View
          className={`rounded-2xl p-4 gap-2 border ${
            isDark ? 'bg-card-dark border-border-dark' : 'bg-white border-gray-200'
          }`}
        >
          <Text className="text-lg font-bold text-black dark:text-white">Hi, Amina</Text>
          <Text className={isDark ? 'text-gray-400' : 'text-muted'}>
            Food lover • Member since 2024
          </Text>
          <View className="flex-row items-center gap-1.5 mt-2">
            <Text className="font-semibold text-black dark:text-white">$38</Text>
            <Text className={isDark ? 'text-gray-400' : 'text-muted'}>wallet balance</Text>
          </View>
        </View>

        <View
          className={`rounded-2xl p-4 gap-2 border ${
            isDark ? 'bg-card-dark border-border-dark' : 'bg-white border-gray-200'
          }`}
        >
          <Text className="text-lg font-bold text-black dark:text-white">Order list</Text>
          <View className="gap-2.5 mt-2">
            {orders.map((order) => (
              <View key={order.id} className="flex-row items-center justify-between gap-3">
                <View className="flex-1">
                  <Text className="font-semibold text-black dark:text-white">{order.title}</Text>
                  <Text className={isDark ? 'text-gray-400' : 'text-muted'}>{order.id}</Text>
                </View>
                <View className="items-end">
                  <View className="bg-sky-100 dark:bg-sky-900/30 rounded-xl px-2.5 py-1.5">
                    <Text className="font-bold text-primary text-sm">{order.status}</Text>
                  </View>
                  <Text className={isDark ? 'text-gray-400' : 'text-muted'}>{order.eta}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className="gap-2.5">
          <Link href="/order-list" asChild>
            <Pressable className="bg-primary rounded-2xl py-4 items-center active:opacity-90">
              <Text className="text-white font-bold text-base">View orders</Text>
            </Pressable>
          </Link>
          <Link href="/order-track" asChild>
            <Pressable className="rounded-2xl py-4 items-center border border-primary active:opacity-90">
              <Text className="font-bold text-base text-primary">Track current order</Text>
            </Pressable>
          </Link>
          <Link href="/login" asChild>
            <Pressable className="bg-primary rounded-2xl py-4 items-center active:opacity-90">
              <Text className="text-white font-bold text-base">Log in</Text>
            </Pressable>
          </Link>
          <Pressable
            onPress={handleLogout}
            className="rounded-2xl py-4 items-center border border-primary active:opacity-90"
          >
            <Text className="font-bold text-base text-primary">Log out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Page>
  );
}
