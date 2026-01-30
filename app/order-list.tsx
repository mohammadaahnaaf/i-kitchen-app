import React from 'react';
import { ScrollView, StyleSheet, View, Pressable } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Page } from '@/components/page';

const orders = [
  { id: '#4521', title: 'Jerk chicken plate', status: 'On the way', eta: '12 min' },
  { id: '#4388', title: 'Arepa trio', status: 'Delivered', eta: 'Yesterday' },
  { id: '#4320', title: 'Butter chicken bowl', status: 'Delivered', eta: 'Jan 14' },
];

export default function OrderListScreen() {
  const colorScheme = useColorScheme();
  const cardBg = colorScheme === 'dark' ? '#111827' : '#fff';
  const border = colorScheme === 'dark' ? '#1F2937' : '#E5E7EB';
  const muted = colorScheme === 'dark' ? '#CBD5E1' : '#6b7280';

  return (
    <Page>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ThemedText type="title">Orders</ThemedText>
      <ThemedView style={[styles.card, { backgroundColor: cardBg, borderColor: border }]}>
        <View style={{ gap: 12 }}>
          {orders.map((order) => (
            <Pressable key={order.id} style={styles.orderRow}>
              <View style={{ flex: 1 }}>
                <ThemedText type="defaultSemiBold">{order.title}</ThemedText>
                <ThemedText style={[styles.muted, { color: muted }]}>{order.id}</ThemedText>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <ThemedText style={styles.badge}>{order.status}</ThemedText>
                <ThemedText style={[styles.muted, { color: muted }]}>{order.eta}</ThemedText>
              </View>
            </Pressable>
          ))}
        </View>
      </ThemedView>

      <Link href="/order-track" asChild>
        <Pressable style={styles.trackBtn}>
          <ThemedText style={styles.trackText}>Track current order</ThemedText>
        </Pressable>
      </Link>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  muted: {
    color: '#6b7280',
  },
  badge: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    fontWeight: '700',
  },
  trackBtn: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  trackText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
