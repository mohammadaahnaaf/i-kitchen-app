import React from 'react';
import { View, ViewProps } from 'react-native';

import { useColorScheme } from '@/hooks/use-color-scheme';

type PageProps = ViewProps & {
  children: React.ReactNode;
};

const LIGHT_BG = '#FFFFFF';
const DARK_BG = '#111827';

/**
 * Page wrapper with theme-aware background so every screen respects light/dark.
 */
export function Page({ children, style, ...rest }: PageProps) {
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === 'dark' ? DARK_BG : LIGHT_BG;

  return (
    <View style={[{ flex: 1, backgroundColor }, style]} {...rest}>
      {children}
    </View>
  );
}
