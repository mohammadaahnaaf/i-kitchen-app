export type Kitchen = {
  id: string;
  name: string;
  cuisine: string;
  distance: string;
  tags: string[];
  rating: number;
  image?: string;
};

export type ProductCategory = 'Appetizer' | 'Main' | 'Dessert' | 'Drink' | 'Snack';

export type Product = {
  id: string;
  kitchenId: string;
  name: string;
  price: number;
  category: ProductCategory;
  image?: string;
  description?: string;
};

export type CartItem = {
  id: string;
  productId: string;
  kitchenId: string;
  kitchenName: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};
