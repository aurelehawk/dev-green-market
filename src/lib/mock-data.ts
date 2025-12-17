import type { Product, Category, User, Transaction } from '@/types';
import { placeholderImages } from './placeholder-images';

// This data is now only used for seeding the database via `npm run seed`.
// The application will fetch data directly from Firestore.

export const mockCategories: Category[] = [
  { uid: 'cat-1', name: 'Vegetables', description: 'Fresh from the farm.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { uid: 'cat-2', name: 'Fruits', description: 'A variety of sweet fruits.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { uid: 'cat-3', name: 'Bakery', description: 'Freshly baked goods.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { uid: 'cat-4', name: 'Dairy', description: 'Milk, cheese, and more.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export const mockProducts: Product[] = [
  {
    uid: 'prod-001',
    name: 'Organic Carrots',
    description: 'A bunch of fresh organic carrots, full of vitamins.',
    price: 2.5,
    categoryId: 'cat-1',
    tags: ['vegetable', 'organic', 'root'],
    imageUrl: placeholderImages.find(p => p.imageHint.includes('vegetables'))?.imageUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'prod-002',
    name: 'Artisan Sourdough',
    description: 'A delicious and crusty loaf of sourdough bread.',
    price: 5.0,
    categoryId: 'cat-3',
    tags: ['bread', 'bakery', 'sourdough'],
    imageUrl: placeholderImages.find(p => p.imageHint.includes('bread'))?.imageUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'prod-003',
    name: 'Organic Apples',
    description: 'Crisp and juicy organic apples, perfect for a healthy snack.',
    price: 3.0,
    categoryId: 'cat-2',
    tags: ['fruit', 'organic', 'snack'],
    imageUrl: placeholderImages.find(p => p.imageHint.includes('fruit'))?.imageUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'prod-004',
    name: 'Fresh Milk',
    description: 'A gallon of fresh, whole milk from grass-fed cows.',
    price: 4.0,
    categoryId: 'cat-4',
    tags: ['dairy', 'milk', 'fresh'],
    imageUrl: placeholderImages.find(p => p.imageHint.includes('milk'))?.imageUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    uid: 'prod-005',
    name: 'Golden Honey',
    description: 'A jar of pure, natural golden honey.',
    price: 8.0,
    categoryId: 'cat-4',
    tags: ['sweetener', 'natural', 'honey'],
    imageUrl: placeholderImages.find(p => p.imageHint.includes('honey'))?.imageUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'prod-006',
    name: 'Fresh Croissants',
    description: 'Buttery and flaky croissants, baked fresh daily.',
    price: 2.75,
    categoryId: 'cat-3',
    tags: ['bakery', 'pastry', 'breakfast'],
    imageUrl: placeholderImages.find(p => p.imageHint.includes('croissants'))?.imageUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const mockUsers: User[] = [
    { uid: 'user-1', email: 'admin@biobloom.com', username: 'Admin', role: 'admin', profileImageUrl: placeholderImages.find(p => p.id === 'avatar-1')?.imageUrl, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { uid: 'user-2', email: 'customer1@example.com', username: 'John Doe', role: 'user', profileImageUrl: placeholderImages.find(p => p.id === 'avatar-1')?.imageUrl, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { uid: 'user-3', email: 'customer2@example.com', username: 'Jane Smith', role: 'user', profileImageUrl: placeholderImages.find(p => p.id === 'avatar-1')?.imageUrl, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export const mockTransactions: Transaction[] = [
    { uid: 'tran-1', userId: 'user-2', products: [{ productId: 'prod-001', count: 2 }, { productId: 'prod-002', count: 1 }], totalPrice: 10.0, status: 'Completed', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    { uid: 'tran-2', userId: 'user-3', products: [{ productId: 'prod-003', count: 5 }], totalPrice: 15.0, status: 'Completed', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
    { uid: 'tran-3', userId: 'user-2', products: [{ productId: 'prod-004', count: 1 }, { productId: 'prod-003', count: 3 }], totalPrice: 13.0, status: 'Processing', createdAt: new Date().toISOString() },
];
