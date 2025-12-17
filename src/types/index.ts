
export interface User {
  uid: string;
  email: string;
  password?: string; // Should not be stored or sent to client
  username: string;
  profileImageUrl?: string;
  role: 'admin' | 'user';
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  uid: string;
  name: string;
  description: string;
  parentId: string | null;
  fields?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  uid: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  tags: string[];
  imageUrl?: string;
  fields?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionProduct {
  productId: string;
  count: number;
}

export interface Transaction {
  uid: string;
  userId: string;
  products: TransactionProduct[];
  totalPrice: number;
  status: 'Processing' | 'Shipped' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface AppSettings {
  appName: string;
  appDescription: string;
  timeZone: string;
}
