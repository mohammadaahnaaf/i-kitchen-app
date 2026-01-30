import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Page } from '@/components/page';

const steps = [
  { title: 'Order placed', detail: 'We told the kitchen you’re hungry.' },
  { title: 'Cooking', detail: 'Island Flames is preparing your jerk chicken.' },
  { title: 'Courier on the way', detail: 'Rider: Taylor • Arrives in 12 min' },
  { title: 'Delivered', detail: 'Enjoy!' },
];

export default function OrderTrackScreen() {
  const colorScheme = useColorScheme();
  const cardBg = colorScheme === 'dark' ? '#111827' : '#fff';
  const border = colorScheme === 'dark' ? '#1F2937' : '#E5E7EB';
  const muted = colorScheme === 'dark' ? '#CBD5E1' : '#6b7280';

  return (
    <Page>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ThemedText type="title">Track order</ThemedText>
      <ThemedView style={[styles.card, { backgroundColor: cardBg, borderColor: border }]}>
        <ThemedText type="subtitle">Jerk chicken plate</ThemedText>
        <ThemedText style={[styles.muted, { color: muted }]}>Island Flames • Order #4521</ThemedText>
      </ThemedView>

      <View style={{ gap: 12 }}>
        {steps.map((step, idx) => {
          const isActive = idx <= 2;
          return (
            <View key={step.title} style={styles.stepRow}>
              <View style={[styles.bullet, isActive && styles.bulletActive]} />
              <View style={{ flex: 1 }}>
                <ThemedText type="defaultSemiBold">{step.title}</ThemedText>
                <ThemedText style={[styles.muted, { color: muted }]}>{step.detail}</ThemedText>
              </View>
            </View>
          );
        })}
      </View>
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
    gap: 6,
  },
  muted: {
    color: '#6b7280',
  },
  stepRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  bullet: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#E5E7EB',
    marginTop: 4,
  },
  bulletActive: {
    backgroundColor: '#DC2626',
  },
});
