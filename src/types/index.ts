export interface Product {
  id: string;
  title: string;
  description: string | null;
  priceCents: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
  cartItems?: unknown[];
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
}
