import { useData } from '@/contexts/data-context';
import { Page } from '@/components/page';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Link } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, View, Image, Text } from 'react-native';

export default function KitchensScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { kitchens } = useData();

  return (
    <Page>
      <FlatList
        data={kitchens}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12, flexGrow: 1 }}
        renderItem={({ item }) => (
          <Link href={`/kitchen/${item.id}`} asChild>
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
          </Link>
        )}
      />
    </Page>
  );
}
