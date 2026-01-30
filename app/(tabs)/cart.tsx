import React from 'react';
import { ScrollView, View, Pressable, Text } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Page } from '@/components/page';

const items = [
  { name: 'Butter chicken bowl', kitchen: 'Tandoori Stories', price: 14, qty: 1 },
  { name: 'Arepa trio', kitchen: 'Abuela Rosa', price: 11, qty: 2 },
];

export default function CartScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = 4.5;
  const total = subtotal + delivery;

  return (
    <Page>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, gap: 16, flexGrow: 1 }}
      >
        <Text className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
          Cart
        </Text>
        <View className="gap-3">
          {items.map((item) => (
            <View
              key={item.name}
              className={`flex-row rounded-2xl p-4 border items-center gap-3 ${
                isDark ? 'bg-card-dark border-border-dark' : 'bg-white border-gray-200'
              }`}
            >
              <View className="flex-1 gap-1">
                <Text className={`font-semibold ${isDark ? 'text-white' : 'text-black'}`}>
                  {item.name}
                </Text>
                <Text className={isDark ? 'text-gray-400' : 'text-muted'}>{item.kitchen}</Text>
                <Text className={isDark ? 'text-gray-400' : 'text-muted'}>
                  ${item.price.toFixed(2)}
                </Text>
              </View>
              <View
                className={`rounded-full px-3 py-1.5 border ${
                  isDark ? 'bg-card-dark border-border-dark' : 'bg-amber-100 border-amber-200'
                }`}
              >
                <Text className="font-bold">x{item.qty}</Text>
              </View>
            </View>
          ))}
        </View>

        <View
          className={`rounded-2xl p-4 gap-2 border ${
            isDark ? 'bg-card-dark border-border-dark' : 'bg-orange-50 border-amber-200'
          }`}
        >
          <View className="flex-row justify-between">
            <Text className={isDark ? 'text-gray-300' : 'text-black'}>Subtotal</Text>
            <Text className={isDark ? 'text-white' : 'text-black'}>${subtotal.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className={isDark ? 'text-gray-300' : 'text-black'}>Delivery</Text>
            <Text className={isDark ? 'text-white' : 'text-black'}>${delivery.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between pt-2">
            <Text className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>Total</Text>
            <Text className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </View>

        <Pressable className="bg-primary rounded-2xl py-4 items-center active:opacity-90">
          <Text className="text-white font-bold text-base">Checkout</Text>
        </Pressable>
      </ScrollView>
    </Page>
  );
}
