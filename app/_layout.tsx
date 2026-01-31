import '../global.css';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CartProvider } from '@/contexts/cart-context';
import { DataProvider } from '@/contexts/data-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ColorSchemeProvider } from '@/providers/color-scheme-provider';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutContent() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="kitchen/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="order-track" options={{ title: 'Track order' }} />
        <Stack.Screen name="order-list" options={{ title: 'Orders' }} />
      </Stack>
      <StatusBar style="light" backgroundColor={colorScheme === 'dark' ? '#111827' : '#FF3D4C'} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ColorSchemeProvider>
        <DataProvider>
          <CartProvider>
            <RootLayoutContent />
          </CartProvider>
        </DataProvider>
      </ColorSchemeProvider>
    </SafeAreaProvider>
  );
}
