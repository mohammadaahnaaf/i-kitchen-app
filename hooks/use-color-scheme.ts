import { useColorScheme as useRnColorScheme } from 'react-native';

import { useColorSchemeContext } from '@/providers/color-scheme-provider';

export function useColorScheme() {
  const ctx = useColorSchemeContext();
  const systemScheme = useRnColorScheme();
  return ctx?.colorScheme ?? systemScheme ?? 'light';
}

export function useToggleColorScheme() {
  const ctx = useColorSchemeContext();
  return ctx.toggleScheme;
}
