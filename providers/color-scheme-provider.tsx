import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';

type ColorSchemeContextType = {
  colorScheme: ColorSchemeName;
  toggleScheme: () => void;
  setScheme: (scheme: ColorSchemeName) => void;
};

const ColorSchemeContext = createContext<ColorSchemeContextType>({
  colorScheme: Appearance.getColorScheme() ?? 'light',
  toggleScheme: () => undefined,
  setScheme: () => undefined,
});

export function ColorSchemeProvider({ children }: { children: React.ReactNode }) {
  const [colorScheme, setColorScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme() ?? 'light',
  );

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme: next }) => {
      setColorScheme(next ?? 'light');
    });
    return () => subscription.remove();
  }, []);

  const value = useMemo(
    () => ({
      colorScheme,
      toggleScheme: () => setColorScheme((prev) => (prev === 'light' ? 'dark' : 'light')),
      setScheme: (scheme: ColorSchemeName) => setColorScheme(scheme),
    }),
    [colorScheme],
  );

  return <ColorSchemeContext.Provider value={value}>{children}</ColorSchemeContext.Provider>;
}

export function useColorSchemeContext() {
  return useContext(ColorSchemeContext);
}
