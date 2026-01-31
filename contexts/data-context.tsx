import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { Kitchen, Product, ProductCategory } from '@/types';

const STORAGE_KEYS = {
  kitchens: '@kitchens',
  products: '@products',
};

const seedKitchens: Kitchen[] = [
  { id: '1', name: "Nana's Table", cuisine: 'West African', distance: '0.9 mi', tags: ['Jollof', 'Family-sized'], rating: 4.9 },
  { id: '2', name: 'Lena Dumplings', cuisine: 'Northern Chinese', distance: '1.5 mi', tags: ['Frozen ready', 'Vegan'], rating: 4.8 },
  { id: '3', name: 'Sazón de Casa', cuisine: 'Puerto Rican', distance: '2.1 mi', tags: ['Mofongo', 'Plant-based'], rating: 4.7 },
  { id: '4', name: 'Tigray Spice Lab', cuisine: 'Eritrean', distance: '1.1 mi', tags: ['Injera', 'Gluten-free'], rating: 4.8 },
  { id: 'my-kitchen', name: 'My Kitchen', cuisine: 'Home', distance: '0 mi', tags: ['Your products'], rating: 5 },
];

const seedProducts: Product[] = [
  { id: 'p1', kitchenId: '1', name: 'Jollof Rice', price: 12, category: 'Main', description: 'Spiced tomato rice' },
  { id: 'p2', kitchenId: '1', name: 'Plantain', price: 4, category: 'Appetizer' },
  { id: 'p3', kitchenId: '2', name: 'Pork Dumplings', price: 10, category: 'Main' },
  { id: 'p4', kitchenId: '2', name: 'Vegan Dumplings', price: 9, category: 'Main' },
  { id: 'p5', kitchenId: '3', name: 'Mofongo', price: 14, category: 'Main' },
  { id: 'p6', kitchenId: '3', name: 'Tostones', price: 5, category: 'Appetizer' },
  { id: 'p7', kitchenId: '4', name: 'Injera with Wat', price: 13, category: 'Main' },
  { id: 'p8', kitchenId: '4', name: 'Shiro', price: 11, category: 'Main' },
];

type DataContextType = {
  kitchens: Kitchen[];
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  getProductsByKitchen: (kitchenId: string) => Product[];
  getProductsByKitchenGroupedByCategory: (kitchenId: string) => Record<ProductCategory, Product[]>;
  refresh: () => Promise<void>;
};

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [kitchens, setKitchens] = useState<Kitchen[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    try {
      const [kJson, pJson] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.kitchens),
        AsyncStorage.getItem(STORAGE_KEYS.products),
      ]);
      setKitchens(kJson ? JSON.parse(kJson) : seedKitchens);
      setProducts(pJson ? JSON.parse(pJson) : seedProducts);
      if (!kJson) await AsyncStorage.setItem(STORAGE_KEYS.kitchens, JSON.stringify(seedKitchens));
      if (!pJson) await AsyncStorage.setItem(STORAGE_KEYS.products, JSON.stringify(seedProducts));
    } catch (e) {
      setKitchens(seedKitchens);
      setProducts(seedProducts);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const saveKitchens = useCallback(async (next: Kitchen[]) => {
    setKitchens(next);
    await AsyncStorage.setItem(STORAGE_KEYS.kitchens, JSON.stringify(next));
  }, []);

  const saveProducts = useCallback(async (next: Product[]) => {
    setProducts(next);
    await AsyncStorage.setItem(STORAGE_KEYS.products, JSON.stringify(next));
  }, []);

  const addProduct = useCallback(
    async (input: Omit<Product, 'id'>) => {
      const id = `p-${Date.now()}`;
      const product: Product = { ...input, id };
      const next = [...products, product];
      setProducts(next);
      await AsyncStorage.setItem(STORAGE_KEYS.products, JSON.stringify(next));
    },
    [products]
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      const next = products.filter((p) => p.id !== id);
      setProducts(next);
      await AsyncStorage.setItem(STORAGE_KEYS.products, JSON.stringify(next));
    },
    [products]
  );

  const getProductsByKitchen = useCallback(
    (kitchenId: string) => products.filter((p) => p.kitchenId === kitchenId),
    [products]
  );

  const categories: ProductCategory[] = ['Appetizer', 'Main', 'Dessert', 'Drink', 'Snack'];
  const getProductsByKitchenGroupedByCategory = useCallback(
    (kitchenId: string) => {
      const list = products.filter((p) => p.kitchenId === kitchenId);
      const grouped = {} as Record<ProductCategory, Product[]>;
      categories.forEach((c) => (grouped[c] = list.filter((p) => p.category === c)));
      return grouped;
    },
    [products]
  );

  const value = useMemo(
    () => ({
      kitchens,
      products,
      addProduct,
      deleteProduct,
      getProductsByKitchen,
      getProductsByKitchenGroupedByCategory,
      refresh: load,
    }),
    [
      kitchens,
      products,
      addProduct,
      deleteProduct,
      getProductsByKitchen,
      getProductsByKitchenGroupedByCategory,
      load,
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
