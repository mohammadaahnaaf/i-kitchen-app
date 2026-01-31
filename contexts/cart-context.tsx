import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { CartItem } from '@/types';

const CART_KEY = '@cart';

type CartContextType = {
  items: CartItem[];
  addToCart: (productId: string, kitchenId: string, kitchenName: string, name: string, price: number, quantity?: number, image?: string) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    try {
      const json = await AsyncStorage.getItem(CART_KEY);
      setItems(json ? JSON.parse(json) : []);
    } catch {
      setItems([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(async (next: CartItem[]) => {
    setItems(next);
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
  }, []);

  const addToCart = useCallback(
    (productId: string, kitchenId: string, kitchenName: string, name: string, price: number, quantity = 1, image?: string) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        let next: CartItem[];
        if (existing) {
          next = prev.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i
          );
        } else {
          next = [
            ...prev,
            {
              id: `cart-${Date.now()}`,
              productId,
              kitchenId,
              kitchenName,
              name,
              price,
              quantity,
              image,
            },
          ];
        }
        AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const removeFromCart = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        const next = prev.filter((i) => i.id !== id);
        AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
        return next;
      }
      const next = prev.map((i) => (i.id === id ? { ...i, quantity } : i));
      AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    AsyncStorage.removeItem(CART_KEY);
  }, []);

  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      total,
    }),
    [items, addToCart, removeFromCart, updateQuantity, clearCart, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
