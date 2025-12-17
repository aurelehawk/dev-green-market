'use server';
import { db } from '@/services/firebase';
import { collection, addDoc, getDocs, doc, setDoc } from 'firebase/firestore';
import { mockCategories, mockProducts } from '@/lib/mock-data';

async function seedCollection(collectionName: string, data: any[]) {
    const collectionRef = collection(db, collectionName);
    const snapshot = await getDocs(collectionRef);
    // Check if the collection is empty (ignoring placeholder docs)
    if (snapshot.docs.filter(d => !d.data()._placeholder).length === 0) {
        console.log(`Seeding ${collectionName}...`);
        for (const item of data) {
            // If item has a specific UID, use it, otherwise let Firestore generate one
            if (item.uid) {
                const { uid, ...rest } = item;
                await setDoc(doc(collectionRef, uid), rest);
            } else {
                await addDoc(collectionRef, item);
            }
        }
        console.log(`${collectionName} seeded.`);
    } else {
        console.log(`${collectionName} collection already has data.`);
    }
}


export async function seedData() {
  console.log('Seeding initial data...');
  try {
    // Seed Categories
    await seedCollection('categories', mockCategories.map((cat, i) => ({ ...cat, uid: `cat-${i+1}` })));
    // Seed Products
    await seedCollection('products', mockProducts.map((prod, i) => ({ ...prod, uid: `prod-00${i+1}` })));

  } catch (error) {
    console.error('Error seeding data:', error);
  }
}
