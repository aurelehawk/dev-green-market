import type { Product, Category, User, Transaction } from '@/types';

// This data is now only used for seeding the database via `npm run seed`.
// The application will fetch data directly from Firestore.

export const mockCategories: Omit<Category, 'uid'>[] = [
  { name: 'Vegetables', description: 'Fresh from the farm.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { name: 'Fruits', description: 'A variety of sweet fruits.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { name: 'Bakery', description: 'Freshly baked goods.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { name: 'Dairy', description: 'Milk, cheese, and more.', parentId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export const mockProducts: Omit<Product, 'uid'>[] = [
  {
    name: 'Organic Carrots',
    description: 'A bunch of fresh organic carrots, full of vitamins.',
    price: 2.5,
    categoryId: 'cat-1',
    tags: ['vegetable', 'organic', 'root'],
    imageUrl: 'https://images.unsplash.com/photo-1657288089316-c0350003ca49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8b3JnYW5pYyUyMHZlZ2V0YWJsZXN8ZW58MHx8fHwxNzY1OTc2MzUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    name: 'Artisan Sourdough',
    description: 'A delicious and crusty loaf of sourdough bread.',
    price: 5.0,
    categoryId: 'cat-3',
    tags: ['bread', 'bakery', 'sourdough'],
    imageUrl: 'https://images.unsplash.com/photo-1565801776234-ab37e6392f94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxhcnRpc2FuYWwlMjBicmVhZHxlbnwwfHx8fDE3NjU5Nzg4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    name: 'Organic Apples',
    description: 'Crisp and juicy organic apples, perfect for a healthy snack.',
    price: 3.0,
    categoryId: 'cat-2',
    tags: ['fruit', 'organic', 'snack'],
    imageUrl: 'https://images.unsplash.com/photo-1683688684067-b87a189c7503?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxvcmdhbmljJTIwZnJ1aXR8ZW58MHx8fHwxNzY1OTc4ODU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    name: 'Fresh Milk',
    description: 'A gallon of fresh, whole milk from grass-fed cows.',
    price: 4.0,
    categoryId: 'cat-4',
    tags: ['dairy', 'milk', 'fresh'],
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8bWlsayUyMGJvdHRsZXxlbnwwfHx8fDE3NjU5MjMyMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    name: 'Golden Honey',
    description: 'A jar of pure, natural golden honey.',
    price: 8.0,
    categoryId: 'cat-4', // Note: categoryId might need adjustment if you have a 'Pantry' category
    tags: ['sweetener', 'natural', 'honey'],
    imageUrl: 'https://images.unsplash.com/photo-1629240811918-d92da93a93ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxob25leSUyMGphcnxlbnwwfHx8fDE3NjU4OTM1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    name: 'Fresh Croissants',
    description: 'Buttery and flaky croissants, baked fresh daily.',
    price: 2.75,
    categoryId: 'cat-3',
    tags: ['bakery', 'pastry', 'breakfast'],
    imageUrl: 'https://images.unsplash.com/photo-1733860398088-8eafc0e9cdd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxmcmVzaCUyMGNyb2lzc2FudHN8ZW58MHx8fHwxNzY1OTY4MzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
