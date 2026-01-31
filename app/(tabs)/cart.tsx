import { Page } from '@/components/page';
import { useCart } from '@/contexts/cart-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';

const PRIMARY_RED = '#FF3D4C';
const CARD_DARK = '#111827';
const BORDER_DARK = '#1F2937';

export default function CartScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  const delivery = 4.5;
  const grandTotal = total + delivery;

  return (
    <Page>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isDark && { color: '#fff' }]}>Cart</Text>

        {items.length === 0 ? (
          <View style={styles.empty}>
            <Text style={[styles.emptyText, isDark && { color: '#9CA3AF' }]}>
              Your cart is empty. Explore kitchens and add items!
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.itemList}>
              {items.map((item) => (
                <View
                  key={item.id}
                  style={[
                    styles.itemCard,
                    isDark ? { backgroundColor: CARD_DARK, borderColor: BORDER_DARK } : { backgroundColor: '#fff', borderColor: '#E5E7EB' },
                  ]}
                >
                  <View style={styles.itemInfo}>
                    <Text style={[styles.itemName, isDark && { color: '#fff' }]}>{item.name}</Text>
                    <Text style={[styles.itemMeta, isDark && { color: '#9CA3AF' }]}>
                      {item.kitchenName}
                    </Text>
                    <Text style={[styles.itemPrice, isDark && { color: '#9CA3AF' }]}>
                      ${item.price.toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.qtyRow}>
                    <Pressable
                      onPress={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                      style={[styles.qtyBtn, isDark && { backgroundColor: BORDER_DARK }]}
                    >
                      <Ionicons name="remove" size={18} color={isDark ? '#fff' : '#111'} />
                    </Pressable>
                    <Text style={[styles.qtyText, isDark && { color: '#fff' }]}>{item.quantity}</Text>
                    <Pressable
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      style={[styles.qtyBtn, isDark && { backgroundColor: BORDER_DARK }]}
                    >
                      <Ionicons name="add" size={18} color={isDark ? '#fff' : '#111'} />
                    </Pressable>
                  </View>
                  <Pressable
                    onPress={() => removeFromCart(item.id)}
                    style={styles.removeBtn}
                    hitSlop={8}
                  >
                    <Ionicons name="trash-outline" size={20} color={PRIMARY_RED} />
                  </Pressable>
                </View>
              ))}
            </View>

            <View
              style={[
                styles.summary,
                isDark ? { backgroundColor: CARD_DARK, borderColor: BORDER_DARK } : { backgroundColor: '#FFF7ED', borderColor: '#F59E0B' },
              ]}
            >
              <View style={styles.summaryRow}>
                <Text style={isDark ? { color: '#D1D5DB' } : { color: '#111' }}>Subtotal</Text>
                <Text style={isDark ? { color: '#fff' } : { color: '#111' }}>${total.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={isDark ? { color: '#D1D5DB' } : { color: '#111' }}>Delivery</Text>
                <Text style={isDark ? { color: '#fff' } : { color: '#111' }}>${delivery.toFixed(2)}</Text>
              </View>
              <View style={[styles.summaryRow, styles.summaryTotal]}>
                <Text style={[styles.totalLabel, isDark && { color: '#fff' }]}>Total</Text>
                <Text style={[styles.totalValue, isDark && { color: '#fff' }]}>
                  ${grandTotal.toFixed(2)}
                </Text>
              </View>
            </View>


          </>
        )}

      </ScrollView>
      <StatusBar backgroundColor={colorScheme === 'dark' ? '#111827' : '#FF3D4C'} />
    </Page>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111', marginBottom: 16 },
  empty: { paddingVertical: 48, alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#6B7280', textAlign: 'center' },
  itemList: { gap: 12, marginBottom: 16 },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  itemInfo: { flex: 1, gap: 2 },
  itemName: { fontSize: 16, fontWeight: '600', color: '#111' },
  itemMeta: { fontSize: 14, color: '#6B7280' },
  itemPrice: { fontSize: 14, color: '#6B7280' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { fontSize: 16, fontWeight: '600', minWidth: 24, textAlign: 'center', color: '#111' },
  removeBtn: { padding: 8 },
  summary: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
    marginBottom: 16,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryTotal: { paddingTop: 8, marginTop: 4, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.1)' },
  totalLabel: { fontWeight: 'bold', fontSize: 18, color: '#111' },
  totalValue: { fontWeight: 'bold', fontSize: 18, color: '#111' },
  clearBtn: {
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    marginBottom: 8,
  },
  clearBtnText: { fontWeight: '600', fontSize: 16 },
  checkoutBtn: {
    backgroundColor: PRIMARY_RED,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  checkoutBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
