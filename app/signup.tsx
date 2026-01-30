import React from 'react';
import { ScrollView, StyleSheet, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Page } from '@/components/page';

export default function SignupScreen() {
  return (
    <Page>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
          <ThemedText type="title">Create account</ThemedText>
          <ThemedView style={styles.card}>
            <ThemedText>Name</ThemedText>
            <TextInput placeholder="Amina Hassan" style={styles.input} />
            <ThemedText>Email</ThemedText>
            <TextInput placeholder="you@example.com" style={styles.input} />
            <ThemedText>Password</ThemedText>
            <TextInput placeholder="••••••••" secureTextEntry style={styles.input} />

            <Pressable style={styles.primaryBtn}>
              <ThemedText style={styles.btnText}>Sign up</ThemedText>
            </Pressable>
            <Link href="/login" asChild>
              <Pressable>
                <ThemedText style={{ color: '#DC2626', textAlign: 'center', marginTop: 6 }}>
                  Already have an account?
                </ThemedText>
              </Pressable>
            </Link>
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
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
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
  },
  primaryBtn: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
