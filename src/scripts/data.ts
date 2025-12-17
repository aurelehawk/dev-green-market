'use server';
import { db } from '@/services/firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { mockCategories, mockProducts } from '@/lib/mock-data';

export async function seedData() {
  console.log('Seeding initial data...');

  try {
    // Seed Categories
    const categoriesCollection = collection(db, 'categories');
    const categoriesSnapshot = await getDocs(categoriesCollection);
    if (categoriesSnapshot.docs.filter(d => !d.data()._placeholder).length === 0) {
      console.log('Seeding categories...');
      for (const category of mockCategories) {
        await addDoc(categoriesCollection, category);
      }
      console.log('Categories seeded.');
    } else {
      console.log('Categories collection already has data.');
    }

    // Seed Products
    const productsCollection = collection(db, 'products');
    const productsSnapshot = await getDocs(productsCollection);
    if (productsSnapshot.docs.filter(d => !d.data()._placeholder).length === 0) {
      console.log('Seeding products...');
      for (const product of mockProducts) {
        await addDoc(productsCollection, product);
      }
      console.log('Products seeded.');
    } else {
      console.log('Products collection already has data.');
    }

  } catch (error) {
    console.error('Error seeding data:', error);
  }
}
