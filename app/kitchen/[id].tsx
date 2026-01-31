import { useCart } from '@/contexts/cart-context';
import { useData } from '@/contexts/data-context';
import { Page } from '@/components/page';
import type { ProductCategory } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PRIMARY_RED = '#FF3D4C';
const CARD_DARK = '#111827';
const BORDER_DARK = '#1F2937';
const TEXT_LIGHT = '#111827';
const TEXT_DARK = '#F8FAFC';
const MUTED_LIGHT = '#6B7280';
const MUTED_DARK = '#9CA3AF';
const BORDER_LIGHT = '#E5E7EB';

const CATEGORY_ORDER: ProductCategory[] = ['Appetizer', 'Main', 'Dessert', 'Drink', 'Snack'];

export default function KitchenDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { kitchens, getProductsByKitchenGroupedByCategory } = useData();
  const { addToCart, items } = useCart();

  const kitchen = kitchens.find((k) => k.id === id);
  const grouped = id ? getProductsByKitchenGroupedByCategory(id) : null;
  const kitchenCartTotal = id
    ? items
        .filter((i) => i.kitchenId === id)
        .reduce((sum, i) => sum + i.price * i.quantity, 0)
    : 0;
  const kitchenCartCount = id ? items.filter((i) => i.kitchenId === id).reduce((s, i) => s + i.quantity, 0) : 0;

  const textColor = isDark ? TEXT_DARK : TEXT_LIGHT;
  const mutedColor = isDark ? MUTED_DARK : MUTED_LIGHT;
  const cardBg = isDark ? CARD_DARK : '#FFFFFF';
  const cardBorder = isDark ? BORDER_DARK : BORDER_LIGHT;

  if (!kitchen || !grouped) {
    return (
      <Page>
        <View style={styles.centered}>
          <Text style={{ color: isDark ? '#fff' : '#000' }}>Kitchen not found</Text>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>Go back</Text>
          </Pressable>
        </View>
      </Page>
    );
  }

  const headerPaddingTop = 16 + insets.top;

  return (
    <Page>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { backgroundColor: isDark ? CARD_DARK : PRIMARY_RED, paddingTop: headerPaddingTop }]}>
          <Pressable onPress={() => router.back()} style={styles.headerBack}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <Text style={styles.headerTitle}>{kitchen.name}</Text>
          <Text style={styles.headerSubtitle}>{kitchen.cuisine}</Text>
          <View style={styles.headerMeta}>
            <Text style={styles.headerMetaText}>{kitchen.distance}</Text>
            <Text style={styles.headerMetaText}>•</Text>
            <Text style={styles.headerMetaText}>{kitchen.rating.toFixed(1)} ★</Text>
          </View>
        </View>

        {CATEGORY_ORDER.map((category) => {
          const products = grouped[category];
          if (!products || products.length === 0) return null;
          return (
            <View key={category} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: textColor }]}>{category}</Text>
              <View style={styles.productList}>
                {products.map((product) => (
                  <View
                    key={product.id}
                    style={[styles.productCard, { backgroundColor: cardBg, borderColor: cardBorder }]}
                  >
                    {product.image ? (
                      <Image
                        source={{ uri: product.image }}
                        style={styles.productThumb}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={[styles.productThumb, styles.productThumbPlaceholder]}>
                        <Ionicons name="restaurant-outline" size={28} color={mutedColor} />
                      </View>
                    )}
                    <View style={styles.productInfo}>
                      <Text style={[styles.productName, { color: textColor }]}>{product.name}</Text>
                      {product.description ? (
                        <Text style={[styles.productDesc, { color: mutedColor }]} numberOfLines={1}>
                          {product.description}
                        </Text>
                      ) : null}
                      <Text style={[styles.productPrice, { color: textColor }]}>
                        ${product.price.toFixed(2)}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() =>
                        addToCart(
                          product.id,
                          kitchen.id,
                          kitchen.name,
                          product.name,
                          product.price,
                          1,
                          product.image
                        )
                      }
                      style={styles.addBtn}
                    >
                      <Ionicons name="add" size={24} color="#fff" />
                    </Pressable>
                  </View>
                ))}
              </View>
            </View>
          );
        })}

        {/* Floating Add to cart bar */}
        {kitchenCartCount > 0 && (
          <View
            style={[
              styles.footerBar,
              { backgroundColor: PRIMARY_RED, paddingBottom: Math.max(insets.bottom, 16) },
            ]}
          >
            <View style={styles.footerLeft}>
              <Text style={styles.footerLabel}>Total Price</Text>
              <Text style={styles.footerTotal}>${kitchenCartTotal.toFixed(2)}</Text>
            </View>
            <Pressable
              onPress={() => router.replace('/(tabs)/cart')}
              style={styles.footerBtn}
            >
              <Ionicons name="cart" size={22} color={PRIMARY_RED} />
              <Text style={styles.footerBtnText}>Add to cart</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  backBtn: { marginTop: 16, paddingVertical: 12, paddingHorizontal: 24, backgroundColor: PRIMARY_RED, borderRadius: 12 },
  backBtnText: { color: '#fff', fontWeight: '600' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerBack: { alignSelf: 'flex-start', marginBottom: 12 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 16, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  headerMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  headerMetaText: { fontSize: 14, color: 'rgba(255,255,255,0.85)' },
  section: { paddingHorizontal: 16, marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  productList: { gap: 12 },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  productThumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  productThumbPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  productInfo: { flex: 1, gap: 4, minWidth: 0 },
  productName: { fontSize: 16, fontWeight: '600' },
  productDesc: { fontSize: 14 },
  productPrice: { fontSize: 16, fontWeight: '700' },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PRIMARY_RED,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  footerLeft: {},
  footerLabel: { fontSize: 13, color: 'rgba(255,255,255,0.9)' },
  footerTotal: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 2 },
  footerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  footerBtnText: { color: PRIMARY_RED, fontWeight: '700', fontSize: 16 },
});
