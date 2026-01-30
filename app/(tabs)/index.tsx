import { Page } from '@/components/page';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const PRIMARY_RED = '#FF3D4C';
const CATEGORY_BG_LIGHT = '#FBEAAB';
const CARD_DARK = '#111827';
const BORDER_DARK = '#1F2937';
const TEXT_LIGHT = '#111827';
const TEXT_DARK = '#F8FAFC';
const MUTED_LIGHT = '#6B7280';
const MUTED_DARK = '#9CA3AF';
const BORDER_LIGHT = '#E5E7EB';
const ACCENT_DARK = '#F59E0B';

const categories = [
  { name: 'Near Me', icon: 'location' },
  { name: 'Big Promo', icon: 'pricetag' },
  { name: 'Best Seller', icon: 'star' },
  { name: 'Budget Meal', icon: 'restaurant' },
  { name: 'Healthy Food', icon: 'leaf' },
  { name: 'Open 24 Hours', icon: 'time' },
  { name: 'Popular Restaurant', icon: 'business' },
  { name: 'More', icon: 'grid' },
];

const cuisines = [
  { name: 'Chicken', image: 'https://images.unsplash.com/photo-1567620832903-0fc676de3066?w=200' },
  { name: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200' },
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200' },
  { name: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200' },
  { name: 'Salad', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200' },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const textColor = isDark ? TEXT_DARK : TEXT_LIGHT;
  const mutedColor = isDark ? MUTED_DARK : MUTED_LIGHT;
  const categoryCircleBg = isDark ? BORDER_DARK : CATEGORY_BG_LIGHT;
  const categoryIconColor = isDark ? ACCENT_DARK : PRIMARY_RED;
  const cardBg = isDark ? CARD_DARK : '#FFFFFF';
  const cardBorder = isDark ? BORDER_DARK : BORDER_LIGHT;

  return (
    <Page>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero: red/dark curved area with headline + illustration */}
        <View
          style={[
            styles.hero,
            { backgroundColor: isDark ? CARD_DARK : PRIMARY_RED },
          ]}
        >
          <View style={styles.heroRow}>
            <View style={styles.heroTextWrap}>
              <Text style={styles.heroTitle}>
                Hungry? We've Got You Covered!
              </Text>
            </View>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=160&q=80',
              }}
              style={styles.heroImg}
            />
          </View>
        </View>

        {/* Category grid - icon bg and text matched to theme */}
        <View style={styles.categoryWrap}>
          <View style={styles.categoryGrid}>
            {categories.map((cat) => (
              <Pressable key={cat.name} style={styles.categoryItem}>
                <View
                  style={[
                    styles.categoryCircle,
                    {
                      backgroundColor: categoryCircleBg,
                      borderColor: isDark ? BORDER_DARK : BORDER_LIGHT,
                    },
                  ]}
                >
                  <Ionicons
                    name={cat.icon as any}
                    size={24}
                    color={categoryIconColor}
                  />
                </View>
                <Text
                  style={[styles.categoryLabel, { color: textColor }]}
                  numberOfLines={2}
                >
                  {cat.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Cuisines - text visible */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Cuisines
            </Text>
            <Link href="/(tabs)/kitchens" asChild>
              <Pressable>
                <Text style={styles.viewAll}>View All</Text>
              </Pressable>
            </Link>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cuisineScroll}
          >
            {cuisines.map((c) => (
              <Pressable key={c.name} style={styles.cuisineItem}>
                <Image
                  source={{ uri: c.image }}
                  style={[
                    styles.cuisineImage,
                    { borderColor: cardBorder },
                  ]}
                />
                <Text style={[styles.cuisineLabel, { color: textColor }]}>
                  {c.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Special For You - card and placeholder text matched to theme */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Special For You
            </Text>
            <Link href="/(tabs)/discover" asChild>
              <Pressable>
                <Text style={styles.viewAll}>View All</Text>
              </Pressable>
            </Link>
          </View>
          <View
            style={[
              styles.personalizedCard,
              {
                backgroundColor: cardBg,
                borderColor: cardBorder,
              },
            ]}
          >
            <Text style={[styles.personalizedPlaceholder, { color: mutedColor }]}>
              Personalized picks will show here
            </Text>
          </View>
        </View>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 24 },
  hero: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  heroTextWrap: { flex: 1, paddingRight: 12 },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 30,
    color: '#FFFFFF',
  },
  heroImg: { width: 96, height: 96, borderRadius: 16 },
  categoryWrap: { paddingHorizontal: 16, marginTop: 24 },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: { width: '22%', alignItems: 'center', marginBottom: 24 },
  categoryCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  section: { marginTop: 8, paddingHorizontal: 16 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_RED,
  },
  cuisineScroll: { gap: 16, paddingRight: 16 },
  cuisineItem: { alignItems: 'center', width: 80 },
  cuisineImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
  },
  cuisineLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
  },
  personalizedCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    minHeight: 120,
  },
  personalizedPlaceholder: {
    fontSize: 14,
  },
});
