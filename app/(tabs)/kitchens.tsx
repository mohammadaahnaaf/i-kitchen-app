import React from 'react';
import { FlatList, Pressable, View, Image, Text } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Page } from '@/components/page';

type Kitchen = {
  id: string;
  name: string;
  cuisine: string;
  distance: string;
  tags: string[];
  rating: number;
};

const kitchens: Kitchen[] = [
  {
    id: '1',
    name: "Nana's Table",
    cuisine: 'West African',
    distance: '0.9 mi',
    tags: ['Jollof', 'Family-sized'],
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Lena Dumplings',
    cuisine: 'Northern Chinese',
    distance: '1.5 mi',
    tags: ['Frozen ready', 'Vegan'],
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Sazón de Casa',
    cuisine: 'Puerto Rican',
    distance: '2.1 mi',
    tags: ['Mofongo', 'Plant-based'],
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Tigray Spice Lab',
    cuisine: 'Eritrean',
    distance: '1.1 mi',
    tags: ['Injera', 'Gluten-free'],
    rating: 4.8,
  },
];

export default function KitchensScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Page>
      <FlatList
        data={kitchens}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12, flexGrow: 1 }}
        renderItem={({ item }) => (
          <Pressable
            className={`rounded-2xl overflow-hidden border ${
              isDark ? 'bg-card-dark border-border-dark' : 'bg-white border-gray-200'
            }`}
          >
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600' }}
              className="w-full h-36"
            />
            <View className="p-4 gap-1">
              <Text className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-black'}`}>
                {item.name}
              </Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                {item.cuisine}
              </Text>
              <View className="flex-row items-center gap-1.5 mt-1">
                <Text className={`text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  {item.distance}
                </Text>
                <Text className={isDark ? 'text-gray-500' : 'text-gray-400'}>•</Text>
                <Text className={`text-xs ${isDark ? 'text-gray-400' : 'text-muted'}`}>
                  {item.rating.toFixed(1)} ★
                </Text>
              </View>
              <View className="flex-row flex-wrap gap-2 mt-2">
                {item.tags.map((tag) => (
                  <View
                    key={tag}
                    className={`rounded-full px-2.5 py-1.5 border ${
                      isDark ? 'bg-card-dark border-border-dark' : 'bg-gray-100 border-gray-200'
                    }`}
                  >
                    <Text className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-black'}`}>
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </Pressable>
        )}
      />
    </Page>
  );
}
