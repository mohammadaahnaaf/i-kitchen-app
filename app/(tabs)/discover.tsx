import React from 'react';
import { ScrollView, View, Pressable, Text } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Page } from '@/components/page';

const categories = ['All', 'Meals', 'Snacks', 'Desserts', 'Meal Prep', 'Drinks'];
const cuisines = ['Indian', 'Mexican', 'Caribbean', 'Thai', 'Ethiopian', 'Greek'];
const types = ['Pickup', 'Delivery', 'Schedule', 'Family-size'];
const locations = ['Near me', 'Downtown', 'Midtown', 'Uptown'];

const foods = [
  { name: 'Butter chicken bowl', kitchen: 'Tandoori Stories', price: '$14', tag: 'Spicy' },
  { name: 'Arepa trio', kitchen: 'Abuela Rosa', price: '$11', tag: 'Gluten-free' },
  { name: 'Jerk chicken plate', kitchen: 'Island Flames', price: '$16', tag: 'Hot' },
  { name: 'Knafeh squares', kitchen: 'Habibi Sweets', price: '$9', tag: 'Sweet' },
];

const Pill = ({ label }: { label: string }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Pressable
      className={`rounded-full px-4 py-2 border ${
        isDark ? 'bg-card-dark border-border-dark' : 'bg-orange-50 border-amber-200'
      }`}
    >
      <Text className="font-bold text-primary">{label}</Text>
    </Pressable>
  );
};

const Section = ({ title, data }: { title: string; data: string[] }) => (
  <View className="gap-2.5">
    <Text className="text-lg font-bold text-black dark:text-white">{title}</Text>
    <View className="flex-row flex-wrap gap-2.5">
      {data.map((item) => (
        <Pill key={item} label={item} />
      ))}
    </View>
  </View>
);

export default function DiscoverScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Page>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, gap: 16, flexGrow: 1 }}
      >
        <Text className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
          Filters
        </Text>
        <Section title="Categories" data={categories} />
        <Section title="Cuisines" data={cuisines} />
        <Section title="Order type" data={types} />
        <Section title="Location" data={locations} />

        <View className="gap-2.5">
          <Text className="text-lg font-bold text-black dark:text-white">Food picks</Text>
          <View className="gap-3">
            {foods.map((item) => (
              <Pressable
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
                  <Text className={isDark ? 'text-gray-400' : 'text-muted'}>{item.price}</Text>
                </View>
                <View
                  className={`rounded-full px-2.5 py-1.5 ${
                    isDark ? 'bg-card-dark' : 'bg-amber-100'
                  }`}
                >
                  <Text className="font-bold text-amber-800 dark:text-amber-200">{item.tag}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </Page>
  );
}
